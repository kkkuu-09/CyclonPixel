

import { get } from 'lodash';
import { BotService } from '../bot/bot.service';
import { error } from '../../decorators/responser.decorator';
import { UserService } from '../user/user.service';
import { forwardRef, Inject, Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Withdraw, WithdrawModelType, WithdrawType } from './withdraw.model'
import { AuditWithdrawDto, WithdrawChangeDTO, WithdrawChargeDTO, WithdrawDTO, WithdrawPageQueryDTO } from './withdraw.dto'
import { Sequelize } from 'sequelize-typescript'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { User } from '../user/user.model';
import { TransferState, WithdrawState } from '@app/constants/biz.constant';
import { v4 as uuidv4 } from 'uuid'; // 假设已安装 uuid 库
import { Op } from 'sequelize'
import { AccountService } from '../account/account.service';
import { APP } from '@app/app.config';
import { SendMode, TonClient, WalletContractV5R1, internal, JettonMaster, Address } from "@ton/ton";
import { JettonWallet } from "../../utils/JettonWallet";
import { mnemonicNew, mnemonicToWalletKey } from "@ton/crypto";
import { getHttpEndpoint } from "@orbs-network/ton-access";
import { calculateUsdtAmount, JETTON_TRANSFER_GAS_FEES } from '@app/utils/ton-helpers';
import { SystemService } from '../system/system.service';
const UsdtContract = Address.parse('EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs');

@Injectable()
export class WithdrawService {
  constructor(
    @Inject(forwardRef(() => AccountService))
    private readonly accountService: AccountService,
    private readonly sequelize: Sequelize,
    @InjectModel(Withdraw)
    private readonly withdraw: WithdrawModelType,
    private readonly userService: UserService,
    private readonly botService: BotService,
    private readonly systemService: SystemService

  ) { }

  async page(payload: WithdrawPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.withdraw.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  //简单新增
  async create(payload: any) {
    const res = await this.withdraw.create(payload)
    return res
  }

  async findOne(where: any) {
    const findres = await this.withdraw.findOne({
      where
    })
    return findres
  }
  async apply(exuser: User, payload: WithdrawDTO) {
    //还需判断amount是否有效的数字

    if (payload.amount <= 0) {
      throw 'Illegal amount'
    }
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }

      const account = await this.accountService.getUserByTypeAndCreate(exuser, payload.currency, payload.network)

      if (account.balance < Number(payload.amount)) {
        throw 'Insufficient balance'
      }

      //冻结扣款
      await account.decrement('balance', { by: payload.amount, transaction: t })
      await account.increment('freeze', { by: payload.amount, transaction: t })

      //然后创建提现申请
      const withdrawres = await this.withdraw.create({
        ...payload.dataValues,
        withdrawId: uuidv4(),
        status: WithdrawState.Pending,
      }, transactionHost)
      //分别发送通知到申请者和管理员
      // const toparams = "B_" + withdrawres.withdrawId
      // const fromparams = "C_" + withdrawres.withdrawId
      // await this.botService.sendMessage(Number(exuser.openid), `Transfer of ${payload.total} ${payload.currency} to ${receiver.address}  Success`, toparams)

      return withdrawres
    })
  }




  //自动取消并返还冻结的
  async cancel(withdrawId: string) {
    const withdraw = await this.withdraw.findOne({
      where: {
        id: withdrawId,
        status: TransferState.Waiting
      }
    })

    if (!withdraw) {
      throw 'withdraw Not Found'
    }

    const account = await this.accountService.getAccountById(withdraw.userId)
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }
      //解冻
      await account.increment('balance', { by: withdraw.amount, transaction: t })
      await account.decrement('freeze', { by: withdraw.amount, transaction: t })
      await withdraw.update(
        {
          status: TransferState.Canceled,
          cancelTime: Date.now()
        },
        transactionHost
      )
    })
  }

  //根据withdrawId查询交易
  async getWithdrawByWithdrawId(withdrawId: string) {
    const withdraw = await this.withdraw.findOne({
      where: {
        withdrawId
      }
    })
    return withdraw
  }

  //分页获取与我相关的交易列表
  async getMyWithdrawList(exuser: User, page: number, pageSize: number, type?: number, currency?: string, network?: string) { // 将 type 参数设为可选

    const whereConditions = {
      [Op.and]: [{ type: type }, { currency: currency }, { network: network }],
      [Op.or]: [
        { userId: exuser.id }]
    };

    if (type == undefined) {
      // 如果 type 不为空,找到对应位置，则添加额外的过滤条件
      const indexOfType = whereConditions[Op.and].findIndex(condition => condition.hasOwnProperty('type'));

      whereConditions[Op.and].splice(indexOfType, 1)
    }
    if (currency == undefined) {
      //如果  不是必需的属性并,删除对应
      const indexOfCurrency = whereConditions[Op.and].findIndex(condition => condition.hasOwnProperty('currency'));
      whereConditions[Op.and].splice(indexOfCurrency, 1)

    }
    if (network == undefined) {
      const indexOfNetwork = whereConditions[Op.and].findIndex(condition => condition.hasOwnProperty('network'));
      whereConditions[Op.and].splice(indexOfNetwork, 1)
    }



    return await this.withdraw.findAndCountAll({
      where: whereConditions,
      order: [['createdAt', 'DESC']],
      offset: (page - 1) * pageSize,
      limit: pageSize
    }).catch(e => {
      throw e;
    });
  }


  async auditWithdraw(payload: AuditWithdrawDto, adminId: number) {
    const withdraw = await this.withdraw.findOne({
      where: {
        withdrawId: payload.withdrawId
      }
    })
    if (!withdraw) {
      throw 'withdraw Not Found'
    }
    if (withdraw.status > 0) {
      throw 'withdraw has been audited'
    }
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }

      //成功后需要清除冻结金额
      if (payload.status == 1) {
        //查询积分兑换比率
        const rateRes = await this.systemService.findOne({ page: "system", key: "sal-usdt_ex_rate" })
        const rate = rateRes ? rateRes.value : 10000
        //发送代币

        // Create Client
        // const client = new TonClient({
        //   endpoint: 'https://testnet.toncenter.com/api/v2/jsonRPC' //'https://toncenter.com/api/v2/jsonRPC',
        // });

        // Generate new key
        const mnemonics = `spider coin smart exotic flat top delay apology fun face abstract swear start degree visa until wage require other icon party exhibit adapt excuse`;
        const key = await mnemonicToWalletKey(mnemonics.split(" "));

        // Create wallet contract
        const workchain = 0; // Usually you need a workchain 0
        const wallet = WalletContractV5R1.create({
          publicKey: key.publicKey, workchain, walletId: {
            networkGlobalId: -239,
          }
        });
        // initialize ton rpc client on testnet
        const endpoint = await getHttpEndpoint({ network: "mainnet" });
        // const endpoint = "https://toncenter.com/api/v2/jsonRPC"
        const client = new TonClient({ endpoint });

        // make sure wallet is deployed
        if (!await client.isContractDeployed(wallet.address)) {
          return console.log("wallet is not deployed");
        }
        await sleep(500);
        // send Ton
        const walletContract = client.open(wallet);
        //usdt 地址
        const jettonMaster = client.open(JettonMaster.create(UsdtContract));

        //管理员钱包地址
        const usersUsdtAddress = await jettonMaster.getWalletAddress(wallet.address);
        // creating and opening jetton wallet instance.
        // First argument (provider) will be automatically substituted in methods, which names starts with 'get' or 'send'
        const jettonWallet = client.open(JettonWallet.createFromAddress(usersUsdtAddress));

        await sleep(300);
        let seqno
        try {
          seqno = await walletContract.getSeqno();
        }
        catch (error) {
          console.error("Error:", error);
          throw error;
        }

        // send ton
        // await walletContract.sendTransfer({
        //   secretKey: key.secretKey,
        //   seqno: seqno,
        //   messages: [
        //     internal({
        //       to: withdraw.address,
        //       value: (withdraw.amount / 100000).toString(),
        //       body: "Withdraw", // optional comment
        //       bounce: false,
        //     })
        //   ],
        //   sendMode: SendMode.PAY_GAS_SEPARATELY,
        // });

        // send Usdt
        const sender = walletContract.sender(key.secretKey);
        // 明确类型并进行安全转换
        const amount = Number(withdraw.amount); // 确保 withdraw.amount 是 number 类型
        const rateValue = Number(rate); // 确保 rate 是 number 类型
        // 计算 jettonAmount 并转换为 BigInt
        const jettonAmountValue = Math.floor((amount * 1000000) / rateValue); // 确保结果为整数
        const jettonAmount = BigInt(jettonAmountValue); // 转换为 BigInt
        if (isNaN(amount) || isNaN(rateValue)) {
          throw new Error('Invalid amount or rate value');
        }

        const sendres = await jettonWallet.sendTransfer(sender, {
          fwdAmount: BigInt(1),
          comment: withdraw.withdrawId,
          jettonAmount,
          toAddress: Address.parse(withdraw.address),
          value: JETTON_TRANSFER_GAS_FEES,
        });


        // wait until confirmed
        let currentSeqno = seqno;
        while (currentSeqno == seqno) {
          console.log("waiting for transaction to confirm...");
          await sleep(500);
          currentSeqno = await walletContract.getSeqno();
        }
        console.log("transaction confirmed!");

        const account = await this.accountService.getAccountByIdAndTypeAndNetwork(withdraw.userId, withdraw.currency, withdraw.network)

        await account.increment('freeze', { by: -withdraw.amount, transaction: t })

      }
      //如果是驳回需要回退到冻结金额
      if (payload.status == 3) {
        const account = await this.accountService.getAccountByIdAndTypeAndNetwork(withdraw.userId, withdraw.currency, withdraw.network)

        await account.increment('balance', { by: withdraw.amount, transaction: t })
        await account.increment('freeze', { by: -withdraw.amount, transaction: t })



      }

      await withdraw.update(
        {
          status: payload.status,
          auditRemark: payload.auditRemark || "",
          auditorId: adminId,
          auditTime: new Date(),
        },
        transactionHost
      )
      return withdraw
    })
  }
}

// 添加自定义 sleep 函数
function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

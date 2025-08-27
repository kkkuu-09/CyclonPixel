import { currencies } from './../../utils/fiatjson';
import { LngService } from '../lng/lng.service';
import { UserService } from '../user/user.service'
import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Account, AccountModelType, AccountType, DEFAULT_ADMINACCOUNT_PROFILE } from './account.model'
import { AccountChangeDTO, AccountDTO, AccountPageQueryDTO, AccountQueryDTO } from './account.dto'
import { Op, Transaction } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { AccountLog, AccountLogModelType } from './account.log.model'
import { Sequelize } from 'sequelize-typescript'
import { AccountLogTypes } from '@app/constants/biz.constant'
import { User } from '../user/user.model';
import { APP } from '@app/app.config'
import { TradeService } from '../trade/trade.service';
import Web3 from 'web3';


const logger = createLogger({ scope: 'AccountService', time: isDevEnv })

interface ChargeByAdmin {
  adminId?: number
}

@Injectable()
export class AccountService {
  constructor(
    private sequelize: Sequelize,
    @InjectModel(Account)
    private readonly account: AccountModelType,
    @InjectModel(AccountLog)
    private readonly accountLog: AccountLogModelType,
    private readonly tradeService: TradeService,
    private readonly userSevice: UserService,
    private readonly lngService: LngService,

  ) {
    this.initAdminAccount()
  }

  /**
  * 初始化一个管理员账号用于发放佣金
  *
  */
  async initAdminAccount() {

    const admin = await this.account.findOne({ where: { userId: 0, address: "admin" } })
    if (!admin) {
      const user = await this.account.create(DEFAULT_ADMINACCOUNT_PROFILE)
    }
  }

  async getAdminAccount(): Promise<Account> {
    const admin = await this.account.findOne({ where: { userId: 0, address: "admin" } })
    if (!admin) {
      throw new Error('管理员账号不存在')
    }
    return admin
  }
  /**
   * 充值
   * @param userId
   * @param payload
   */
  async recharge(userId: number, payload: AccountChangeDTO & ChargeByAdmin, isCommission?: boolean) {
    if (payload.total <= 0) {
      throw '金额不合法'
    }
    return await this.sequelize.transaction<number>(async (t) => {
      const transactionHost = { transaction: t }

      // let account = await this.account.findOne({ where: { userId } })
      // if (!account) {
      //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
      // }
      await this.checkOrderId(payload, t)

      const [account] = await this.account.findOrCreate({
        where: { userId },
        defaults: { userId, balance: 0 },
        transaction: t
      })

      await account.increment('balance', { by: payload.total, transaction: t })
      const log = await this.accountLog.create(
        {
          userId,
          type: isCommission ? AccountLogTypes.Commission : AccountLogTypes.Recharge,
          total: payload.total,
          adminId: payload.adminId
        },
        transactionHost
      )

      return log.id
    })
  }

  /**
   * 交易充值
   * @param userId
   * @param payload
   */
  async tradeRecharge(fromUser: number, toUser: number, payload: AccountChangeDTO, isCommission?: boolean) {
    if (payload.total <= 0) {
      throw 'Illegal amount'
    }
    return await this.sequelize.transaction<number>(async (t) => {
      const transactionHost = { transaction: t }
      //检查是否重复发放
      await this.checkOrderId(payload, t)
      const ToUserInfo = await this.userSevice.get(toUser)

      if (!ToUserInfo) {
        throw 'The receiving account does not exist'
      }

      const account = await this.getUserByTypeAndCreate(ToUserInfo, payload.currency, payload.network)

      const adminAccount = await this.account.findOne({ where: { userId: fromUser } })

      if (!adminAccount) {
        throw 'issuing account does not exist'
      }

      // await adminAccount.decrement('balance', { by: payload.total, transaction: t })
      // await account.increment('balance', { by: payload.total, transaction: t })


      const log = await this.accountLog.create(
        {
          userId: toUser,
          type: isCommission ? AccountLogTypes.Commission : AccountLogTypes.Recharge,
          total: payload.total
        },
        transactionHost
      )

      //同时创建一笔交易
      await this.tradeService.transferByAccountId(adminAccount.id, { to: account.id, total: payload.total, currencyId: payload.currencyId, currency: payload.currency, network: payload.network })


      return log.id
    })
  }

  // async getOrCreateAccount( toUser: number,currency:string ,network : string){
  //   const [account] = await this.account.findOrCreate({
  //     where: { userId: toUser, type: currency, network: network },
  //     defaults: { userId: toUser, balance: 0, type: currency, network: network }
  //   })
  // }
  async charge(userId: number, payload: AccountChangeDTO) {
    if (payload.total <= 0) {
      throw 'Illegal amount'
    }
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }
      await this.checkOrderId(payload, t)

      // let account = await this.account.findOne({ where: { userId } })
      // if (!account) {
      //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
      // }

      const [account] = await this.account.findOrCreate({
        where: { userId },
        defaults: { userId, balance: 0 },
        transaction: t
      })

      if (account.balance < payload.total) {
        throw 'Insufficient balance'
      }

      await account.decrement('balance', { by: payload.total, transaction: t })
      await this.accountLog.create(
        {
          userId,
          type: AccountLogTypes.Charge,
          total: -payload.total,
          orderId: payload.orderId
        },
        transactionHost
      )
    })
  }
  async withdraw(userId: number, payload: AccountChangeDTO) {
    if (payload.total <= 0) {
      throw '金额不合法'
    }
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }
      await this.checkOrderId(payload, t)

      // let account = await this.account.findOne({ where: { userId } })
      // if (!account) {
      //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
      // }

      const [account] = await this.account.findOrCreate({
        where: { userId },
        defaults: { userId, balance: 0 },
        transaction: t
      })

      if (account.balance < payload.total) {
        throw 'Insufficient balance'
      }

      await account.decrement('balance', { by: payload.total, transaction: t })
      await this.accountLog.create(
        {
          userId,
          type: AccountLogTypes.Withdraw,
          total: -payload.total,
          orderId: payload.orderId
        },
        transactionHost
      )
    })
  }
  async refund(userId: number, payload: AccountChangeDTO) {
    if (payload.total <= 0) {
      throw '金额不合法'
    }
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }

      // let account = await this.account.findOne({ where: { userId } })
      // if (!account) {
      //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
      // }

      const [account] = await this.account.findOrCreate({
        where: { userId },
        defaults: { userId, balance: 0 },
        transaction: t
      })

      if (account.balance < payload.total) {
        throw 'Insufficient balance'
      }

      await account.decrement('balance', { by: payload.total, transaction: t })
      await this.accountLog.create(
        {
          userId,
          type: AccountLogTypes.Refund,
          total: -payload.total,
          orderId: payload.orderId
        },
        transactionHost
      )
    })
  }

  async payback(userId: number, payload: AccountChangeDTO) {
    if (payload.total <= 0) {
      throw '金额不合法'
    }
    if (!payload.orderId) {
      throw '退款订单号为空'
    }
    await this.sequelize.transaction(async (t) => {
      const transactionHost = { transaction: t }
      const log = await this.accountLog.findOne({
        where: { userId, orderId: payload.orderId, type: AccountLogTypes.Charge },
        transaction: t
      })

      if (!log) {
        throw '未查到支付订单'
      }
      if (log.hasPayback) {
        throw '该订单已退款'
      }

      if (Math.abs(log.total) < payload.total) {
        throw '退款金额大于实际支付金额'
      }

      // let account = await this.account.findOne({ where: { userId } })
      // if (!account) {
      //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
      // }

      const [account] = await this.account.findOrCreate({
        where: { userId },
        defaults: { userId, balance: 0 },
        transaction: t
      })

      if (account.balance < payload.total) {
        throw 'Insufficient balance'
      }

      await account.increment('balance', { by: payload.total, transaction: t })
      log.hasPayback = true
      await log.save({ transaction: t })
      await this.accountLog.create(
        {
          userId,
          type: AccountLogTypes.PayBack,
          total: payload.total,
          orderId: payload.orderId
        },
        transactionHost
      )
    })
  }

  async checkOrderId(payload: AccountChangeDTO, transaction: Transaction) {
    if (!payload.orderId) {
      return true
    }
    const log = await this.accountLog.findOne({ where: { orderId: payload.orderId }, transaction })
    if (log) {
      throw 'orderId已存在'
    }
    return true
  }

  async checkUserWithPassword(username: string, password: string) {
    const user = await this.userSevice.checkPasswordByUsername(username, password)
    if (!user) {
      throw '密码错误'
    }
    return user
  }
  async checkPaymentByOpenid(openid: string, password: string) {
    const user = await this.userSevice.checkPaymentPwdByOpenid(openid, password)
    if (!user) {
      throw '密码错误'
    }
    return user
  }

  async checkUser(username: string) {
    const user = await this.userSevice.getByUsername(username)
    if (!user) {
      throw 'user Not Found'
    }
    return user
  }

  async getUser(userId: number) {
    const users = await this.account.findAll({ where: { userId } })
    if (users.length === 0) {
      throw 'user Not Found'
    }
    return users
  }

  async getUserByType(userId: number, type: string) {
    const account = await this.account.findOne({ where: { userId, type } })
    if (!account) {
      return { balance: 0 }
    }
    return account
  }

  async getUserByTypeAndCreate(exuser: User, type: string, network: string) {
    const user = await this.account.findOne({ where: { userId: exuser.id, type, network } })
    if (!user) {
      //若果没有则直接创建并返回
      // 需要判断network是什么地址lnd还是evm
      let address
      let pk
      if (network === 'Lightning') {
        address = await this.lngService.createAddress()
      }
      // else if (network === 'Ethereum') {
      else {
        // 创建Web3实例
        const web3 = new Web3();

        // 生成一个新的随机账户
        const account = await web3.eth.accounts.create();

        // 获取生成的私钥
        pk = account.privateKey;
        console.log(`Generated Private Key: ${pk}`);

        // 获取对应的以太坊地址
        address = account.address;
        console.log(`Generated Ethereum Address: ${address}`);
      }
      //新增时需要判断是否重复
      if (pk) {
        return await this.account.create({ accountname: exuser.username + type + '@' + APP.DOMAIN, userId: exuser.id, type, network, address, encrypt: pk })
      }
      else {
        return await this.account.create({ accountname: exuser.username + '@' + APP.DOMAIN, userId: exuser.id, type, network, address })
      }



    }
    return user
  }

  async getAccountByAccountName(accountname: string) {
    const user = await this.account.findOne({ where: { accountname } })
    if (!user) {
      throw 'user Not Found'
    }
    return user
  }


  async getAccountByAccountNameOrAddress(keywork: string) {
    //通过accountname或者address查找
    const exaccount = await this.account.findOne({ where: { [Op.or]: [{ accountname: keywork }, { address: keywork }] } })
    return exaccount
  }

  async getAccountByAccountNameOrAddressWithNetWorkType(keywork: string, type: string, network: string) {

    const queryConditions = {
      [Op.and]: [
        { type }, // 筛选类型
        { network }, // 筛选网络类型
        {
          [Op.or]: [{ accountname: keywork }, { address: keywork }]
        }
      ]
    };

    const exaccount = await this.account.findOne({ where: queryConditions })
    return exaccount
  }

  //保证是自己查的
  async getAccountByIdAndAuth(accountId: number, userId: number) {
    const account = await this.account.findOne({
      where: {
        id: accountId,
        userId
      }
    })
    if (!account) {
      throw 'account Not Found'
    }
    return account
  }

  //不对外开放
  async getAccountById(accountId: number) {
    const account = await this.account.findOne({
      where: {
        id: accountId,
      }
    })
    if (!account) {
      throw 'account Not Found'
    }
    return account
  }

  async getAccountByIdAndTypeAndNetwork(userId: number, type: string, network: string) {
    const account = await this.account.findOne({
      where: {
        userId,
        type,
        network
      }
    })
    if (!account) {
      throw 'account Not Found'
    }
    return account
  }

  async page(payload: AccountPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, sort, ...query } = payload

    const where = { ...query }
    // if (!publicOnly) {
    //   where.isActive = true
    // }

    const result = await this.account.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  async all(payload: AccountQueryDTO, publicOnly?: boolean) {
    const where = { ...payload }
    if (publicOnly) {
      where.isActive = true
    }
    return this.account.findAll({ where })
  }

  async create(payload: Account) {
    await payload.save()
    await payload.reload()
    return payload
  }

  async update(id: number, payload: Account) {
    const model = await this.account.findByPk(id)
    if (!model) {
      throw 'account Not Found'
    }

    model.setAttributes(payload.dataValues)

    const Account = await model.save()

    return Account
  }

  async remove(id: number) {
    const Account = await this.account.findByPk(id)

    if (!Account) {
      throw 'account Not Found'
    }
    await Account.destroy()

    return Account
  }

  async batchRemove(ids: number[]) {
    return this.account.destroy({
      where: { id: { [Op.in]: ids } }
    })
  }
}

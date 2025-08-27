import { BotService } from './../bot/bot.service';
import { error } from './../../decorators/responser.decorator';
import { UserService } from './../user/user.service';
import { forwardRef, Inject, Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Trade, TradeModelType, TradeType } from './trade.model'
import { TradeChangeDTO, TradeChargeDTO, TradePageQueryDTO } from './trade.dto'
import { Sequelize } from 'sequelize-typescript'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { User } from '../user/user.model';
import { TradeTypes, TransferState } from '@app/constants/biz.constant';
import { v4 as uuidv4 } from 'uuid'; // 假设已安装 uuid 库
import { Op } from 'sequelize'
import { AccountService } from '../account/account.service';
import { APP } from '@app/app.config';
import opennode from 'opennode';
const logger = createLogger({ scope: 'TradeService', time: isDevEnv })

@Injectable()
export class TradeService {
    constructor(
        @Inject(forwardRef(() => AccountService))
        private readonly accountService: AccountService,
        private readonly sequelize: Sequelize,
        @InjectModel(Trade)
        private readonly trade: TradeModelType,
        private readonly userService: UserService,
        private readonly botService: BotService

    ) { }

    async page(payload: TradePageQueryDTO, publicOnly?: boolean) {
        const { pageNum = 1, pageSize = 10, ...query } = payload

        const where = { ...query }

        const result = await this.trade.findAndCountAll({
            where,
            limit: pageSize,
            offset: (pageNum - 1) * pageSize
        })

        return result
    }

    //简单新增
    async create(payload: any) {
        const res = await this.trade.create(payload)
        return res
    }

    async findOne(where: any) {
        const findres = await this.trade.findOne({
            where
        })
        return findres
    }
    async transfer(exuser: User, payload: TradeChangeDTO) {
        if (payload.total <= 0) {
            throw '金额不合法'
        }
        await this.sequelize.transaction(async (t) => {
            const transactionHost = { transaction: t }

            const account = await this.accountService.getUserByTypeAndCreate(exuser, payload.currency, payload.network)

            if (account.balance < payload.total) {
                throw 'Insufficient balance'
            }

            //根据payload.to查询用户
            //对to进行分解
            if (!payload.to) {
                throw '接收user Not Found'
            }
            if (!payload.toId) {
                throw '接收user Not Found'
            }
            const touser = await this.userService.get(payload.toId)
            if (!touser) {
                throw '接收user Not Found'
            }

            const receiver = await this.accountService.getUserByTypeAndCreate(touser, payload.currency, payload.network)
            //扣款
            await account.decrement('balance', { by: payload.total, transaction: t })
            //利用事务，实现转账
            await receiver.increment('balance', { by: payload.total, transaction: t })
            const traderes = await this.trade.create({
                ...payload,
                userId: exuser.id,
                user2Id: touser.id,
                tradeId: uuidv4(),
                from: account.accountname,
                to: receiver.accountname,
                type: TradeTypes.Intratransfer,
                status: TransferState.Success,//超过24小时自动取消并退还
            }, transactionHost)
            //分别发送通知到发送者和接收者
            const toparams = "B_" + traderes.tradeId
            const fromparams = "C_" + traderes.tradeId

            await this.botService.sendMessage(Number(exuser.openid), `Transfer of ${payload.total} ${payload.currency} to ${receiver.address}  Success`, toparams)
            await this.botService.sendMessage(Number(touser.openid), `Receiving ${payload.total} ${payload.currency} from ${account.address} Success`, fromparams)
            return traderes
        })
    }

    async transferByAccountId(fromAccount: number, payload: TradeChargeDTO) {
        if (payload.total <= 0) {
            throw 'Illegal amount'
        }
        await this.sequelize.transaction(async (t) => {
            const transactionHost = { transaction: t }

            const account = await this.accountService.getAccountById(fromAccount)

            if (account.balance < payload.total) {
                throw 'Insufficient balance'
            }

            //根据payload.to查询用户
            //对to进行分解
            if (!payload.to) {
                throw 'reveive user Not Found'
            }


            const receiver = await this.accountService.getAccountById(payload.to)
            //扣款
            await account.decrement('balance', { by: payload.total, transaction: t })
            //利用事务，实现转账
            await receiver.increment('balance', { by: payload.total, transaction: t })
            const traderes = await this.trade.create({
                ...payload,
                userId: account.userId,
                user2Id: receiver.userId,
                tradeId: uuidv4(),
                currency: payload.currency,
                network: payload.network,
                currencyId: payload.currencyId,
                from: account.accountname,
                to: receiver.accountname,
                type: TradeTypes.Issuance,
                status: TransferState.Success,
            }, transactionHost)
            return traderes
        })
    }

    async pdtransfer(exuser: User, payload: TradeChangeDTO) {
        if (payload.total <= 0) {
            throw '金额不合法'
        }
        const res = await this.sequelize.transaction(async (t) => {
            const transactionHost = { transaction: t }

            const account = await this.accountService.getUserByTypeAndCreate(exuser, payload.currency, payload.network)

            if (account.balance < payload.total) {
                throw 'Insufficient balance'
            }

            //未确定接收者

            //扣款
            await account.decrement('balance', { by: payload.total, transaction: t })
            //利用事务，实现转账
            const traderes = await this.trade.create(
                {
                    ...payload,
                    tradeId: uuidv4(),
                    userId: exuser.id,
                    from: account.accountname,
                    // to: payload.toId,
                    type: TradeTypes.Intratransfer,
                    status: TransferState.Waiting //超过24小时自动取消并退还
                },
                transactionHost
            )

            return traderes
        })
        return res
    }

    async confirm(receiver: User, tradeId: string) {
        const trade = await this.trade.findOne({
            where: {
                id: tradeId,
                status: TransferState.Waiting
            }
        })

        if (!trade) {
            throw 'trade Not Found'
        }

        const account = await this.accountService.getUserByTypeAndCreate(receiver, trade.currency, trade.network)
        await this.sequelize.transaction(async (t) => {
            const transactionHost = { transaction: t }

            await account.increment('balance', { by: trade.total, transaction: t })
            await trade.update(
                {
                    user2Id: receiver.id,
                    to: account.accountname,
                    status: TransferState.Success,
                    confirmTime: Date.now()
                },
                transactionHost
            )
        })
        return trade
    }

    //自动取消并返还
    async cancel(tradeId: string) {
        const trade = await this.trade.findOne({
            where: {
                id: tradeId,
                status: TransferState.Waiting
            }
        })

        if (!trade) {
            throw 'trade Not Found'
        }

        const account = await this.accountService.getAccountByAccountName(trade.from)
        await this.sequelize.transaction(async (t) => {
            const transactionHost = { transaction: t }

            await account.increment('balance', { by: trade.total, transaction: t })
            await trade.update(
                {
                    status: TransferState.Canceled,
                    cancelTime: Date.now()
                },
                transactionHost
            )
        })
    }

    //根据tradeId查询交易
    async getTradeByTradeId(tradeId: string) {
        const trade = await this.trade.findOne({
            where: {
                tradeId
            }
        })
        return trade
    }

    //分页获取与我相关的交易列表
    async getMyTradeList(exuser: User, page: number, pageSize: number, type?: number, currency?: string, network?: string) { // 将 type 参数设为可选

        const whereConditions = {
            [Op.and]: [{ type: type }, { currency: currency }, { network: network }],
            [Op.or]: [
                { userId: exuser.id },
                { user2Id: exuser.id }
            ]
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



        return await this.trade.findAndCountAll({
            where: whereConditions,
            order: [['createdAt', 'DESC']],
            offset: (page - 1) * pageSize,
            limit: pageSize
        }).catch(e => {
            throw e;
        });
    }

    //闪电支付发票
    async payInvoice(payload) {

        opennode.setCredentials(APP.opneWithDrawApiKey, 'live');
        let withdrawal: { type: 'ln'; address: any; amount?: any; callback_url: string; reference?: string; }
        if (payload.amount) {
            withdrawal = {
                type: 'ln',
                address: payload.invoice,
                amount: payload.amount,
                callback_url: 'https://cyclonpixel.com/trade/payTransfer'
            };
        }
        else {
            withdrawal = {
                type: 'ln',
                address: payload.invoice,
                callback_url: 'https://cyclonpixel.com/trade/payTransfer'
            };
        }

        const outres = await opennode.initiateWithdrawal(withdrawal)
            .then(async withdrawal => {
                console.log(withdrawal);
                //根据Trade的Model插入一条新的trade

                const newtrade = await this.trade.create({
                    ...payload,
                    tradeId: withdrawal.id,
                    userId: payload.userId,
                    user2Id: 2,
                    from: payload.from,
                    to: payload.to,
                    type: TradeTypes.Externaldisburse,
                    status: outres.status == "pending" ? TransferState.Pending : TransferState.Waiting,
                    total: withdrawal.amount,
                    unit: 'BTC',
                    currency: 'SATS',
                    network: 'Lightning',
                    remark: 'New trade',
                    fee: withdrawal.fee,
                    extra: outres.reference
                })
                return newtrade
            })
            .catch(error => {
                console.error(`${error.status} | ${error.message}`);
                throw new Error("pay failed , check your invoice please!")
            });

        return outres
    };

    //处理trade的状态
    async payTransferCallback(payload: any) {
        const trade = await this.trade.findOne({
            where: {
                tradeId: payload.id
            }
        })

        if (!trade) {
            throw 'trade Not Found'
        }
        //检查是否已经处理过，只有未处理的才处理
        if (trade.status > 0) {
            return trade
        }

        const account = await this.accountService.getAccountByAccountName(trade.from)
        trade.to = payload.address
        if (payload.status == "confirmed") {

            //修改trade状态为完成
            trade.status = TransferState.Success

            //修改account余额，减少
            await account.decrement('balance', { by: trade.total })

        }
        else if (payload.status == "failed") {
            //修改trade状态为失败
            trade.status = TransferState.Failed
            trade.remark = payload.error

        }
        trade.save()
        return trade
    }

    async chargeTransferCallback(body: any) {

        const trade = await this.trade.findOne({
            where: {
                tradeId: body.id
            }
        })

        if (!trade) {
            throw 'trade Not Found'
        }

        //根据body.status修改trade状态
        if (trade.status < TransferState.Processed) {
            const account = await this.accountService.getAccountByAccountName(trade.to)
            trade.to = body.address
            if (body.status == "paid") {
                //修改trade状态为完成
                trade.status = TransferState.Success
                //修改account余额
                await account.increment('balance', { by: trade.total })

            }
            else if (body.status == "expired") {
                //修改trade状态为失败
                trade.status = TransferState.Failed

            }
            else {
                //修改trade状态为失败
                trade.status = TransferState.Failed

            }
            trade.save()
        }
        return true
    }

    async chargeTransferSuccess(payload: any) {
        const trade = await this.trade.findOne({
            where: {
                tradeId: payload.id
            }
        })

        if (!trade) {
            throw 'trade Not Found'
        }

        if (trade.status < TransferState.Processed) {
            const account = await this.accountService.getAccountByAccountName(trade.to)
            trade.to = payload.address
            if (payload.status == "paid") {
                //修改trade状态为完成
                trade.status = TransferState.Success
                //修改account余额
                await account.increment('balance', { by: trade.total })

            }
            else {
                //修改trade状态为失败
                trade.status = TransferState.Failed

            }
            trade.save()
        }
        return true
    }
}

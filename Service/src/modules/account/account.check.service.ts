import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { AccountLog, AccountLogModelType, AccountLogType } from './account.log.model'
import { AccountLogPageQueryDTO } from './account.dto'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { Account, AccountModelType } from './account.model'

const logger = createLogger({ scope: 'AccountCheckService', time: isDevEnv })

@Injectable()
export class AccountCheckService {
    constructor(
        @InjectModel(AccountLog)
        private readonly accountLog: AccountLogModelType,
        @InjectModel(Account)
        private readonly account: AccountModelType
    ) { }

    async check() {
        const accountBalanceTotal = await this.account.sum('balance', { where: { type: 'SATS', userId: { [Op.ne]: 0 } } }) * 0.0043 + await this.account.sum('balance', { where: { type: 'ETH', userId: { [Op.ne]: 0 } } }) * 17024.88
        const accountLogBalanceTotal = await this.accountLog.sum('total', { where: { currency: 'SATS' } }) * 0.0043 + await this.accountLog.sum('total', { where: { currency: 'ETH' } }) * 17024.88
        const accountLogIncomeTotal = await this.accountLog.sum('total', { where: { currency: 'SATS', total: { [Op.gt]: 0 } } }) * 0.0043 + await this.accountLog.sum('total', { where: { currency: 'ETH', total: { [Op.gt]: 0 } } }) * 17024.88
        const accountLogOutcomeTotal = await this.accountLog.sum('total', { where: { currency: 'SATS', total: { [Op.lt]: 0 } } }) * 0.0043 + await this.accountLog.sum('total', { where: { currency: 'ETH', total: { [Op.lt]: 0 } } }) * 17024.88

        return {
            accountBalanceTotal,
            accountLogBalanceTotal,
            accountLogIncomeTotal,
            accountLogOutcomeTotal: -accountLogOutcomeTotal
        }
    }
}

import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { AccountLog, AccountLogModelType, AccountLogType } from './account.log.model'
import { AccountLogPageQueryDTO } from './account.dto'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'

const logger = createLogger({ scope: 'AccountLogService', time: isDevEnv })

@Injectable()
export class AccountLogService {
  constructor(
    @InjectModel(AccountLog)
    private readonly accountLog: AccountLogModelType
  ) {}

  async page(payload: AccountLogPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.accountLog.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize,
      order: [['createdAt', 'DESC']]
    })

    return result
  }
}

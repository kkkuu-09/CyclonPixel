import { BotService } from './../bot/bot.service';
import { error } from './../../decorators/responser.decorator';
import { UserService } from './../user/user.service';
import { forwardRef, Inject, Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Sequelize } from 'sequelize-typescript'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { User } from '../user/user.model';
import { SignInTypes, TransferState } from '@app/constants/biz.constant';
import { v4 as uuidv4 } from 'uuid'; // 假设已安装 uuid 库
import { Op } from 'sequelize'
import { AccountService } from '../account/account.service';
import { APP } from '@app/app.config';
import opennode from 'opennode';
import { SignIn, SignInModelType } from './signin.model';
import { SignInPaginateQueryDTO } from './signin.dto';
const logger = createLogger({ scope: 'SignInService', time: isDevEnv })

@Injectable()
export class SignInService {
  constructor(
    @InjectModel(SignIn)
    private readonly signIn: SignInModelType,

  ) { }

  async page(payload: SignInPaginateQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.signIn.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  //简单新增
  async create(payload: SignIn) {
    //需要判断是否连续签到，若果是，则当前就是最后一个记录累计天数
    //查找同一个user和同一个Promotion的签到记录， 签到时间最近的一次记录
    const findres = await this.signIn.findOne({
      where: {
        user: payload.user,
        promotion: payload.promotion,
        createdAt: {
          [Op.gt]: new Date(new Date().setDate(new Date().getDate() - 30))
        }
      }
      ,
      order: [['date', 'DESC']]
    })
    //判断有记录且为当前签到的前一天
    if (findres && new Date(findres.date).getDate() === new Date().getDate() - 1) {
      payload.continue = findres.continue + 1
    }
    await payload.save()
    await payload.reload()
    return payload
  }

  //补签
  async resignin(payload: SignIn) {
    //每月最多可以补签3次//查找本月的补签类型条目
    const findres = await this.signIn.findAll({
      where: {
        user: payload.user,
        promotion: payload.promotion,
        year: payload.year,
        month: payload.month,
        type: SignInTypes.ReSignIn,
      }
    })
    if (findres.length >= 3) {
      throw 'This month has more than 3 times the number of re-sign-in'
    }

    //如何检查补签的插入是否将前后的签到记录连续起来

    await payload.save()
    await payload.reload()
    return payload
  }

  //检查补签是否连续
  async checkResigninContinuity(user: number, promotion: number, resigninDate: Date): Promise<boolean> {
    // 查找补签日期之前的最近一次签到记录
    const prevRecord = await this.signIn.findOne({
      where: {
        user,
        promotion,
        createdAt: {
          [Op.lt]: resigninDate
        }
      },
      order: [['createdAt', 'DESC']]
    });

    // 查找补签日期之后的最近一次签到记录
    const nextRecord = await this.signIn.findOne({
      where: {
        user,
        promotion,
        createdAt: {
          [Op.gt]: resigninDate
        }
      },
      order: [['createdAt', 'ASC']]
    });

    // 验证这两条记录的日期是否与补签日期连续
    if (prevRecord && nextRecord) {
      const prevDate = new Date(prevRecord.createdAt);
      const nextDate = new Date(nextRecord.createdAt);

      // 计算补签日期与前后记录的日期差
      const daysBefore = (resigninDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24);
      const daysAfter = (nextDate.getTime() - resigninDate.getTime()) / (1000 * 60 * 60 * 24);

      // 判断是否连续
      if (daysBefore === 1 && daysAfter === 1) {
        return true;
      }
    }

    return false;
  }

  async findOne(where: any) {
    const findres = await this.signIn.findOne({
      where
    })
    return findres
  }

}

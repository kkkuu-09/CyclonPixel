import { PromotionTake, PromotionTakeModelType } from './promotion.take.model';
import { query } from 'express';
import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { DEFAULT_common_PROFILE, DEFAULT_invite_PROFILE, DEFAULT_register_PROFILE, Promotion, PromotionModelType, PromotionType } from './promotion.model'
import {
  PromotionCompletePageQueryDTO,
  PromotionDTO,
  PromotionLogPageQueryDTO,
  PromotionPageQueryDTO,
  PromotionQueryDTO,
  PromotionTakePageQueryDTO
} from './promotion.dto'
import { DefaultTypes, PromotionTakeStatus, PromotionTypes } from '@app/constants/biz.constant'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { PromotionComplete, PromotionCompleteModelType } from './promotion.complete.model'
import { PromotionLog, PromotionLogModelType } from './promotion.log.model'
import { Sequelize } from 'sequelize-typescript'
import { AccountService } from '../account/account.service'
import { take } from 'lodash';


const logger = createLogger({ scope: 'PromotionService', time: isDevEnv })

@Injectable()
export class PromotionService {
  constructor(
    @InjectModel(Promotion)
    private readonly promotion: PromotionModelType,
    @InjectModel(PromotionComplete)
    private readonly promotionComplete: PromotionCompleteModelType,
    @InjectModel(PromotionTake)
    private readonly promotionTake: PromotionTakeModelType,
    @InjectModel(PromotionLog)
    private readonly promotionLog: PromotionLogModelType,
    private readonly accountService: AccountService,
    private readonly sequelize: Sequelize
  ) {
    this.initCommonPromotion()
    this.initRegisterPromotion()
    this.initInvitePromotion()

  }

  //初始化注册任务
  async initRegisterPromotion() {
    const RegisterPromotion = await this.promotion.findOne({ where: { type: PromotionTypes.Register } })

    if (!RegisterPromotion) {
      const newPro = await this.promotion.create(DEFAULT_register_PROFILE)
    }
  }

  async initCommonPromotion() {
    const CommonPromotion = await this.promotion.findOne({ where: { type: PromotionTypes.Commont } })

    if (!CommonPromotion) {
      const newPro = await this.promotion.create(DEFAULT_common_PROFILE)
    }
  }

  //初始化邀请任务
  async initInvitePromotion() {
    const InvitePromotion = await this.promotion.findOne({ where: { type: PromotionTypes.Invite } })

    if (!InvitePromotion) {
      const newPro = await this.promotion.create(DEFAULT_invite_PROFILE)
    }
  }

  // async getUserAvailableList(userId: number) {
  //   const promotionList = await this.all({ isActive: true })
  //   const userCompleteList = await this.promotionComplete.findAll({ where: { userId } })

  //   return promotionList.filter((i) => {
  //     const complete = userCompleteList.find((c) => c.promotionId === i.id)
  //     if (!complete || this.checkAvailable(i, complete)) {
  //       if (i.maxTimes !== -1) {
  //         return true
  //       }
  //       else {
  //         return false
  //       }
  //     }
  //     return false
  //   })
  // }

  /**
  * 获取指定用户可用的促销活动列表。
  *
  * @param userId - 用户的 ID。
  * @returns 包含用户可用促销活动的数组，每个活动对象包含 completed 和 available 字段。
  */
  async getUserAvailableList(userId: number): Promise<any[]> {
    // 获取所有活跃的促销活动，排除默认类型为 1 的活动
    const promotionList = await this.all({ isActive: true }, true, 1);

    // 获取用户已完成的促销活动列表
    const userCompleteList = await this.promotionComplete.findAll({ where: { userId } });

    // 获取用户已经接取的活动列表，状态为已认领
    const userTakeList = await this.promotionTake.findAll({ where: { userId, status: PromotionTakeStatus.Claimed } });

    // 使用 Map 存储用户已完成的促销活动，以便快速查找
    const userCompleteMap = new Map(userCompleteList.map(c => [c.promotionId, c]));

    // 使用 Map 存储用户已接取的促销活动，以便快速查找
    const userTakeMap = new Map(userTakeList.map(t => [t.promotionId, t.status]));

    // 过滤出用户可用的促销活动，并在每个活动对象中添加 completed、available 和 taked 字段
    return promotionList.map(promotion => {
      // 检查用户是否完成了该促销活动
      const complete = userCompleteMap.get(promotion.id);
      // 获取促销活动的数据
      const promotionData = promotion.toJSON ? promotion.toJSON() : promotion.dataValues;

      let taked;
      if (!promotion.needTake) {
        taked = null;
      } else {
        taked = userTakeMap.get(promotion.id) || 0;
      }

      return {
        ...promotionData,
        // 标记用户是否完成了该促销活动
        completed: !!complete,
        // 标记该促销活动是否对用户可用
        available: !complete || this.checkAvailable(promotion, complete),
        // 标记该促销活动的接取状态
        taked
      };
    });
  }

  /**
   * 接取促销任务
   * @param userId 用户ID
   * @param promotionId 促销活动ID
   * @returns 创建的促销接取记录
   */
  async takeTask(userId: number, promotionId: number): Promise<PromotionTake> {
    const promotion = await this.promotion.findByPk(promotionId);
    if (!promotion) {
      throw 'Promotion Not Found';
    }

    if (!promotion.isActive) {
      throw 'Promotion is not active';
    }

    // 计算过期时间
    let expireTime: Date | null = null;
    if (promotion.takeExpire) {
      expireTime = new Date();
      expireTime.setMinutes(expireTime.getMinutes() + promotion.takeExpire);
    }

    const promotionTake = await this.promotionTake.create({
      userId,
      promotionId,
      status: PromotionTakeStatus.Claimed,
      expireTime
    });

    return promotionTake;
  }

  async getUserShowAvailableList(userId: number): Promise<any[]> {
    // 获取所有活跃的促销活动
    const promotionList = await this.all({ isActive: true });

    // 获取用户已完成的促销活动列表
    const userCompleteList = await this.promotionComplete.findAll({ where: { userId } });

    // 使用 Map 存储用户已完成的促销活动，以便快速查找
    const userCompleteMap = new Map(userCompleteList.map(c => [c.promotionId, c]));

    // 先过滤掉默认活动
    const filteredPromotionList = promotionList.filter(promotion => promotion.defaultType != DefaultTypes.Default);

    // 在每个促销活动对象中增加 completed 和 available 字段
    return filteredPromotionList.map(promotion => {
      const complete = userCompleteMap.get(promotion.id);
      const promotionData = promotion.toJSON ? promotion.toJSON() : promotion.dataValues;

      return {
        ...promotionData,
        completed: !!complete,
        available: !complete || this.checkAvailable(promotion, complete)
      };
    });
  }

  async complete(userId: number, promotionId: number, remark: string = '') {
    const successPromotion = await this.sequelize.transaction(async (transaction) => {
      const promotion = await this.promotion.findByPk(promotionId, { transaction })
      if (!promotion || !promotion.isActive) {
        throw 'permission Not Found'
      }


      const [complete] = await this.promotionComplete.findOrCreate({
        where: { userId, promotionId },
        defaults: { times: 0 },
        transaction
      })

      if (promotion.maxTimes != -1 && promotion.defaultType != 2) {
        if (!this.checkAvailable(promotion, complete)) {
          throw 'The number of tasks has reached the upper limit'
        }
      }


      //查找糖果发放者
      const admin = await this.accountService.getAdminAccount()
      //检查或创建接受account
      // const toto = await this.accountService.getOrCreateAccount(promotion.to)
      let commissionId
      //只有奖金才创建发放||判断是否立即发放
      if (promotion.score > 0 && !promotion.needConfirm) {
        commissionId = await this.accountService.tradeRecharge(admin.userId, userId, {
          total: promotion.score,
          currencyId: promotion.currencyId,
          currency: promotion.currency,
          network: promotion.network,
        }, true)
      }

      await complete.increment('times', { transaction })
      await promotion.increment('count', { transaction })
      await this.promotionLog.create({
        userId, promotionId, commissionId, score: promotion.score, currencyId: promotion.currencyId,
        currency: promotion.currency, promotionType: promotion.type
      }, { transaction })
      // return promotion
      return { promotion, completeId: complete.id }
    })
    //需要把completeId传递到外部
    return successPromotion
  }

  //外部回调确认
  async comfirm(completeId: number) {
    //先获取complete
    const complete = await this.promotionComplete.findByPk(completeId)
    if (!complete) {
      throw 'complete Not Found'
    }

    const successPromotion = await this.sequelize.transaction(async (transaction) => {
      const promotion = await this.promotion.findByPk(complete.promotionId, { transaction })
      if (!promotion || !promotion.isActive) {
        throw 'permission Not Found'
      }




      if (promotion.maxTimes != -1 && promotion.defaultType != 2) {
        if (!this.checkAvailable(promotion, complete)) {
          throw 'The number of tasks has reached the upper limit'
        }
      }


      //查找糖果发放者
      const admin = await this.accountService.getAdminAccount()
      //检查或创建接受account
      // const toto = await this.accountService.getOrCreateAccount(promotion.to)
      let commissionId
      //只有奖金才创建发放
      if (promotion.score > 0) {
        commissionId = await this.accountService.tradeRecharge(admin.userId, complete.userId, {
          total: promotion.score,
          currencyId: promotion.currencyId,
          currency: promotion.currency,
          network: promotion.network,
        }, true)
      }

      await this.promotionLog.create({
        userId: complete.userId, promotionId: complete.promotionId, commissionId, score: promotion.score, currencyId: promotion.currencyId,
        currency: promotion.currency
      }, { transaction })
      return promotion
    })
    return successPromotion
  }

  checkAvailable(promotion: Promotion, userComplete: PromotionComplete) {
    const timeAv = promotion.maxTimes == -1 || (promotion.maxTimes > userComplete.times || promotion.type == DefaultTypes.Fixed)
    //1.先检查promotion是否可以刷新(或无需刷新)
    //2需要根据userComplete.updatedAt最后的更新时间，当前时间，以及promoition的刷新周期refreshCycle（分钟），判断是否已经刷新
    const dailyAv = !promotion.refreshable || (promotion.refreshable && (new Date().getTime() - userComplete.updatedAt.getTime()) / 1000 / 60 > (promotion.refreshCycle || 0))


    return timeAv && dailyAv

  }

  async page(payload: PromotionPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }
    if (publicOnly) {
      where.isActive = true
    }

    const result = await this.promotion.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize,
      order: [['id', 'DESC']]
    })

    return result
  }

  async completePage(payload: PromotionCompletePageQueryDTO) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.promotionComplete.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  async logPage(payload: PromotionLogPageQueryDTO) {
    const { pageNum, pageSize, ...query } = payload

    const where = { ...query }
    let content
    if (pageNum && pageSize) {
      content = {
        where,
        limit: pageSize,
        offset: (pageNum - 1) * pageSize
      }
    }
    else {
      content = {
        where
      }
    }

    const result = await this.promotionLog.findAndCountAll(content)

    return result
  }

  async takePage(payload: PromotionTakePageQueryDTO) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.promotionTake.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  /**
   * 检查用户是否能接取指定促销任务
   * @param userId 用户ID
   * @param promotionId 促销活动ID
   * @returns
   */
  async TakeTask(userId: number, promotionId: number): Promise<PromotionTake> {
    const promotion = await this.promotion.findByPk(promotionId);
    if (!promotion || !promotion.isActive) {
      throw new Error('Invalid promotion');
    }

    // 检查用户是否已经完成该任务且不能重复接取
    const userComplete = await this.promotionComplete.findOne({ where: { userId, promotionId } });
    if (userComplete && !this.checkAvailable(promotion, userComplete)) {
      throw new Error('The number of tasks has reached the upper limit');
    }

    //检查promotion的takeExpire是否存在，存在的话需要编写过期时间

    // 检查用户是否已经接取该任务且未完成
    const userTake = await this.promotionTake.create({
      userId,
      promotionId,
      takeTime: new Date(),
      expireTime: promotion.takeExpire ? new Date(new Date().getTime() + promotion.takeExpire * 60000) : null,
      status: PromotionTakeStatus.Claimed
    });
    return userTake;
  }



  async get(id: number) {
    return this.promotion.findByPk(id)
  }

  async all(payload: PromotionQueryDTO, publicOnly?: boolean, noDefaultType?: number) {
    const where: any = { ...payload };
    if (publicOnly) {
      where.isActive = true
    }
    if (noDefaultType !== undefined) {
      where.defaultType = { [Op.ne]: noDefaultType }
    }

    const now = new Date();

    const promotions = await this.promotion.findAll({ where });
    const query = promotions.filter(promotion => {
      const startTimeCheck = !promotion.startTime || promotion.startTime <= now;
      const endTimeCheck = !promotion.endTime || promotion.endTime >= now;
      return startTimeCheck && endTimeCheck;
    });
    return query;
  }

  async create(payload: Promotion) {
    await payload.save()
    await payload.reload()
    return payload
  }

  async update(id: number, payload: Promotion) {
    const model = await this.promotion.findByPk(id)
    if (!model) {
      throw 'permission Not Found'
    }

    model.setAttributes(payload.dataValues)

    const Promotion = await model.save()

    return Promotion
  }

  async remove(id: number) {
    const Promotion = await this.promotion.findByPk(id)

    if (!Promotion) {
      throw 'permission Not Found'
    }
    await Promotion.destroy()

    return Promotion
  }

  async batchRemove(ids: number[]) {
    return this.promotion.destroy({
      where: { id: { [Op.in]: ids } }
    })
  }

  // //计算用户总的佣金getTotalCommission
  // async getTotalCommission(userId: number) {
  //   const promotionLogList = await this.promotionLog.findAll({
  //     where: { userId }
  //   })
  //   const res = promotionLogList.reduce((total, item) => {
  //     return total + item.score
  //   }, 0)
  //   return res
  // }
  async getTotalCommission(userId: number, type: string) {
    //直接找到对应的account
    const account = await this.accountService.getUserByType(userId, type || "Salvo Points")
    return account.balance
  }


  async getPromotionComplete(userId: number, promotionId: number) {
    return await this.promotionComplete.findOne({
      where: {
        userId, promotionId
      }
    })
  }
}

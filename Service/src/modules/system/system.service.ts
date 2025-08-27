import { IDsDTO } from './../../models/query.model';


import { get } from 'lodash';
import { BotService } from '../bot/bot.service';
import { error } from '../../decorators/responser.decorator';
import { UserService } from '../user/user.service';
import { forwardRef, Inject, Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { System, SystemModelType, SystemType } from './system.model'
import { SystemChangeDTO, SystemDTO, SystemPageQueryDTO } from './system.dto'
import { Sequelize } from 'sequelize-typescript'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { User } from '../user/user.model';
import { TransferState, SystemState } from '@app/constants/biz.constant';
import { v4 as uuidv4 } from 'uuid'; // 假设已安装 uuid 库
import { Op } from 'sequelize'
import { AccountService } from '../account/account.service';
import { APP } from '@app/app.config';
import { SendMode, TonClient, WalletContractV5R1, internal } from "@ton/ton";
import { mnemonicNew, mnemonicToWalletKey } from "@ton/crypto";
import { getHttpEndpoint } from "@orbs-network/ton-access";

const logger = createLogger({ scope: 'SystemService', time: isDevEnv })

@Injectable()
export class SystemService {
  constructor(
    @Inject(forwardRef(() => AccountService))
    private readonly accountService: AccountService,
    private readonly sequelize: Sequelize,
    @InjectModel(System)
    private readonly system: SystemModelType,
    private readonly userService: UserService,
    private readonly botService: BotService

  ) { }

  async page(payload: SystemPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.system.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  async all(payload: SystemPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload;

    const where = { ...query };

    const result = await this.system.findAndCountAll({
      where,
    });

    // 如果有相同的 key，合并 value 为数组
    // const resultMap = new Map<string, { key: string; value: string[] }>();

    // result.rows.forEach((item) => {
    //   const key = item.key;
    //   const value = item.value; // 假设 value 是 string 类型

    //   if (resultMap.has(key)) {
    //     const existingItem = resultMap.get(key);
    //     if (existingItem) {
    //       existingItem.value.push(value);
    //     }
    //   } else {
    //     resultMap.set(key, {
    //       key,
    //       value: [value],
    //     });
    //   }
    // });

    // 将 Map 转换为数组返回
    // return Array.from(resultMap.values());
    return result;
  }

  //简单新增
  async create(payload: System) {
    await payload.save()
    const res = await payload.reload()
    return res
  }

  //findOne
  async findOneByWhere(where: any) {
    const findres = await this.system.findOne({
      where
    })
    return findres
  }

  //修改
  async update(payload: SystemDTO, id: number) {



    const model = await this.system.findByPk(id)
    if (!model) {
      throw 'permission Not Found'
    }

    model.setAttributes(payload.dataValues)

    const sys = await model.save()

    return sys
  }

  //删除
  async delete(id: any) {
    const res = await this.system.destroy({
      where: {
        id
      }
    })
    return res
  }

  async findOne(where: any) {
    const findres = await this.system.findOne({
      where
    })
    return findres
  }


  //根据systemId查询交易
  async getSystemBySystemId(systemId: string) {
    const system = await this.system.findOne({
      where: {
        systemId
      }
    })
    return system
  }

  async getNextLevel(level: number) {
    const nextLevel = await this.system.findOne({
      where: {
        level: level + 1
      }
    })
    return nextLevel
  }


}



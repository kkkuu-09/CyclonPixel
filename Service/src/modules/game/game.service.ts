import { newSignInDTO } from './../signin/signin.dto';
import { IDsDTO } from '../../models/query.model';


import { get } from 'lodash';
import { BotService } from '../bot/bot.service';
import { error } from '../../decorators/responser.decorator';
import { UserService } from '../user/user.service';
import { forwardRef, Inject, Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Game, GameModelType, GameType } from './game.model'
import { GameChangeDTO, GameDTO, GamePageQueryDTO } from './game.dto'
import { Sequelize } from 'sequelize-typescript'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { User } from '../user/user.model';
import { TransferState, GameState } from '@app/constants/biz.constant';
import { v4 as uuidv4 } from 'uuid'; // 假设已安装 uuid 库
import { Op } from 'sequelize'
import { AccountService } from '../account/account.service';
import { APP } from '@app/app.config';
import { SendMode, TonClient, WalletContractV5R1, internal } from "@ton/ton";
import { mnemonicNew, mnemonicToWalletKey } from "@ton/crypto";
import { getHttpEndpoint } from "@orbs-network/ton-access";
import { GameLabel, GameLabelModelType } from './game_label.model';

const logger = createLogger({ scope: 'GameService', time: isDevEnv })

@Injectable()
export class GameService {
  constructor(
    @Inject(forwardRef(() => AccountService))
    private readonly accountService: AccountService,
    private readonly sequelize: Sequelize,
    @InjectModel(Game)
    private readonly Game: GameModelType,
    @InjectModel(GameLabel)
    private readonly GameLabel: GameLabelModelType,

  ) { }

  async page(payload: GamePageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }

    const result = await this.Game.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  async all(payload: GamePageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload;

    const where = { ...query };

    const result = await this.Game.findAndCountAll({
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
  async create(payload: GameDTO) {
    //提取Game实体的所有属性类型
    // 由于 GameDTO 继承自 Game，我们可以直接使用 GameDTO 的数据创建新的 Game 实例
    // 由于类型不匹配问题，将 GameDTO 转换为普通对象
    const payloadObject = { ...payload };
    const newgame = new Game();
    newgame.setAttributes(payloadObject.dataValues);
    const savedgame = await newgame.save(); // 保存新对象到数据库
    const tagIds = payload.tagId.split(','); // 假设 tagId 是一个逗号分隔的字符串，例如 "1,2,3"
    // 遍历每个标签 ID，创建对应的 GameLabel 实例并保存到数据库
    for (const tagId of tagIds) {
      const newGameLabel = new this.GameLabel({ gameId: savedgame.id, tagId }); // 假设 GameLabel 有一个名为 gameId 的外键字段
      //找到gameId，tagId对应的标签的最大的 display_order 字段值，然后将新的 display_order 字段值设置为该值加 1。如果没有找到对应的标签，则将新的 display_order 字段值设置为 1。
      const maxDisplayOrder = await this.GameLabel.findOne({
        where: { tagId },
        attributes: [
          [Sequelize.fn('MAX', Sequelize.col('displayOrder')), 'maxDisplayOrder']
        ]
      })
      newGameLabel.displayOrder = (maxDisplayOrder?.dataValues.maxDisplayOrder || 0) + 1; // 假设 GameLabel 有一个名为 display_order 的字段
      await newGameLabel.save(); // 保存新对象到数据库
    }
    return savedgame;
  }

  //findOne
  async findOneByWhere(where: any) {
    const findres = await this.Game.findOne({
      where
    })
    return findres
  }

  //修改
  async update(payload: GameDTO, id: number) {



    const model = await this.Game.findByPk(id)
    if (!model) {
      throw 'permission Not Found'
    }

    model.setAttributes(payload.dataValues)

    const sys = await model.save()

    return sys
  }

  //删除
  async delete(id: any) {
    const res = await this.Game.destroy({
      where: {
        id
      }
    })
    return res
  }

  async findOne(where: any) {
    const findres = await this.Game.findOne({
      where
    })
    return findres
  }


  //根据GameId查询交易
  async getGameByGameId(GameId: string) {
    const Game = await this.Game.findOne({
      where: {
        GameId
      }
    })
    return Game
  }


}



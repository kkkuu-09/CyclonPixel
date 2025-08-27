import { newSignInDTO } from '../signin/signin.dto';
import { IDsDTO } from '../../models/query.model';
import { get } from 'lodash';
import { error } from '../../decorators/responser.decorator';
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Label, LabelModelType } from './label.model';
import { Sequelize } from 'sequelize-typescript';
import { createLogger } from '@app/utils/logger';
import { isDevEnv } from '@app/app.environment';
import { v4 as uuidv4 } from 'uuid'; // 假设已安装 uuid 库
import { Op } from 'sequelize';
import { QueryTypes } from 'sequelize';
import { LabelState } from '@app/constants/biz.constant';
import { GroupSearchGameByLabelQueryDTO, LabelDTO, LabelPageQueryDTO, modifyGameLabelDto, newLabelDTO } from './label.dto';
import { GameLabel, GameLabelModelType } from '../game/game_label.model';

const logger = createLogger({ scope: 'LabelService', time: isDevEnv });

@Injectable()
export class LabelService {
  constructor(
    private readonly sequelize: Sequelize,
    @InjectModel(Label)
    private readonly Label: LabelModelType,
    @InjectModel(GameLabel)
    private readonly GameLabel: GameLabelModelType,
  ) { }

  // 分页查询
  async page(payload: LabelPageQueryDTO) {
    const { pageNum = 1, pageSize = 10, ...query } = payload;
    const where = { ...query };

    const result = await this.Label.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    });

    return result;
  }

  async all(payload: LabelPageQueryDTO) {
    const { ...query } = payload;
    const where = { ...query };

    const result = await this.Label.findAndCountAll({
      where
    });

    return result;
  }

  // 简单新增
  async create(payload: newLabelDTO) {
    const newLabel = new Label();
    newLabel.setAttributes(payload.dataValues)
    return await newLabel.save();
  }

  // 根据条件查找单个记录
  async findOne(where: any) {
    return await this.Label.findOne({ where });
  }

  // 修改
  async update(payload: LabelDTO, id: number) {
    const model = await this.Label.findByPk(id);
    if (!model) {
      throw 'permission Not Found';
    }

    model.setAttributes(payload.dataValues);
    return await model.save();
  }

  // 删除
  async delete(id: any) {
    return await this.Label.destroy({ where: { id } });
  }

  // 分页检索所有有效标签
  async pageAllValidLabels(payload: { pageNum?: number, pageSize?: number }) {
    const { pageNum = 1, pageSize = 10 } = payload;
    const result = await this.Label.findAndCountAll({
      where: {
        is_display_on_home: true,
        state: LabelState.Enable
      },
      order: [['home_sort_order', 'ASC']],
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    });
    return result;
  }

  // 分组检索标签对应的游戏
  async groupSearchGameByLabel(payload: GroupSearchGameByLabelQueryDTO) {
    const { pageNum = 1, pageSize = 10, labelId } = payload;
    let whereClause = `t.isShow = true AND t.state = 1`;
    const replacements: { limit: number; offset: number; labelId?: number } = {
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    };

    // 如果传入了 labelId，则添加到查询条件中
    if (labelId) {
      whereClause += ` AND t.id = :labelId`;
      replacements.labelId = labelId;
    }

    const result = await this.sequelize.query(
      `SELECT
      t.id AS LabelId,
      t.LabelName,
      g.id AS gameId,
      g.gameName,
      g.icon,
      g.link,
      g.type,
      g.description,
      gt.displayOrder,
      gt.id As gameLabelId
    FROM
        Labels t
    JOIN
        GameLabels gt ON t.id = gt.tagId
    JOIN
        Games g ON gt.gameId = g.id
    WHERE
        ${whereClause}
    ORDER BY
        t.sort,
        gt.displayOrder
    LIMIT :limit
    OFFSET :offset
    `,
      {
        replacements,
        // 从 sequelize 模块中导入 QueryTypes
        type: QueryTypes.SELECT
      }
    );
    return result;
  }



  /**
   * 根据传入的 modifyGameLabelDto 修改游戏标签
   * @param updateDto - 包含修改信息的数据传输对象
   */
  async modifyGameLabel(updateDto: modifyGameLabelDto) {
    // 这里需要根据实际业务逻辑实现修改游戏标签的功能
    // 示例：假设根据标签 ID 修改标签信息
    const { gameLabelId, ...updateData } = updateDto;
    const [affectedCount] = await this.GameLabel.update(updateData, {
      where: { id: gameLabelId }
    });

    if (affectedCount === 0) {
      throw new Error('未找到对应的标签，修改失败');
    }

    return { message: '游戏标签修改成功' };
  }

}



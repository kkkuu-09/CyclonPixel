import { Default } from 'sequelize-typescript';
import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Dictionary, DictionaryModelType, DictionaryType, DictType } from './dictionary.model'
import { DictionaryDTO, DictionaryPageQueryDTO, DictionaryQueryDTO } from './dictionary.dto'
import { compare } from 'bcryptjs'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import axios from 'axios'
import { constant } from 'lodash'

const logger = createLogger({ scope: 'DictionaryService', time: isDevEnv })

@Injectable()
export class DictionaryService {
  constructor(
    @InjectModel(Dictionary)
    private readonly dictionary: DictionaryModelType
  ) { }

  async page(payload: DictionaryPageQueryDTO) {
    const { pageNum = 1, pageSize = 10, sort, ...query } = payload
    const where = { ...query }

    const result = await this.dictionary.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }


  async get(id: number) {
    const res = await this.dictionary.findByPk(id)
    if (!res) {
      return null
    }

    switch (res.type) {
      case DictType.JSON:

        return {
          ...res.toJSON(),
          value: JSON.parse(res.value)
        }

      default:
        return res
    }



  }

  async getValueByKey(key: string, relevanceId?: number) {
    const where = relevanceId ? {
      key,
      relevanceId
    } : {
      key
    }

    const dict = await this.dictionary.findOne({
      where: where
    })
    if (!dict) {
      return null
    }

    switch (dict.type) {
      case DictType.JSON:
        return JSON.parse(dict.value)
      default:
        return dict.value
    }

  }

  async all(payload: DictionaryPageQueryDTO) {
    const { pageNum = 1, pageSize = 10, sort, ...where } = payload
    //根据sort 排序
    const res = await this.dictionary.findAll({
      where,
      limit: pageSize,
      order: [['sort', 'DESC']],
      offset: (pageNum - 1) * pageSize
    })
    //如果type为2，则返回JSON对象
    return res.map(item => {
      if (item.type === DictType.JSON) {
        return {
          ...item.toJSON(),
          value: JSON.parse(item.value)
        }
      }
      return item
    })
  }



  async create(payload: Dictionary) {
    //检查是否设置了default,同一时间同一个key只能有一个default生效
    //先查询是否有default
    if (payload.default) {
      const defaultDict = await this.dictionary.findOne({
        where: {
          key: payload.key,
          default: true
        }
      })
      if (defaultDict) {
        defaultDict.default = false
        await defaultDict.save()
      }
    }

    return payload.save()
  }

  async update(id: number, payload: DictionaryDTO) {
    const model = await this.dictionary.findByPk(id)
    if (!model) {
      throw 'data Not Found'
    }

    model.setAttributes(payload)
    //检查是否设置了default,同一时间同一个key只能有一个default生效
    //先查询是否有default
    if (payload.default) {
      const defaultDict = await this.dictionary.findOne({
        where: {
          key: payload.key,
          default: true
        }
      })
      if (defaultDict) {
        defaultDict.default = false
        await defaultDict.save()
      }
    }

    const dictionary = await model.save()

    return dictionary
  }

  async remove(id: number) {
    const dictionary = await this.dictionary.findByPk(id)

    if (!dictionary) {
      throw 'data Not Found'
    }
    await dictionary.destroy()

    return dictionary
  }

  async batchRemove(ids: number[]) {
    return this.dictionary.destroy({
      where: { id: { [Op.in]: ids } }
    })
  }

  //定期更新现价的
  async updatePrice() {
    const list = await this.dictionary.findAll({
      where: {
        key: "TOKEN"
      }
    })

    for (const item of list) {
      //如果TradingPair为""直接跳过

      //调用这个接口 https://api.huobi.pro/market/detail/merged?symbol={{TradingPair}}
      const { key, value } = item
      const jsonvalue = JSON.parse(value)
      const TradingPair = jsonvalue.TradingPair
      if (TradingPair != "") {
        const url = `https://api.huobi.pro/market/detail/merged?symbol=${TradingPair}`
        const { data } = (await axios.get(url));

        //根据返回的结果
        const { tick } = data
        //修改jsonvalue.price为tick.close
        jsonvalue.price = tick.close
        await item.update({
          value: JSON.stringify(jsonvalue)
        })
      }
    }
    return true
  }

  //查询key为TOKEN,且default为true
  async getDefaultToken() {
    const tokenres = this.dictionary.findOne({
      where: {
        key: "TOKEN",
        default: true
      }
    })
    return tokenres
  }
}

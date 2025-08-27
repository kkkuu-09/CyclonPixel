import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { Sequelize } from 'sequelize-typescript'
import { AccountService } from '../account/account.service'
import { Lnurl, LnurlModelType } from './lnurl.model'
import { LnurlPageQueryDTO, LnurlQueryDTO } from './lnurl.dto'
import { APP } from '@app/app.config'
import axios from 'axios'
import { logger } from '../lng/ln/logger'
const opennode = require('opennode');
@Injectable()
export class LnurlService {
  constructor(
    @InjectModel(Lnurl)
    private readonly lnurl: LnurlModelType,
    private readonly accountService: AccountService,
    private readonly sequelize: Sequelize,


  ) { }

  async getUserAvailableList(userId: number) {
    const lnurlList = await this.all({ isActive: true })

    return lnurlList.filter((i) => {

      return false
    })
  }

  async complete(userId: number, lnurlId: number, remark: string = '') {
    await this.sequelize.transaction(async (transaction) => {
      const lnurl = await this.lnurl.findByPk(lnurlId, { transaction })
      if (!lnurl || !lnurl.isActive) {
        throw 'permission Not Found'
      }


    })
  }



  async page(payload: LnurlPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, ...query } = payload

    const where = { ...query }


    const result = await this.lnurl.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  async get(id: number) {
    return this.lnurl.findByPk(id)
  }

  async all(payload: LnurlQueryDTO, publicOnly?: boolean) {
    const where = { ...payload }

    return this.lnurl.findAll({ where })
  }

  async create(payload: Lnurl) {
    await payload.save()
    await payload.reload()
    return payload
  }

  async update(id: number, payload: Lnurl) {
    const model = await this.lnurl.findByPk(id)
    if (!model) {
      throw 'permission Not Found'
    }

    model.setAttributes(payload.dataValues)

    const Lnurl = await model.save()

    return Lnurl
  }

  async remove(id: number) {
    const Lnurl = await this.lnurl.findByPk(id)

    if (!Lnurl) {
      throw 'permission Not Found'
    }
    await Lnurl.destroy()

    return Lnurl
  }

  async batchRemove(ids: number[]) {
    return this.lnurl.destroy({
      where: { id: { [Op.in]: ids } }
    })
  }

  async getLnurl(user) {
    //检查account表是否已经绑定
    //如果没有绑定，抛出错误
    const account = await this.accountService.checkUser(user)
    const domain = APP.DOMAIN
    const res = {
      "allowsNostr": false,
      "callback": `https://${domain}/_payreq/lightning/${account.address}}`,//获取支付发票
      "commentAllowed": 255,
      "minSendable": 1000,
      "maxSendable": 10000000000,
      "tag": "payRequest",
      "metadata": `[[\"text/plain\",\"Pay to Wallet of Uxuy user: ${user}\"],[\"text/identifier\",\"${user}@${domain}\"]]`
    }
    return res;

  }


  async resolvLightningAddress(address, amountMsat) {
    const [user, domain] = address.split('@');
    const lnAddressQuery = `https://${domain}/.well-known/lnurlp/${user}`;

    const lnAddressRes = (await axios.get(lnAddressQuery)).data;

    if (lnAddressRes.tag !== 'payRequest') {
      logger.info('lnAddress invalid response');
      return false;
    }

    if (
      (lnAddressRes.minSendable > amountMsat) ||
      (lnAddressRes.maxSendable < amountMsat)
    ) {
      logger.info('lnAddress invalid amount');
      return false;
    }

    //请求发票
    const res = (
      await axios.get(`${lnAddressRes.callback}${'?'}amount=${amountMsat}`)
    ).data;

    return res;
  };

  async existLightningAddress(address) {
    const [user, domain] = address.split('@');
    const lnAddressQuery = `https://${domain}/.well-known/lnurlp/${user}`;

    try {
      const lnAddressRes = await axios.get(lnAddressQuery, { timeout: 3000 });
      if (lnAddressRes.data.tag !== 'payRequest') {
        logger.info('Invalid response from LNURL');
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  };



}

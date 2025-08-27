import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { Sequelize } from 'sequelize-typescript'
import { AccountService } from '../account/account.service'
import { Lng, LngModelType } from './lng.model'
import { LngPageQueryDTO, LngQueryDTO } from './lng.dto'
import getInfo from './ln/info'
import { Wallet } from './ln/wallet'
import { AddressList } from './ln/address'
import { HoldInvoice } from './ln/invoice'

const logger = createLogger({ scope: 'LngService', time: isDevEnv })

@Injectable()
export class LngService {
    constructor(
        @InjectModel(Lng)
        private readonly lng: LngModelType,

        private readonly sequelize: Sequelize,
        private readonly wallet: Wallet,
        private readonly holdInvoice: HoldInvoice,
        private readonly addresss: AddressList

    ) { }

    async getUserAvailableList(userId: number) {
        const lngList = await this.all({ isActive: true })

        return lngList.filter((i) => {

            return false
        })
    }

    async complete(userId: number, lngId: number, remark: string = '') {
        await this.sequelize.transaction(async (transaction) => {
            const lng = await this.lng.findByPk(lngId, { transaction })
            if (!lng || !lng.isActive) {
                throw 'permission Not Found'
            }


        })
    }



    async page(payload: LngPageQueryDTO, publicOnly?: boolean) {
        const { pageNum = 1, pageSize = 10, ...query } = payload

        const where = { ...query }


        const result = await this.lng.findAndCountAll({
            where,
            limit: pageSize,
            offset: (pageNum - 1) * pageSize
        })

        return result
    }

    async get(id: number) {
        return this.lng.findByPk(id)
    }

    async all(payload: LngQueryDTO, publicOnly?: boolean) {
        const where = { ...payload }

        return this.lng.findAll({ where })
    }

    async create(payload: Lng) {
        await payload.save()
        await payload.reload()
        return payload
    }

    async update(id: number, payload: Lng) {
        const model = await this.lng.findByPk(id)
        if (!model) {
            throw 'permission Not Found'
        }

        model.setAttributes(payload.dataValues)

        const Lng = await model.save()

        return Lng
    }

    async remove(id: number) {
        const Lng = await this.lng.findByPk(id)

        if (!Lng) {
            throw 'permission Not Found'
        }
        await Lng.destroy()

        return Lng
    }

    async batchRemove(ids: number[]) {
        return this.lng.destroy({
            where: { id: { [Op.in]: ids } }
        })
    }

    async getinfo() {

        return await getInfo()
    }

    //创建钱包
    async createWallet() {
        // const account = await this.accountService.get(userId)
        // if (!account) {
        //   throw 'user Not Found'
        // }

        const wlt = await this.wallet.genWallect()

        return wlt
    }

    //获取钱包信息
    async getWalletInfo() {


        const edwallet = await this.wallet.getPocketInfo()
        return edwallet
    }

    //获取钱包状态
    async getWalletStatus() {
        const status = await this.wallet.getPocketStatus()
        return status
    }

    //创建一个地址
    async createAddress() {

        const address = await this.addresss.genAddress()

        return address
    }

    //获取地址列表
    async getAddressList() {

        const addressList = await this.addresss.getAddressList()

        return addressList
    }

    //获取余额
    async getBalance() {

        const balance = await this.addresss.getBalance()

        return balance
    }

    //创建发票
    async createInvoice(description: string, amount: number) {

        const invoice = await this.holdInvoice.crateInvoice(description, amount)

        return invoice
    }

    //创建空头发票
    async createHoldInvoice() {

        const invoice = await this.holdInvoice.crateEmptyInvoice()

        return invoice
    }

    async createInvoiceByApi(payload) {
        const invoice = await this.holdInvoice.getInvoiceByApi(payload)
        return invoice
    }
}

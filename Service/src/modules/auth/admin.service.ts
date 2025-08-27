import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { Admin, AdminModelType, AdminType } from './admin.model'
import { AdminDTO, AdminPageQueryDTO, AdminQueryDTO } from './admin.dto'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'
import { AuthService } from './auth.service'
import { decodeBase64 } from '@app/transformers/codec.transformer'

const logger = createLogger({ scope: 'AdminService', time: isDevEnv })

@Injectable()
export class AdminService {
    constructor(
        @InjectModel(Admin)
        private readonly admin: AdminModelType,
        private readonly authService: AuthService
    ) { }

    async page(payload: AdminPageQueryDTO, publicOnly?: boolean) {
        const { pageNum = 1, pageSize = 10, sort, ...query } = payload

        const where = { ...query }
        if (publicOnly) {
            where.isActive = true
        }

        const result = await this.admin.findAndCountAll({
            where,
            limit: pageSize,
            offset: (pageNum - 1) * pageSize
        })

        return result
    }

    async all(payload: AdminQueryDTO, publicOnly?: boolean) {
        const where = { ...payload }
        if (publicOnly) {
            where.isActive = true
        }
        return this.admin.findAll({ where })
    }

    async create(payload: AdminType) {

        //先检查是否已经注册

        const encodePassword = await this.authService.encodePassword(decodeBase64(payload.password as string))

        const [user, created] = await this.admin.findOrCreate({
            where: { username: payload.username },
            defaults: { ...payload, password: encodePassword }
        })


        if (!created) {
            throw '用户名已占用'
        }

        return user
    }

    async update(id: number, payload: Admin) {
        const model = await this.admin.findByPk(id)
        if (!model) {
            throw 'user Not Found'
        }

        if (payload.password) {
            payload.password = await this.authService.encodePassword(payload.password)
        }

        model.setAttributes(payload.dataValues)

        const Admin = await model.save()

        return Admin
    }

    async get(id: number) {
        const role = await this.admin.findByPk(id)
        if (!role) {
            throw 'user Not Found'
        }
        return role
    }

    async remove(id: number) {
        const Admin = await this.admin.findByPk(id)

        if (!Admin) {
            throw 'user Not Found'
        }
        await Admin.destroy()

        return Admin
    }

    async batchRemove(ids: number[]) {
        return this.admin.destroy({
            where: { id: { [Op.in]: ids } }
        })
    }
}

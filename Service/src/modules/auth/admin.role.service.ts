import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { AdminRole, AdminRoleModelType, AdminRoleType } from './admin.role.model'
import { AdminRoleDTO, AdminRolePageQueryDTO, AdminRoleQueryDTO } from './admin.role.dto'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'

const logger = createLogger({ scope: 'AdminRoleService', time: isDevEnv })

@Injectable()
export class AdminRoleService {
    constructor(
        @InjectModel(AdminRole)
        private readonly adminRole: AdminRoleModelType
    ) { }

    async page(payload: AdminRolePageQueryDTO, publicOnly?: boolean) {
        const { pageNum = 1, pageSize = 10, sort, ...query } = payload

        const where = { ...query }
        if (publicOnly) {
            where.isActive = true
        }

        const result = await this.adminRole.findAndCountAll({
            where,
            limit: pageSize,
            offset: (pageNum - 1) * pageSize
        })

        return result
    }

    async all(payload: AdminRoleQueryDTO, publicOnly?: boolean) {
        const where = { ...payload }
        if (publicOnly) {
            where.isActive = true
        }
        return this.adminRole.findAll({ where })
    }

    async create(payload: AdminRole) {
        await payload.save()
        await payload.reload()
        return payload
    }

    async update(id: number, payload: AdminRole) {
        const model = await this.adminRole.findByPk(id)
        if (!model) {
            throw 'user Not Found'
        }

        model.setAttributes(payload.dataValues)

        const AdminRole = await model.save()

        return AdminRole
    }

    async get(id: number) {
        const role = await this.adminRole.findByPk(id)
        if (!role) {
            throw 'role Not Found'
        }
        return role
    }

    async remove(id: number) {
        const AdminRole = await this.adminRole.findByPk(id)

        if (!AdminRole) {
            throw 'role Not Found'
        }
        await AdminRole.destroy()

        return AdminRole
    }

    async batchRemove(ids: number[]) {
        return this.adminRole.destroy({
            where: { id: { [Op.in]: ids } }
        })
    }
}

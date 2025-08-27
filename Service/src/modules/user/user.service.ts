import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { User, UserModelType, UserType } from './user.model'
import { UserDTO, UserPageQueryDTO, UserQueryDTO } from './user.dto'
import { compare } from 'bcryptjs'
import { Op } from 'sequelize'
import { createLogger } from '@app/utils/logger'
import { isDevEnv } from '@app/app.environment'

const logger = createLogger({ scope: 'UserService', time: isDevEnv })

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private readonly user: UserModelType
  ) { }

  async page(payload: UserPageQueryDTO, publicOnly?: boolean) {
    const { pageNum = 1, pageSize = 10, sort, ...query } = payload
    const where = { ...query }
    if (!publicOnly) {
      where.isActive = true
      // where.isActive = true
    }

    const result = await this.user.findAndCountAll({
      where,
      limit: pageSize,
      offset: (pageNum - 1) * pageSize
    })

    return result
  }

  async get(id: number) {
    return this.user.findByPk(id)
  }

  async getInviteTree(id: number) {
    const user = await this.get(id)
    if (!user) {
      throw '用户不存在'
    }
    let root = {
      ...user.dataValues,
      children: []
    }

    delete root.password
    delete root.paymentPwd

    const pendingList = [root]

    while (pendingList.length) {
      const parent = pendingList.pop()
      const children = await this.getInviteChildren(parent.id)
      parent.children = children
      pendingList.push(...children)
    }

    if (root.inviterId) {
      const parent = await this.get(root.inviterId)
      root = {
        ...parent?.dataValues,
        children: [root]
      }
    }

    return root
  }

  async getInviteChildren(id: number) {
    let list = await this.user.findAll({ where: { inviterId: id } })
    list = list.map(i => i.dataValues)
    return list.map(({ password, paymentPwd, ...clearData }) => ({ ...clearData, children: [] }))
  }

  async getByUsername(username: string) {
    return this.user.findOne({ where: { username } })
  }

  async all(payload: UserQueryDTO, publicOnly?: boolean) {
    const where = { ...payload }
    if (publicOnly) {
      where.isActive = true
    }
    return this.user.findAll({ where })
  }

  async create(payload: UserType) {

    //先检查是否已经注册

    const [user, created] = await this.user.findOrCreate({
      where: { username: payload.username },
      defaults: payload
    })

    if (!created) {
      throw '用户名已占用'
    }

    return user
  }

  async findOrCreateByOpenId(payload: UserType) {
    const { username, openid } = payload
    if (payload.username) {
      const user = await this.user.findOne({ where: { username } })
      if (user) {
        await this.user.update({ openid: '' }, { where: { openid } })
        user.setAttributes(payload)
        return user.save()
      }
    } else {
      payload.username = payload.cyclonId || ''
    }

    const [user, created] = await this.user.findOrCreate({ where: { openid }, defaults: payload })

    return user
  }

  async getByOpenid(openid: string) {
    const user = await this.user.findOne({ where: { openid } })
    if (!user) {
      throw 'user Not Found'
    }
    return user
  }

  async getInviterByOpenid(openid: string) {
    const user = await this.user.findOne({ where: { openid } })
    if (!user) {
      throw 'Inviter Not Found'
    }
    return user
  }

  async checkByOpenid(openid: string) {
    const user = await this.user.findOne({ where: { openid } })
    if (!user) {
      return null;
    }
    return user
  }

  async setPayemntPwdByOpenid(openid: string, paymentPwd: string, oldPaymentPwd?: string) {
    const user = await this.getByOpenid(openid)

    if (user.paymentPwd) {
      if (!oldPaymentPwd) {
        throw '请输入旧密码'
      }
      const isCorrect = await this.checkPaymentPwd(user, oldPaymentPwd)
      if (!isCorrect) {
        throw '密码错误'
      }
    }

    user.paymentPwd = paymentPwd
    user.setDataValue('hasPaymentPwd', true)
    await user.save()

    return
  }

  async checkPassword(user: User, password: string) {
    return compare(password, user.password as string)
  }

  async checkPasswordByUsername(username: string, password: string) {
    const user = await this.user.findOne({ where: { username, isActive: true } })
    if (!user) {
      throw 'user Not Found'
    }
    const flag = await this.checkPassword(user, password)
    if (flag) {
      return user
    }
    return false
  }

  async checkPaymentPwd(user: User, password: string) {
    if (!user.paymentPwd) {
      return true
    }
    return compare(password, user.paymentPwd)
  }

  async checkPaymentPwdByOpenid(openid: string, paymentPwd: string) {
    const user = await this.user.findOne({ where: { openid, isActive: true } })
    if (!user) {
      throw 'user Not Found'
    }
    const flag = await this.checkPaymentPwd(user, paymentPwd)
    if (flag) {
      return user
    }
    return false
  }

  async checkPasswordByUserId(userId: number, password: string) {
    const user = await this.user.findOne({ where: { id: userId, isActive: true } })
    if (!user) {
      throw 'user Not Found'
    }
    return await this.checkPassword(user, password)
  }

  async update(id: number, payload: UserType) {
    const model = await this.user.findByPk(id)
    if (!model) {
      throw 'user Not Found'
    }

    if (payload.username) {
      const list = await this.user.findAll({ where: { username: payload.username } })
      const isSameUsername = list.find((i) => i.id !== id)

      if (isSameUsername) {
        throw '用户名已存在'
      }
    }

    const { ...updatePayload } = payload

    model.setAttributes(updatePayload)

    const user = await model.save()

    return user
  }

  async remove(id: number) {
    const user = await this.user.findByPk(id)

    if (!user) {
      throw 'user Not Found'
    }
    await user.destroy()

    return user
  }

  async batchRemove(ids: number[]) {
    return this.user.destroy({
      where: { id: { [Op.in]: ids } }
    })
  }

  //addExperience
  async addExperience(userId: number, experience: number) {
    const user = await this.user.findByPk(userId)
    if (!user) {
      throw 'user Not Found'
    }

    user.experience += experience
    await user.save()
    return user
  }

  //upgradeLevel
  async upgradeLevel(userId: number) {
    const user = await this.user.findByPk(userId)
    if (!user) {
      throw 'user Not Found'
    }

    user.level += 1
    await user.save()
    return user
  }

  //绑定邀请人
  async bindInviter(userId: number, inviterId: number) {
    const user = await this.user.findByPk(userId)
    if (!user) {
      throw 'user Not Found'
    }

    const inviter = await this.user.findByPk(inviterId)
    if (!inviter) {
      throw 'inviter Not Found'
    }

    user.inviterId = inviterId
    await user.save()
    return inviterId
  }
}

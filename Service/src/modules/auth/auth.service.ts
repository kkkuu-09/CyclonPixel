/**
 * @file Auth service
 * @module module/auth/service
 */

import _isEqual from 'lodash/isEqual'
import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UNDEFINED } from '@app/constants/value.constant'
import { decodeBase64, decodeMD5 } from '@app/transformers/codec.transformer'
import { TokenResult } from './auth.interface'
import { Admin, ADMIN_SP_ROLE_ID, AdminModelType, AdminType, DEFAULT_ADMIN_PROFILE } from './admin.model'
import { AdminProfileDTO, AdminUpdateDTO } from './auth.dto'
import * as APP_CONFIG from '@app/app.config'
import { InjectModel } from '@nestjs/sequelize'
import { compare, hash } from 'bcryptjs'
import { UserService } from '../user/user.service'
import { UserTokenDetail } from '@app/guards/user-only.guard'
import { AdminRoleService } from './admin.role.service'
import { AdminTokenDetail } from '@app/guards/admin-only.guard'

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly roleService: AdminRoleService,
    @InjectModel(Admin) private readonly admin: AdminModelType
  ) {
    this.initAdminIfy()
  }

  async initAdminIfy() {
    const defaultPassword = await this.encodePassword(APP_CONFIG.AUTH.defaultPassword)
    this.admin.findOrCreate({
      where: { username: DEFAULT_ADMIN_PROFILE.username },
      defaults: { ...DEFAULT_ADMIN_PROFILE, password: defaultPassword }
    })
  }

  private async getExistedPassword(username: string): Promise<string> {
    const auth = await this.admin.findOne({ where: { username } })
    let { password = '' } = auth || {}
    if (!password) {
      password = await this.encodePassword(APP_CONFIG.AUTH.defaultPassword)
    }
    return password
  }

  async encodePassword(pwd: string) {
    return hash(pwd, 4)
  }

  public validateAuthData(payload: any): Promise<any> {
    return payload
    // const isVerified = _isEqual(payload.data, APP_CONFIG.AUTH.data)
    // return isVerified ? payload.data : null
  }

  public async createToken(username: string): Promise<TokenResult> {
    const user = await this.admin.findOne({ where: { username } })
    if (!user) {
      throw '用户不合法'
    }

    const { roleId, id } = user
    return {
      user,
      access_token: this.jwtService.sign({ data: { id, username, roleId } as AdminTokenDetail }),
      expires_in: APP_CONFIG.AUTH.expiresIn as number
    }
  }

  public async createUserTokenByOpenid(openid: string): Promise<TokenResult> {
    const user = await this.userService.getByOpenid(openid)

    return {
      user,
      access_token: this.jwtService.sign({ data: { openid: user.openid, type: 'user' } as UserTokenDetail }),
      expires_in: APP_CONFIG.AUTH.expiresIn as number
    }
  }

  public async adminLogin(username: string, password: string): Promise<TokenResult> {
    const existedPassword = await this.getExistedPassword(username)

    const isPass = await compare(decodeBase64(password), existedPassword)

    if (isPass) {
      return this.createToken(username)
    } else {
      throw 'Password incorrect'
    }
  }

  public async getAdminProfile(username: string): Promise<AdminProfileDTO> {
    const admin = await this.admin.findOne({ where: { username } })
    if (!admin) {
      throw '账户密码错误'
    }

    const adminProfile = {
      ...admin.dataValues,
      permissions: ''
    }
    if (adminProfile?.roleId === ADMIN_SP_ROLE_ID.ADMIN) {
      adminProfile.permissions = '*'
    } else {
      const role = await this.roleService.get(admin.roleId)
      adminProfile.permissions = role.permissions
    }

    delete adminProfile.password

    return adminProfile || DEFAULT_ADMIN_PROFILE
  }

  public async putAdminProfile(adminProfile: AdminUpdateDTO): Promise<AdminType> {
    const { password, username, new_password, ...restData } = adminProfile
    const targetPayload: AdminType = { ...restData.dataValues }

    // verify password
    if (password || new_password) {
      if (!password || !new_password) {
        throw 'Incomplete passwords'
      }
      if (password === new_password) {
        throw 'Old password and new password cannot be the same'
      }

      // update password
      const existedPassword = await this.getExistedPassword(username)
      const isPass = await compare(password, existedPassword)
      if (isPass) {
        throw 'Old password incorrect'
      } else {
        targetPayload.password = await this.encodePassword(decodeBase64(new_password))
      }
    }

    // save
    let existedAuth = await this.admin.findOne({ where: { username } })
    if (existedAuth) {
      await Object.assign(existedAuth, targetPayload).save()
    } else {
      existedAuth = await this.admin.create(targetPayload)
    }

    return existedAuth
  }
}

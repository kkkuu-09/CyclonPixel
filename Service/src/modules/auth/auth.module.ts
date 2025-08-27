/**
 * @file Auth module
 * @module module/auth/module
 * @author Antorny <https://github.com/surmon-china>
 */

import type jwt from 'jsonwebtoken'
import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { JwtStrategy } from './jwt.strategy'
import * as APP_CONFIG from '@app/app.config'
import { SequelizeModule } from '@nestjs/sequelize'
import { Admin } from './admin.model'
import { AdminRole } from './admin.role.model'
import { AdminRoleController } from './admin.role.controller'
import { AdminRoleService } from './admin.role.service'
import { UserModule } from '../user/user.module'
import { AdminService } from './admin.service'
import { AdminController } from './admin.controller'
import { CyclonpixelService } from '../account/cyclon.service'

@Module({
    imports: [
        SequelizeModule.forFeature([Admin, AdminRole]),
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.register({
            privateKey: APP_CONFIG.AUTH.jwtSecret as jwt.Secret,
            signOptions: {
                expiresIn: APP_CONFIG.AUTH.expiresIn as number
            }
        }),
        UserModule
    ],
    controllers: [AuthController, AdminRoleController, AdminController],
    providers: [AuthService, AdminRoleService, JwtStrategy, AdminService, CyclonpixelService],
    exports: [AuthService, AdminService]
})
export class AuthModule { }

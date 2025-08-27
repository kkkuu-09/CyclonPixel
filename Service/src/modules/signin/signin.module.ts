/**
 * @file SignIn module
 * @module module/signin/module
 * @author Antorny <https://github.com/surmon-china>
 */

import { Module } from '@nestjs/common'
import { SignInService } from './signin.service'
import { SignInController } from './signin.controller'
import { User } from '../user/user.model'
import { UserModule } from '../user/user.module'
import { SequelizeModule } from '@nestjs/sequelize'
import { SignIn } from './signin.model'

@Module({
    imports: [SequelizeModule.forFeature([SignIn]), UserModule],
    controllers: [SignInController],
    providers: [SignInService],
    exports: [SignInService]
})
export class SignInModule { }

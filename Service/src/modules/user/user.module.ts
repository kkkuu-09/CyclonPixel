import { SequelizeModule } from '@nestjs/sequelize'
import { forwardRef, Module } from '@nestjs/common'
import { UserService } from './user.service'
import { UserController } from './user.controller'
import { User } from './user.model'
import { PromotionModule } from '../promotion/promotion.module'
import { UserCyclonpixelController } from './user.cyclon.controller'

@Module({
  imports: [SequelizeModule.forFeature([User])],
  providers: [UserService],
  controllers: [UserController, UserCyclonpixelController],
  exports: [UserService]
})
export class UserModule { }

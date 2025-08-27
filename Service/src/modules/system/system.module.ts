import { forwardRef, Module } from '@nestjs/common'
import { SystemService } from './system.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { System } from './system.model'
import { UserModule } from '../user/user.module'
import { AccountModule } from '../account/account.module'
import { LnurlModule } from '../lnurl/lnurl.module'
import { BotModule } from '../bot/bot.module'
import { WithDrawController } from './system.controller'
import { AdminService } from '../auth/admin.service'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [
    SequelizeModule.forFeature([System]),
    UserModule,
    BotModule,
    forwardRef(() => AccountModule),
    AuthModule
  ],
  controllers: [WithDrawController],
  providers: [SystemService, SequelizeModule],
  exports: [SystemService]
})
export class SystemModule { }

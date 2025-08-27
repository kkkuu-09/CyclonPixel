import { forwardRef, Module } from '@nestjs/common'
import { WithdrawService } from './withdraw.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { Withdraw } from './withdraw.model'
import { UserModule } from '../user/user.module'
import { AccountModule } from '../account/account.module'
import { LnurlModule } from '../lnurl/lnurl.module'
import { BotModule } from '../bot/bot.module'
import { WithDrawController } from './withdraw.controller'
import { AdminService } from '../auth/admin.service'
import { AuthModule } from '../auth/auth.module'
import { SystemModule } from '../system/system.module'

@Module({
  imports: [
    SequelizeModule.forFeature([Withdraw]),
    UserModule,
    BotModule,
    forwardRef(() => AccountModule),
    AuthModule,
    SystemModule
  ],
  controllers: [WithDrawController],
  providers: [WithdrawService, SequelizeModule],
  exports: [WithdrawService]
})
export class WithdrawModule { }

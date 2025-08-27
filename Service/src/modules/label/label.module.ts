import { forwardRef, Module } from '@nestjs/common'
import { SequelizeModule } from '@nestjs/sequelize'
import { UserModule } from '../user/user.module'
import { AccountModule } from '../account/account.module'
import { LnurlModule } from '../lnurl/lnurl.module'
import { BotModule } from '../bot/bot.module'
import { AdminService } from '../auth/admin.service'
import { AuthModule } from '../auth/auth.module'
import { Label } from './label.model'
import { LabelController } from './label.controller'
import { LabelService } from './label.service'
import { GameLabel } from '../game/game_label.model'

@Module({
  imports: [
    SequelizeModule.forFeature([Label]),
    SequelizeModule.forFeature([GameLabel]),
    UserModule,
    BotModule,
    forwardRef(() => AccountModule),
    AuthModule
  ],
  controllers: [LabelController],
  providers: [LabelService, SequelizeModule],
  exports: [LabelService]
})
export class LabelModule { }

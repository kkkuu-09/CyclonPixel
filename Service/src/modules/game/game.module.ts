import { forwardRef, Module } from '@nestjs/common'
import { GameService } from './game.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { Game } from './game.model'
import { UserModule } from '../user/user.module'
import { AccountModule } from '../account/account.module'
import { LnurlModule } from '../lnurl/lnurl.module'
import { BotModule } from '../bot/bot.module'
import { AdminService } from '../auth/admin.service'
import { AuthModule } from '../auth/auth.module'
import { GameController } from './game.controller'
import { GameLabel } from './game_label.model'

@Module({
  imports: [
    SequelizeModule.forFeature([Game]),
    SequelizeModule.forFeature([GameLabel]),
    UserModule,
    BotModule,
    forwardRef(() => AccountModule),
    AuthModule
  ],
  controllers: [GameController],
  providers: [GameService, SequelizeModule],
  exports: [GameService]
})
export class GameModule { }

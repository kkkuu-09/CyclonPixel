import { forwardRef, Module } from '@nestjs/common'
import { TradeService } from './trade.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { TradeController } from './trade.controller'
import { Trade } from './trade.model'
import { UserModule } from '../user/user.module'
import { AccountModule } from '../account/account.module'
import { LnurlModule } from '../lnurl/lnurl.module'
import { BotModule } from '../bot/bot.module'

@Module({
  imports: [
    SequelizeModule.forFeature([Trade]),
    UserModule,
    BotModule,
    forwardRef(() => LnurlModule),
    forwardRef(() => AccountModule)
  ],
  controllers: [TradeController],
  providers: [TradeService, SequelizeModule],
  exports: [TradeService]
})
export class TradeModule { }

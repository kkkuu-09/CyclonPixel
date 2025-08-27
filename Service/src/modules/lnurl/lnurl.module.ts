import { forwardRef, Module } from '@nestjs/common'
import { LnurlService } from './lnurl.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { Lnurl } from './lnurl.model'
import { LnurlController } from './lnurl.controller'
import { AccountModule } from '../account/account.module'
import { LngModule } from '../lng/lng.module'
import { UserModule } from '../user/user.module'
import { TradeModule } from '../trade/trade.module'
import { WellKnowController } from './wellknow.controller'

@Module({
  imports: [
    SequelizeModule.forFeature([Lnurl]),
    forwardRef(() => TradeModule),
    forwardRef(() => AccountModule),
    LngModule,
    UserModule
  ],
  controllers: [LnurlController, WellKnowController],
  providers: [LnurlService],
  exports: [LnurlService]
})
export class LnurlModule { }

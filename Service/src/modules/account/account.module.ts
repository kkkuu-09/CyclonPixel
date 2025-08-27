import { forwardRef, Module } from '@nestjs/common'
import { AccountService } from './account.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { Account } from './account.model'
import { AccountController } from './account.controller'
import { AccountLog } from './account.log.model'
import { AccountLogController } from './account.log.controller'
import { AccountLogService } from './account.log.service'
import { UserModule } from '../user/user.module'
import { AccountCheckService } from './account.check.service'
import { LngModule } from '../lng/lng.module'
import { TradeModule } from '../trade/trade.module'
import { CyclonpixelAccountController } from './account.cyclon.controller'
import { CyclonpixelService } from './cyclon.service'

@Module({
    imports: [SequelizeModule.forFeature([Account, AccountLog]), UserModule, TradeModule, LngModule],
    controllers: [AccountController, AccountLogController, CyclonpixelAccountController],
    providers: [AccountService, AccountLogService, AccountCheckService, CyclonpixelService],
    exports: [AccountService]
})
export class AccountModule { }

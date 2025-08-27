import { Module } from '@nestjs/common'
import { PromotionService } from './promotion.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { Promotion } from './promotion.model'
import { PromotionController } from './promotion.controller'
import { PromotionComplete } from './promotion.complete.model'
import { PromotionLog } from './promotion.log.model'
import { AccountModule } from '../account/account.module'
import { UserModule } from '../user/user.module'
import { CyclonpixelPromotionController } from './promotion.cyclon.controller'
import { CyclonpixelService } from '../account/cyclon.service'
import { DictionaryModule } from '../dictionary/dictionary.module'
import { PromotionTake } from './promotion.take.model'
import { SystemModule } from '../system/system.module'

@Module({
  imports: [
    SequelizeModule.forFeature([Promotion, PromotionComplete, PromotionLog, PromotionTake]),
    AccountModule,
    UserModule,
    DictionaryModule,
    SystemModule
  ],
  controllers: [PromotionController, CyclonpixelPromotionController],
  providers: [PromotionService, CyclonpixelService],
  exports: [PromotionService]
})
export class PromotionModule { }

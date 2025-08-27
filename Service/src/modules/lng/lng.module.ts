import { forwardRef, Module } from '@nestjs/common'
import { LngService } from './lng.service'
import { SequelizeModule } from '@nestjs/sequelize'
import { Lng } from './lng.model'
import { LngController } from './lng.controller'
import { Wallet } from './ln/wallet'
import { AccountModule } from '../account/account.module'
import { AddressList } from './ln/address'
import { HoldInvoice } from './ln/invoice'
import { Sequelize } from 'sequelize'

@Module({
    imports: [SequelizeModule.forFeature([Lng])],
    controllers: [LngController],
    providers: [LngService, SequelizeModule, Wallet, AddressList, HoldInvoice],
    exports: [LngService]
})
export class LngModule { }

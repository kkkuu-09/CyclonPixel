import { BotController } from './bot.controller'
import { Module } from '@nestjs/common'
import { BotService } from './bot.service'
import { BotGateway } from './bot.websockt'

@Module({
  controllers: [BotController],
  providers: [BotService],
  exports: [BotService]
})
export class BotModule { }

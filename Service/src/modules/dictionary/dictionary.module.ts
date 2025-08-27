import { SequelizeModule } from '@nestjs/sequelize'
import { Module } from '@nestjs/common'
import { DictionaryService } from './dictionary.service'
import { DictionaryController } from './dictionary.controller'
import { Dictionary } from './dictionary.model'

@Module({
  imports: [SequelizeModule.forFeature([Dictionary])],
  providers: [DictionaryService],
  controllers: [DictionaryController],
  exports: [DictionaryService]
})
export class DictionaryModule {}

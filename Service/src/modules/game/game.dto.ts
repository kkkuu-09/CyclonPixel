import { ThreadPostIdDTO } from '../disqus/disqus.dto';
import { IsBoolean, IsBooleanString, IsNotEmpty } from 'class-validator'
/**
 * @file Game dto
 * @module module/Game/dto
 * @author Surmon <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { PaginateResult } from '@app/utils/paginate'
import { Game } from './game.model'
import { unknownToBoolean } from '@app/transformers/value.transformer'
import { Transform } from 'class-transformer'
import { Default } from 'sequelize-typescript'
import { GameState } from '@app/constants/biz.constant';



export class GameDTO extends Game {
  @ApiProperty({
    description: '标签id，多个用,分隔'
  })
  @IsNotEmpty()
  tagId: string

}


export class GameChangeDTO extends GameDTO {

  @ApiProperty({
    description: '更新配置id'
  })
  GameId?: number

}

export class GameQueryDTO extends PartialType(PickType(Game, ['type', 'gameName', 'state'])) {
}

export class GamePageQueryDTO extends IntersectionType(GameQueryDTO, PaginateOptionDTO) {
}


export class GameListResult {
  @ApiProperty({
    description: '',
    type: [Game]
  })
  data: Game[]
}

export class GamePageResult extends GameListResult {
  @ApiProperty({
    description: '',
    type: () => PaginateResult<Game>
  })
  pagination: PaginateResult<Game>
}


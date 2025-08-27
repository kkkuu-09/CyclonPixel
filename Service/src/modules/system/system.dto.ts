import { ThreadPostIdDTO } from '../disqus/disqus.dto';
import { IsBoolean, IsBooleanString, IsNotEmpty } from 'class-validator'
/**
 * @file System dto
 * @module module/System/dto
 * @author Surmon <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { PaginateResult } from '@app/utils/paginate'
import { System } from './system.model'
import { unknownToBoolean } from '@app/transformers/value.transformer'
import { Transform } from 'class-transformer'
import { Default } from 'sequelize-typescript'
import { SystemState } from '@app/constants/biz.constant';



export class SystemDTO extends System { }


export class SystemChangeDTO extends SystemDTO {

  @ApiProperty({
    description: '更新配置id'
  })
  systemId?: number

}

export class SystemQueryDTO extends PartialType(PickType(System, ['type', 'page', 'key', 'state'])) {
}

export class SystemPageQueryDTO extends IntersectionType(SystemQueryDTO, PaginateOptionDTO) {
}


export class SystemListResult {
  @ApiProperty({
    description: '',
    type: [System]
  })
  data: System[]
}

export class SystemPageResult extends SystemListResult {
  @ApiProperty({
    description: '',
    type: () => PaginateResult<System>
  })
  pagination: PaginateResult<System>
}


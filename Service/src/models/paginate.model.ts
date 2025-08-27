/**
 * @file General extend model
 * @module model/extend
 * @author Antorny <https://github.com/surmon-china>
 */

import { IsIn, IsInt, IsOptional, IsNotEmpty, Min, Max } from 'class-validator'
import { Transform } from 'class-transformer'
import { SortType } from '@app/constants/biz.constant'
import { unknownToNumber } from '@app/transformers/value.transformer'
import { ApiProperty } from '@nestjs/swagger'

export class PaginateBaseOptionDTO {
    @Min(1)
    @IsInt()
    // @IsNotEmpty()
    @IsOptional()
    @Transform(({ value }) => unknownToNumber(value))
    @ApiProperty({
        description: '当前页'
    })
    pageNum?: number

    @Min(1)
    @Max(50)
    @IsInt()
    // @IsNotEmpty()
    @IsOptional()
    @Transform(({ value }) => unknownToNumber(value))
    @ApiProperty({
        description: '分页大小'
    })
    pageSize?: number
}

export class PaginateOptionDTO extends PaginateBaseOptionDTO {
    @IsIn([SortType.Asc, SortType.Desc])
    @IsInt()
    // @IsNotEmpty()
    @IsOptional()
    @Transform(({ value }) => unknownToNumber(value))
    sort?: SortType.Asc | SortType.Desc
}

export class PaginateOptionWithHotSortDTO extends PaginateBaseOptionDTO {
    @IsIn([SortType.Asc, SortType.Desc, SortType.Hottest])
    @IsInt()
    @IsNotEmpty()
    @IsOptional()
    @Transform(({ value }) => unknownToNumber(value))
    sort?: SortType
}

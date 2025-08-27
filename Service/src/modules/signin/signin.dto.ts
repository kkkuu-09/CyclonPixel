/* eslint-disable prettier/prettier */
/**
 * @file SignIn DTO
 * @module module/signin/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { IntersectionType } from '@nestjs/mapped-types'
import { Transform } from 'class-transformer'
import { IsNotEmpty, IsArray, IsIn, IsInt, IsOptional, Min, ArrayNotEmpty, ArrayUnique } from 'class-validator'
import { KeywordQueryDTO, BooleanNumberValue } from '@app/models/query.model'
import { PaginateOptionDTO } from '@app/models/paginate.model'
import { unknownToNumber } from '@app/transformers/value.transformer'

export class SignInPaginateQueryDTO extends IntersectionType(PaginateOptionDTO) {
    //签到人，签到活动，签到月份
    @IsOptional()
    @IsInt()
    @Min(1)
    @Transform(({ value }) => unknownToNumber(value))
    user?: number

    @IsOptional()
    @IsInt()
    @Min(1)
    @Transform(({ value }) => unknownToNumber(value))
    promotion?: number

    @IsOptional()
    @IsInt()
    @Min(1)
    @Transform(({ value }) => unknownToNumber(value))
    year?: number


    @IsOptional()
    @IsInt()
    @Min(1)
    @Transform(({ value }) => unknownToNumber(value))
    month?: number
}


export class newSignInDTO {
    //签到人，签到活动，签到月份

    user?: number


    promotion: number


    year: number

    date: string

    month: number
}
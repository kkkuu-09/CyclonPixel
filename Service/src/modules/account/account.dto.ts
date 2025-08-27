import { IsBoolean, IsBooleanString, IsNotEmpty } from 'class-validator'
/**
 * @file Account dto
 * @module module/Account/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { Account } from './account.model'
import { PaginateResult } from '@app/utils/paginate'
import { AccountLog } from './account.log.model'
import { unknownToBoolean } from '@app/transformers/value.transformer'
import { Transform } from 'class-transformer'

export class AccountChangeDTO {
    @ApiProperty({
        description: '总额'
    })
    @IsNotEmpty()
    total: number

    @ApiProperty({
        description: '订单号'
    })
    orderId?: string

    @ApiProperty({
        description: '种类'
    })
    currency: string

    @ApiProperty({
        description: '种类Id'
    })
    currencyId: number

    @ApiProperty({
        description: '网络'
    })
    network: string
}

export class AccountChangeWithPassword extends AccountChangeDTO {
    @ApiProperty({
        description: '密码'
    })
    @IsNotEmpty()
    password: string
}

export class AccountChangeByAdminDTO extends AccountChangeDTO {
    @ApiProperty({
        description: '用户id'
    })
    @IsNotEmpty()
    userId: number
}

export class AccountChangeByPassword extends AccountChangeDTO {
    @ApiProperty({
        description: '用户名'
    })
    @IsNotEmpty()
    username: string

    @ApiProperty({
        description: '密码'
    })
    @IsNotEmpty()
    password: string
}

export class AccountDTO extends Account { }
export class AccountQueryDTO extends PartialType(PickType(Account, ['userId'])) {
    @ApiPropertyOptional()
    @Transform(({ value }) => unknownToBoolean(value))
    isActive?: boolean
}
export class AccountLogQueryDTO extends PartialType(PickType(AccountLog, ['userId', 'type', 'orderId'])) {
    @ApiPropertyOptional()
    @Transform(({ value }) => unknownToBoolean(value))
    isActive?: boolean
}

export class AccountPageQueryDTO extends IntersectionType(AccountQueryDTO, PaginateOptionDTO) { }

export class AccountLogPageQueryDTO extends IntersectionType(PartialType(AccountLogQueryDTO), PaginateOptionDTO) { }

export class AccountListResult {
    @ApiProperty({
        description: '',
        type: [Account]
    })
    data: Account[]
}

export class AccountPageResult extends AccountListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<Account>
    })
    pagination: PaginateResult<Account>
}


export class userProfile {
    @ApiProperty({ description: 'tgid' })
    tgId?: number

    @ApiProperty({ description: 'tg用户名' })
    tgName?: string

    @ApiProperty({ description: '访问ip' })
    ip: string

    @ApiProperty({ description: '注册参数' })
    startapp?: string
}

export class addressProfile {
    @ApiProperty({ description: 'tgid' })
    tgId?: number

    @ApiProperty({ description: 'evmAddress' })
    address: string

    @ApiProperty({ description: '访问ip' })
    ip: string
}

export class awardData {
    @ApiProperty({ description: 'tgid' })
    tgId: number

    @ApiProperty({ description: '任务id' })
    taskId: number

    @ApiProperty({ description: '访问ip' })
    ip: string

    @ApiProperty({ description: '备注' })
    mark: string

    @ApiProperty({ description: '发放数量' })
    amount: number
}

export class signData {
    @ApiProperty({ description: 'tgid' })
    tgId: number

    @ApiProperty({ description: '访问ip' })
    ip: string

    @ApiProperty({ description: '目标地址' })
    address?: string

    @ApiProperty({ description: '发放数量' })
    sendAmount?: string

    @ApiProperty({ description: '交易hash' })
    transactionhash: string
}

import { ThreadPostIdDTO } from './../disqus/disqus.dto';
import { IsBoolean, IsBooleanString, IsNotEmpty } from 'class-validator'
/**
 * @file Trade dto
 * @module module/Trade/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { PaginateResult } from '@app/utils/paginate'
import { Trade } from './trade.model'
import { unknownToBoolean } from '@app/transformers/value.transformer'
import { Transform } from 'class-transformer'
import { Default } from 'sequelize-typescript'

export class TradeChangeDTO {
    @ApiProperty({
        description: '总额'
    })
    @IsNotEmpty()
    total: number

    //单位
    @ApiProperty({ description: '单位' })
    unit?: string

    //From
    @ApiProperty({
        description: '发送方'
    })
    from?: string

    //to
    @ApiProperty({
        description: '收款方'
    })
    to?: string

    @ApiProperty({
        description: '备注'
    })
    remark?: string

    @ApiProperty({
        description: '类型'
    })
    @IsNotEmpty()
    currency: string

    @ApiProperty({
        description: '网络'
    })
    @IsNotEmpty()
    network: string

    @ApiProperty({
        description: '收款方UserId'
    })
    toId?: number

    @ApiProperty({
        description: '外部交易id'
    })
    tradeId?: number

}

export class TradeChargeDTO {
    @ApiProperty({
        description: '总额'
    })
    @IsNotEmpty()
    total: number

    //to
    @ApiProperty({
        description: '收款方'
    })
    to: number

    @ApiProperty({
        description: '类型'
    })
    @IsNotEmpty()
    currency: string

    @ApiProperty({
        description: '类型id'
    })
    currencyId: number

    @ApiProperty({
        description: '网络'
    })
    @IsNotEmpty()
    network: string

}

export class InvoiceInfoDTO {
    // "amount"
    @ApiProperty({
        description: '金额'
    })
    @IsNotEmpty()
    amount: number
    // "description"
    @ApiProperty({
        description: '描述'
    })
    description: string
    // "currency"
    @ApiProperty({
        description: '货币'
    })
    currency?: string
    // "from"
    @ApiProperty({
        description: '发送者lnurl'
    })
    from?: string
    // "to"
    @ApiProperty({
        description: '接受者lnurl'
    })
    to?: string
    // "exusername"
    @ApiProperty({
        description: '发送者用户名'
    })
    exusername?: string

    @ApiProperty({
        description: '接收id'
    })
    user2Id?: number
    // "orderId"
    @ApiProperty({
        description: '订单Id'
    })
    orderId?: string
}

export class TradeChangeWithPassword extends TradeChangeDTO {
    @ApiProperty({
        description: '密码'
    })
    @IsNotEmpty()
    password: string
}

export class TradeChangeByAdminDTO extends TradeChangeDTO {
    @ApiProperty({
        description: '用户id'
    })
    @IsNotEmpty()
    userId: number
}

export class TradeChangeByPassword extends TradeChangeDTO {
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

export class TradeDTO extends Trade { }

export class TradeQueryDTO extends PartialType(PickType(Trade, ['userId', 'type'])) {
    @ApiPropertyOptional()
    @Transform(({ value }) => unknownToBoolean(value))
    isActive?: boolean
    @ApiPropertyOptional()
    type?: number | undefined;
    @ApiPropertyOptional()
    currency?: string
    @ApiPropertyOptional()
    network?: string
}

export class TradePageQueryDTO extends IntersectionType(TradeQueryDTO, PaginateOptionDTO) {
    //type,currency,network
    @ApiPropertyOptional()
    type?: number | undefined;
    @ApiPropertyOptional()
    currency?: string
    @ApiPropertyOptional()
    network?: string
}


export class TradeListResult {
    @ApiProperty({
        description: '',
        type: [Trade]
    })
    data: Trade[]
}

export class TradePageResult extends TradeListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<Trade>
    })
    pagination: PaginateResult<Trade>
}

export class PaylDTO {
    @ApiProperty({
        description: '票据'
    })
    invoice: string

    @ApiProperty({
        description: '金额'
    })
    amount?: number

    @ApiProperty({
        description: '发送者id'
    })
    userId?: number

    @ApiProperty({
        description: '接收者id'
    })
    user2Id?: number

    @ApiProperty({
        description: '来自'
    })
    from?: string

    @ApiProperty({
        description: '到达'
    })
    to?: string
}
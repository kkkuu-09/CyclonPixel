/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { TradeTypes, TransferState } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Index, Model, ModelStatic, PrimaryKey, Table, Unique } from 'sequelize-typescript'

@Table
export class Trade extends Model {
    //利用uuid或者雪花算法自动生成交易 tradeId
    @ApiProperty({ description: '交易id' })
    @Column
    tradeId: string

    @ApiProperty({ description: '用户id' })
    @Column
    userId: number

    @ApiProperty({ description: '用户2id' })
    @Column
    user2Id: number

    //from
    @ApiProperty({ description: '来源' })
    @Column
    from: string

    //to
    @ApiProperty({ description: '目标' })
    @Column
    to: string

    @ApiProperty({ description: '类型: ' + Object.keys(TradeTypes).join('/'), enum: TradeTypes })
    @Default(TradeTypes.Intratransfer)
    @Column
    type: number

    @ApiProperty({ description: '金额' })
    @Default(0)
    @Column
    total: number

    //单位
    @ApiProperty({ description: '单位' })
    @Default('')
    @Column
    unit: string

    //币种
    @ApiProperty({ description: '币种' })
    @Default('SATS')
    @Column
    currency: string

    @ApiProperty({ description: '积分种类' })
    @Default(0)
    @Column
    currencyId: number

    //网络
    @ApiProperty({ description: '网络' })
    @Default('Lightning')
    @Column
    network: string

    //状态
    @ApiProperty({ description: '状态' })
    @Default(TransferState.Pending)
    @Column
    status: number

    //确认时间
    @ApiProperty({ description: '确认时间' })
    @Column
    confirmTime: Date

    //描述
    @ApiProperty({ description: '描述' })
    @Column
    remark: string

    //费用
    @ApiProperty({ description: '费用' })
    @Default(0)
    @Column
    fee: number

    //附加记录,如发票
    @ApiProperty({ description: '附加记录' })
    @Column
    extra: string
}

export type TradeModelType = typeof Trade

export type TradeType = Omit<Trade, keyof Model>

/**
 * @file Auth model
 * @module module/auth/model
 * @author Surmon <https://github.com/surmon-china>
 */

import { WithdrawState } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Index, Model, ModelStatic, PrimaryKey, Table, Unique } from 'sequelize-typescript'

@Table
export class Withdraw extends Model {
  //利用uuid或者雪花算法自动生成交易 withdrawId
  @ApiProperty({ description: '交易id' })
  @Column
  withdrawId: string

  @ApiProperty({ description: '申请用户id' })
  @Column
  userId: number

  //审核员
  @ApiProperty({ description: '审核员' })
  @Column
  auditorId?: number

  //审核时间
  @ApiProperty({ description: '审核时间' })
  @Column
  auditTime?: Date

  //审核备注
  @ApiProperty({ description: '审核备注' })
  @Column
  auditRemark?: string


  //to
  @ApiProperty({ description: '提现地址' })
  @Column
  address: string


  @ApiProperty({ description: '金额' })
  @Default(0)
  @Column
  amount: number

  //单位
  @ApiProperty({ description: '单位' })
  @Default('')
  @Column
  unit: string

  //币种
  @ApiProperty({ description: '币种' })
  @Default('Salvo Points')
  @Column
  currency: string

  @ApiProperty({ description: '积分种类' })
  @Default(0)
  @Column
  currencyId: number

  //网络
  @ApiProperty({ description: '网络' })
  @Default('Mantle')
  @Column
  network: string

  //兑换率
  @ApiProperty({ description: '汇率' })
  @Default(10000)
  @Column
  rate: number

  //兑换交易对
  @ApiProperty({ description: '兑换交易对' })
  @Default('SalvoPoints:USDT')
  @Column
  pair: string

  //状态
  @ApiProperty({ description: '状态' })
  @Default(WithdrawState.Pending)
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

export type WithdrawModelType = typeof Withdraw

export type WithdrawType = Omit<Withdraw, keyof Model>

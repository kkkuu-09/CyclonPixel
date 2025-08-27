/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'
import { APP } from '@app/app.config'
@Table
export class Account extends Model {
  @ApiProperty({ description: '用户id' })
  @Column
  userId: number

  @ApiProperty({ description: '用户名' })
  @Comment('用户名')
  @Column
  accountname: string

  @ApiProperty({ description: '余额' })
  @Default(0)
  @Column
  balance: number

  // @ApiProperty({ description: '积分' })
  @Default(0)
  @Column
  freeze: number

  @ApiProperty({ description: '网络' })
  @Default('')
  @Column
  network: string

  @ApiProperty({ description: '类型/记录币型' })
  @Default('')
  @Column
  type: string

  @ApiProperty({ description: '地址' })
  @Default('')
  @Column
  address: string

  @ApiProperty({ description: '是否可用' })
  @Column({ defaultValue: true })
  isActive: boolean

  //encrypt
  @ApiProperty({ description: '加密的内容Pk' })
  @Column
  encrypt: string
}

export type AccountModelType = typeof Account

export type AccountType = Omit<Account, keyof Model>

export const DEFAULT_ADMINACCOUNT_PROFILE = Object.freeze<AccountType>({
  userId: 0,
  accountname: 'admin@' + APP.DOMAIN,
  balance: 999999999,
  freeze: 0,
  network: 'Lightning',
  type: 'SATS',
  address: 'admin',
  isActive: true,
  encrypt: 'adminencypt'
})

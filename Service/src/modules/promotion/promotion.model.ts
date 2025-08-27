/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { DefaultTypes, PromotionTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class Promotion extends Model {
  @ApiProperty({ description: '任务名称' })
  @Default('')
  @Column
  name: string

  @ApiProperty({ description: '推广链接' })
  @Default('')
  @Column
  link: string

  @ApiProperty({ description: '推广海报' })
  @Default('')
  @Column
  image: string

  @ApiProperty({ description: 'logo' })
  @Default('')
  @Column
  logo: string

  @ApiProperty({ description: '积分' })
  @Default(0)
  @Column
  score: number

  @ApiProperty({ description: '积分种类' })
  @Default('')
  @Column
  currency: string

  @ApiProperty({ description: '积分id' })
  @Default(0)
  @Column
  currencyId: number

  //经验
  @ApiProperty({ description: '经验' })
  @Column
  experience?: number

  //network
  @ApiProperty({ description: '网络' })
  @Default('')
  @Column
  network: string

  @ApiProperty({ description: '描述' })
  @Default('')
  @Column
  desc: string

  @ApiProperty({ description: '副描述' })
  @Default('')
  @Column
  condiiton: string

  // 链接钱包wallet:okx,等级限制level：3，注册时间限制register：2024-05-01
  @ApiProperty({ description: '条件' })
  @Default('')
  @Column
  precondition: string

  // 链接钱包wallet:okx,等级限制level：3，注册时间限制register：2024-05-01
  @ApiProperty({ description: '显示条件' })
  @Column
  showcondition?: string

  //是否有接取任务限制1是满足其一,2是全部满足,3没有接取限制
  @ApiProperty({ description: '是否有接取任务限制' })
  @Default(3)
  @Column
  takeLimit?: number

  //是否有显示任务限制1是满足其一,2是全部满足,3是全都不显示
  @ApiProperty({ description: '是否有显示任务限制' })
  @Default(3)
  @Column
  showLimit?: number

  @ApiProperty({ description: '单人最大完成次数' })
  @Default(0)
  @Column
  maxTimes: number

  @ApiProperty({ description: '总完成次数' })
  @Default(0)
  @Column
  count: number

  @ApiProperty({ description: '默认类型: ' + Object.keys(DefaultTypes).join('/'), enum: DefaultTypes })
  @Default(DefaultTypes.Recommend)
  @Column
  defaultType: number

  @ApiProperty({ description: '类型: ' + Object.keys(PromotionTypes).join('/'), enum: PromotionTypes })
  @Default(PromotionTypes.BrowseWeb)
  @Column
  type: number

  @ApiProperty({ description: '预计完成时间' })
  @Column
  // eslint-disable-next-line prettier/prettier
  predicateAt?: string

  @ApiProperty({ description: '是否可用' })
  @Default(true)
  @Column
  isActive: boolean

  @ApiProperty({ description: '是否需要确认' })
  @Default(false)
  @Column
  needConfirm: boolean

  //是否可刷新(如每天或者间隔2小时可以重复做)
  @ApiProperty({ description: '是否可刷新' })
  @Default(false) @Column
  refreshable: boolean

  //刷新周期（分钟）
  @ApiProperty({ description: '刷新周期（分钟）' })
  @Default(0)
  @Column
  refreshCycle?: number

  //是否需要接取
  @ApiProperty({ description: '是否需要接取' })
  @Default(false)
  @Column
  needTake: boolean

  //接取有效时间（分钟）
  @ApiProperty({ description: '接取有效时间' })
  @Default(0)
  @Column
  takeExpire?: number

  //开始时间
  @ApiProperty({ description: '开始时间' })
  @Column
  startTime?: Date

  //结束时间
  @ApiProperty({ description: '结束时间' })
  @Column
  endTime?: Date


}

export type PromotionModelType = typeof Promotion

export type PromotionType = Omit<Promotion, keyof Model>

//默认增加一个注册任务和邀请任务
export const DEFAULT_register_PROFILE = Object.freeze<PromotionType>({
  name: 'Register',
  link: 'https://t.me/cyclonwalletbot/mywallet',
  image: 'https://static.zscmct.com/newUser.png',
  logo: 'https://static.zscmct.com/newUser.png',
  score: 10,
  currency: 'CyclonpixelPoints',
  currencyId: 0,
  network: "Ethereum",
  desc: 'Register successfully to earn points',
  condiiton: '',
  precondition: '',
  maxTimes: -1,
  count: 0,
  needConfirm: false,
  type: PromotionTypes.Register,
  defaultType: DefaultTypes.Default,
  isActive: true,
  refreshable: false,
  needTake: false
})

export const DEFAULT_invite_PROFILE = Object.freeze<PromotionType>({
  name: 'Invite new users',
  link: 'https://t.me/cyclonwalletbot/mywallet',
  image: 'https://cdn.jsdelivr.net/gh/surmon-china/cyclonpixel.com@master/public/images/promotion/register.png',
  logo: 'https://cdn.jsdelivr.net/gh/surmon-china/cyclonpixel.com@master/public/images/promotion/logo.png',
  score: 10,
  currency: 'CyclonpixelPoints',
  currencyId: 0,
  network: "Ethereum",
  desc: 'Register successfully to earn points',
  condiiton: '',
  precondition: '',
  maxTimes: -1,
  count: 0,
  needConfirm: false,
  type: PromotionTypes.Invite,
  defaultType: DefaultTypes.Default,
  isActive: true,
  refreshable: false,
  needTake: false
})

export const DEFAULT_common_PROFILE = Object.freeze<PromotionType>({
  name: 'Common',
  link: 'https://t.me/cyclonwalletbot/mywallet',
  image: 'https://cdn.jsdelivr.net/gh/surmon-china/cyclonpixel.com@master/public/images/promotion/register.png',
  logo: 'https://cdn.jsdelivr.net/gh/surmon-china/cyclonpixel.com@master/public/images/promotion/logo.png',
  score: 10,
  currency: 'CyclonpixelPoints',
  currencyId: 0,
  network: "Ethereum",
  desc: 'Universal reward system',
  condiiton: '',
  precondition: '',
  maxTimes: -1,
  count: 0,
  needConfirm: false,
  type: PromotionTypes.Commont,
  defaultType: DefaultTypes.Default,
  isActive: true,
  refreshable: false,
  needTake: false
})

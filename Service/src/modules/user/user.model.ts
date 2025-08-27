import { ApiProperty } from '@nestjs/swagger'
import { prop } from '@typegoose/typegoose'
import { hash, hashSync } from 'bcryptjs'
import { IsNotEmpty } from 'class-validator'
import { AutoIncrement, Column, Comment, Default, Model, PrimaryKey, Table, Unique } from 'sequelize-typescript'

@Table
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  // @Default(undefined)
  @Column
  id: number

  @ApiProperty({ description: '用户名' })
  @IsNotEmpty()
  @Column
  username: string

  @ApiProperty({ description: '昵称' })
  @Column
  nickname: string

  @ApiProperty({ description: '密码' })
  @Column({
    get() {
      return this.getDataValue('password')
    },
    async set(value?: string) {
      if (!value) {
        return
      }
      this.setDataValue('password', hashSync(value, 4))
      // return hash(value, 4)
    }
  })
  @Column
  password?: string

  @ApiProperty({ description: '支付密码' })
  @Column({
    get() {
      return this.getDataValue('paymentPwd')
    },
    async set(value?: string) {
      if (!value) {
        return
      }
      this.setDataValue('paymentPwd', hashSync(value, 4))
      // return hash(value, 4)
    }
  })
  @Column
  paymentPwd?: string

  @ApiProperty({ description: '是否设置支付密码' })
  @Column({ defaultValue: false })
  hasPaymentPwd: boolean

  @ApiProperty({ description: 'Cyclonpixel系统的account' })
  @Comment('Cyclonpixel系统的account')
  @Column
  account?: string

  @ApiProperty({ description: 'Cyclonpixel系统用户id' })
  @Comment('Cyclonpixel系统用户id')
  @Column
  cyclonId?: string

  @ApiProperty({ description: '地址' })
  @Comment('地址')
  @Column
  address?: string

  @ApiProperty({ description: '小程序openid' })
  @Comment('小程序openid')
  @Column({ unique: true })
  openid: string

  @ApiProperty({ description: '是否可用' })
  @Column({ defaultValue: true })
  isActive: boolean

  //邀请人
  @ApiProperty({ description: '邀请人' })
  @Column
  inviterId?: number

  //积分
  @ApiProperty({ description: '积分' })
  @Default(0)
  @Column
  points: number

  //经验
  @ApiProperty({ description: '经验' })
  @Default(0)
  @Column
  experience: number

  //等级
  @ApiProperty({ description: '等级' })
  @Default(1)
  @Column
  level: number

}

interface UserReview {
  rating: number; // 评分
  reviewed_at: Date; // 评论日期
}

// 定义用户文档接口，继承自Document
export interface UserDocument extends Document {
  tg_id: string; // Telegram用户ID
  username?: string; // 用户名，可选
  lang: string; // 用户语言
  trades_completed: number; // 完成的交易次数
  total_reviews: number; // 收到的总评论数
  last_rating: number; // 上次评分
  total_rating: number; // 总评分
  reviews: UserReview[]; // 用户评论列表
  volume_traded: number; // 交易量
  admin: boolean; // 是否为管理员
  banned: boolean; // 是否被禁用
  show_username: boolean; // 是否显示用户名
  show_volume_traded: boolean; // 是否显示交易量
  lightning_address?: string | null; // Lightning地址，可选
  nostr_public_key?: string; // Nostr公钥，可选
  disputes: number; // 纠纷次数
  created_at: Date; // 创建日期
  default_community_id?: string; // 默认社区ID，可选
}

export type UserModelType = typeof User

export type UserType = Omit<User, keyof Model>


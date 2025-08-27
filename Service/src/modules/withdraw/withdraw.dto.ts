import { ThreadPostIdDTO } from '../disqus/disqus.dto';
import { IsBoolean, IsBooleanString, IsNotEmpty } from 'class-validator'
/**
 * @file Withdraw dto
 * @module module/Withdraw/dto
 * @author Surmon <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { PaginateResult } from '@app/utils/paginate'
import { Withdraw } from './withdraw.model'
import { unknownToBoolean } from '@app/transformers/value.transformer'
import { Transform } from 'class-transformer'
import { Default } from 'sequelize-typescript'
import { WithdrawState } from '@app/constants/biz.constant';

export class WithdrawChangeDTO {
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
  withdrawId?: number

}

export class WithdrawChargeDTO {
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

export class WithdrawChangeWithPassword extends WithdrawChangeDTO {
  @ApiProperty({
    description: '密码'
  })
  @IsNotEmpty()
  password: string
}

export class WithdrawChangeByAdminDTO extends WithdrawChangeDTO {
  @ApiProperty({
    description: '用户id'
  })
  @IsNotEmpty()
  userId: number
}

export class WithdrawChangeByPassword extends WithdrawChangeDTO {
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

export class WithdrawDTO extends Withdraw { }

export class WithdrawQueryDTO extends PartialType(PickType(Withdraw, ['userId', 'currency', 'network'])) {
  @ApiPropertyOptional()
  @Transform(({ value }) => unknownToBoolean(value))
  isActive?: boolean
  @ApiPropertyOptional()
  currency?: string
  @ApiPropertyOptional()
  network?: string
}

export class WithdrawPageQueryDTO extends IntersectionType(WithdrawQueryDTO, PaginateOptionDTO) {
  //type,currency,network
  @ApiPropertyOptional()
  type?: number | undefined;
  @ApiPropertyOptional()
  currency?: string
  @ApiPropertyOptional()
  network?: string
}


export class WithdrawListResult {
  @ApiProperty({
    description: '',
    type: [Withdraw]
  })
  data: Withdraw[]
}

export class WithdrawPageResult extends WithdrawListResult {
  @ApiProperty({
    description: '',
    type: () => PaginateResult<Withdraw>
  })
  pagination: PaginateResult<Withdraw>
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

export class AuditWithdrawDto {
  @ApiProperty({
    description: '提现id'
  })
  @IsNotEmpty()
  withdrawId: number

  @ApiProperty({
    description: '状态'
  })
  @IsNotEmpty()
  status: WithdrawState

  @ApiProperty({ description: '审核备注' })
  auditRemark?: string

}
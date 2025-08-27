import { TradeService } from '../trade/trade.service';
import { LngService } from '../lng/lng.service';
import { HoldInvoice } from '../lng/ln/invoice';
import { AdminOnlyGuard } from '../../guards/admin-only.guard';
import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { LnurlService } from './lnurl.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import {
  CompleteLnurlDTO,
  LnurlDTO,
  LnurlPageQueryDTO,
  LnurlPageResult,
  LnurlQueryDTO,
  PayLnurlDTO
} from './lnurl.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { IDsDTO } from '@app/models/query.model'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { Lnurl, LnurlType } from './lnurl.model'
import { get } from 'lodash'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard';
import { UserService } from '../user/user.service';
import { AccountService } from '../account/account.service';
import { APP } from '@app/app.config'
import { InvoiceInfoDTO } from '../trade/trade.dto';
import { v4 as uuidv4 } from 'uuid';
import { TradeTypes, TransferState } from '@app/constants/biz.constant';

@Controller('.well-known')
export class WellKnowController {
  constructor(
    private readonly lnurlService: LnurlService,

  ) { }



  //@解析lnurl
  @Get('lnurl/:user')
  async getLnurl(@Param('user') user: string) {
    //验证lnurl是否有效是否找到对应的user
    return await this.lnurlService.getLnurl(user)
  }

}

import { TradeService } from './../trade/trade.service';
import { LngService } from './../lng/lng.service';
import { HoldInvoice } from './../lng/ln/invoice';
import { AdminOnlyGuard } from './../../guards/admin-only.guard';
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

@Controller('lnurl')
export class LnurlController {
    constructor(
        private readonly lngService: LngService,
        private readonly userService: UserService,
        private readonly accountService: AccountService,
        private readonly tradeService: TradeService
    ) { }


    //获取url
    @Get('urllist')
    @UseGuards(UserOnlyGuard)
    async getLnurlList(@ReqUser() user: UserTokenDetail) {
        const exuser = await this.userService.getByOpenid(user.openid)
        const account = await this.accountService.getUserByTypeAndCreate(exuser, "SATS", "Lightning")
        const body = {
            from: account.accountname,
            exusername: exuser.username,
            description: "payment request",
            to: "test@test.com",
            orderId: "asdfp23423432",

        }
        // const newinvocie = await this.lngService.createInvoiceByApi(body)

        //构造三个结果TGURL,LnURL,Invoice
        return {
            tgurl: "https://t.me/cyclonwalletbot/mywallet?startapp=B_" + account.userId,
            lnurl: exuser.username + "@" + APP.DOMAIN,
            invoice: ""
        }
    }

    //获取票据
    @Post('getInvoice')
    @UseGuards(UserOnlyGuard)
    async getInvoice(@ReqUser() user: UserTokenDetail,
        @Body() body: InvoiceInfoDTO
    ) {
        const touser = await this.userService.getByOpenid(user.openid)
        const account = await this.accountService.getUserByTypeAndCreate(touser, "SATS", "Lightning")

        body.to = account.accountname
        body.exusername = touser.username
        body.user2Id = touser.id
        const newinvocie = await this.lngService.createInvoiceByApi(body)
        //验证lnurl是否有效是否找到对应的user
        //先检查一下bodyid是否已经存在
        const extrade = await this.tradeService.findOne({
            tradeId: newinvocie.id
        }
        )
        if (!extrade) {


            //通过order_id找到对应的account
            //创建一条新的trade记录
            const trade = {
                tradeId: newinvocie.id,
                // userId: "",
                user2Id: touser.id,
                // from: '',
                to: account.accountname,
                type: TradeTypes.Externalrecharge,
                total: Number(body.amount),
                unit: newinvocie.currency,
                currency: 'SATS',
                network: 'Lightning',
                status: TransferState.Waiting,
                remark: newinvocie.description == "" ? 'New Charge' : newinvocie.description,
                extra: newinvocie.lightning_invoice.payreq
            }

            const newTrade = await this.tradeService.create(trade)
        }

        return newinvocie
    }




}

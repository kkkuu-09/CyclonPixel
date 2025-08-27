import { AccountService } from '../account/account.service';
import { Body, Controller, Delete, forwardRef, Get, Inject, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { TradeService } from './trade.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { PaylDTO, TradeChangeDTO, TradeDTO, TradePageQueryDTO } from './trade.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'
import { query } from 'express'
import { LnurlService } from '../lnurl/lnurl.service';
import { parsePaymentRequest } from 'invoices';

@ApiTags('交易管理')
@Controller('trade')
export class TradeController {
    constructor(
        @Inject(forwardRef(() => AccountService))
        private readonly accountService: AccountService,
        private readonly tradeService: TradeService,
        private readonly userService: UserService,
        private readonly lnurlService: LnurlService,
    ) { }

    @Get()
    // @UseGuards(AdminMaybeGuard)
    @ApiOperation({
        description: '',
        summary: '账户日志列表'
    })
    @Responser.paginate()
    @Responser.handle('Get Trades')
    getTradeLogs(
        @Query(PermissionPipe, ExposePipe) query: TradePageQueryDTO,
        @QueryParams() { isUnauthenticated }: QueryParamsResult
    ) {
        // paginate
        return this.tradeService.page(query)
    }

    //创建交易记录
    @Post()
    @ApiOperation({
        description: '',
        summary: '创建交易记录'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('Create Trade')
    async createTrade(
        @Body(PermissionPipe, ExposePipe) payload: TradeDTO,
        @ReqUser() user: UserTokenDetail
    ) {
        const exuser = await this.userService.getByOpenid(user.openid)
        if (exuser == null) {
            throw new Error('user not found')
        }
        //构建TradeChangeDTO
        payload.userId = exuser.id
        return await this.tradeService.create(payload)
    }

    //直接进行转账
    @Post('transfer')
    @ApiOperation({
        description: '',
        summary: '站内转账'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('Transfer')
    async transfer(
        @Body() payload: TradeChangeDTO,
        @ReqUser() user: UserTokenDetail
    ) {
        //构建TradeChangeDTO
        const exuser = await this.userService.getByOpenid(user.openid)
        //检查一下子接收地址是内部还是外部的，通过accountname或者address
        if (payload.to == undefined) {
            throw new Error('to address is empty')
        }
        const inter = await this.accountService.getAccountByAccountNameOrAddressWithNetWorkType(payload.to, payload.currency, payload.network)
        if (inter) {
            //直接进行内部转账
            payload.toId = inter.userId
            return await this.tradeService.transfer(exuser, payload)
        } else {
            //判断是否"ln"开头的发票地址
            if (payload.to.startsWith('ln')) {
                //使用openapi接口
            }
            else if (payload.to.startsWith('0x')) {
                //返回前端用钱包处理
                return { isWallet: true }
            }
            //用这则表达式判断是否类似xxx@xx.xxx邮箱地址的格式的lnurl
            else if (payload.to.match(/^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/)) {
                //先判断是否是lnurl
                const isLnUrl = await this.lnurlService.existLightningAddress(payload.to)
                //通过callback返回发票
                if (isLnUrl) {
                    return await this.lnurlService.resolvLightningAddress(payload.to, payload.total)
                }
            }
        }
    }

    //进行转账
    @Post('pdtransfer')
    @ApiOperation({
        description: '需要接受确认',
        summary: '挂起转账'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('Transfer')
    async penddingtransfer(
        @Body() payload: TradeChangeDTO,
        @ReqUser() user: UserTokenDetail
    ) {
        //构建TradeChangeDTO

        const exuser = await this.userService.getByOpenid(user.openid)
        const result = await this.tradeService.pdtransfer(exuser, payload)
        return result
    }

    //根据tradeId查询交易
    @Get('detail')
    @ApiOperation({
        description: '',
        summary: '根据tradeId查询交易'
    })

    @Responser.handle('Get Trade')
    async getTradeById(
        @Query('tradeId') tradeId: string
    ) {
        const trade = await this.tradeService.getTradeByTradeId(tradeId)
        return trade
    }

    //分页获取与我相关的交易列表
    @Post('my')
    @ApiOperation({
        description: '',
        summary: '分页获取与我相关的交易列表'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.paginate()
    @Responser.handle('Get My Trades')
    async getMyTrades(
        @ReqUser() user: UserTokenDetail,
        @Body(PermissionPipe, ExposePipe) payload: TradePageQueryDTO
    ) {
        // 假设 pageNum 和 pageSize 的默认值分别为 1 和 10
        const page = payload.pageNum ?? 1;
        const pageSize = payload.pageSize ?? 10;
        const type = payload.type ?? undefined;
        const currency = payload.currency ?? undefined;
        const network = payload.network ?? undefined;

        const exuser = await this.userService.getByOpenid(user.openid)
        const aw = await this.tradeService.getMyTradeList(exuser, page, pageSize, type, currency, network)
        return aw
    }


    //接收者确认交易
    @Post('confirm')
    @ApiOperation({
        description: '',
        summary: '接收者确认交易'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('Confirm Trade')
    async confirmTrade(
        @Body('tradeId') tradeId: string,
        @ReqUser() user: UserTokenDetail
    ) {
        const exuser = await this.userService.getByOpenid(user.openid)
        return this.tradeService.confirm(exuser, tradeId)
    }

    /**
     * 直接通过地址转账
     */
    @Post('transferByAddress')
    @ApiOperation({
        description: '',
        summary: '直接通过地址转账'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('Transfer By Address')
    async transferByAddress(
        @Body('payload') payload: TradeChangeDTO,
        @ReqUser() user: UserTokenDetail
    ) {
        //构建TradeChangeDTO
        const fromer = await this.userService.getByOpenid(user.openid)
        //检查一下子接收地址是内部还是外部的，通过accountname或者address
        if (payload.to == undefined) {
            throw new Error('to address is empty')
        }
        const inter = await this.accountService.getAccountByAccountNameOrAddress(payload.to)
        if (inter) {
            //直接进行内部转账
            return await this.tradeService.transfer(fromer, payload)
        }
        else {
            //判断是否是闪电网络还是evm
            const isLnUrl = await this.lnurlService.existLightningAddress(payload.to)
            if (isLnUrl) {
                //请求发票
                const invoice = await this.lnurlService.resolvLightningAddress(payload.to, payload.total)
            }
            else {
                //调用链上转账evm

            }

        }
    }


    //通过闪电支付
    @Post('payRequest')
    @ApiOperation({
        description: '',
        summary: '通过闪电支付'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('pay Lnurl')
    async pay(@Body() body: PaylDTO,
        @ReqUser() user: UserTokenDetail
    ) {
        const fromer = await this.userService.getByOpenid(user.openid)
        // if (body.password != fromer.password) {
        //     throw new Error('password error')
        // }
        const fromAccount = await this.accountService.getUserByTypeAndCreate(fromer, 'SATS', "Lightning")

        body.from = fromAccount.accountname
        body.userId = fromer.id
        //检查一下body的to是否在account中的address有符合


        //支付密码检查
        const payres = await this.tradeService.payInvoice(body)
        return payres
    }

    //解析支付请求
    @Post('parseRequest')
    @ApiOperation({
        description: '',
        summary: '解析支付请求'
    })
    @UseGuards(UserOnlyGuard)
    @Responser.handle('Parse Pay Request')
    async parseRequst(
        @ReqUser() user: UserTokenDetail,
        @Body() req: PaylDTO
    ) {
        const exuser = await this.userService.getByOpenid(user.openid)
        // const account = await this.accountService.getUserByTypeAndCreate(exuser, 'SATS', "Lightning")
        const invoice = req.invoice
        const invoiceRes = parsePaymentRequest({ request: invoice });
        // 如果无法解析支付请求，则返回 false
        if (!invoiceRes) throw new Error('Invalid invoice');
        //检查余额
        // if (invoiceRes.tokens > account.balance) throw new Error('Insufficient balance');
        // 如果发票已过期，则返回 is_expired = true
        if (invoiceRes.is_expired) throw new Error('Invoice is expired');

        return invoiceRes
    }

    //payTransfer接受回调
    @Post('payTransfer')
    @ApiOperation({
        description: '',
        summary: 'payTransfer接受回调'
    })
    @Responser.handle('payTransfer Callback')
    async payTransferCallback(
        @Body() body: any
    ) {
        //处理回调修改trade的状态
        return await this.tradeService.payTransferCallback(body)

    }

    //cbChargeTransfer回调
    @Post('cbChargeTransfer')
    @ApiOperation({
        description: '',
        summary: 'cbChargeTransfer接受回调'
    })
    @Responser.handle('cbChargeTransfer Callback')
    async cbChargeTransfer(
        @Body() body: any
    ) {
        //处理回调修改trade的状态
        return await this.tradeService.chargeTransferCallback(body)

    }

    //successChargeTransfer回调
    @Post('successChargeTransfer')
    @ApiOperation({
        description: '',
        summary: 'successChargeTransfer回调'
    })
    @Responser.handle('successChargeTransfer Callback')
    async successChargeTransfer(
        @Body() body: any
    ) {
        //处理回调修改trade的状态
        return await this.tradeService.chargeTransferSuccess(body)

    }

}




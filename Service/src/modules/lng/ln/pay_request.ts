import { max } from "lodash";

// 引入闪电网络相关的库和模型
const {
    payViaPaymentRequest,
    getPayment,
    deleteForwardingReputations,
} = require('lightning');
const {
    parsePaymentRequest
} = require('invoices');
const {
    User,
    PendingPayment
} = require('../models');
const lnd = require('./connect');
const {
    handleReputationItems,
    getUserI18nContext
} = require('../util');
const messages = require('../bot/messages');
const {
    logger
} = require('../logger');
const OrderEvents = require('../bot/modules/events/orders');

// 定义PayRequest类，用于处理支付请求
export class PayRequest {

    // 构造函数
    constructor() {
        // 初始化必要的属性或状态
    }

    /**
     * 处理支付请求的核心逻辑
     * @param {Object} params - 包含请求字符串和金额的对象
     * @param {string} params.request - 支付请求字符串
     * @param {number} params.amount - 支付金额
     * @returns {Promise<Object>} 支付结果
     */
    payRequest = async ({
        request,
        amount
    }) => {
        try {
            // 解析支付请求
            const invoice = parsePaymentRequest({
                request
            });
            if (!invoice) return false;

            // 检查发票是否已过期
            if (invoice.is_expired) return invoice;

            // 设置最大手续费
            const maxFee = amount * parseFloat("0.001");

            // 配置支付参数
            const params = {
                lnd,
                request,
                pathfinding_timeout: 60000,
                tokens: 0,
                max_fee: 0
            };
            if (!invoice.tokens) params.tokens = amount;
            params.max_fee = maxFee;
            if (amount <= 100) params.max_fee = amount * 0.1;

            // 清除路由记忆
            await deleteForwardingReputations({
                lnd
            });

            // 执行支付
            const payment = await payViaPaymentRequest(params);
            return payment;
        } catch (error) {
            logger.error(`payRequest: ${error}`);
            return false;
        }
    };

    /**
     * 向买家支付
     * @param {Object} bot - 机器人实例
     * @param {Object} order - 订单对象
     * @returns {Promise<void>} 异步操作的结果
     */
    payToBuyer = async (bot, order) => {
        try {
            // 检查支付是否正在进行
            const isPending = await this.isPendingPayment(order.buyer_invoice);
            if (isPending) {
                return;
            }

            // 执行支付请求
            const payment = await this.payRequest({
                request: order.buyer_invoice,
                amount: order.amount,
            });

            // 查找买家用户信息
            const buyerUser = await User.findOne({
                _id: order.buyer_id
            });

            // 获取买家的语言环境
            const i18nCtx = await getUserI18nContext(buyerUser);

            // 如果发票过期，通知买家
            if (!!payment && payment.is_expired) {
                await messages.expiredInvoiceOnPendingMessage(
                    bot,
                    buyerUser,
                    order,
                    i18nCtx
                );
                return;
            }

            // 查找卖家用户信息
            const sellerUser = await User.findOne({
                _id: order.seller_id
            });

            // 如果支付成功，更新订单状态并处理相关事务
            if (!!payment && !!payment.confirmed_at) {
                logger.info(`Order ${order._id} - Invoice with hash: ${payment.id} paid`);
                order.status = 'SUCCESS';
                order.routing_fee = payment.fee;

                await order.save();
                OrderEvents.orderUpdated(order);
                await handleReputationItems(buyerUser, sellerUser, order.amount);
                await messages.buyerReceivedSatsMessage(
                    bot,
                    buyerUser,
                    sellerUser,
                    i18nCtx
                );
                await messages.rateUserMessage(bot, buyerUser, order, i18nCtx);
            } else {
                // 如果支付失败，记录待处理支付并通知买家
                await messages.invoicePaymentFailedMessage(bot, buyerUser, i18nCtx);
                const pp = new PendingPayment({
                    amount: order.amount,
                    payment_request: order.buyer_invoice,
                    user_id: buyerUser._id,
                    description: order.description,
                    hash: order.hash,
                    order_id: order._id,
                });
                await pp.save();
            }
        } catch (error) {
            logger.error(`payToBuyer catch: ${error}`);
        }
    };

    /**
     * 检查支付是否待处理
     * @param {string} request - 支付请求字符串
     * @returns {Promise<boolean>} 支付是否待处理的状态
     */
    isPendingPayment = async request => {
        try {
            const {
                id
            } = parsePaymentRequest({
                request
            });
            const {
                is_pending
            } = await getPayment({
                lnd,
                id
            });

            return !!is_pending;
        } catch (error) {
            const message = error.toString();
            logger.error(`isPendingPayment catch error: ${message}`);
            return false;
        }
    };
}
import { APP } from '@app/app.config'

const { createHash, randomBytes } = require('crypto')
const { logger } = require('./logger')
const lightning = require('lightning')
const { lnd } = require('./connect')
const opennode = require('opennode')

export class HoldInvoice {
    constructor() { }

    crateInvoice = async (description, amount) => {
        try {
            const randomSecret = () => randomBytes(32)
            const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')
            // We create a random secret
            const secret = randomSecret()
            const expiresAt = new Date()
            expiresAt.setSeconds(expiresAt.getSeconds() + 3600)

            const hash = sha256(secret)
            const cltv_delta = parseInt('144') //(process.env.HOLD_INVOICE_CLTV_DELTA);
            const { request, id } = await lightning.createInvoice({
                cltv_delta,
                lnd,
                description,
                secret: secret.toString('hex'),
                tokens: amount,
                expires_at: expiresAt
            })

            return { request }
        } catch (error) {
            logger.error(error)
        }
    }

    crateEmptyInvoice = async () => {
        try {
            const randomSecret = () => randomBytes(32)
            const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')
            // We create a random secret
            const secret = randomSecret()
            const expiresAt = new Date()
            expiresAt.setSeconds(expiresAt.getSeconds() + 3600)

            const hash = sha256(secret)
            const cltv_delta = parseInt('144') //(process.env.HOLD_INVOICE_CLTV_DELTA);
            const { request, id } = await lightning.createInvoice({
                cltv_delta,
                lnd,
                secret: secret.toString('hex'),
                expires_at: expiresAt
            })

            return { request }
        } catch (error) {
            logger.error(error)
        }
    }

    createHoldInvoice = async ({ description, amount }) => {
        try {
            const randomSecret = () => randomBytes(32)
            const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')
            // We create a random secret
            const secret = randomSecret()
            const expiresAt = new Date()
            expiresAt.setSeconds(expiresAt.getSeconds() + 3600)

            const hash = sha256(secret)
            const cltv_delta = parseInt('144') //(process.env.HOLD_INVOICE_CLTV_DELTA);
            const { request, id } = await lightning.createHodlInvoice({
                cltv_delta,
                lnd,
                description,
                id: hash,
                tokens: amount,
                expires_at: expiresAt
            })

            // We sent back the response hash (id) to be used on testing
            return { request, hash: id, secret: secret.toString('hex') }
        } catch (error) {
            logger.error(error)
        }
    }

    settleHoldInvoice = async ({ secret }) => {
        try {
            await lightning.settleHodlInvoice({ lnd, secret })
        } catch (error) {
            logger.error(error)
        }
    }

    cancelHoldInvoice = async ({ hash }) => {
        try {
            await lightning.cancelHodlInvoice({ lnd, id: hash })
        } catch (error) {
            logger.error(error)
        }
    }

    getInvoice = async ({ hash }) => {
        try {
            return await lightning.getInvoice({ lnd, id: hash })
        } catch (error) {
            logger.error(error)
        }
    }

    getInvoiceByApi = async (payload) => {
        opennode.setCredentials(APP.openNodeApiKey, 'live')

        const charge = {
            amount: Number(payload.amount),
            description: payload.description,
            // "currency": "USD",
            // "customer_email": payload.from,
            // "notif_email": payload.to,
            customer_name: payload.to,
            order_id: payload.user2Id.toString(),
            callback_url: 'https://cyclonpixel.com/trade/cbChargeTransfer',
            success_url: 'https://cyclonpixel.com/trade/successChargeTransfer',
            auto_settle: false,
            ttl: 1440
        }

        const chargeRes = await opennode
            .createCharge(charge)
            .then((charge) => {
                console.log(charge)
                return charge
            })
            .catch((error) => {
                console.error(`${error.status} | ${error.message}`)
                throw new Error(error.message)
            })
        return chargeRes
    }
}

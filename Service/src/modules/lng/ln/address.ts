const { createChainAddress, getChainAddresses, getChainBalance } = require('ln-service')
const opennode = require('opennode')
import { APP } from '@app/app.config'
import axios from 'axios'

const { logger } = require('./logger')
const { lnd } = require('./connect')
export class AddressList {
  constructor() { }

  async genAddress() {
    // const format = 'p2tr';
    // const { address } = await createChainAddress({ format, lnd });
    // return address
    try {
      const options = {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: APP.openNodeApiKey
        },
        body: JSON.stringify({ min_amt: 1, max_amt: 500000000, description: 'My LNURL-Pay description' })
      }

      const response = await fetch('https://api.opennode.com/v2/static-ln-addresses', options)
      if (!response) {
        throw new Error(`HTTP error!`)
      }
      const result = await response.json()
      return result.data.uri
    } catch (error) {
      console.error('Error fetching data:', error)
      // 可以根据需要返回一个默认值或抛出异常
      return null // 或者 throw error;
    }
  }

  async getAddressList() {
    const numberOfChainAddresses = (await getChainAddresses({ lnd })).addresses
    return numberOfChainAddresses
  }

  async getBalance() {
    const chainBalance = (await getChainBalance({ lnd })).chain_balance
    return chainBalance
  }
}

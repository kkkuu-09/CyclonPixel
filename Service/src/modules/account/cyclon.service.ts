import { message } from 'telegraf/filters'
import { UserService } from '../user/user.service'
import { APP } from '@app/app.config'
import axios from 'axios'
import { Injectable } from '@nestjs/common'
import { addressProfile, awardData, signData, userProfile } from './account.dto'

@Injectable()
export class CyclonpixelService {
  constructor() { }

  /**
   * 获取用户积分获取情况
   */
  async getUserCyclonpixel(tgId: number, ip: string, userName: string) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/getTgUserProfile'
    const params = {
      tgId
    }
    try {
      const getres = await axios.get(url, { params })
      return getres.data
    } catch (error) {
      console.error('Error fetching user cyclonpixel:', error)
      if (error.response.data.message == '"can not find existing tg Profile, pls create first"') {
        //立即创建一个profile
        const newData: userProfile = {
          tgId,
          tgName: userName,
          ip
        }
        const profile = this.createProfile(newData)
        return profile
      } else {
        return null
      }
    }
  }

  /**
   * 创建profile
   */
  async createProfile(newData: userProfile) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/createTgProfile'
    const data = newData
    console.log('createProfile', JSON.stringify(data))
    try {
      const getres = await axios.post(url, data)
      return getres.data
    } catch (error) {
      console.error('Error creating profile:', error)
      // throw new Error('Failed to create profile')
    }
  }

  /**
   * 向用户发放积分奖励
   */
  async awardCyclonpixelPoints(award: awardData, userName: string) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/awardCyclonpixelPoints'
    const newaward = award
    try {
      const getres = await axios.post(url, newaward)
      return getres.data
    } catch (error) {
      console.error('Error awarding cyclonpixel points:', error)
      if (error.response.data.message == '"can not find existing tg Profile, pls create first"') {
        //立即创建一个profile
        const newData: userProfile = {
          tgId: award.tgId,
          tgName: userName,
          ip: award.ip
        }
        const profile = await this.createProfile(newData)
        return this.awardCyclonpixelPoints(award, userName)
      } else {
        return null
      }
    }
  }

  /**
   * 绑定okx地址
   */
  async connectOkxMantleEvmAddress(addressInfo: addressProfile, userName: string) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/connectOkxMantleEvmAddress'
    const newaddress = addressInfo
    try {
      const getres = await axios.post(url, newaddress)
      return getres.data
    } catch (error) {
      console.error('Error connecting OKX address:', error)
      if (error.response.data.message == '"can not find existing tg Profile, pls create first"') {
        //立即创建一个profile
        const newData: userProfile = {
          tgId: addressInfo.tgId,
          tgName: userName,
          ip: addressInfo.ip
        }
        const profile = await this.createProfile(newData)
        return this.connectOkxMantleEvmAddress(addressInfo, userName)
      } else {
        return null
      }
    }
  }

  /**
   * 绑定aptos地址
   */
  async connectAptosAddress(addressInfo: addressProfile, userName: string) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/connectOkxMovementAddress'
    const newaddress = addressInfo
    try {
      const getres = await axios.post(url, newaddress)
      return getres.data
    } catch (error) {
      console.error('Error connecting Movement address:', error)
      if (error.response.data.message == '"can not find existing tg Profile, pls create first"') {
        //立即创建一个profile
        const newData: userProfile = {
          tgId: addressInfo.tgId,
          tgName: userName,
          ip: addressInfo.ip
        }
        const profile = await this.createProfile(newData)
        return this.connectAptosAddress(addressInfo, userName)
      } else {
        return null
      }
    }
  }

  /**
   * 签到签名验证
   * @param payload
   * @returns
   */
  async recordOkxMantleSignHash(tgId: number, ip: string, userName: string, body: signData) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/recordOkxMantleSignHash'
    console.log('recordOkxMantleSignHash', JSON.stringify(body))
    try {
      const getres = await axios.post(url, body)
      console.log('recordOkxMantleSignHashResult', JSON.stringify(getres.data))
      return getres.data
    } catch (error) {
      console.error('Error connecting OKX address:', error)
      if (error.response.data.message == '"can not find existing tg Profile, pls create first"') {
        //立即创建一个profile
        const newData: userProfile = {
          tgId: tgId,
          tgName: userName,
          ip: ip
        }
        const profile = await this.createProfile(newData)
        return this.recordOkxMantleSignHash(tgId, ip, userName, body)
      } else {
        return null
      }
    }
  }

  /**
   * 签到签名验证
   * @param payload
   * @returns
   */
  async recordOkxMovementSignHash(tgId: number, ip: string, userName: string, body: signData) {
    const url = APP.CYCLONPIXEL_URL + '/c1/rat/recordOkxMovementSignHash'
    console.log('recordOkxMantleSignHash', JSON.stringify(body))
    try {
      const getres = await axios.post(url, body)
      console.log('recordOkxMovementSignHashResult', JSON.stringify(getres.data))
      return getres.data
    } catch (error) {
      console.error('Error connecting OKX address:', error)
      if (error.response.data.message == '"can not find existing tg Profile, pls create first"') {
        //立即创建一个profile
        const newData: userProfile = {
          tgId: tgId,
          tgName: userName,
          ip: ip
        }
        const profile = await this.createProfile(newData)
        return this.recordOkxMovementSignHash(tgId, ip, userName, body)
      } else {
        return null
      }
    }
  }
}

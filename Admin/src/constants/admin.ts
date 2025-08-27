/**
 * @file Auth constant
 * @author Surmon <https://github.com/surmon-china>
 */

export interface AdminProfile {
  id?: number
  name: string
  username?: string
  slogan: string
  avatar: string
  permissions?: string
  password?: string
  new_password?: string
}

export interface Admin extends AdminProfile {
  __alias?: undefined
  updatedAt?: string
  createdAt?: string
}

/**
 * @file Auth token interface
 * @module module/auth/interface
 * @author Antorny <https://github.com/surmon-china>
 */

export interface TokenResult {
    user: any
    access_token: string
    expires_in: number
}

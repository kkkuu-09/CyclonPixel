/**
 * @file UserOnly guard
 * @module guard/admin-only
 * @author Antorny <https://github.com/surmon-china>
 */

import { AuthGuard } from '@nestjs/passport'
import { ExecutionContext, Injectable } from '@nestjs/common'
import { HttpUnauthorizedError } from '@app/errors/unauthorized.error'
import { UNDEFINED } from '@app/constants/value.constant'

/**
 * @class UserOnlyGuard
 * @classdesc Token existed -> Token activated -> Token data validated
 * @example ```@UseGuards(UserOnlyGuard)```
 */
@Injectable()
export class UserOnlyGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    return super.canActivate(context)
  }

  handleRequest(error, authInfo, errInfo) {
    if (authInfo?.data?.openid && !error && !errInfo) {
      return authInfo.data
    } else {
      throw error || new HttpUnauthorizedError(UNDEFINED, errInfo?.message)
    }
  }
}

export type UserTokenDetail = {
  openid: string,
  type: string
}

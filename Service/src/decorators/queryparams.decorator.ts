/**
 * @file QueryParams decorator
 * @module decorator/queryparams
 * @author Antorny <https://github.com/surmon-china>
 */

import { Request } from 'express'
import { createParamDecorator, ExecutionContext, Param } from '@nestjs/common'

export interface QueryVisitor {
    ip: string | null
    ua?: string
    origin?: string
    referer?: string
}

export interface QueryCookies {
    [key: string]: string
}

export interface QueryParamsResult {
    /** admin role state */
    isAuthenticated: boolean
    isUnauthenticated: boolean
    /** original route params */
    params: Record<string, string>
    /** original query params */
    query: Record<string, string>
    /** visitor cookies */
    cookies: QueryCookies
    /** visitor info */
    visitor: QueryVisitor
    /** original request */
    request: Request
}

/**
 * @function QueryParams
 * @example `@QueryParams()`
 * @example `@QueryParams('query')`
 */
export const QueryParams = createParamDecorator(
    (field: keyof QueryParamsResult, context: ExecutionContext): QueryParamsResult => {
        const request = context.switchToHttp().getRequest<Request>()

        // from passport middleware
        // https://github.com/jaredhanson/passport/blob/master/CHANGELOG.md
        // http://www.passportjs.org/docs/configure/
        const isAuthenticated = request.isAuthenticated()
        const isUnauthenticated = request.isUnauthenticated()

        const ip =
            (request.headers['x-forwarded-for'] as string) ||
            (request.headers['x-real-ip'] as string) ||
            request.socket.remoteAddress ||
            request.ip ||
            request.ips[0]

        const visitor: QueryVisitor = {
            ip: ip.replace('::ffff:', '').replace('::1', '') || null,
            ua: request.headers['user-agent'],
            origin: request.headers.origin,
            referer: request.headers.referer
        }

        const result = {
            isAuthenticated,
            isUnauthenticated,
            params: request.params,
            query: request.query as any,
            cookies: request.cookies,
            visitor,
            request
        }

        return field ? result[field] : result
    }
)

export const ParamNumber = (key: string) => {
    return Param(key, {
        transform: (value) => {
            try {
                return Number(value)
            } catch (e) {
                throw '参数错误'
            }
        }
    })
}

export const ReqUser = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest()
    return request.user
})

export const ReqAdmin = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest()
    if (!request.user.data.id) {
        throw '非法管理员'
    }
    return request.user.data
})

export const ReqOriginBody = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest()
    return request.body
})

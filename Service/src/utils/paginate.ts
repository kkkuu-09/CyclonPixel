/**
 * @file mongoose paginate plugin
 * @module utils/paginate
 * @author Antorny <https://github.com/surmon-china>
 */

import _merge from 'lodash/merge'
import type { Model, Document, Schema, FilterQuery, QueryOptions } from 'mongoose'
import { ApiProperty } from '@nestjs/swagger'

export class PaginateResult<T> {
    // @ApiProperty()
    rows: Array<T>
    @ApiProperty({
        description: '搜索结果总数'
    })
    total: number
    @ApiProperty({
        description: '单页数量'
    })
    pageSize: number
    @ApiProperty({
        description: '页码'
    })
    pageNum: number
}

// export interface PaginateResult<T> {
//   documents: Array<T>
//   total: number
//   page: number
//   pageSize: number
//   total: number
// }

export type PaginateQuery<T = any> = FilterQuery<T>
export interface PaginateOptions {
    /** paginate options */
    pageNum?: number
    pageSize?: number
    dateSort?: 1 | -1
    /** original options */
    projection?: string | object | null
    /** mongoose queryOptions */
    sort?: QueryOptions['sort']
    lean?: QueryOptions['lean']
    populate?: QueryOptions['populate']
    /** original options for `model.find` */
    $queryOptions?: QueryOptions
}

const DEFAULT_OPTIONS: Required<Pick<PaginateOptions, 'pageNum' | 'pageSize' | 'dateSort' | 'lean'>> = Object.freeze({
    pageNum: 1,
    pageSize: 16,
    dateSort: -1,
    lean: false
})

export interface PaginateModel<T extends Document> extends Model<T> {
    paginate(query?: PaginateQuery<T>, options?: PaginateOptions): Promise<PaginateResult<T>>
}

export function mongoosePaginate(schema: Schema) {
    schema.statics.paginate = paginate
}

export function paginate<T>(this: Model<T>, filterQuery: PaginateQuery<T> = {}, options: PaginateOptions = {}) {
    const { pageNum, pageSize, dateSort, projection, $queryOptions, ...resetOptions } = _merge(
        { ...DEFAULT_OPTIONS },
        { ...options }
    )

    const findQueryOptions = {
        ...resetOptions,
        ...$queryOptions
    }

    // query
    const countQuery = this.countDocuments(filterQuery).exec()
    const pageQuery = this.find(filterQuery, projection, {
        skip: (pageNum - 1) * pageSize,
        limit: pageSize,
        sort: dateSort ? { _id: dateSort } : findQueryOptions.sort,
        ...findQueryOptions
    }).exec()

    return Promise.all([countQuery, pageQuery]).then(([countResult, pageResult]) => {
        const result: PaginateResult<T> = {
            rows: pageResult,
            total: countResult,
            pageNum,
            pageSize
            // total: Math.ceil(countResult / pageSize) || 1
        }
        return result
    })
}

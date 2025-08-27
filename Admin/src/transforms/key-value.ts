/**
 * @file BIZ key value transformer
 * @author Surmon <https://github.com/surmon-china>
 */

import { GeneralKeyValue } from '@/constants/general'

export const getKeyValueObject = (kvs: GeneralKeyValue[]): { [key: string]: string } => {
  return kvs.length ? kvs.reduce((v, c) => ({ ...v, [c.name]: c.value }), {}) : {}
}

export const getKeyValue = (kvs: GeneralKeyValue[], key: string): string | void => {
  return kvs.length ? getKeyValueObject(kvs)[key] : void 0
}

export const getSearchParamsObject = (
  params: URLSearchParams,
  keys?: string[]
): Record<string, any> => {
  if (!keys) {
    return [...params.entries()].reduce((v, [key, value]) => ({ ...v, [key]: value }), {})
  }
  return keys.reduce((v, key) => ({ ...v, [key]: params.get(key) || void 0 }), {})
}

export function clearEmptyKeys<T>(params: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(params as unknown as Record<any, any>).filter(
      ([key, value]) => value !== undefined
    )
  ) as Partial<T>
}

export const getOptions = (params: Record<any, any>) => {
  return Object.entries(params).map(([value, label]) => ({
    label,
    value: Number(value)
  }))
}
export const getOptionsString = (params: Record<any, any>) => {
  return Object.entries(params).map(([value, label]) => ({
    label,
    value
  }))
}

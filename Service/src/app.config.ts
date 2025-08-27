import { isDevEnv } from './app.environment'
/**
 * @file App config
 * @module app/config
 * @author Antorny <https://github.com/surmon-china>
 */

import path from 'path'
import yargs from 'yargs'

const ROOT_PATH = path.join(__dirname, '..')

const packageJSON = require(path.resolve(ROOT_PATH, 'package.json'))

const argv = yargs.argv as Record<string, string | void>
console.log(argv)
export const APP = {
  PORT: 7001,
  ROOT_PATH,
  DEFAULT_CACHE_TTL: 0,
  MASTER: 'Antorny',
  NAME: 'CyclonpixelService',
  URL: 'https://cyclonpixel.com',
  ADMIN_EMAIL: argv.admin_email || 'admin email, e.g. admin@example.com',
  FE_NAME: 'cyclonpixel.com',
  FE_URL: 'https://cyclonpixel.com',
  STATIC_URL: 'https://cyclonpixel.com/static',
  CYCLONPIXEL_URL: 'https://cyclonpixel.com/',
  DOMAIN: 'cyclonpixel.com',
  openNodeApiKey: 'a01c6a13-733c-4c72-bc39-5e9091fe93b7', //'319fbba8-7b93-4953-8e3f-27fd022b6f18'
  opneWithDrawApiKey: 'ae73a193-b313-49d6-a29b-112ed8859911'
}

export const PROJECT = {
  name: packageJSON.name,
  version: packageJSON.version,
  author: packageJSON.author,
  homepage: packageJSON.homepage,
  documentation: packageJSON.documentation,
  repository: packageJSON.repository.url
}

export const CROSS_DOMAIN = {
  allowedOrigins: ['*'],
  allowedReferer: 'cyclonpixel.com'
}

export const MONGO_DB = {
  uri: argv.db_uri || `mongodb://127.1.1.1:27017/NodePress`
}

export const REDIS = {
  namespace: argv.redis_namespace || packageJSON.name,
  host: argv.redis_host || '127.0.0.1', //'156.240.120.223', //
  port: argv.redis_port || 6379,
  username: argv.redis_username || '',
  password: argv.redis_password || 'Root@2024'
}

export const AUTH = {
  expiresIn: argv.auth_expires_in || 3600,
  data: argv.auth_data || { user: 'admin' },
  jwtSecret: argv.auth_key || 'cyclon_qwertyuiop',
  defaultPassword: argv.auth_default_password || 'cyclon_qwertyuiop'
}

export const EMAIL = {
  port: 587,
  host: argv.email_host || 'smtp.qq.com',
  account: argv.email_account || '399470670@qq.com',
  password: argv.email_password || 'obzppkmtmpxxbiaf',
  from: `"${APP.FE_NAME}" <${argv.email_from || argv.email_account}>`
}

export const MYSQL_DB = {
  type: 'mysql',
  host: '127.0.0.1', //'156.240.120.223', //
  port: 3306, //isDevEnv ? 3306 : 12306,
  username: 'CyclonPixel',
  password: 'P6PNPW4dKjjrcb7D',
  database: 'cyclonpixel',
  entities: [],
  synchronize: true
}

export const DISQUS = {
  // https://disqus.com/api/applications/<app_id> & Keep permissions: <Read, Write, Manage Forums>
  adminAccessToken: argv.disqus_admin_access_token || 'Disqus admin access_token',
  adminUsername: argv.disqus_admin_username || 'Disqus admin username',
  forum: argv.disqus_forum_shortname || 'Disqus forum shortname',
  // https://disqus.com/api/applications/
  publicKey: argv.disqus_public_key || 'Disqus application public_key',
  secretKey: argv.disqus_secret_key || 'Disqus application secret_key'
}

export const AKISMET = {
  key: argv.akismet_key || 'your Akismet Key',
  blog: argv.akismet_blog || 'your Akismet blog site, e.g. https://cyclonpixel.com'
}

// https://learn.microsoft.com/en-us/bingwebmaster/getting-access
export const BING_INDEXED = {
  site: argv.bing_site || 'your bing site url. e.g. https://cyclonpixel.com',
  apiKey: argv.bing_api_key || 'your bing webmaster api key'
}

export const GOOGLE = {
  analyticsV4PropertyId: argv.google_analytics_v4_property_id,
  jwtServiceAccountCredentials: argv.google_jwt_cred_json ? JSON.parse(argv.google_jwt_cred_json as string) : null
}

export const AWS = {
  accessKeyId: argv.aws_access_key_id as string,
  secretAccessKey: argv.aws_secret_access_key as string,
  s3StaticRegion: argv.aws_s3_static_region as string,
  s3StaticBucket: argv.aws_s3_static_bucket as string
}

export const DB_BACKUP = {
  s3Region: argv.db_backup_s3_region as string,
  s3Bucket: argv.db_backup_s3_bucket as string,
  password: argv.db_backup_file_password as string
}

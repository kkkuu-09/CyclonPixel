/**
 * @file App entry
 * @module app/main
 * @author Antorny <https://github.com/surmon-china>
 */

import helmet from 'helmet'
import passport from 'passport'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compression from 'compression'
import { NestFactory } from '@nestjs/core'
import { AppModule } from '@app/app.module'
import { HttpExceptionFilter } from '@app/filters/error.filter'
import { TransformInterceptor } from '@app/interceptors/transform.interceptor'
import { LoggingInterceptor } from '@app/interceptors/logging.interceptor'
import { ErrorInterceptor } from '@app/interceptors/error.interceptor'
import { environment, isProdEnv } from '@app/app.environment'
import logger from '@app/utils/logger'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import * as APP_CONFIG from '@app/app.config'
import { WsAdapter } from '@nestjs/platform-ws'
import { Telegraf } from 'telegraf'
import { message } from 'telegraf/filters'
import { join } from 'path'
import * as express from 'express';

// const tgbot = new Telegraf('2200551296:AAHCLxYnI3J4txvx78U3C7fDbJLCKRGRp20');

// tgbot.start((ctx) => ctx.reply('Welcome'))
// tgbot.help((ctx) => ctx.reply('Send me a sticker'))
// tgbot.on(message('sticker'), (ctx) => ctx.reply('👍'))
// tgbot.hears('hi', (ctx) => ctx.reply('Hey there'))
// tgbot.launch()
async function bootstrap() {
  // MARK: keep logger enabled on dev env
  const app = await NestFactory.create(AppModule, isProdEnv ? { logger: false } : {})
  app.enableCors({
    origin: '*', // 允许所有域访问
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
  // app.use(helmet())
  app.use(compression())
  app.use(cookieParser())
  app.use(bodyParser.json({ limit: '1mb' }))
  app.use(bodyParser.urlencoded({ extended: true }))

  //file
  // 配置文件访问  文件夹为静态目录，以达到可直接访问下面文件的目的
  const rootDir = join(__dirname, '..');
  app.use('/file', express.static(join(rootDir, '/my-uploads')));


  // MARK: Beware of upgrades!
  // https://github.com/jaredhanson/passport/blob/master/CHANGELOG.md#changed
  app.use(passport.initialize())
  app.useGlobalFilters(new HttpExceptionFilter())
  app.useGlobalInterceptors(new TransformInterceptor(), new ErrorInterceptor(), new LoggingInterceptor())
  const options = new DocumentBuilder()
    .setTitle('---')
    .setDescription(`The ${APP_CONFIG.PROJECT.name} API description`)
    .setVersion(APP_CONFIG.PROJECT.version)
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, options)
  SwaggerModule.setup('swagger', app, document, {
    swaggerOptions: {
      contentSecurityPolicy: false
    }
  })
  app.useWebSocketAdapter(new WsAdapter(app))
  // https://github.com/nestjs/nest/issues/528#issuecomment-403212561
  // https://stackoverflow.com/a/60141437/6222535
  // MARK: can't used!
  // useContainer(app.select(AppModule), { fallbackOnErrors: true, fallback: true })
  return await app.listen(APP_CONFIG.APP.PORT)
}

bootstrap().then(() => {
  logger.success(
    `${APP_CONFIG.APP.NAME} app is running!`,
    `| env: ${environment}`,
    `| port: ${APP_CONFIG.APP.PORT}`,
    `| ${new Date().toLocaleString()}`
  )
})

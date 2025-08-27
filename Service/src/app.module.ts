/**
 * @file App module
 * @module app/module
 * @author Antorny <https://github.com/surmon-china>
 */

import type { Request } from 'express'
import { APP_INTERCEPTOR, APP_GUARD, APP_PIPE } from '@nestjs/core'
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common'
import { ThrottlerGuard, ThrottlerModule, minutes } from '@nestjs/throttler'
import { AppController } from '@app/app.controller'

// framework
import { CacheInterceptor } from '@app/interceptors/cache.interceptor'
import { ValidationPipe } from '@app/pipes/validation.pipe'

// middlewares
import { CorsMiddleware } from '@app/middlewares/cors.middleware'
import { OriginMiddleware } from '@app/middlewares/origin.middleware'

// universal modules
import { DatabaseModule } from '@app/processors/database/database.module'
import { CacheModule } from '@app/processors/cache/cache.module'
import { HelperModule } from '@app/processors/helper/helper.module'

// BIZ helper module
import { ExtensionModule } from '@app/modules/extension/extension.module'

// BIZ modules
import { AuthModule } from '@app/modules/auth/auth.module'
import { OptionModule } from '@app/modules/option/option.module'
import { FeedbackModule } from '@app/modules/feedback/feedback.module'
import { AnnouncementModule } from '@app/modules/announcement/announcement.module'
import { LabelModule } from '@app/modules/label/label.module'
import { CategoryModule } from '@app/modules/category/category.module'
import { ArticleModule } from '@app/modules/article/article.module'
import { CommentModule } from '@app/modules/comment/comment.module'
import { DisqusModule } from '@app/modules/disqus/disqus.module'
import { ArchiveModule } from '@app/modules/archive/archive.module'
import { VoteModule } from '@app/modules/vote/vote.module'
import { UserModule } from './modules/user/user.module'
import { SequelizeModule } from '@nestjs/sequelize'
import { MYSQL_DB } from './app.config'
import { PromotionModule } from './modules/promotion/promotion.module'
import { AccountModule } from './modules/account/account.module'
import { LngModule } from './modules/lng/lng.module'
import { LnurlModule } from './modules/lnurl/lnurl.module'
import { TradeModule } from './modules/trade/trade.module'
import { DictionaryModule } from './modules/dictionary/dictionary.module'
import { TelegrafModule } from 'nestjs-telegraf'
import { BotModule } from './modules/bot/bot.module'
import { SignInModule } from './modules/signin/signin.module'
import { WithdrawModule } from './modules/withdraw/withdraw.module'
import { UploadModule } from './modules/upload/upload.module'
import { SystemModule } from './modules/system/system.module'
import { GameModule } from './modules/game/game.module'

@Module({
  imports: [
    // https://github.com/nestjs/throttler#readme
    ThrottlerModule.forRoot([
      {
        ttl: minutes(5), // 5 minutes = 300s
        limit: 600, // 600 limit
        ignoreUserAgents: [/googlebot/gi, /bingbot/gi, /baidubot/gi],
        skipIf: (context) => {
          // Skip throttle for the front-end server.
          const request = context.switchToHttp().getRequest<Request>()
          // Work only for front-end applications running on the same host machine.
          return request.hostname === 'localhost' || ['127.0.0.1', '::1'].includes(request.ip as string)
        }
      }
    ]),
    SequelizeModule.forRoot({
      host: MYSQL_DB.host,
      port: MYSQL_DB.port,
      username: MYSQL_DB.username,
      password: MYSQL_DB.password,
      database: MYSQL_DB.database,
      autoLoadModels: true,
      dialect: 'mysql',
      define: {
        paranoid: true //软删除
      },
      // entities: [],
      synchronize: true
    }),
    // TelegrafModule.forRootAsync({
    //     useFactory: () => ({
    //         token: '2200551296:AAHCLxYnI3J4txvx78U3C7fDbJLCKRGRp20',

    //     }),
    // }),
    HelperModule,
    // DatabaseModule,
    CacheModule,
    // ExtensionModule,
    // BIZs
    BotModule,
    AuthModule,
    LngModule,
    LnurlModule,
    TradeModule,
    SignInModule,
    WithdrawModule,
    GameModule,
    LabelModule,
    // OptionModule,
    // FeedbackModule,
    // AnnouncementModule,
    // LabelModule,
    // CategoryModule,
    // ArticleModule,
    // CommentModule,
    // DisqusModule,
    // ArchiveModule,
    // VoteModule,
    UploadModule,
    SystemModule,
    UserModule,
    PromotionModule,
    AccountModule,
    DictionaryModule
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard
    },
    {
      provide: APP_PIPE,
      useClass: ValidationPipe
    }
  ]
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorsMiddleware, OriginMiddleware).forRoutes('*')
  }
}

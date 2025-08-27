import { BotService } from './bot.service';
/**
 * @file Disqus controller
 * @module module/disqus/controller
 * @author Antorny <https://github.com/surmon-china>
 */

import { Responser } from '@app/decorators/responser.decorator'
import { Controller, Get } from '@nestjs/common'
import { Telegraf } from 'telegraf'
import { tgbot } from './telegraf/connect'
import { MainContext } from './telegraf/connect'
import { UserDocument } from '../user/user.model'
import { I18nContext } from '@grammyjs/i18n'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { message } from 'telegraf/filters'
import { language } from 'googleapis/build/src/apis/language';
import { getUserI18nContext } from '@app/utils/index';
import { TelegramClient } from "telegram";

@ApiTags('机器人')
@Controller('bot')
export class BotController {
  constructor(

    // eslint-disable-next-line prettier/prettier
    private readonly botService: BotService
  ) {
    tgbot.start((ctx) => ctx.reply('Welcome'))
    tgbot.help((ctx) => ctx.reply('Send me a sticker'))
    tgbot.on(message('sticker'), (ctx) => ctx.reply('👍'))
    tgbot.hears('hi', (ctx) => ctx.reply('Hey there'))
    tgbot.command("query", async (ctx) => {
      await ctx.reply("Hi！ 我只能收到明确回复我的信息！", {
        // 让 Telegram 客户端自动向用户显示回复界面。
        reply_markup: { force_reply: true },
      });
    });
    tgbot.launch()
  }

  // --------------------------------
  // for client Disqus user
  @Get('exportshow')
  @ApiOperation({
    description: '',
    summary: '测试发送'
  })
  @Responser.handle('Export XML for Disqus import')
  async exportXML(user: UserDocument) {
    // const i18n: I18nContext = await getUserI18nContext({ language: 'zh' });
    // const text = i18n.t('take_order_cmd', { orderId: 'as5d6465qw1e5f1a6s5df' })
    const text = "*Hi\\!* _Welcome_ to [grammY](https://grammy.dev)\\."

    return await this.botService.sendMessage(
      6899001974,
      text,
      ""
    )

  }
}

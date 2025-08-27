import { Injectable } from '@nestjs/common'
import { Telegraf } from 'telegraf'
import { MainContext } from './telegraf/connect'
import { UserDocument } from '../user/user.model'
import { I18nContext } from '@grammyjs/i18n'
import { tgbot } from './telegraf/connect'
@Injectable()
export class BotService {
    echo(text: string): string {
        return `Echo: ${text}`
    }

    async sendMessage(tgid: number, text: string, params: string): Promise<any> {
        // TODO: send message
        const bot = tgbot
        const inlineKeyboard = [
            [
                {
                    text: 'More Detail',
                    url: 'https://t.me/cyclonwalletbot/mywallet?startapp=' + params
                }
                // {
                //   text: 'order',
                //   callback_data: 'https://t.me/cyclonwalletbot/mywallet?startapp=A_6899001974_inviteEarn'
                // }
            ]
        ]
        const escapedMessage = text.replace(/\./g, '\\.')

        const sendres = await bot.telegram.sendMessage(tgid, escapedMessage, {
            parse_mode: 'MarkdownV2',
            reply_markup: {
                inline_keyboard: inlineKeyboard
            }
        })

        return sendres
    }
}

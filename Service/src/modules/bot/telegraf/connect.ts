import { Telegraf } from 'telegraf'
import { message } from 'telegraf/filters'

import { Context } from 'telegraf/typings/context'
import { I18n, I18nContext } from '@grammyjs/i18n'
import { UserDocument } from '@app/modules/user/user.model'
export interface MainContext extends Context {
  match: Array<string> | null;
  i18n: I18nContext;
  user: UserDocument;
  admin: UserDocument;
}

export const tgbot = new Telegraf<MainContext>('8143708206:AAFSbshWBIImdfAJUBhdbPiNhq4DKDze_kE')

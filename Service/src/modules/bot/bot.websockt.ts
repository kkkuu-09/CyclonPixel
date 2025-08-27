import { SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets'
import { Server, Socket } from 'socket.io'
import { Telegraf } from 'telegraf'
const { message } = require('telegraf/filters')
// @WebSocketGateway(3000)
export class BotGateway {
  @WebSocketServer()
  server: Server

  handleConnection(client: Socket) {
    // 当客户端连接时触发
    console.log('Client connected!')
    const bot = new Telegraf('6993387549:AAE7QdOyFlwpNyRbApAcp9XL5fw7ueeGCYE')
    // bot.start(() => { client.send('Welcome') })
    bot.start((ctx) => ctx.reply('Welcome'))
    bot.help((ctx) => ctx.reply('Send me a sticker'))
    bot.on(message('sticker'), (ctx) => ctx.reply('👍'))
    bot.hears('hi', (ctx) => ctx.reply('Hey there'))
    bot.launch()
  }

  handleDisconnect(client: any) {
    // 当客户端断开连接时触发
    console.log('Client disconnected!')
  }

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    // 处理客户端发送的消息
    return 'Hello from server!'
  }
}

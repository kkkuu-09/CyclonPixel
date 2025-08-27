import { Default } from 'sequelize-typescript'
/**
 * @file Business constants & interfaces
 * @module constants/biz
 * @author Antorny <https://github.com/surmon-china>
 */

// language: https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
export enum Language {
  English = 'en', // English
  Chinese = 'zh', // 简体中文
  Mixed = 'mix' // 多语言混合
}

// sort
export enum SortType {
  Asc = 1, // 升序
  Desc = -1, // 降序
  Hottest = 2 // 热序
}

// publish state
export enum PublishState {
  Draft = 0, // 草稿
  Published = 1, // 已发布
  Recycle = -1 // 回收站
}

// public state
export enum PublicState {
  Public = 1, // 公开
  Secret = -1, // 私密
  Reserve = 0 // 保留（限制）
}

// origin state
export enum OriginState {
  Original = 0, // 原创
  Reprint = 1, // 转载
  Hybrid = 2 // 混合
}

// comment state
export enum CommentState {
  Auditing = 0, // 待审核
  Published = 1, // 通过正常
  Deleted = -1, // 已删除
  Spam = -2 // 垃圾评论
}

export enum AccountLogTypes {
  Recharge = 0, // 充值
  Withdraw = 1, // 提现
  Charge = 2, // 消费
  Refund = 3, // 偿还
  Commission = 4, // 佣金积分
  PayBack = 5 // 退款
}
export enum TradeTypes {
  //站内转账
  Intratransfer = 0,
  //外部充值
  Externalrecharge = 1,
  //外部转出
  Externaldisburse = 2,
  //积分发放
  Issuance = 3
}

export enum LabelState {
  //启用
  Enable = 1,
  //禁用
  Disable = 2,
}

//提现状态
export enum WithdrawState {
  //待处理
  Pending = 0,
  //通过
  Passed = 1,
  //已取消
  Canceled = 2,
  //已拒绝
  Rejected = 3,
  //成功
  Success = 4,
  //失败
  Failed = 5
}

//系统设置状态
export enum SystemState {
  //可用
  Enable = 1,
  //禁用
  Disable = 2,
  //删除
  Deleted = 3
}

//系统设置类型
export enum SystemTypes {
  //系统设置
  System = 1,
  //海报
  Banner = 2,
  //广告
  Advert = 3,
  //金刚区
  Kuang = 4,
  //菜单
  Menu = 5,
  //链接
  Link = 6,
  //二维码
  Qrcode = 7,
}

export enum GameState {
  //正常
  Normal = 1,
  //禁用
  Disable = 2,
  //删除
  Deleted = 3
}

export enum GameTypes {
  //Tg游戏
  TgGame = 0,
  //普通游戏
  Game = 1,
  //外部游戏
  ExternalGame = 2
}

//转账状态
export enum TransferState {
  //待接收
  Waiting = -1,
  //待处理
  Pending = 0,
  //已处理
  Processed = 1,
  //已取消
  Canceled = 2,
  //已拒绝
  Rejected = 3,
  //成功
  Success = 4,
  //失败
  Failed = 5,
  //已过期
  Expired = 6
}

export enum DefaultTypes {
  //默认类型（注册等默认）不显示，后台默认
  Default = 1,
  //固定 （长期有效）
  Fixed = 2,
  //推荐 （常用）
  Recommend = 3,
  //热门 （部分页面突出）
  Hot = 4
}

export enum SignInTypes {
  //默认类型
  SignIn = 1,
  //固定
  ReSignIn = 2
}

export enum PromotionTypes {
  //通用
  Commont = -1,
  //注册
  Register = 0,
  //邀请
  Invite = 1,
  // 指示操作类型为处理Telegram链接/频道
  TgLink = 2,
  // 表示操作为加入特定群组
  JoinGroup = 3,
  // 表示操作为打开应用程序
  OpenApp = 4,
  // 表示操作为玩某个游戏
  PlayGame = 5,
  // 机器人
  Bot = 6,
  // 表示操作为处理Twitter链接
  TwitterLink = 7,
  // 表示操作为浏览网页
  BrowseWeb = 8,
  // 内部页面
  InnerPage = 9,
  // 分享
  Share = 10
}

export enum PromotionStatus {
  //待确认
  Pending = 0,
  //已确认
  Confirmed = 1,
  //已拒绝
  Rejected = 2
}

export enum PromotionTakeStatus {
  //待领取
  Pending = 0,
  //已领取
  Claimed = 1,
  //已过期
  Expired = 2,
}

export const GUESTBOOK_POST_ID = 0
export const ROOT_COMMENT_PID = 0
export const ROOT_FEEDBACK_TID = 0

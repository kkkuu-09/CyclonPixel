<template>
  <view class="content-wrap">
    <view class="main">
      <view class="navbar">
        <view class="historylst" @click="jumpToHis">
          <view class="btn">
            <image mode="widthFix" src="@/static/icon/start.svg"></image>
          </view>
          <view class="wdtext"> WD HIST</view>
        </view>
        <view id="ton-connect"></view>
        <!-- <view class="disconnect"> </view> -->
      </view>
      <!-- new page -->
      <!-- 用户信息 -->
      <view class="headers" style="margin-top: 16px;">
        <view class="flex-b-c">
          <view class="">
            <view class="uname">
              Hello,{{ userinfo.username || 'Cycer' }}
            </view>
            <!--						<view class="lv">-->
            <!--							LV:{{ userinfo.level || 0 }}-->
            <!--						</view>-->

            <view class="lv" v-if="walletAddress || tgUser">
              LV:{{ userinfo.level || 0 }}
            </view>
            <view class="lv" v-else>
              请先连接钱包
            </view>

          </view>
          <view class="" @click="jumpToInvite">
            <view class="user-info__avatar tn-bg-grey--light flex-b-c">
              <view class="tn-shadow-blur" style="
	  				  background-image: url('https://static.zscmct.com/avatar3.png');
	  				  width:100%;
	  				  height:100%;
	  				  background-size: cover;
	  				"></view>
            </view>

          </view>
        </view>
        <view class="" style="margin-top: 10px;">
          <view class="flex-b-c" style="font-size: 12px;color: #666;">
            <text>NEXT LEVEL:</text>
            <view class="">
              <text>{{ userinfo.experience || 0 }}</text>
              <text>/</text>
              <text>{{ exTotal }}</text>
            </view>
          </view>
          <u-line-progress :percent="expreienceValue" :show-percent="false" inactive-color="#9acafc"
                           active-color="#2979ff"></u-line-progress>
        </view>
      </view>
      <!-- 列表展示 -->

    </view>
    <view class="nav-wrap">
      <view class="item" @click="sendTrade()">
        <view>
          <image src="@/static/image/main_ico_transfer.webp"/>
        </view>
        <view class="titletext">send</view>
      </view>
      <view class="item" @click="gainTrade()">
        <view>
          <image src="@/static/image/main_ico_receive.webp"/>
        </view>
        <view class="titletext">receive</view>
      </view>
      <view class="item" @click="withDraw()">
        <view>
          <image src="@/static/image/withdraw.png"/>
        </view>
        <view class="titletext">withdraw</view>
      </view>
      <!-- <view class="item" @click="handleToPage('/pages/rate/conversion')">
        <view><image src="@/static/icon/rate.png" /></view>
        <text>换汇</text>
      </view> -->
    </view>

    <view class="scard">
      <view class="securitytips">
        <view class="about">Salvo Points</view>
        <view class="flextips">
          <view class="stips">
            <view class="stipstext"> Balance</view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ amount.amount }}
              </view>
            </view>
          </view>
          <view class="divider"></view>
          <view class="stips">
            <view class="stipstext"> Task Incom</view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ tincom }}
              </view>
            </view>
          </view>
          <view class="divider"></view>
          <view class="stips">
            <view class="stipstext"> Invite Incom</view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ iincome }}
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view>
      <view class="Tradetitle">History</view>
      <view class="list-wrap">
        <view style="width: 100%;">
          <view class="" v-for="(value, key) in showList">
            <view class="datetext">
              {{ key }}
            </view>
            <view class="items" v-for="trade in value">
              <view class="item card" v-if="trade.type == 'send'">
                <view class="icon-wrap">
                  <view class="uicon blue">
                    <u-icon name="arrow-up-fill"></u-icon>
                  </view>
                  <u-line class="u-line" length="50rpx" border-style="dotted" color="#333333"
                          direction="col"></u-line>
                </view>

                <view class="left">
                  <view class="top">
                    <view>send</view>
                    <view class="typelogo">
                      <image style="width: 20px; height: 20px" :src="trade.typelogo"
                             mode="widthFix">
                      </image>
                    </view>
                  </view>
                  <view class="address">to：{{ trade.trader }}</view>
                  <view class="time">{{ trade.time }}</view>
                </view>
                <view class="right send">
                  <view class="amountsize">-{{ trade.amount }}</view>
                  <view class="labelsize">
                    {{ trade.unit }}
                  </view>
                </view>
              </view>
              <view class="item card" v-else>
                <view class="icon-wrap">
                  <view class="uicon red"></view>
                  <u-line class="u-line" length="50rpx" border-style="dotted" color="#333333"
                          direction="col"></u-line>
                </view>

                <view class="left">
                  <view class="top">
                    <view>receive</view>
                    <view class="typelogo">
                      <image style="width: 20px; height: 20px" :src="trade.typelogo"
                             mode="widthFix">
                      </image>
                    </view>
                  </view>
                  <view class="address">from：{{ trade.trader }}</view>
                  <view class="time">{{ trade.time }}</view>
                </view>
                <view class="right receive">
                  <view class="amountsize">
                    <view>+{{ trade.amount }}</view>
                  </view>
                  <view class="labelsize" v-for="label in trade.unit.split(' ')">
                    {{ label }}
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>


  </view>
</template>
<script>
import {
  openQrScanner,
  closeQrScanner,
  isQrScannerOpened,
} from "@telegram-apps/sdk";
import WebApp from "@twa-dev/sdk";
import {
  forEach
} from "lodash";
import {
  getAccount,
} from "../../api/user";
import {
  getMyTradeList
} from "@/api/trade.js";
import {
  getChainInfo,
  getTokenInfo
} from "@/utils/uxuy.js";
import {
  getToken
} from "@/api/dictionary.js";
import {
  getDictionary
} from "../../api/dictionary";

import {
  getMyCompleteLog
} from "../../api/promotions";
import {
  Bot
} from "../../utils/config";
import {
  getNextLevel
} from "@/api/system.js"
import {
  getUserInfo,
  getUserProfile
} from "@/api/user.js";
import {
  Address
} from "@ton/core/dist/address/Address";
import * as TON_CONNECT_UI from "@tonconnect/ui/dist/tonconnect-ui.min.js";

export default {
  computed: {
    expreienceValue() {
      return Math.min((this.userinfo.experience / this.exTotal) * 100, 100)
    }
  },
  onLoad(option) {
    // WebApp.showAlert('Hey there!');
    // console.log(WebApp.initData)
    this.seltoken = {
      title: option.token || "Salvo Points",
      network: option.network || "Mantle",
    };
    this.tokenId = 24, //option.tokenId;
        this.getUserInfo();
    // const dlist = this.groupByDate(this.tradeList);

    this.getTokenInfo();
    // this.getTokenAmount(this.seltoken.title);
    this.getNextLevelNeed();
  },
  onShow() {

    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    const walletAddress = uni.getStorageSync("address");

    if (!tgUser && !walletAddress) {
      // 未登录，清空用户信息
      this.userinfo = {};
      return;
    }

    // 已登录，再请求用户信息
    this.getUser();

    this.getAccountInfo(this.seltoken.title, this.seltoken.network);
    this.isConnected = uni.getStorageSync("isConnected") || false;
    this.address = uni.getStorageSync("address") || "";
    uni.setStorageSync("number", "1");

    // this.getUserInfo();
    // this.getUserProfile();
    this.$nextTick(() => {
      this.tonConnectUI = new TON_CONNECT_UI.TonConnectUI({
        manifestUrl: "https://cyclonpixel.com/static/tonconnect-manifest.json",
        buttonRootId: "ton-connect",
      });
      this.tonConnectUI.uiOptions = {
        twaReturnUrl: "https://t.me/easy_come_easy_go_bot/tgbot",
      };
      const unsubscribe = this.tonConnectUI.onStatusChange(
          async (walletAndwalletInfo) => {
            if (!walletAndwalletInfo) {
              uni.removeStorageSync("address");
              uni.setStorageSync("chainId", "0xxoo");
              uni.setStorageSync("isConnected", false);
              this.isConnected = false;
            } else {
              // Do something with connectedWallet if needed
              if (this.tonConnectUI.connected) {
                const currentAccount = this.tonConnectUI.account;
                const preaddress = currentAccount.address;
                const TonAddress = Address.parse(preaddress);
                const addressRes = TonAddress.toString({
                  bounceable: false,
                  testOnly: false,
                });
                console.log(TonAddress.toString());
                console.log(
                    TonAddress.toString({
                      urlSafe: false,
                    })
                );
                console.log(
                    TonAddress.toString({
                      bounceable: false,
                    })
                );
                console.log(
                    TonAddress.toString({
                      testOnly: true,
                    })
                );
                console.log(
                    TonAddress.toString({
                      bounceable: false,
                      testOnly: true,
                    })
                );
                uni.setStorageSync("wallet", "Tonkeeper");
                this.isConnected = true;
                uni.setStorageSync("isConnected", true);
                this.address = addressRes;
                uni.setStorageSync("address", addressRes);
                uni.setStorageSync("chainId", currentAccount.chain);

                uni.showToast({
                  title: "Connection Ton Successfully",
                  icon: "success",
                });
              }
            }
            // update state/reactive variables to show updates in the ui
          }
      );
    });
  },
  data() {
    return {
      iincome: 0,
      tincom: 0,
      tokenId: 24,
      chainId: 29,
      nowUser: {},
      aid: "",
      amount: {
        amount: 0,
      },
      seltoken: {},
      totalamount: 0,
      show: false,
      showList: [],
      address: "",
      token: {},
      tklist: [],
      exTotal: 10000,
      userinfo: {},
      invite: 0,
      nowUser: {
        openid: "",
      },
      address: "",
      isConnected: false,
      tonConnectUI: null,
    };
  },
  methods: {
    async getMyInvigte() {
      let pageLoad = {
        promotionType: 1,
        pageNum: 1,
        pageSize: 50, //记住修改后端设置0的时候不分页
      };
      const res = await getMyCompleteLog(pageLoad);
      if (res.status == "success") {
        let list = res.result.data;

        if (list.length > 0) {
          list.forEach((invite) => {
            this.iincome += invite.score
          })
        }
        this.tincom = this.amount.amount - this.iincome

      }
    },
    async getNextLevelNeed() {
      const res = await getNextLevel();
      if (res.status === 'success') {
        this.exTotal = res.result;
      }
    },
    jumpToInvite() {
      uni.navigateTo({
        url: "/pages/setting/newQRcode",
      })
    },
    withDraw() {
      if (!this.isConnected) {
        uni.showToast({
          title: "Connect wallet first",
          icon: "error",
        });
        return;
      }
      uni.navigateTo({
        url: "/pages/index/withdraw?token=" +
            "Salvo Points" +
            "&network=" +
            "Mantle" +
            "&tokenId=" +
            "24" +
            "&chainId=" +
            "29",
      });
      //如果没有确定的token则跳转选择token
      //   if (this.stklist.length == 1) {
      //     this.seltoken = this.stklist[0].value;
      //     this.selTokenId = this.stklist[0].id;
      //     uni.navigateTo({
      //       url:
      //         "/pages/index/withdraw?token=" +
      //         this.seltoken.label +
      //         "&network=" +
      //         this.seltoken.network +
      //         "&tokenId=" +
      //         this.selTokenId +
      //         "&chainId=" +
      //         this.seltoken.chainId,
      //     });
      //   } else {
      //     uni.navigateTo({
      //       url: "/pages/transfer/selectToken?action=send",
      //     });
      //   }
    },
    jumpToHis() {
      uni.navigateTo({
        url: "/pages/withdrawlist/index",
      });
    },
    async getUserInfo() {
      this.nowUser =
          uni.getStorageSync("user") == "" ? {} : uni.getStorageSync("user");

      if (!this.nowUser || !this.nowUser.openid) {
        this.nowUser.openid = "001";
      }
    },
    async getUser() {
      const res = await getUserInfo();
      if (res.status === 'success') {
        this.userinfo = res.result;
      }
    },


    sendByCode() {
      this.show = false;
      uni.navigateTo({
        url: "/pages/index/precodesend?accountId=" + this.aid,
      });
    },
    sendToTg() {
      this.show = false;
      uni.navigateTo({
        url: "/pages/index/send?accountId=" + this.aid,
      });
    },
    sendTrade() {
      //如果是SATS,则打开show否则直接跳转
      if (this.seltoken.title == "SATS") {
        this.show = true;
      } else {
        //传递余额以及tokenId

        uni.navigateTo({
          url: "/pages/transfer/transferDetail?tokenId=" +
              this.tokenId +
              "&balance=" +
              this.amount.amount +
              "&chainId=" +
              this.chainId,
        });
      }
    },
    gainTrade() {
      uni.navigateTo({
        url: "/pages/index/Qrcode?token=" +
            this.seltoken.title +
            "&network=" +
            this.seltoken.network,
      });
    },
    countBalance() {
      this.tklist.forEach((assets) => {
        this.totalamount += assets.amount * assets.exrate;
      });
    },
    // 获取余额
    async getAccountInfo(token, network) {
      const accres = await getAccount(token, network);
      // const porfile = await getUserProfile();

      if (accres.status == "success") {
        this.amount = {
          amount: accres.result.balance,
          title: accres.result.type,
        };
        this.aid = accres.result.id;
        this.address =
            uni.getStorageSync("address") && uni.getStorageSync("address") != "" ?
                uni.getStorageSync("address") :
                accres.result.address;
        this.getMyInvigte()
      }
      //如果是默认的 lightning 则直接获取
      if (network !== "Mantle") {
        //否则应用uxuy合并获取
        const address = uni.getStorageSync("address"); //"0x2DD5c414086F9692f943858eCB52068F393a8EDA"; //
        const tkresult = await getToken(24);
        const {
          value
        } = tkresult.result;
        this.chainId = tkresult.result.relevanceId;
        const chainres = await getDictionary(24); //await getDictionary(tkresult.result.relevanceId);
        const cvalue = chainres.result.value;
        this.token = value;
        // if (tkresult.result.default) {
        //   this.amount.amount = Number(porfile.result.data.totalPoints);
        // }
        if (value.tokenaddress == "") {
          const cres = await getChainInfo(address, value.label, cvalue.rpc[0]);
          this.token.chainamount = Number(cres.balance);
        } else {
          const tres = await getTokenInfo(
              value.chainId,
              value.tokenaddress,
              cvalue.rpc[0]
              //token合约地址
          );
          this.token.chainamount = Number(tres.balance);
        }
        this.$forceUpdate();
      }
    },

    mergeAccounts(accres, chainamount) {
      if (accres.status == "success") {
        const matchingAccount = accres.result;
        if (chainamount !== undefined) {
          const chainAmount = parseFloat(chainamount);
          const balance = parseFloat(matchingAccount.balance);

          if (!isNaN(chainAmount) && !isNaN(balance)) {
            this.amount.amount = chainAmount + balance;
          } else {
            // 处理无效数据的情况
            console.error("Invalid chainamount or balance values");
            this.amount.amount = parseFloat(matchingAccount.balance);
          }
        } else {
          this.amount.amount = parseFloat(matchingAccount.balance);
        }
      } else {
        this.amount.amount = parseFloat(chainamount || 0);
      }
    },

    async getTokenInfo() {
      const tkresult = await getToken(24);
      const {
        value
      } = tkresult.result;
      this.token = value;
    },
    getTokenHistory(token) {
    },
    getTokenAmount(token) {
      this.amount = this.tklist.find((tk) => tk.title === token);

      // 如果没有找到，则 this.token 会是 undefined
      if (!this.amount) {
        console.log("Token not found");
      } else {
        console.log(this.amount); // 输出: { title: 'token2', value: 'value2' }
      }
    },
    Lntransfer() {
      uni.navigateTo({
        url: "/pages/transfer/transfer?balance=" +
            this.amount.amount +
            "&&accountId=" +
            this.aid,
      });
    },
    async getUserInfo() {
      this.nowUser = uni.getStorageSync("user");

      this.getMyTrade();
    },
    async getMyTrade() {
      let pageLoad = {
        userId: this.nowUser.id,
        currency: this.seltoken.title,
        network: this.seltoken.network,
        pageNum: 1,
        pageSize: 5,
      };
      const res = await getMyTradeList(pageLoad);

      if (res.status == "success") {
        let list = res.result.data;

        const dlist = await this.groupByDate(list);
      }
    },
    groupByDate(ttlist) {
      const groups = {};

      ttlist.forEach((td) => {
        // 将时间戳转换为 Date 对象
        const date = new Date(td.createdAt);

        // 获取日期部分 (年-月-日)
        const dateString = `${date.getFullYear()}-${(date.getMonth() + 1)
            .toString()
            .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

        // 如果这一天还没有出现在分组中，则添加一个新的数组
        if (!groups[dateString]) {
          groups[dateString] = [];
        }

        const edited = {
          tradetype: td.userId == this.nowUser.id ? "send" : "receive",
          trader: td.userId == this.nowUser.id ?
              td.to ?
                  td.to :
                  "=》（waiting）" : td.from,
          time: td.confirmTime ?
              this.getTime(td.confirmTime, 1) : this.getTime(td.updatedAt, 1),
          amount: td.total,
          unit: td.currency,
          network: td.network,
          status: td.status,
          fee: td.fee,
          remark: td.remark,
          type: td.type,
          typelogo: td.type == 0 ?
              "@/static/image/trade.png" : td.type == 3 ?
                  "@/static/image/candy.png" : "@/static/image/transfer.png",
        };

        // 将当前时间戳添加到对应的日期数组中
        groups[dateString].push(edited);
      });

      // return groups;
      this.showList = groups;
    },
    getTime(time, type) {
      let today = new Date(time);
      let year = today.getFullYear(); // 获取当前年份
      let month = today.getMonth() + 1; // 获取当前月份（注意:月份从 0 开始计数，所以需要加 1）
      let day = today.getDate(); // 获取当前日（几号）
      let hour = today.getHours(); // 获取当前小时
      let minute = today.getMinutes(); // 获取当前分钟
      let second = today.getSeconds(); // 获取当前秒钟

      // 格式化输出当前时间
      let nowDate =
          year +
          "/" +
          month +
          "/" +
          day +
          "/" +
          " " +
          hour +
          ":" +
          minute;
      let nowDay = year + "/" + month + "/" + day + "/";
      let nowTime = hour + ":" + minute + ":";
      return type == 1 ? nowDate : type == 2 ? nowDay : nowTime;
    },
    async handleToPage(page) {
      uni.navigateTo({
        url: page,
      });
    },
    async OpenScan() {
      this.show = false;
      const promise = openQrScanner({
        text: "Scan some address QR",
      });
      WebApp.onEvent("qrTextReceived", (res) => {
        alert(JSON.stringify(res));
        closeQrScanner();
      });
    },
  },
};
</script>
<style lang="scss" scoped>
$primary-color: #53a6ff;

.flex-b-c {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.headers {
  .uname {
    color: #53a6ff;
    font-size: 24px;
    font-weight: 500;
  }

  .lv {
    font-size: 26px;
    font-weight: 700;
  }
}

.main {

  // padding: 0px 25px;
  .user-info__avatar {
    width: 65px;
    /* 170rpx */
    height: 65px;
    border: 4px solid rgba(255, 255, 255, 0.05);
    /* 8rpx */
    border-radius: 50%;
    overflow: hidden;
    box-shadow: 0 0 40px 0 rgba(0, 0, 0, 0.5);
    /* 80rpx */
    background-color: #1e1e1e;
  }

  .navbar {
    display: flex;
    padding: 10rpx 0;
    height: 100rpx;
    justify-content: space-between;
    width: 100%;

    .historylst {
      font-size: 0.875rem;
      line-height: 1.25rem;
      padding-left: 0.2rem;
      padding-right: 0.5rem;
      justify-content: space-around;
      border: #7f7e7e 1px dashed;
      border-radius: 100vh;
      align-items: center;
      background-color: white;
      height: 2.5rem;
      display: flex;
      width: 30%;
      cursor: pointer;

      .btn {
        margin: 0 10rpx;

        image {
          height: 50rpx;
          width: 50rpx;
        }
      }

      .wdtext {
        font-size: 10px;
        font-weight: 800;
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      }
    }

    .addOrbtn {
      display: flex;
      justify-items: center;

      .btn {
        image {
          height: 50rpx;
          width: 50rpx;
        }
      }

      .address {
        font-size: 12px;
        line-height: 50rpx;
        margin-left: 10rpx;
        width: 50%;

        //超出部分中间用点号代替
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }


  .btn {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30rpx;
    gap: 16rpx;

    .btn1 {
      max-width: 60%;
      height: 100rpx;
      background-color: $primary-color;
      border-radius: 20rpx;
      flex: 1;
      color: #fff;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 32rpx;
      font-weight: 900;
      font-family: monospace;
      letter-spacing: 4rpx;
    }

    .btn2,
    .btn3 {
      width: 100rpx;
      height: 100rpx;
      background-color: #fff;
      border-radius: 20rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }


}

.content-wrap {
  padding: 40rpx;

  background-color: #DBE6FF;

}

.divider {
  width: 100%;
  /* 分割线宽度 */
  height: 1px;
  /* 分割线高度 */
  background-color: #ccc;
  /* 灰色背景 */
}

.card-wrap {
  display: flex;
  justify-content: center;

  .card {
    width: 650rpx;
    // background: linear-gradient(to right, #000333, #2f72ff);
    // background-color: $uni-bg-assist;
    border-radius: 18rpx;
    // box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
    // color: #ffffff;
    color: #000333;
    padding: 10rpx;

    .card-title {
      text-align: center;

      image {
        width: 80px;
        height: 80px;
      }
    }

    .amount-wrap {
      margin-top: 20rpx;
      text-align: center;
      margin-bottom: 10px;

      .amount {
        font-size: 80rpx;
        font-weight: 800;

        .amountflex {
          display: flex;
          justify-content: center;
          line-height: 42px;

          .amountlabel {
            font-size: 50rpx;
            background: linear-gradient(to right, #7cc7e8, #309add);
            -webkit-background-clip: text;
            color: transparent;
          }
        }

        .camount {
          font-size: 16px;
          color: lightcoral;
        }

        .unit {
          font-size: 72rpx;
          margin-top: 10rpx;
          margin-left: 20rpx;
        }
      }

      .few {
        margin-top: 20rpx;

        .fewUnit {
          font-size: 36rpx;
          font-weight: 600;
        }

        .fewAmount {
          margin-left: 6rpx;
          font-size: $uni-font-size-lg;
        }
      }
    }

    .buttom {
      margin-top: 30rpx;
      font-size: $uni-font-size-sm;
      color: dimgrey;
    }
  }
}

.nav-wrap {
  display: flex;
  height: 120rpx;
  // padding: 20rpx 50rpx;
  color: $uni-text-color;
  // margin: 10rpx 0;
  justify-content: space-between;
  font-weight: bold;
  margin-top: 20rpx;

  // gap: 10rpx;
  .item {
    // width: 150rpx;
    // height: 150rpx;
    // display: flex;
    // flex-direction: column;
    // justify-content: center;
    // align-items: center;

    width: 31%;
    /* 设置宽度为父元素的30% */
    // padding: 20rpx;
    /* 内边距 */
    background-color: #f9f9f9;
    /* 背景颜色 */
    border-radius: 10px;
    /* 圆角 */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    /* 阴影 */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    /* 设置为内联块级元素，方便排列 */
    // margin: 10rpx;

    /* 文字居中 */
    image {
      width: 60rpx;
      height: 60rpx;
      // padding: 20rpx 20rpx 0rpx 20rpx;
    }

    .titletext {
      font-weight: 800;
    }
  }
}

.scard {
  display: flex;
  justify-content: center;
  margin-top: 20rpx;
  // background-color: #fff;
}

.securitytips {
  background-color: #fff;
  width: 100%;
  height: 120px;
  // background: linear-gradient(to right, #4c9fff, #2f72ff);
  border-radius: 18rpx;
  box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);

  justify-content: space-between;
  font-weight: 800;

  .about {
    font-size: 16px;
    margin: 10px;
    color: #000;
    font-weight: 400;
    font-family: sans-serif;
  }

  .flextips {
    // display: flex;
    // justify-content: space-between;
  }

  image {
    width: 140rpx;
    height: 150rpx;
  }

  .stips {
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 5px 16px;
    line-height: 15px;

    .stipstext {
      font-size: 15px;
      font-weight: 400;
      font-family: sans-serif;
      color: #666;

    }

    .stipsdiret {
      font-size: 16px;
      font-weight: 400;
      margin: auto 0;
    }
  }

  .slogo {
    margin-top: 18rpx;
    font-size: 13px;
    color: orangered;
  }
}

.Tradetitle {
  margin-top: 30rpx;
  // padding: 20rpx;
  font-size: 30rpx;
  font-weight: 100;
}

.list-wrap {
  display: flex;
  justify-content: center;
  height: 100vh;
  // margin-bottom: 50rpx;

  .datetext {
    margin-top: 16rpx;
    font-size: 28rpx;
    font-weight: 600;
    // color: slategrey;
  }

  .card {
    padding: 20rpx;
    width: 100%;
    height: 100%;
    background-color: $uni-bg-color-white;
    border-radius: 18rpx;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

    .receive {
      color: #1aad19;
    }
  }

  .items {
    .item {
      height: 17%;
      display: flex;
      font-size: $uni-font-size-base;
      justify-content: space-between;
      margin: 16rpx 0rpx 10rpx 0rpx;
      color: $uni-text-color;

      .icon-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;

        .uicon {
          width: 40rpx;
          height: 40rpx;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          color: #ffffff;

          &.blue {
            background-color: $uni-bg-assist;
          }

          &.red {
            background-color: $uni-color-error;
          }

          &.orange {
            background-color: $uni-color-warning;
          }
        }

        .u-line {
          color: $uni-text-color-one;
        }
      }

      .left {
        flex: 1;
        margin-left: 20rpx;

        .top {
          // font-weight: 600;
          display: flex;

          .typelogo {
            text-align: right;
            // margin-top: 5px;
            margin-left: 10px;
          }
        }

        .time {
          font-size: $uni-font-size-sm;
          color: $uni-text-color-two;
        }

        .address {
          width: 400rpx;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
      }

      .right {
        font-weight: 600;
        text-align: right;
        margin: auto 0px;

        .amountsize {
          font-size: 32rpx;
        }

        .labelsize {
          font-size: 26rpx;
        }
      }
    }
  }
}

.pop {
  height: 440px;

  image {
    width: 100px;
    margin: 10px 0 0 20px;
  }
}

.poptitle {
  margin: 20px;
  font-size: 20px;
  font-weight: 900;
  font-family: monospace;
}

.popcard {
  padding: 10px;
  font-size: 16px;
  color: #333;
  background-color: #f5f5fa;
  border-radius: 14px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 90%;
  margin: 10px auto;
  display: flex;
  justify-content: space-between;

  .popcontext {
    width: 80%;
    display: flex;
    justify-content: space-evenly;

    .popicon {
      display: inline-block;
      padding: 14px;
      font-size: 20px;
      color: white;
      background-color: #cbe4ff;
      color: #53a6ff;
      border: none;
      border-radius: 50%;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .poptext {
      font-weight: 900;
      font-family: monospace;
      margin: auto;
      padding: 0 20rpx;
      text-align: center;
    }
  }

  .popdiret {
    color: darkgrey;
    font-size: 20px;
    margin: auto 0;
  }
}

.copyright {
  text-align: center;
  line-height: 50px;
  color: gray;
  font-weight: 400;
  font-family: monospace;
  height: 30px;
  margin: auto 0;
}

.tcardlist {
  display: flex;
  justify-content: center;
  margin-top: 20rpx;
}

.tcard {
  margin: 14rpx 0;
  width: 650rpx;
  height: 160rpx;
  background: linear-gradient(to right, #4c9fff, #f9f9f9);
  // background-color: $uni-bg-assist;
  border-radius: 18rpx;
  // box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
  color: #ffffff;
  padding: 20rpx;
  display: flex;
  justify-content: space-between;
  font-weight: 800;

  image {
    width: 120rpx;
    height: 120rpx;
  }

  .tinfo {
    display: flex;

    .tnw {
      background-color: #000333;
      border: 2px solid #ccc;
      /* 原先的边框样式 */
      position: relative;
      bottom: 25px;
      right: -45px;
      width: 26px;
      height: 26px;
      border-radius: 12px;
      color: white;
      font-size: 9px;
      // line-height: 24px;
      padding: 6px 0;
      text-align: center;
    }
  }

  .tcontext {
    margin-left: 16px;
    margin-top: 10px;
  }

  .ttext {
    font-size: 20px;
    font-weight: 800;
    font-family: monospace;
    color: black;
  }

  .sub {
    color: gray;
    margin-top: 6px;
    margin-left: 5px;
    font-size: 14px;
    font-weight: 400;
  }

  .tbalance {
    margin-top: 10px;

    .btext {
      text-align: right;
      margin-top: 2px;
      font-size: 18px;
      font-weight: 600;
      font-family: monospace;
      color: black;
    }

    .btips {
      color: grey;
      margin-top: 7px;
      margin-left: 5px;
      font-size: 14px;
      font-weight: 400;
    }
  }

  .tlogo {
    font-size: 13px;
    color: orangered;
  }
}
</style>
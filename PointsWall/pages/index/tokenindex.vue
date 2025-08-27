<template>
  <view class="content-wrap">
    <view class="card-wrap">
      <view class="card">
        <view class="card-title">
          <!-- <view class="left">Total assets</view>
					<view class="right" @click="handleToPage('/pages/index/Qrcode')"><u-icon
							name="/static/icon/qrcode.png" size="40"></u-icon></view> -->
          <image :src="token.logo" mode=""></image>
        </view>
        <view class="amount-wrap">
          <view class="amount">
            <view class="amountflex">
              <view class="aamount">{{ amount.amount.toFixed(2) }}</view>
            </view>
            <view class="amountflex">
              <view class="amountlabel">
                <span>
                  {{
                    seltoken.title.length > 18
                      ? seltoken.title.slice(0, 18) + "..."
                      : seltoken.title
                  }}</span
                >
              </view>
            </view>
            <view class="camount"
              >(on chain:{{ (token.chainamount || 0).toFixed(4) }})</view
            >

            <!-- <text class="unit">sats</text> -->
          </view>
          <view class="few">
            <span class="fewUnit">$</span>
            <span class="fewAmount">{{
              (
                (token.chainamount || 0) * token.price * token.exrate +
                amount.amount * token.price * token.exrate
              ).toFixed(2)
            }}</span>
          </view>
        </view>
        <view class="buttom">
          <!-- <view>{{ address }}</view> -->
        </view>
      </view>
    </view>
    <view class="nav-wrap">
      <view class="item" @click="sendTrade()">
        <view>
          <image src="@/static/image/main_ico_transfer.webp" />
        </view>
        <view class="titletext">send</view>
      </view>
      <view class="item" @click="gainTrade()">
        <view>
          <image src="@/static/image/main_ico_receive.webp" />
        </view>
        <view class="titletext">receive</view>
      </view>
      <!-- <view class="item" @click="OpenScan">
        <view>
          <image src="@/static/image/main_ico_scan.webp" />
        </view>
        <view class="titletext">scan</view>
      </view> -->
      <!-- <view class="item" @click="handleToPage('/pages/rate/conversion')">
				<view><image src="@/static/icon/rate.png" /></view>
				<text>换汇</text>
			</view> -->
    </view>

    <view class="scard">
      <view class="securitytips">
        <view class="about"> about </view>
        <view class="flextips">
          <view class="stips">
            <view class="stipstext"> price </view>
            <view class="tipss">
              <view class="stipsdiret">
                ${{ token.exrate * token.price }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> token </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ token.label }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> network </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ token.network }}
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view>
      <view class="Tradetitle">History</view>
      <view class="list-wrap">
        <view>
          <view class="" v-for="(value, key) in showList">
            <view class="datetext">
              {{ key }}
            </view>
            <view class="items" v-for="trade in value">
              <view class="item card" v-if="trade.type == 'send'">
                <view class="icon-wrap">
                  <view class="uicon blue"
                    ><u-icon name="arrow-up-fill"></u-icon
                  ></view>
                  <u-line
                    class="u-line"
                    length="50rpx"
                    border-style="dotted"
                    color="#333333"
                    direction="col"
                  ></u-line>
                </view>

                <view class="left">
                  <view class="top">
                    <view>send</view>
                    <view class="typelogo">
                      <image
                        style="width: 20px; height: 20px"
                        :src="trade.typelogo"
                        mode="widthFix"
                      >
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
                  <view class="uicon red"
                    ><u-icon name="arrow-down-fill"></u-icon
                  ></view>
                  <u-line
                    class="u-line"
                    length="50rpx"
                    border-style="dotted"
                    color="#333333"
                    direction="col"
                  ></u-line>
                </view>

                <view class="left">
                  <view class="top">
                    <view>receive </view>
                    <view class="typelogo">
                      <image
                        style="width: 20px; height: 20px"
                        :src="trade.typelogo"
                        mode="widthFix"
                      >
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
                  <view class="labelsize">
                    {{ trade.unit }}
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <u-popup
      v-model="show"
      :closeable="true"
      close-icon="close"
      border-radius="80"
      mode="bottom"
    >
      <view class="pop">
        <view class="poptitle">
          <text>Select sending mode</text>
        </view>
        <view class="divider"> </view>
        <view class="popmain">
          <view class="popcard" @click="sendToTg">
            <view class="popcontext">
              <view class="popicon">
                <u-icon name="account"></u-icon>
              </view>
              <view class="poptext"> Your Telegram contacts </view>
            </view>
            <view class="popdiret">
              <u-icon name="arrow-rightward"></u-icon>
            </view>
          </view>
          <view class="popcard" @click="sendByCode">
            <view class="popcontext">
              <view class="popicon">
                <u-icon name="grid"></u-icon>
              </view>
              <view class="poptext"> Payment code </view>
            </view>
            <view class="popdiret">
              <u-icon name="arrow-rightward"></u-icon>
            </view>
          </view>
          <view class="popcard" @click="OpenScan">
            <view class="popcontext">
              <view class="popicon">
                <u-icon name="scan"></u-icon>
              </view>
              <view class="poptext"> Scan Code </view>
            </view>
            <view class="popdiret">
              <u-icon name="arrow-rightward"></u-icon>
            </view>
          </view>
          <view class="popcard" @click="Lntransfer">
            <view class="popcontext">
              <view class="popicon">
                <u-icon name="coupon"></u-icon>
              </view>
              <view class="poptext"> Lightning address/Invoice </view>
            </view>
            <view class="popdiret">
              <u-icon name="arrow-rightward"></u-icon>
            </view>
          </view>
        </view>
        <view class="divider"> </view>
        <!-- <view class="copyright"> @Cyclonpixel </view> -->
      </view>
    </u-popup>
  </view>
</template>
<script>
import {
  openQrScanner,
  closeQrScanner,
  isQrScannerOpened,
} from "@telegram-apps/sdk";
import WebApp from "@twa-dev/sdk";
import { forEach } from "lodash";
import { getAccount, getUserProfile } from "../../api/user";
import { getMyTradeList } from "@/api/trade.js";
import { getChainInfo, getTokenInfo } from "@/utils/uxuy.js";
import { getToken } from "@/api/dictionary.js";
import { getDictionary } from "../../api/dictionary";
export default {
  onLoad(option) {
    // WebApp.showAlert('Hey there!');
    // console.log(WebApp.initData)
    this.seltoken = {
      title: option.token || "SATS",
      network: option.network || "Lightning",
    };
    this.tokenId = option.tokenId;
    this.getUserInfo();
    // const dlist = this.groupByDate(this.tradeList);

    this.getTokenInfo();
    // this.getTokenAmount(this.seltoken.title);
  },
  onShow() {
    this.getAccountInfo(this.seltoken.title, this.seltoken.network);
  },
  data() {
    return {
      tokenId: "",
      chainId: "",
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
    };
  },
  methods: {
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
          url:
            "/pages/transfer/transferDetail?tokenId=" +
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
        url:
          "/pages/index/Qrcode?token=" +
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
          uni.getStorageSync("address") && uni.getStorageSync("address") != ""
            ? uni.getStorageSync("address")
            : accres.result.address;
      }
      //如果是默认的 lightning 则直接获取
      if (network !== "Lightning") {
        //否则应用uxuy合并获取
        const address = uni.getStorageSync("address"); //"0x2DD5c414086F9692f943858eCB52068F393a8EDA"; //
        const tkresult = await getToken(this.tokenId);
        const { value } = tkresult.result;
        this.chainId = tkresult.result.relevanceId;
        const chainres = await getDictionary(tkresult.result.relevanceId);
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
      const tkresult = await getToken(this.tokenId);
      const { value } = tkresult.result;
      this.token = value;
    },
    getTokenHistory(token) {},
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
        url:
          "/pages/transfer/transfer?balance=" +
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
          trader:
            td.userId == this.nowUser.id
              ? td.to
                ? td.to
                : "=》（waiting）"
              : td.from,
          time: td.confirmTime
            ? this.getTime(td.confirmTime, 1)
            : this.getTime(td.updatedAt, 1),
          amount: td.total,
          unit: td.currency,
          network: td.network,
          status: td.status,
          fee: td.fee,
          remark: td.remark,
          type: td.type,
          typelogo:
            td.type == 0
              ? "@/static/image/trade.png"
              : td.type == 3
              ? "@/static/image/candy.png"
              : "@/static/image/transfer.png",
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
      let month = today.getMonth() + 1; // 获取当前月份（注意：月份从 0 开始计数，所以需要加 1）
      let day = today.getDate(); // 获取当前日（几号）
      let hour = today.getHours(); // 获取当前小时
      let minute = today.getMinutes(); // 获取当前分钟
      let second = today.getSeconds(); // 获取当前秒钟

      // 格式化输出当前时间
      let nowDate =
        year +
        "年" +
        month +
        "月" +
        day +
        "日" +
        " " +
        hour +
        "时" +
        minute +
        "分";
      let nowDay = year + "年" + month + "月" + day + "日";
      let nowTime = hour + "时" + minute + "分";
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
.content-wrap {
  padding-top: 40rpx;
  padding-bottom: 40rpx;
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
  height: 220rpx;
  padding: 20rpx 50rpx;
  color: $uni-text-color;
  // margin: 10rpx 0;
  justify-content: space-between;
  font-weight: bold;

  .item {
    // width: 150rpx;
    // height: 150rpx;
    // display: flex;
    // flex-direction: column;
    // justify-content: center;
    // align-items: center;

    width: 45%;
    /* 设置宽度为父元素的30% */
    padding: 20rpx;
    /* 内边距 */
    background-color: #f9f9f9;
    /* 背景颜色 */
    border-radius: 10px;
    /* 圆角 */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    /* 阴影 */
    display: inline-block;
    /* 设置为内联块级元素，方便排列 */
    margin: 10rpx;
    /* 外边距 */
    text-align: center;

    /* 文字居中 */
    image {
      width: 60rpx;
      height: 60rpx;
      padding: 20rpx 20rpx 0rpx 20rpx;
    }

    .titletext {
      font-weight: 800;
    }
  }
}

.scard {
  display: flex;
  justify-content: center;
}

.securitytips {
  width: 650rpx;
  height: 290rpx;
  // background: linear-gradient(to right, #4c9fff, #2f72ff);
  border-radius: 18rpx;
  box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);

  justify-content: space-between;
  font-weight: 800;

  .about {
    font-size: 16px;
    margin: 10px;
    color: gray;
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

    .stipstext {
      font-size: 15px;
      font-weight: 900;
      font-family: sans-serif;
      color: lightgrey;
    }

    .stipsdiret {
      font-size: 16px;
      font-weight: 400;
      margin-top: 6px;
    }
  }

  .slogo {
    margin-top: 18rpx;
    font-size: 13px;
    color: orangered;
  }
}

.Tradetitle {
  margin: 60rpx 0 10rpx 56rpx;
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
    color: slategrey;
  }

  .card {
    padding: 20rpx;
    width: 650rpx;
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
      margin: 16rpx 20rpx 10rpx 20rpx;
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
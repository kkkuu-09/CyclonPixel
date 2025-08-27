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
            <span>{{ trade.total.toFixed(2) }}</span>
            <span> {{ trade.currency }}</span>

            <!-- <text class="unit">sats</text> -->
          </view>
          <view class="few">
            <span class="fewUnit">$</span>
            <span class="fewAmount">{{
              (trade.total * token.exrate).toFixed(4)
            }}</span>
          </view>
        </view>
        <!-- <view class="buttom">
          <view>{{ address }}</view>
        </view> -->
      </view>
    </view>

    <view class="scard">
      <view class="securitytips">
        <!-- <view class="about"> 关于 </view> -->
        <view class="flextips">
          <view class="stips">
            <view class="stipstext"> 时间 </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{
                  trade.confirmTime
                    ? getTime(trade.confirmTime, 1)
                    : getTime(trade.createdAt, 1)
                }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> 状态 </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ getStatusText(trade.status) }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext">
              {{ isReceiver ? "接收自" : isOwner ? "转账到" : "未知" }}
            </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ isReceiver ? trade.from : isOwner ? trade.to : "未知" }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> 币名 </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ trade.currency }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> 网络 </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ trade.network }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> 费用 </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ trade.fee }}
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="exptips" v-if="isOwner">
      24小时内对方未receive，将退还给您！
    </view>
    <view class="btns">
      <view v-if="trade.status == -1 && isOwner">
        <u-button>提醒对方receive</u-button>
      </view>
      <view v-if="trade.status == 4 && isOwner">
        <u-button>再次发送</u-button>
      </view>
      <view v-if="trade.status == 4 && isReceiver">
        <u-button @click="backToHome">返回首页</u-button>
      </view>
    </view>
  </view>
</template>

<script>
import { getUserInfo, getUser, login, getAccountList } from "../../api/user";
import { getTradeDetail, confirmTrade } from "../../api/trade";
import { retrieveLaunchParams, Viewport } from "@telegram-apps/sdk";
import dayjs from "dayjs";
export default {
  async onLoad(options) {
    this.nowUser = uni.getStorageSync("user");
    this.getTrade(options.tradeId);
  },
  data() {
    return {
      tradeId: "",
      trade: {},
      token: {},
      amount: {
        amount: 0,
        title: "",
      },
    };
  },
  //利用computed计算totalamount
  computed: {
    isReceiver() {
      if (this.trade.to) {
        return this.trade.user2Id == this.nowUser.id;
      } else {
        return this.trade.userId != this.nowUser.id;
      }
    },
    isOwner() {
      return this.trade.userId == this.nowUser.id;
    },
  },
  methods: {
    backToHome() {
      //返回首页
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
    getStatusText(status) {
      switch (status) {
        case -1:
          return "待接收";
        case 0:
          return "待处理";
        case 1:
          return "已处理";
        case 2:
          return "已取消";
        case 3:
          return "已拒绝";
        case 4:
          return "成功";
        case 5:
          return "失败";
        default:
          return "未知状态";
      }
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
    //获取当前用户信息

    //获取token信息
    async getToken(token) {
      this.token = {
        code: "2f23f2f",
        title: "SATS",
        amount: 0,
        network: "Lightning",
        exrate: 0.0005905,
        logo: "@/static/image/bitcoin.png",
        nw: "LN",
      };
    },
    // 获取订单信息
    async getTrade(tid) {
      // 通过更安全的方式管理全局状态
      try {
        uni.setStorageSync("number", "2");

        const res = await getTradeDetail(tid);
        if (res.status === "success") {
          this.trade = res.result;

          this.getToken(this.trade.currency);

          // 如果是未接收状态且当前用户不是 userId，则进行交易确认后展示
          if (this.isReceiver && this.trade.status === -1) {
            const ctrade = await confirmTrade({ tradeId: this.trade.id });
            if (ctrade.status === "success") {
              // 重新刷新
              // 增加处理完的标志，避免无限递归
              // this.trade.status = 0;
              await this.getTrade(tid);
            } else {
              console.error("Confirm trade failed:", ctrade);
            }
          }
        } else {
          console.error("Get trade detail failed:", res);
        }
      } catch (error) {
        console.error("Error occurred while getting trade:", error);
      }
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
    height: 460rpx;
    // background: linear-gradient(to right, #000333, #2f72ff);
    // background-color: $uni-bg-assist;
    border-radius: 18rpx;
    // box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
    // color: #ffffff;
    color: #000333;
    padding: 40rpx;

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
        justify-content: center;
        font-size: 80rpx;
        display: flex;
        font-weight: 800;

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
      margin-top: 40rpx;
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

    width: 30%;
    /* 设置宽度为父元素的30% */
    // padding: 20px;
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
  height: 420rpx;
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
      color: grey;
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
  font-size: 28rpx;
  font-weight: 100;
}

.list-wrap {
  display: flex;
  justify-content: center;
  height: 44vh;
  margin-bottom: 200rpx;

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
        }

        .time {
          font-size: $uni-font-size-sm;
          color: $uni-text-color-two;
        }
      }

      .right {
        font-weight: 600;
        font-size: 32rpx;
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

.exptips {
  margin: 30px 0;
  text-align: center;
}

.btns {
  width: 80%;
  margin: 40rpx auto;
}
</style>
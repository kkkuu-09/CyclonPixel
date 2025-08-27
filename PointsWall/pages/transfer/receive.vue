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
            <span>{{ amount.amount.toFixed(2) }}</span>
            <span> {{ amount.title }}</span>

            <!-- <text class="unit">sats</text> -->
          </view>
          <view class="few">
            <span class="fewUnit">$</span>
            <span class="fewAmount">{{
              (amount.amount * token.exrate).toFixed(2)
            }}</span>
          </view>
        </view>
        <view class="buttom">
          <view>{{ address }}</view>
        </view>
      </view>
    </view>
    <view class="nav-wrap">
      <view class="item" @click="sendTrade()">
        <view>
          <image src="@/static/icon/jin.png" />
        </view>
        <view class="titletext">发送</view>
      </view>
      <view class="item" @click="gainTrade()">
        <view>
          <image src="@/static/icon/chu.png" />
        </view>
        <view class="titletext">receive</view>
      </view>
      <view class="item" @click="OpenScan">
        <view>
          <image src="@/static/icon/scan.png" />
        </view>
        <view class="titletext">扫码</view>
      </view>
      <!-- <view class="item" @click="handleToPage('/pages/rate/conversion')">
				  <view><image src="@/static/icon/rate.png" /></view>
				  <text>换汇</text>
			  </view> -->
    </view>

    <view class="scard">
      <view class="securitytips">
        <view class="about"> 关于 </view>
        <view class="flextips">
          <view class="stips">
            <view class="stipstext"> 币价 </view>
            <view class="tipss">
              <view class="stipsdiret"> ${{ token.exrate }} </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> 币名 </view>
            <view class="tipss">
              <view class="stipsdiret">
                {{ token.title }}
              </view>
            </view>
          </view>
          <view class="divider"> </view>
          <view class="stips">
            <view class="stipstext"> 网络 </view>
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
      <view class="Tradetitle">history</view>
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
                  <view class="top">发送 </view>
                  <view>去往{{ trade.trader }}</view>
                  <view class="time">{{ trade.time }}</view>
                </view>
                <view class="right send"
                  >-{{ trade.amount }}{{ trade.unit }}</view
                >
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
                  <view class="top">receive </view>
                  <view>from{{ trade.trader }}</view>
                  <view class="time">{{ trade.time }}</view>
                </view>
                <view class="right receive"
                  >+{{ trade.amount }}{{ trade.unit }}</view
                >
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
          <text>选择发送方式</text>
        </view>
        <view class="divider"> </view>
        <view class="popmain">
          <view class="popcard" @click="sendToTg">
            <view class="popcontext">
              <view class="popicon">
                <u-icon name="account"></u-icon>
              </view>
              <view class="poptext"> 您的Telegram联系人 </view>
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
              <view class="poptext"> 付款码 </view>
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
              <view class="poptext"> 扫码发送 </view>
            </view>
            <view class="popdiret">
              <u-icon name="arrow-rightward"></u-icon>
            </view>
          </view>
          <view class="popcard" @click="openInvoice">
            <view class="popcontext">
              <view class="popicon">
                <u-icon name="coupon"></u-icon>
              </view>
              <view class="poptext"> 通过闪电地址/票据发送 </view>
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
export default {
	
  data() {
    return {};
  },
  methods:{
	  //获取当前用户信息
	  
	  //获取token信息
	  
	  //获取订单信息
	  
  }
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
</style>
<template>
  <view class="recharge-wrap">
    <view class="card">
      <view class="tips"> send to :{{ invoice }}</view>
      <view class="sendinfo">
        <view class="amount">
          <u-input
            placeholder="0"
            :customStyle="cstyle"
            :clearable="false"
            inputAlign="center"
            :disabled="cannotedit"
            type="number"
            @input="checkIt"
            @blur="checkAmount"
            @focus="initIt"
            v-model="value"
          ></u-input>
        </view>
        <view class="unit">
          {{ unit }}
        </view>
      </view>
      <view class="transferamount"> ${{ trasnfer }} </view>
      <view class="comfirm">
        <view class="divider"> </view>
        <view class="balance">
          <view class="context">
            <view class="icon">
              <u-icon name="/static/image/bitcoin.png" size="90"></u-icon>
            </view>
            <view class="btext">
              <view class="text"> Balance </view>
              <view class="atext">
                <view class="amount">
                  {{ balance }}
                </view>
                <view class="utext">
                  {{ balanceunit }}
                </view>
              </view>
            </view>
          </view>
          <view class="max">
            <button
              :disabled="cannotedit"
              class="maxbtn"
              size="mini"
              @click="setmax"
            >
              Max
            </button>
          </view>
        </view>
      </view>
      <view class="cbtn">
        <u-button
          @click="handleSend"
          :custom-style="value <= 0 || value > balance ? dbtnstyle : cbtnstyle"
          :loading="buttonLoading"
          :disabled="value <= 0 || value > balance"
          >Next</u-button
        >
      </view>

      <u-popup
        v-model="cshow"
        :closeable="true"
        close-icon="close"
        border-radius="80"
        mode="bottom"
      >
        <view class="pop">
          <view class="picon">
            <u-icon name="info-circle-fill" color="#bdc2cd" size="180"></u-icon>
          </view>
          <view class="settitle"> 点击【继续】进行支付 </view>
          <view class="setsub"> 1天内对方未receive，将退还给你。 </view>
          <view class="setnow">
            <button class="setnowbtn" @click="comfirmed">继续</button>
          </view>
          <view class="divider"> </view>
          <!-- <view class="copyright"> @Cyclonpixel </view> -->
        </view>
      </u-popup>
    </view>
  </view>
</template>

<script>
import WebApp from "@twa-dev/sdk";
import { initUtils } from "@telegram-apps/sdk";
import { sendPendingTrade } from "@/api/trade";
import { getAccountInfo } from "../../api/user";
import { payLnUrl } from "@/api/lnurl";
import { values } from "lodash";
export default {
  onLoad(option) {
    this.aid = option.accountId;
    this.getOpenerEventChannel();
    this.evenchannel = this.getOpenerEventChannel();
    // 监听todetailData事件，获取上一页面通过eventChannel传送到当前页面的数据
    let that = this;
    this.evenchannel.on("invoiceData", function (data) {
      that.invoice = data.invoice;
      that.value = data.amount;
      that.aid = data.accountId;
      that.cannotedit = data.amount !== 0;
    });
  },
  data() {
    return {
      cannotedit: false,
      cbtnstyle: {
        "background-color": "black",
        color: "white",
        "font-weight": "800",
      },
      dbtnstyle: {
        "background-color": "grey",
        color: "white",
        "font-weight": "800",
      },
      invoice: "",
      cshow: false,
      balance: 0,
      balanceunit: "SATS",
      value: 0,
      model: {
        account: "",
        amount: "",
        password: "",
      },
      aid: "",
      unit: "SATS",
      network: "Lightning",
      buttonLoading: false,
      rules: {
        account: [
          {
            required: true,
            message: "请输入账号",
            trigger: "blur",
          },
          // {
          // 	min: 3,
          // 	max: 5,
          // 	message: '姓名长度在3到5个字符',
          // 	trigger: ['change', 'blur']
          // }
        ],
        password: [
          {
            required: true,
            message: "请输入密码",
            trigger: ["change", "blur"],
          },
          // {
          // 	// 正则不能含有两边的引号
          // 	pattern: /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]+\S{5,12}$/,
          // 	message: '需同时含有字母和数字，长度在6-12之间',
          // 	trigger: ['change', 'blur']
          // }
        ],
        amount: [
          {
            required: true,
            message: "请输入金额",
            // 可以单个或者同时写两个触发验证方式
            trigger: ["change", "blur"],
          },
          {
            // 自定义验证函数，见上说明
            validator: (rule, value, callback) => {
              // 上面有说，返回true表示校验通过，返回false表示不通过
              // this.$u.test.mobile()就是返回true或者false的

              return this.$u.test.amount(value);
            },
            message: "输入金额不正确",
            // 触发器可以同时用blur和change
            trigger: ["change", "blur"],
          },
        ],
      },
    };
  },
  onShow() {
    this.getInfo();
  },
  onReady() {
    // this.$refs.uForm.setRules(this.rules);
  },
  computed: {
    cstyle() {
      const fontSize = this.calculateFontSize(this.value);
      const wd = 160;
      return {
        "min-height": "70px",
        width: `${wd}px`,
        "font-size": `${fontSize}px`,
        "font-weight": 800,
        "font-family": "monospace",
      };
    },

    trasnfer() {
      return this.value * (0.00608254901961).toFixed(6);
    },
  },
  methods: {
    async getInfo() {
      const accountres = await getAccountInfo(this.aid);
      if (accountres.status == "success") {
        this.balance = accountres.result.balance || 0;
        this.balanceunit = this.unit = accountres.result.currency || "SATS";
        this.network = accountres.result.network || "Lightning";
      }
    },
    initIt() {
      this.value = "";
    },
    checkIt(value) {
      this.value = Number(value);
    },
    checkAmount() {
      if (this.value > this.balance) {
        //提示错误
        uni.showToast({
          title: "不可大于余额",
          icon: "error",
        });

        this.value = this.balance;
      }
    },
    async handleSend() {
      const res = await payLnUrl({
        invoice: this.invoice,
        amount: this.value,
      }).catch((err) => {
        uni.navigaback();
        //延时2秒，返回上一页
        // setTiemout(() => {
        //   uni.navigateTo({
        //     url: "pages/transfer/transfer",
        //   });
        // }, 2000);
      });
      if (res.status == "success") {
        uni.showToast({
          title: "支付成功",
          icon: "success",
        });
        //返回首页
        uni.switchTab({
          url: "/pages/index/index",
        });
      }
    },
    async comfirmed() {
      //创建一个待确认交易
      const traderes = await sendPendingTrade({
        total: this.value,
        network: this.network,
        currency: this.unit,
      });

      if (traderes.status == "success") {
        // 在C页面内 navigateBack，将返回A页面

        const utils = initUtils();
        const tradeId = traderes.result.tradeId;
        uni.navigateTo({
          url: "/pages/index/codesend?tradeId=" + tradeId,
        });

        this.cshow = false;
      }
    },
    setmax() {
      this.value = this.balance;
    },
    calculateFontSize(value) {
      const length = value.toString().length;
      if (length <= 4) {
        return 40; // 默认字体大小
      } else if (length <= 7) {
        return 25; // 字体大小减小
      } else if (length <= 10) {
        return 20; // 字体大小进一步减小
      } else if (length <= 16) {
        return 18; // 字体大小进一步减小
      } else if (length <= 20) {
        return 16; // 字体大小进一步减小
      } else {
        return 14; // 更长的数字，字体大小更小
      }
    },
    scanCode() {
      uni.scanCode({
        success: function (res) {
          console.log("条码类型：" + res.scanType);
          console.log("条码内容：" + res.result);
        },
      });
    },
    handleSubmit() {
      this.$refs.uForm.validate(async (valid) => {
        console.log(valid);
        if (valid) {
          this.$refs.uToast.show({
            title: "登录成功",
            type: "success",
            isTab: true,
            url: "/pages/index/index",
            position: "top",
            duration: 500,
            callback: () => {
              this.buttonLoading = false;
            },
          });
        } else {
          console.log("验证失败");
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.recharge-wrap {
  display: flex;
  justify-content: center;
  margin-top: 60rpx;

  .card {
    width: 90%;
    height: 1000rpx;
    background-color: $uni-bg-color-white;
    border-radius: 18rpx;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 30rpx 40rpx;

    .name {
      margin-top: 10rpx;
    }

    .tips {
      margin-left: 30rpx;
      text-align: center;
      margin-top: 30px;
      color: dimgrey;
      width: 360rpx;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      font-size: 18px;
      text-align: center;
    }

    .sendinfo {
      display: flex;
      justify-content: center;
      margin-top: 30px;

      .unit {
        margin-left: 10px;
        min-height: 35px;
        font-size: 40px;
        font-weight: 800;
        line-height: 70px;
        font-family: monospace;
      }
    }

    .transferamount {
      text-align: center;
      font-size: 16px;
      color: gray;
    }
  }
}

.comfirm {
  margin-top: 500rpx;
}

.pop {
  height: 320px;
  text-align: center;

  image {
    width: 240px;
    height: 240px;
    margin: 70px 24px 0 0;
  }

  .picon {
    margin-top: 140rpx;
  }

  .settitle {
    margin-top: 50rpx;
    font-size: 24px;
    font-weight: 800;
    font-family: monospace;
  }

  .setsub {
    margin-top: 10px;
    font-size: 18px;
    font-weight: 600;
    /* font-family: monospace; */
    color: darkslategrey;
  }

  .setnow {
    margin: 20px;

    .setnowbtn {
      color: white;
      background-color: #53a6ff;
      font-weight: 800;
      font-family: monospace;
      border-radius: 16px;
    }
  }

  .notnow {
    font-size: 18px;
    font-weight: 800;
    font-family: monospace;
    margin-bottom: 20px;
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

.divider {
  width: 100%;
  /* 分割线宽度 */
  height: 1px;
  /* 分割线高度 */
  background-color: #ccc;
  /* 灰色背景 */
}

.balance {
  padding: 6px;
  display: flex;
  justify-content: space-between;

  .max {
    margin-top: 30rpx;

    .maxbtn {
      color: white;
      background-color: black;
      font-weight: 800;
      font-family: monospace;
      border-radius: 16px;
    }
  }

  .context {
    display: flex;

    .btext {
      margin-left: 5px;
      margin-top: 3px;
      .text {
        font-weight: 800;
        font-family: monospace;
        color: dimgrey;
      }

      .atext {
        display: flex;
        font-size: 18px;
        margin-top: 6px;
        width: 60px;
        justify-content: space-evenly;
        font-weight: 900;
        font-family: monospace;
      }
    }
  }
}

.cbtn {
  margin-top: 50rpx;
}
</style>
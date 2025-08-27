<template>
  <view class="info-content">
    <view class="banner">
      <image mode="aspectFit" :src="banner.value"></image>
    </view>
    <view class="text">
      <view class="title" @click="copyInfo">Assets ：Salvo Points</view>
      <view class="desc">
        <view class="left">Ballance:{{ account.balance }}</view>
        <view class="right">Frozen:{{ account.freeze }}</view>
      </view>
      <view class="title chartTitle">WithDraw History</view>
    </view>

    <SkayZ-ModernPopupView
      ref="mpv"
      class="popup"
      background="#ffffff"
      :height="54"
    >
      <view class="list-wrap">
        <view class="item" v-for="i in list">
          <view class="left">
            <view class="address">{{ getAddressSample(i.address) }}</view>
            <view class="title" :class="getStatusClass(i.status)">
              Status:
              {{
                {
                  0: "Pending",
                  1: "Passed",
                  2: "Canceled",
                  3: "Rejected",
                  4: "Success",
                  5: "Failed",
                }[i.status]
              }}
            </view>
            <view class="time">{{ getTime(i.createdAt, 1) }}</view>
          </view>
          <view class="right" :class="getStatusClass(i.status)">
            <view class="amount">{{ i.amount }} Salvo Points</view>

            <view class="btns">
              <view class="btn">
                <button class="active" @click="wthdrawDetail(i)">More</button>
              </view>
              <view class="btn" v-if="i.status === 3">
                <button class="faild" @click="opneClipTips(i)">
                  Contact Support
                </button>
              </view>
            </view>
          </view>
        </view>
      </view>
    </SkayZ-ModernPopupView>
    <u-modal
      :title="title"
      :value="show"
      :closeOnClickOverlay="true"
      @confirm="confirm"
      ref="uModal"
      :asyncClose="true"
      confirmText="Got It"
    >
      <template #default>
        <view class="withdrawal-details">
          <view>
            <p>Withdrawal Address: {{ wd.address }}</p>
            <p>Withdrawal Amount: {{ wd.amount }} Salvo Points</p>
            <p>
              Audit Status:
              {{
                {
                  0: "Pending",
                  1: "Passed",
                  2: "Canceled",
                  3: "Rejected",
                  4: "Success",
                  5: "Failed",
                }[wd.status]
              }}
            </p>
            <p class="audit-remark">Audit Remark: {{ wd.auditRemark }}</p>
          </view>
        </view>
      </template>
    </u-modal>
    <u-popup v-model="cshow" :border-radius="10" mode="bottom">
      <view class="popup-content">
        <view class="tips">
          <text
            >The relevant withdrawal information has been on the Clipboard, one
            click direct to the official channel to contact service.</text
          >
        </view>
        <view class="tbtns">
          <view class="btn">
            <button class="goto" @click="openTelegramChannel">
              Go to channel
            </button>
          </view>
          <view class="btn">
            <button class="cancel" @click="cshow = false">Cancel</button>
          </view>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
var _self;
var canvasLine = null;
import { getMyWithdrawList } from "@/api/withdraw";
import { getAccount, getUserProfile } from "@/api/user";
import { getSystemList } from "@/api/system";
import { postEvent } from "@telegram-apps/sdk";
export default {
  data() {
    return {
      title: "Audit Remark",
      content: "dadgf",
      cWidth: "",
      cHeight: "",
      pixelRatio: 1,
      serverData: "",
      show: false,
      list: [],
      banner: {},
      wd: {},
      cshow: false,
      account: {
        balance: 0,
        freeze: 0,
      },
      detail: "",
      content: "",
    };
  },
  onShow() {
    // this.$refs.mpv.fold();
    this.getSystemInfo();
    this.getmyaccount("Salvo Points", "Mantle");
    this.getmylist();
  },
  mounted() {},

  methods: {
    copyInfo() {
      const user = uni.getStorageSync("user");
      const token = uni.getStorageSync("login_status");
      //openid和id
      //将login_status和user复制到剪切板
      uni.setClipboardData({
        data: `token:${token}\nname:${user.username}\nid:${user.id}\nopenid:${user.openid}`,
        success: function (res) {
          uni.showToast({
            title: "Copy Success",
            icon: "none",
            duration: 2000,
          });
        },
      });
    },
    confirm() {
      setTimeout(() => {
        this.wd = {};
        // 3秒后自动关闭
        this.show = false;
      }, 300);
    },
    wthdrawDetail(item) {
      this.wd = item;
      //富文本显示提现地址，提现金额，审核状态，审核备注
      this.show = true;
    },
    getAddressSample(address) {
      if (address) {
        return address.slice(0, 6) + "..." + address.slice(-4);
      }
    },
    getTime(time, type) {
      let today = new Date(time);
      let year = today.getFullYear(); // 获取当前年份
      let month = today.getMonth() + 1; // 获取当前月份（注意：月份从 0 开始计数，所以需要加 1）
      let day = today.getDate(); // 获取当前日（几号）
      let hour = today.getHours().toString().padStart(2, "0"); // 获取当前小时，并在个位数时前面补0
      let minute = today.getMinutes().toString().padStart(2, "0"); // 获取当前分钟，并在个位数时前面补0
      let second = today.getSeconds(); // 获取当前秒钟

      // 格式化输出当前时间
      let nowDate =
        year + "-" + month + "-" + day + " " + hour + ":" + minute + " ";
      let nowDay = year + "-" + month + "-" + day + "";
      let nowTime = hour + ":" + minute + " ";
      return type == 1 ? nowDate : type == 2 ? nowDay : nowTime;
    },
    async getSystemInfo() {
      const systemListRes = await getSystemList({
        page: "home",
      });

      // 检查 this.systemInfo 是否为有效数组
      if (Array.isArray(systemListRes.result.data)) {
        const fin = systemListRes.result.data.filter(
          (item) => item.key === "banner"
        );
        this.banner = fin.length > 0 ? fin[0] : {};
      } else {
        console.warn(
          "systemInfo is not a valid array. Please check the data source."
        );

        this.banner = {};
      }
    },
    async getChannel() {
      const systemListRes = await getSystemList({
        page: "system",
      });

      // 检查 this.systemInfo 是否为有效数组
      if (Array.isArray(systemListRes.result.data)) {
        const fin = systemListRes.result.data.filter(
          (item) => item.key === "tg_channel"
        );
        if (fin.length == 0) {
          return "";
        }
        return fin[0].value;
      } else {
        console.warn(
          "systemInfo is not a valid array. Please check the data source."
        );

        this.banner = {};
      }
    },
    async getmyaccount(token, network) {
      const accres = await getAccount(token, network);
      // const porfile = await getUserProfile();
      if (accres.status == "success") {
        this.account.balance = accres.result.balance;
        this.account.freeze = accres.result.freeze;
      }
    },
    getmylist() {
      getMyWithdrawList(10, 1).then((res) => {
        if (res.status == "success") {
          this.list = res.result.data;
        }
      });
    },

    handleOpen() {
      this.$refs.mpv.open();
    },
    getStatusClass(status) {
      return {
        pending: status === 0,
        passed: status === 1,
        canceled: status === 2,
        rejected: status === 3,
        success: status === 4,
        failed: status === 5,
      };
    },
    opneClipTips(item) {
      this.cshow = true;
      this.wd = item;

      uni.setClipboardData({
        data: `Withdrawal ID: ${this.wd.withdrawId}\nAmount: ${this.wd.amount} Salvo Points,Cause of failure:${this.wd.auditRemark}, Please help me deal with it.`,
        success: function () {
          uni.showToast({
            title: "Copy detail successfully", //,enter the channel paste and send it to customer service",
            icon: "none",
          });
        },
      });
    },
    async openTelegramChannel(withdrawInfo) {
      const channel = await this.getChannel();
      const message = encodeURIComponent(
        `Withdrawal ID: ${this.wd.withdrawId}\nAmount: ${this.wd.amount} Salvo Points`
      );
      postEvent(
        "web_app_open_tg_link", //web_app_open_link
        {
          path_full: channel + "?start=" + message,
        }
      );
    },
  },
  onLoad() {
    _self = this;

    //#ifdef MP-ALIPAY
    uni.getSystemInfo({
      success: function (res) {
        if (res.pixelRatio > 1) {
          _self.pixelRatio = 2;
        }
      },
    });
    //#endif
    this.cWidth = uni.upx2px(690);
    this.cHeight = uni.upx2px(400);
  },
};
</script>

<style lang="scss" scoped>
.withdrawal-details {
  color: $uni-text-color;
  padding: 20px;

  p {
    margin: 8px 0;
    //自动折行
    word-wrap: break-word;
  }

  .audit-remark {
    color: red;
  }
}

.info-content {
  height: 100%;
  // padding-top: 60rpx;
  background-color: #27303f;
  color: #ffffff;

  .banner {
    width: 100%;
    padding: 10px 5px 6px 5px;
    position: relative;
    /* 确保伪元素定位在图片上 */
  }

  .banner image {
    width: 100%;
    height: 320rpx;
    // background: #bceaf5;
    border-radius: 40rpx;
    position: relative;
    /* 确保伪元素定位在图片上 */
    z-index: 1;
    /* 确保图片在蒙版之上 */
  }
}

.text {
  width: 90%;
  margin: auto;

  .title {
    font-size: 16px;
  }

  .chartTitle {
    margin-top: 40rpx;
  }

  .desc {
    margin-top: 6rpx;
    display: flex;
    justify-content: space-between;

    .right {
      color: $uni-text-color-two;
    }
  }
}

// .card {
// 	background-color: #ffffff;
// 	color: $uni-text-color;
// 	padding: 30rpx 40rpx;
// 	position: absolute;
// 	bottom: 0;
// 	height: auto;
// 	right: 30rpx;
// 	left: 30rpx;
// 	border-top-left-radius: 20rpx;
// 	border-top-right-radius: 20rpx;
// 	box-shadow: 0 2px 12px 0 rgba(255, 255, 255, 0.1);
// 	.card-title {
// 		font-weight: bold;
// 		font-size: $uni-font-size-lg;
// 		margin: 20rpx 0;
// 	}
// 	.icon {
// 		font-size: 50rpx;
// 		color: $uni-text-color-placeholder;
// 		display: flex;
// 		justify-content: center;
// 	}
// 	.list-wrap {
// 		.item {
// 			display: flex;
// 			border-bottom: 1px solid $uni-text-color-placeholder;
// 			justify-content: space-between;
// 			align-items: center;
// 			height: 100rpx;
// 			.left {
// 				.title {
// 				}
// 				.time {
// 					margin-top: 8rpx;
// 					font-size: $uni-font-size-sm;
// 					color: $uni-text-color-two;
// 				}
// 			}
// 			.right {
// 				font-weight: bold;
// 			}
// 		}
// 	}
// }

.popup {
  .list-wrap {
    height: 580px;
    overflow-y: auto;
    color: $uni-text-color;
    padding: 24rpx 30rpx;
    padding-bottom: 180rpx;

    .item {
      display: flex;
      border-bottom: 1px solid $uni-text-color-placeholder;
      justify-content: space-between;
      align-items: center;
      height: 100rpx;

      .left {
        line-height: 32rpx;

        .title {
          &.pending {
            color: #ffa500; // Orange
          }

          &.passed {
            color: #008000; // Green
          }

          &.canceled {
            color: #808080; // Gray
          }

          &.rejected {
            color: #ff0000; // Red
          }

          &.success {
            color: #0000ff; // Blue
          }

          &.failed {
            color: #ff4500; // OrangeRed
          }
        }

        .time {
          font-size: 10px;
          color: $uni-text-color-two;
        }
      }

      .right {
        font-weight: bold;

        &.pending {
          color: #ffa500; // Orange
        }

        &.passed {
          color: #008000; // Green
        }

        &.canceled {
          color: #808080; // Gray
        }

        &.rejected {
          color: #ff0000; // Red
        }

        &.success {
          color: #0000ff; // Blue
        }

        &.failed {
          color: #ff4500; // OrangeRed
        }

        .btns {
          display: flex;
          width: 240rpx;
          justify-content: space-between;

          .active {
            background-color: #26a1ff; // 设置按钮背景颜色
            color: #ffffff; // 设置文字颜色
            border: none; // 去掉边框
            padding: 10rpx 20rpx; // 增加内边距
            border-radius: 24rpx; // 增加圆角
            font-size: 14px; // 增加字体大小
            line-height: 36rpx;
            width: 120rpx; // 调整宽度
            height: 48rpx; // 调整高度
          }

          .faild {
            background-color: #ff0000; // 设置按钮背景颜色
            color: #ffffff; // 设置文字颜色
            border: none; // 去掉边框
            padding: 10rpx 20rpx; // 增加内边距
            border-radius: 24rpx; // 增加圆角
            font-size: 14px; // 增加字体大小
            line-height: 36rpx;
            width: 120rpx; // 调整宽度
            height: 48rpx; // 调整高度
          }
        }

        button {
          margin-top: 6rpx;
        }
      }
    }
  }
}

.popup-content {
  background-color: #ffffff; // 设置背景颜色
  padding: 30rpx; // 增加内边距
  border-radius: 20rpx; // 增加圆角
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1); // 添加阴影效果
}

.tips {
  margin-bottom: 20rpx; // 增加段落间距
  font-size: 14px; // 增加字体大小
  color: #333333; // 设置文字颜色
}

.tbtns {
  display: flex;
  justify-content: space-between;

  .btn {
    width: 36%; // 调整按钮宽度
    text-align: center;

    button {
      background-color: #26a1ff; // 设置按钮背景颜色
      color: #ffffff; // 设置文字颜色
      border: none; // 去掉边框
      padding: 10rpx 20rpx; // 增加内边距
      border-radius: 24rpx; // 增加圆角
      font-size: 14px; // 增加字体大小
      line-height: 36rpx;
      height: 48rpx; // 调整高度
    }

    .cancel {
      background-color: #cccccc; // 设置取消按钮背景颜色
    }
  }
}

/*样式的width和height一定要与定义的cWidth和cHeight相对应*/
.transaction {
  .canvas,
  .charts {
    width: 690upx;
    height: 400upx;
    margin: 30rpx auto;
  }
}
</style>
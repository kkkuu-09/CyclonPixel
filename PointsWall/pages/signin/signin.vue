<template>
  <view class="bg-contaniner">
    <!-- 顶部自定义导航 -->
    <!-- 顶部自定义导航 -->
    <view class="nav">
      <view class="custom-nav" @click="goBack">
        <!-- 返回按钮 -->
        <view class="backicon">
          <u-icon name="backspace" size="42"></u-icon>
        </view>
        <!-- 字 -->
        <view class="">
          <view class="">
            <text class="title">Sign-In Bonus</text>
          </view>
        </view>
        <view></view>
      </view>
    </view>

    <!-- 页面内容 -->

    <view class="mainbody">
      <view class="card-wrap">
        <view class="card">
          <view class="card-title">
            <view>You've signed in {{ days }} days in a row</view>
          </view>
          <view class="content">
            <view class="signcontent">
              <view class=" ">Accumulate Points</view>
              <view class=" ">{{
                Math.floor(
                  ((signPromotion.score || 0) * days) / signPromotion.maxTimes
                )
              }}</view>
            </view>

            <view class="">
              <!-- 方式18 start-->
              <view class="signitem">
                <view
                  class=" "
                  v-for="(item, index) in signPromotion.maxTimes"
                  :key="index"
                >
                  <view class=" ">
                    <view class="icon18">
                      <view class="signedicon" v-if="index < days">
                        <view class="background"></view>
                        <u-icon
                          name="checkmark-circle-fill"
                          color="#2979ff"
                          size="60"
                        ></u-icon>
                      </view>
                      <view class="signedicon" v-else>
                        <view class="background"></view>
                        <u-icon
                          name="question-circle-fill"
                          color="#697991"
                          size="60"
                        ></u-icon>
                      </view>
                    </view>
                    <view class=" ">
                      <text class=" ">Day{{ index + 1 }}</text>
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="tips-wrap">
        <view class="tipscard">
          <view class="screen-shadow">
            <view class="rule-title"> reward rules </view>
            <view class="rule-content">
              <view>{{ signPromotion.condiiton }}</view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部tabbar start-->
    <view class="tabbar footerfixed">
      <!-- <view class="action">
        <view class="bar-icon">
          <image
            class=""
            src="https://resource.tuniaokj.com/images/tabbar/home_tnnew.png"
          ></image>
        </view>
        <view class="">统计</view>
      </view> -->
      <view class="action">
        <view :class="buttonClass" @click="handleSendTransation">
          <u-icon name="fingerprint" color="#ffffff" size="70"></u-icon>
        </view>
        <view class="tn-color-gray" @click="changeIndex">Sing-In</view>
      </view>
      <!-- <view class="action">
        <view class="bar-icon">
          <image
            class=""
            src="https://resource.tuniaokj.com/images/tabbar/my_tn.png"
          ></image>
        </view>
        <view class="">提醒</view>
      </view> -->
    </view>
  </view>
</template>

<script>
import {
  sign,
  sendTransaction,
  signMovement,
  sendMovementTransaction,
} from "@/utils/okx.js";
import {
  getPromotionDetail,
  getPromotionComplete,
  signInToSalvo,
  complete,
} from "@/api/promotions.js";
export default {
  name: "SignIn",
  onLoad(options) {
    this.nowUser = uni.getStorageSync("user");
    this.walletaddress = uni.getStorageSync("address");
    this.signPro = options.promotionId;
    this.getDetail();
    this.getComplete();
  },
  computed: {
    days() {
      return this.signComplete ? this.signComplete.times : 0;
    },
    todayDone() {
      //计算今天是否已经签到·根据this.signComplete.updatedAt属于今天
      let isToday = false;
      if (this.signComplete) {
        let now = new Date();
        let nowTime = now.getTime();
        let updatedAt = new Date(this.signComplete.updatedAt);
        let updatedTime = updatedAt.getTime();
        let day = now.getDate();
        let updatedDay = updatedAt.getDate();
        isToday = day == updatedDay;
      }
      return isToday;
    },
    buttonClass() {
      return {
        disabledSign: this.todayDone,
        "bar-circle": !this.todayDone,
      };
    },
  },
  data() {
    return {
      amountindex: 0,
      walletaddress: "",
      nowUser: {},
      signPro: "",
      signComplete: {},
      signPromotion: {
        maxTimes: 0,
        score: 0,
        condition: "",
      },
    };
  },
  methods: {
    changeIndex() {
      this.amountindex = (this.amountindex + 1) % 3;
    },
    goBack() {
      this.$router.back();
    },
    async getDetail() {
      const detailres = await getPromotionDetail(this.signPro);
      if (detailres.status == "success") {
        this.signPromotion = detailres.result;
      }
    },
    async getComplete() {
      const res = await getPromotionComplete(this.signPro);
      if (res.status == "success") {
        this.signComplete = res.result;
      }
    },
    async handleSignin() {
      let that = this;
      if (this.todayDone) {
        uni.showToast({
          title: "Signed in today",
          icon: "error",
        });
        return;
      }
      let predata = "Mantle X Salvo";
      uni.showLoading({
        title: "Signing in...",
      });

      if (uni.getStorageSync("wallet") == "OKX") {
        sign(predata)
          .then(async (res) => {
            uni.hideLoading();
            //确认返回hash
            if (res && res.startsWith("0x")) {
              const stsRes = await signInToSalvo({
                transactionhash: res,
              });

              if (stsRes.status === "success") {
                const cres = await complete({
                  userId: that.nowUser.id,
                  promotionId: that.signPro,
                });
                if (cres.status === "success") {
                  that.getDetail();
                  that.getComplete();
                  uni.showToast({
                    title: "Sign in successfully",
                    icon: "success",
                  });
                }
              }
            }
          })
          .catch((err) => {
            alert(err);
            uni.hideLoading();
            uni.showToast({
              title: "Sign in failed",
              icon: "none",
            });
          });
      } else if (uni.getStorageSync("wallet") == "Aptos") {
        aptosSign(predata)
          .then(async (res) => {
            uni.hideLoading();
            //确认返回hash
            if (res && res.startsWith("0x")) {
              const stsRes = await signInToSalvo({
                transactionhash: res,
              });

              if (stsRes.status === "success") {
                const cres = await complete({
                  userId: that.nowUser.id,
                  promotionId: that.signPro,
                });
                if (cres.status === "success") {
                  that.getDetail();
                  that.getComplete();
                  uni.showToast({
                    title: "Sign in successfully",
                    icon: "success",
                  });
                }
              }
            }
          })
          .catch((err) => {
            alert(err);
            uni.hideLoading();
            uni.showToast({
              title: "Sign in failed",
              icon: "none",
            });
          });
      }
    },
    async handleSendTransation() {
      let that = this;
      if (this.todayDone) {
        uni.showToast({
          title: "Done in today",
          icon: "error",
        });
        return;
      }
      if (that.signPromotion.precondition == "wallet:MOVEMENT") {
        const receiver =
          "0x035821b75a721bf797d6d3c86fe51d43a31dd37f98fd66d6052c761188b639a8";
        const amount = 10000;

        sendMovementTransaction(receiver, amount)
          .then(async (res) => {
            debugger;
            alert(JSON.stringify(res));
            //res不为undefined且为0x开头，则发送成功
            if (res && res !== undefined) {
              if (res.startsWith("0x")) {
                const stsRes = await signInToSalvo({
                  transactionhash: res,
                });

                if (stsRes.status === "success") {
                  const cres = await complete({
                    userId: that.nowUser.id,
                    promotionId: that.signPro,
                  });
                  if (cres.status === "success") {
                    that.getDetail();
                    that.getComplete();
                    uni.showToast({
                      title: "Sign in successfully",
                      icon: "success",
                    });
                  }
                }
              }
            }
          })
          .catch((err) => {
            alert(err);

            uni.hideLoading();
            uni.showToast({
              title: "Sign in failed",
              icon: "none",
            });
          });
      } else if (that.signPromotion.precondition == "wallet:OKX") {
        const tdata = {
          to: "0xACBA95aD29051C0CAEbC4713915CB8E64E275597",
          from: this.walletaddress,
          value: "0x38d7ea4c68000",
          // chainId: "0x1388",
        };
        sendTransaction(tdata)
          .then(async (res) => {
            uni.hideLoading();
            //res不为undefined且为0x开头，则发送成功
            if (res && res.startsWith("0x")) {
              const stsRes = await signInToSalvo({
                transactionhash: res,
              });

              if (stsRes.status === "success") {
                const cres = await complete({
                  userId: that.nowUser.id,
                  promotionId: that.signPro,
                });
                if (cres.status === "success") {
                  that.getDetail();
                  that.getComplete();
                  uni.showToast({
                    title: "Sign in successfully",
                    icon: "success",
                  });
                }
              }
            }
          })
          .catch((err) => {
            alert(err);

            uni.hideLoading();
            uni.showToast({
              title: "Sign in failed",
              icon: "none",
            });
          });
      } else {
        alert("Not supported yet");
      }
    },
    // 跳转
    tn(e) {
      uni.navigateTo({
        url: e,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.nav {
  position: absolute;
  width: 100%;
  display: flex;
  justify-content: center;
  color: white;
  z-index: 1;
  font-size: 18px;
  margin: 20px 0;
  font-weight: 800;
  font-family: monospace;
}

.mainbody {
  position: absolute;
  z-index: 1;
  margin-top: 80px;
  width: 100%;
}

.card-wrap {
  display: flex;
  justify-content: center;

  .card {
    width: 650rpx;
    background: linear-gradient(to right, #ffffff, #82c2f6);
    // background-color: $uni-bg-assist;
    border-radius: 36rpx;
    // box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
    // color: #ffffff;
    color: #000333;
    // padding: 10rpx;

    .card-title {
      border-top-left-radius: 36rpx;
      border-top-right-radius: 36rpx;
      text-align: center;
      color: wheat;
      padding: 10px 0;
      background: #4392f4;

      image {
        width: 80px;
        height: 80px;
      }
    }

    .content {
      .signcontent {
        // display: flex;
        // justify-content: space-between;
        text-align: center;
        margin: 30rpx 0;
        padding: 0 30rpx;
        border-radius: 30rpx;
        // background: #f5f5f5;
        color: #000333;
        font-size: 30rpx;
        font-weight: 800;
        line-height: 60rpx;
      }
    }

    .signitem {
      display: grid; /* 使用 grid 布局 */
      grid-template-columns: repeat(7, 1fr); /* 每行显示3个卡片 */
      gap: 6px; /* 设置卡片之间的间距 */
      width: 90%;
      margin: 30rpx 0;
      padding: 0 20rpx;
      border-radius: 30rpx;
      // background: #f5f5f5;
      color: #000333;
      font-size: 30rpx;
      line-height: 60rpx;
    }

    .buttom {
      margin-top: 30rpx;
      font-size: $uni-font-size-sm;
      color: dimgrey;
    }
  }
}

.tips-wrap {
  display: flex;
  justify-content: center;
  margin-top: 50px;

  .tipscard {
    width: 650rpx;
    background: white;
    // background-color: $uni-bg-assist;
    padding: 20px;
    border-radius: 36rpx;
    // box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
    // color: #ffffff;
    color: #000333;
    // padding: 10rpx;
  }
}

/* 胶囊*/
.tn-custom-nav-bar__back {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  box-sizing: border-box;
  background-color: rgba(0, 0, 0, 0.15);
  border-radius: 1000rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.5);
  color: #ffffff;
  font-size: 18px;

  .icon {
    display: block;
    flex: 1;
    margin: auto;
    text-align: center;
  }

  &:before {
    content: " ";
    width: 1rpx;
    height: 110%;
    position: absolute;
    top: 22.5%;
    left: 0;
    right: 0;
    margin: auto;
    transform: scale(0.5);
    transform-origin: 0 0;
    pointer-events: none;
    box-sizing: border-box;
    opacity: 0.7;
    background-color: #ffffff;
  }
}

/* 自定义导航栏内容 start */
.custom-nav {
  width: 100%;
  display: flex;
  justify-content: space-between;

  .title {
    margin: auto 0;
    margin-left: -46px;
  }

  .backicon {
    margin-left: 20px;
  }

  &__back {
    margin: auto 5rpx;
    font-size: 40rpx;
    margin-right: 10rpx;
    margin-left: 30rpx;
    flex-basis: 5%;
  }

  &__search {
    flex-basis: 71%;
    width: 100%;
    height: 100%;

    &__box {
      width: 100%;
      height: 70%;
      padding: 10rpx 0;
      margin: 0 30rpx;
      border-radius: 60rpx 60rpx 60rpx 0;
      font-size: 24rpx;
      // background-color: rgba(255,255,255,0.1);
    }

    &__icon {
      padding-right: 10rpx;
      margin-left: 20rpx;
      font-size: 30rpx;
    }

    &__text {
    }
  }
}

/* 自定义导航栏内容 end */

.tn-tabbar-height {
  min-height: 120rpx;
  height: calc(140rpx + env(safe-area-inset-bottom) / 2);
}

.screen-shadow {
  // box-shadow: 0rpx 0rpx 80rpx 0rpx rgba(0, 0, 0, 0.07);
  border-radius: 20rpx;

  .rule-title {
    font-size: 18px;
    font-weight: 600;
  }

  .rule-content {
    margin-top: 20rpx;
    padding: 20rpx;
  }
}

/* 图标容器12 start */
.icon12 {
  &__item {
    width: 30%;
    background-color: #ffffff;
    border-radius: 10rpx;
    padding: 30rpx;
    margin: 20rpx 10rpx;
    transform: scale(1);
    transition: transform 0.3s linear;
    transform-origin: center center;

    &--icon {
      width: 100rpx;
      height: 100rpx;
      font-size: 60rpx;
      border-radius: 50%;
      margin-bottom: 18rpx;
      position: relative;
      z-index: 1;

      &::after {
        content: " ";
        position: absolute;
        z-index: -1;
        width: 100%;
        height: 100%;
        left: 0;
        bottom: 0;
        border-radius: inherit;
        opacity: 1;
        transform: scale(1, 1);
        background-size: 100% 100%;
        background-image: url(https://resource.tuniaokj.com/images/cool_bg_image/icon_bg.png);
      }
    }
  }
}

/* 图标容器18 start */
.icon18 {
  position: relative;
  width: 100%;
  height: 100%;
}

.signedicon {
  position: relative;
  width: 100%;
  height: 100%;
  left: 0;
  bottom: 0;
  border-radius: inherit;
  display: flex;
  justify-content: center;
  align-items: center;
}

.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background-size: 100% 100%;
  background-image: url(https://resource.tuniaokj.com/images/cool_bg_image/icon_bg.png);
  opacity: 0.5;
  /* 半透明背景色 */
  z-index: -1;
  /* 使背景图像浮动在图标底部 */
}

.u-icon {
  position: relative;
  z-index: 1;
  /* 确保图标在背景图像上方 */
}

/* 文章内容 start*/
.tn-blogger-content {
  &__wrap {
    box-shadow: 0rpx 0rpx 80rpx 0rpx rgba(0, 0, 0, 0.09);
    border-radius: 20rpx;
    margin: 30rpx;
  }

  &__info {
    &__btn {
      margin-right: -12rpx;
      opacity: 0.5;
    }
  }

  &__label {
    &__item {
      line-height: 45rpx;
      padding: 0 20rpx;
      margin: 5rpx 18rpx 0 0;

      &--prefix {
        color: #00ffc8;
        padding-right: 10rpx;
      }
    }

    &__desc {
      line-height: 55rpx;
    }
  }

  &__main-image {
    border-radius: 16rpx 16rpx 0 0;

    &--1 {
      max-width: 690rpx;
      min-width: 690rpx;
      max-height: 400rpx;
      min-height: 400rpx;
    }

    &--2 {
      max-width: 260rpx;
      max-height: 260rpx;
    }

    &--3 {
      height: 212rpx;
      width: 100%;
    }
  }

  &__count-icon {
    font-size: 40rpx;
    padding-right: 5rpx;
  }
}

.image-qrcode {
  padding: 180rpx 0rpx;
  font-size: 40rpx;
  font-weight: 300;
  position: relative;
}

.image-pic {
  background-size: cover;
  background-repeat: no-repeat;
  // background-attachment:fixed;
  background-position: top;
  border-radius: 10rpx;
}

/* 文章内容 end*/

/* 移动背景部分 start*/
.bg-contaniner {
  // position: fixed;
  // top: 0rpx;
  // left: 0rpx;
  --text-color: hsl(0 95% 60%);
  --bg-color: hsl(0 0% 100%);
  --bg-size: 750rpx;
  height: 100%;
  display: grid;
  place-content: center;
  overflow: hidden;
  background-color: #4392f4;
  z-index: -1;
}

.bg-contaniner::before {
  --size: 150vmax;

  grid-area: body;
  content: "";
  inline-size: var(--size);
  block-size: var(--size);
  background-image: url("https://resource.tuniaokj.com/images/animate/health.png");
  background-size: var(--bg-size);
  background-repeat: repeat;
  transform: rotate(0deg);
  opacity: 0.15;
  animation: bg 6s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .bg-contaniner::before {
    animation-duration: 0s;
  }
}

@keyframes bg {
  to {
    background-position: 0 calc(var(--bg-size) * -1);
  }
}

/* 移动背景部分 end*/

/* 底部tabbar start*/
.footerfixed {
  position: fixed;
  width: 100%;
  bottom: 0;
  z-index: 999;
  // background-color: #ffffff;
  // box-shadow: 0rpx 0rpx 30rpx 0rpx rgba(0, 0, 0, 0.07);
}

.tabbar {
  display: flex;
  align-items: center;
  min-height: 110rpx;
  justify-content: space-between;
  padding: 0;
  color: whitesmoke;
  height: calc(160rpx + env(safe-area-inset-bottom) / 2);
  padding-bottom: calc(env(safe-area-inset-bottom) / 2);
}

.tabbar .action {
  font-size: 22rpx;
  position: relative;
  flex: 1;
  text-align: center;
  padding: 0;
  display: block;
  height: auto;
  line-height: 1;
  margin: 0;
  overflow: initial;
  margin-bottom: 50px;
}

.tabbar .action .bar-icon {
  width: 100rpx;
  position: relative;
  display: block;
  height: auto;
  margin: 0 auto 10rpx;
  text-align: center;
  font-size: 42rpx;
  // line-height: 50rpx;
}

.tabbar .action .bar-icon image {
  width: 50rpx;
  height: 50rpx;
  display: inline-block;
}

.tabbar .action .disabledSign {
  position: relative;
  display: block;
  margin: -60rpx auto 20rpx;
  text-align: center;
  font-size: 82rpx;
  line-height: 150rpx;
  background-color: grey;
  width: 150rpx !important;
  height: 150rpx !important;
  overflow: hidden;
  border-radius: 50%;
  box-shadow: 0rpx 0rpx 20rpx 0rpx rgba(1, 190, 255, 0.5);
  opacity: 0.9;
}

.tabbar .action .bar-circle {
  position: relative;
  display: block;
  margin: -60rpx auto 20rpx;
  text-align: center;
  font-size: 82rpx;
  line-height: 150rpx;
  background-color: #01beff;
  width: 150rpx !important;
  height: 150rpx !important;
  overflow: hidden;
  border-radius: 50%;
  box-shadow: 0rpx 0rpx 20rpx 0rpx rgba(1, 190, 255, 0.5);
}

.tabbar .action .bar-circle image {
  width: 60rpx;
  height: 60rpx;
  display: inline-block;
  margin: 15rpx auto 15rpx;
}
</style>
<template>
  <view class="main">
    <view class="img">
      <image mode="widthFix" :src="signPromotion.image"></image>
    </view>

    <view class="sign">
      <youlanSignIn
        :integral="integral"
        :isIntegral="isIntegral"
        :checkinDays="checkinDays"
        :already="data"
        type="sign"
        lang="en"
        bgweek="#309ADD"
        bgday="#309ADD"
        signin_but_bg="#7CC7E8"
        @change="signDate"
        @changeYearMonth="reflashYM"
      />
    </view>
  </view>
</template>

<script>
import youlanSignIn from "@/components/youlan-SignIn/youlan-SignIn.vue";
import {
  getPromotionDetail,
  signHistory,
  signIn,
  reSignIn,
  signInToSalvo,
  signInMovementToSalvo,
} from "@/api/promotions.js";

import {
  sign,
  sendTransaction,
  signMovement,
  sendMovementTransaction,
} from "@/utils/okx.js";
export default {
  components: {
    youlanSignIn,
  },
  onLoad(options) {
    this.nowUser = uni.getStorageSync("user");
    this.walletaddress = uni.getStorageSync("address");
    this.signPro = options.promotionId;
    this.getDetail();
    this.getSingHistory();
  },
  computed: {
    //根据data里面的
  },
  data() {
    return {
      resignTime: 0,
      lastSign: {},
      signPromotion: {},
      signPro: "",
      data: [],
      checkinDays: 0, // 连续签到天数
      integral: 0, // 本次签到获取的积分
      isIntegral: true, // 是否显示签到积分模块
      searchYear: "",
      searchMonth: "",
    };
  },
  methods: {
    async getDetail() {
      const detailres = await getPromotionDetail(this.signPro);
      if (detailres.status == "success") {
        this.signPromotion = detailres.result;
      }
    },
    async getSingHistory() {
      //获取当前年份和月份
      const now = new Date();
      this.searchYear = now.getFullYear();
      this.searchMonth = now.getMonth() + 1;
      const res = await signHistory({
        promotion: this.signPro,
        year: this.searchYear,
        month: this.searchMonth,
      });
      if (res.status == "success") {
        // 签到历史记录
        //后端获取本月的签到表
        res.result.data.forEach((el) => {
          // 需要换成时间戳
          this.data.push(new Date(el.date).getTime());
          if (el.date == this.formatDate(new Date())) {
            // 今天已经签到了
            this.isIntegral = false;
          }
          //根据el.type 判断是否是补签，并统计本月补签次数
          if (el.type == 2) {
            this.resignTime += 1;
          }
        });
        if (res.result.data.length > 0) {
          this.lastSign = res.result.data[res.result.data.length - 1];
          this.checkinDays = this.lastSign.continue;
        }
      }
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    async handleSendTransation(vdate) {
      let that = this;
      debugger;
      if (that.signPromotion.precondition == "wallet:MOVEMENT") {
        const receiver =
          "0x035821b75a721bf797d6d3c86fe51d43a31dd37f98fd66d6052c761188b639a8";
        const amount = 10000;

        sendMovementTransaction(receiver, amount)
          .then(async (res) => {
            //res不为undefined且为0x开头，则发送成功
            if (res && res !== undefined) {
              if (res.startsWith("0x")) {
                const stsRes = await signInMovementToSalvo({
                  transactionhash: res,
                });
                if (stsRes.status === "success") {
                  this.signToDb(vdate);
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
                this.signToDb(vdate);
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
    async signToDb(vdate) {
      //根据v判断是否当天
      if (vdate == this.formatDate(new Date())) {
        //签到
        const res = await signIn({
          promotion: this.signPro,
          year: vdate.substr(0, 4),
          month: vdate.substr(5, 2),
          date: vdate,
          continue: 1,
        });
        if (res.status == "success") {
          // 签到成功后需要更新连续签到的数据
          this.checkinDays = res.result.continue;
          // 模拟获取的积分,这个根据你的实际情况来，如果你没有积分系统，可以忽略这些
          this.integral += this.signPromotion.score;
          this.isIntegral = true;
          uni.showToast({
            title: "Sign in successfully",
            icon: "success",
          });
        }
      } else {
        //补签
        const res = await reSignIn({
          promotion: this.signPro,
          year: vdate.substr(0, 4),
          month: vdate.substr(5, 2),
          date: vdate,
          continue: 1,
        });
        if (res.status == "success") {
          // 模拟获取的积分,这个根据你的实际情况来，如果你没有积分系统，可以忽略这些
          this.integral += this.signPromotion.score;
          this.isIntegral = true;
          uni.showToast({
            title: "Re-Sign in successfully",
            icon: "success",
          });
        }
      }
    },
    signDate(v) {
      if (v != this.formatDate(new Date()) && this.resignTime >= 3) {
        uni.showToast({
          title: "Can only be signed 3 times per month",
          icon: "none",
        });
        return;
      }
      this.handleSendTransation(v);
    },
    async reflashYM(ym) {
      const res = await signHistory({
        promotion: this.signPro,
        year: ym.year,
        month: ym.month,
      });
      if (res.status == "success") {
        // 签到历史记录
        //后端获取本月的签到表
        res.result.data.forEach((el) => {
          // 需要换成时间戳
          this.data.push(new Date(el).getTime());
        });
      }
    },
  },
};
</script>

<style lang="scss">
.main {
  background-color: #DBE6FF;
  padding: 24px 10px;
}

.img {
  width: 100%;

  image {
    width: 100%;
    /* 设置图片宽度为页面的90% */
    height: auto;
    /* 保持图片比例 */
  }
}

.sign {
  padding-bottom: 20px;
}
</style>
<template>
  <view class="recharge-wrap">
    <view class="card">
      <u-form :model="model" :rules="rules" ref="uForm">
        <view class="name"> To </view>
        <u-form-item label-width="120" prop="account">
          <u-input
            :border="false"
            placeholder="address"
            v-model="model.account"
            type="text"
          ></u-input>
        </u-form-item>
        <view class="name"> Amount </view>
        <u-form-item label-width="120" prop="amount">
          <u-input
            :border="false"
            placeholder="Please enter the amount"
            v-model="model.amount"
            type="text"
          ></u-input>
        </u-form-item>
      </u-form>
      <view class="balance-container">
        <view class="bl">Balance: {{ balance }}{{ token.label }}</view>
      </view>
      <u-button
        class="ub"
        @click="handleSubmit"
        :custom-style="cstyle"
        :loading="buttonLoading"
        :disabled="buttonLoading"
        >Next</u-button
      >
    </view>
  </view>
</template>

<script>
import { sendTransaction, sendTokenTransaction } from "@/utils/uxuy";
import { createTrade, transferTrade } from "@/api/trade";
import { Network } from "ethers";
import { getDictionary } from "@/api/dictionary";
export default {
  onLoad(options) {
    this.balance = options.balance;
    this.chainId = options.chainId;
    this.tokenId = options.tokenId;
    this.getChainInfo();
    this.getTokenInfo();
  },
  data() {
    return {
      tokenId: "",
      chainId: "",
      balance: 0,
      chain: {},
      token: {},
      cstyle: {
        "background-color": "black",
        color: "white",
        "font-weight": "800",
      },
      model: {
        account: "",
        amount: "",
        password: "",
      },
      buttonLoading: false,
      rules: {
        account: [
          {
            required: true,
            message: "enter the address",
            trigger: "blur",
          },
        ],
        amount: [
          {
            required: true,
            message: "enter the amount",
            trigger: ["change", "blur"],
          },
          {
            validator: (rule, value, callback) => {
              // return this.$u.test.amount(value);
              return !isNaN(value) && value !== "";
            },
            message: "amount is not correct",
            trigger: ["change", "blur"],
          },
          //不可大于balance
          {
            validator: (rule, value, callback) => {
              return Number(value) <= Number(this.balance);
            },
            message: "cant not more than balance",
            trigger: ["change", "blur"],
          },
        ],
      },
    };
  },
  onReady() {
    this.$refs.uForm.setRules(this.rules);
  },
  methods: {
    async getTokenInfo() {
      const res = await getDictionary(this.tokenId);
      this.token = res.result.value;
    },
    async getChainInfo() {
      const res = await getDictionary(this.chainId);
      this.chain = res.result;
    },
    async handleSubmit() {
      //改为只能发送内部，外部需联系管理员
      const transferRes = await transferTrade({
        from: uni.getStorageSync("address"),
        to: this.model.account,
        total: Number(this.model.amount),
        tradeId: "",
        currency: this.token.label,
        network: this.chain.value.label,
      });
      if (transferRes.status === "success") {
        if (transferRes.result.isWallet) {
          uni.showToast({
            title:
              "Not supported yet. For external transfers, contact the administrator",
            icon: "error",
            duration: 3000,
          });

          // let sendres;
          // //判断token.value.tokenaddress是不是为""
          // if (this.token.tokenaddress === "") {
          //   //直接发送ETH
          //   sendres = await sendTransaction(
          //     this.model.amount,
          //     this.model.account
          //   );
          // } else {
          //   //发送token
          //   sendres = await sendTokenTransaction(
          //     this.token.tokenaddress,
          //     this.model.amount,
          //     this.model.account,
          //     this.chain.value.rpc[0]
          //   );
          // }

          // const createres = await create({
          //   from: uni.getStorageSync("address"),
          //   to: this.model.account,
          //   total: this.model.amount,
          //   tradeId: sendres,
          //   type: 2,
          //   currency: this.token.label,
          //   network: this.chain.value.label,
          // });
          // if (createres.data.code === 200) {
          //   uni.showToast({
          //     title: "已发送",
          //     icon: "none",
          //   });
          //   setTimeout(() => {
          //     uni.navigateBack();
          //   }, 1500);
          // }
          // }
        } else {
          //send success
          uni.showToast({
            title: "Sent successfully",
            icon: "success",
          });
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        }
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.recharge-wrap {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;

  .card {
    width: 90%;
    margin: auto;
    height: calc(100vh - 60px);
    background-color: $uni-bg-color-white;
    border-radius: 18rpx;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 30rpx 50rpx;
    position: relative;

    .name {
      margin-top: 10rpx;
    }

    .balance-container {
      position: absolute;
      bottom: 50px;
      right: 20px;
      z-index: 1;
    }

    .ub {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 98%;
    }
  }
}
</style>
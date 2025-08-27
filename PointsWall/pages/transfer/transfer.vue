<template>
  <view class="main">
    <view class="title">Send to</view>
    <view class="address-input">
      <u-input
        type="textarea"
        :border="true"
        :maxlength="300"
        v-model="valueaddress"
        @blur="sendInvoiceTransfer"
        placeholder="Please enter the lightning address or ticket"
      ></u-input>
    </view>
    <view class="fright">
      <view class="fbtns">
        <view class="btn">
          <u-button @click="clearText" shape="circle">Clear</u-button>
        </view>
        <view class="btn">
          <u-button shape="circle">
            <u-icon name="scan"></u-icon>
          </u-button>
        </view>
      </view>
    </view>
    <view class="footer">
      <u-button
        @click="sendInvoiceTransfer"
        :custom-style="cstyle"
        icon="map"
        text="图标按钮"
        >Next</u-button
      >
    </view>
  </view>
</template>

<script>
import { parseLnUrl } from "@/api/lnurl";
export default {
  onLoad(option) {
    this.aid = option.accountId;
  },
  data() {
    return {
      aid: "",
      cstyle: {
        "background-color": "black",
        color: "white",
        "font-weight": "800",
      },
      valueaddress: "",
    };
  },

  methods: {
    clearText() {
      this.valueaddress = "";
    },
    //检查地址有效性
    //解析票据
    //发送
    async sendInvoiceTransfer() {
      const inres = await parseLnUrl({
        invoice: this.valueaddress,
      });
      let that = this;
      uni.navigateTo({
        url: "/pages/transfer/invoiceSend",
        // events定义的是详情页传过来的数据的方法
        // events: {
        //   fromIndex1(res) {
        //     console.log("fromIndex1返回过来的数据", res);
        //   },
        //   fromIndex2(res) {
        //     console.log("fromIndex2返回过来的数据", res);
        //   },
        // },
        success(res) {
          // 使用emit向详情页传递数据
          res.eventChannel.emit("invoiceData", {
            invoice: that.valueaddress,
            amount: inres.result.tokens,
            accountId: that.aid,
          });
        },
      });
    },
  },
};
</script>

<style lang="scss">
.main {
  padding: 20rpx 40rpx;
  // min-height: 100vh; /* 设置最小高度为视口高度 */
  position: relative;
  /* 使 footer 相对于 main 定位 */
}

.title {
  color: gray;
  font-size: 16px;
  font-weight: 800;
}

.address-input {
  padding: 30rpx 20rpx;
}

.fright {
  width: 100%;
  display: flex;
  /* 使用 flex 布局 */
  justify-content: flex-end;
  /* 水平右对齐 */
}

.fbtns {
  display: flex;
  width: 40%;
  justify-content: space-evenly;
}

.btn {
  width: 60px;
}

.footer {
  position: fixed;
  /* 固定定位 */
  bottom: 0;
  /* 底部对齐 */
  left: 0;
  /* 左边对齐 */
  width: 100%;
  /* 宽度为 100% */
  padding: 20rpx 40rpx;
  /* 添加内边距 */
  background-color: #fff;
  /* 背景颜色 */
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
  /* 阴影效果 */
  z-index: 1;
  /* 提升层级 */
}
</style>
<template>
  <view>
    <view class="Tradetitle">History</view>
    <view class="list-wrap">
      <view>
        <view class="" v-for="(value, key) in showList">
          <view class="datetext">
            {{ key }}
          </view>
          <view class="items" v-for="trade in value">
            <view class="item card" v-if="trade.tradetype == 'send'">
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
                <view class="top">send </view>
                <view class="address">to：{{ trade.trader }}</view>
                <view class="time">{{ trade.time }}</view>
              </view>
              <view class="right send">
                <view>-{{ trade.amount }}{{ trade.unit }}</view>
                <view class="typelogo">
                  <image
                    style="width: 20px; height: 20px"
                    :src="trade.typelogo"
                    mode="widthFix"
                  ></image>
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
                <view class="top">receive </view>
                <view class="address">from：{{ trade.trader }}</view>
                <view class="time">{{ trade.time }}</view>
              </view>
              <view class="right receive">
                <view>+{{ trade.amount }}{{ trade.unit }}</view>
                <view class="typelogo">
                  <image
                    style="width: 20px; height: 20px"
                    :src="trade.typelogo"
                    mode="widthFix"
                  ></image>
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
import { getMyTradeList } from "@/api/trade.js";
import { retrieveLaunchParams } from "@telegram-apps/sdk";
export default {
  data() {
    return {
      nowUser: {},
      showList: [],
      tradeList: [],
    };
  },
  onLoad() {
    this.nowUser = uni.getStorageSync("user");
  },
  methods: {
    async getMyTrade() {
      let pageLoad = {
        userId: this.nowUser.id,
        pageNum: 1,
        pageSize: 10,
      };
      const res = await getMyTradeList(pageLoad);

      if (res.status == "success") {
        this.tradeList = res.result.data;

        const dlist = this.groupByDate(this.tradeList);
      }
    },

    groupByDate(ttlist) {
      const groups = {};
      let that = this;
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
  },
};
</script>

<style lang="scss" scoped>
.Tradetitle {
  margin-left: 36rpx;
  margin-top: 20rpx;
  padding: 20rpx;
  font-size: 48rpx;
  font-weight: 800;
  font-family: monospace;
}

.list-wrap {
  display: flex;
  justify-content: center;
  height: 100vh;
  margin-bottom: 100rpx;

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
        .address {
          width: 400rpx;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
      }

      .right {
        font-weight: 600;
        font-size: 32rpx;

        .typelogo {
          text-align: right;
          margin-top: 5px;
        }
      }
    }
  }
}
</style>
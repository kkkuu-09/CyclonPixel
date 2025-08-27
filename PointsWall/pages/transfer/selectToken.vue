<template>
  <view>
    <u-toast ref="uToast"></u-toast>
    <view class="title">
      <view class=""> Select Token </view>
      <view class="" @click="nshow = true">
        <u-icon name="grid-fill" color="#53A6FF" size="48"></u-icon>
      </view>
    </view>
    <view class="search">
      <u-search
        placeholder="token keyword"
        v-model="keyword"
        height="80"
        bgColor="#e2e2e2"
        borderColor="4c9fff"
        :searchIconSize="24"
        @change="searchToken"
        :clearabled="true"
        :showAction="true"
        :animation="true"
      ></u-search>
    </view>
    <view class="tcardlist">
      <view class="tlist">
        <view class="tcard" v-for="tk in stklist" @click="jumptoToken(tk)">
          <view class="tinfo">
            <view class="tlogo">
              <image :src="tk.value.logo" />
              <view class="tnw">
                <u-avatar
                  size="40"
                  :src="tk.value.networkinfo.logo"
                  shape="square"
                ></u-avatar>
              </view>
            </view>
            <view class="tcontext">
              <view class="ttext">
                {{ tk.value.label }}
              </view>
              <view class="sub"> ${{ tk.value.price * tk.value.exrate }} </view>
            </view>
          </view>
          <view class="tbalance">
            <view class="btext">
              {{ tk.value.amount.toFixed(2) }}
            </view>
            <view class="btips">
              ${{
                (tk.value.amount * tk.value.price * tk.value.exrate).toFixed(2)
              }}
            </view>
          </view>
        </view>
      </view>
    </view>

    <u-popup
      v-model="nshow"
      :closeable="true"
      close-icon="close"
      border-radius="80"
      mode="bottom"
    >
      <view class="spop">
        <view class="ntilte"> Change Network </view>
        <view class="stcardlist">
          <view class="tlist">
            <view
              class="stcard"
              v-for="tk in nwlist"
              @click="selectNetWork(tk.chainId)"
            >
              <view class="tinfo">
                <view class="tlogo">
                  <image :src="tk.logo" />
                  <view class="tnw" v-if="tk.chainId == connectId">
                    <u-image
                      width="24px"
                      height="24px"
                      src="@/static/image/connected.png"
                      mode=""
                    ></u-image>
                  </view>
                </view>
                <view class="tcontext">
                  <view class="ttext">
                    {{ tk.label }}
                  </view>
                </view>
              </view>
              <view class="tbalance">
                <!-- <view class="">
		              <u-icon name="grid" size="60"></u-icon>
		            </view> -->
                <view
                  class=""
                  v-if="tk.chainId != '0xxoo'"
                  @click="copyAddress(tk.chainId)"
                >
                  <u-icon name="file-text-fill" size="60"></u-icon>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </u-popup>
  </view>
</template>


<script>
import { getNetWorkList, getTokenList } from "../../api/dictionary";
import {
  connectWallet,
  disConnectWallet,
  getChainInfo,
  getTokenInfo,
  switchChain,
} from "@/utils/uxuy.js";
import copyToClipboard from "copy-to-clipboard";
import { getAccountList } from "@/api/user.js";
import { forEach } from "lodash";
export default {
  data() {
    return {
      connectId: "0xxoo",
      isConnected: false,
      nshow: false,
      keyword: "",
      tklist: [],
      stklist: [],
      nwlist: [],
      nowUser: {},
    };
  },
  onLoad() {
    // this.connectId = //uni.getStorageSync("chainId");
    this.isConnected = uni.getStorageSync("isConnected") || false;
    this.getUserInfo();
  },
  onShow() {},
  methods: {
    async getUserInfo() {
      this.nowUser = uni.getStorageSync("user");
      await this.getNetWork();
      this.getMyTokenList();
    },
    copyText(address) {
      if (copyToClipboard(address)) {
        const params = {
          type: "success",
          title: "地址已经成功复制",
          message: "地址已经复制",
          iconUrl: "https://cdn.uviewui.com/uview/demo/toast/success.png",
        };

        this.$refs.uToast.show({
          ...params,
          complete() {
            params.url &&
              uni.navigateTo({
                url: params.url,
              });
          },
        });
      } else {
        alert("复制失败，请检查是否在支持的环境中运行");
      }
    },
    selectToken(token) {
      this.nshow = false;
      //如果token不等于all,则过滤this.tklis的title等于token的token放入this.stklist
      if (token != "All NetWorks") {
        this.stklist = this.tklist.filter((tks) => tks.network == token);
      } else {
        this.stklist = this.tklist;
      }
    },
    jumptoToken(token) {
      uni.navigateTo({
        url:
          "/pages/index/tokenindex?token=" +
          token.value.label +
          "&network=" +
          token.value.network +
          "&tokenId=" +
          token.id,
      });
    },
    searchToken() {
      this.stklist = this.tklist.filter(
        (token) => token.title.indexOf(this.keyword) >= 0
      );
    },
    async getNetWork() {
      this.nwlist = [
        {
          label: "All NetWorks",
          logo: "https://tgbot.salvo.games/static/image/all.png",
          address: "",
          chainId: "0xxoo",
        },
      ];
      const nwRes = await getNetWorkList();
      if (nwRes.status == "success") {
        if (!this.isConnected) {
          //用find只pushid为2的网络
          const foundNw = nwRes.result.find((nw) => nw.id === 29);
          if (foundNw) {
            this.nwlist.push({
              ...foundNw.value,
              fid: foundNw.id,
            });
          }
        } else {
          forEach(nwRes.result, (nw) => {
            this.nwlist.push({
              ...nw.value,
              fid: nw.id,
            });
          });
        }
      }
    },
    selectNetWork(chainId) {
      this.nshow = false;
      //如果token不等于all,则过滤this.tklis的title等于token的token放入this.stklist
      if (chainId == "0xxoo") {
        this.connectId = "0xxoo";
        this.stklist = this.tklist;
      } else if (chainId == "0x00") {
        this.connectId = "0x00";
        this.stklist = this.tklist.filter((tks) => tks.relevanceId == 2);
      } else {
        this.stklist = this.tklist.filter(
          (tks) => tks.value.chainId == chainId
        );
        switchChain(chainId);
        this.connectId = uni.getStorageSync("chainId");
      }
      if (this.stklist.length == 1) {
        this.seltoken = this.stklist[0].value;
        this.selTokenId = this.stklist[0].id;
      }

      // this.getNetWork()
      this.getMyTokenList();
    },
    async getMyTokenList() {
      let that = this;

      try {
        if (this.tklist.length == 0) {
          // 查询平台已经配置的 token 列表（全部）
          const tkres = await getTokenList(null, 1, 10);
          that.tklist = tkres.result;
        }
        if (that.stklist.length == 0 && that.connectId == "0xxoo") {
          this.stklist = this.tklist;
        } else if (that.stklist.length == 0) {
          //
          this.stklist = this.tklist.filter(
            (tks) => tks.value.chainId == that.connectId
          );
        }
        // 处理 tklist 并更新 stklist，并检查链上余额
        await this.processTklist();

        // 查询当前用户的 account 列表
        const ares = await getAccountList(this.nowUser.id);

        if (ares.status === "success") {
          this.mergeAccounts(ares.result);
        }
      } catch (error) {
        console.error("发生错误:", error);
      }
    },
    async processTklist() {
      let that = this;
      if (!this.isConnected) {
        this.stklist = that.stklist.filter((tk) => tk.default == true);
      }
      await Promise.all(
        that.stklist.map(async (tk) => {
          const nw = that.nwlist.find((nw) => nw.fid === tk.relevanceId);
          tk.value.networkinfo = nw;
          if (tk.relevanceId !== 2) {
            if (tk.value.tokenaddress === "") {
              //主token
              const address = uni.getStorageSync("address"); // "0x2DD5c414086F9692f943858eCB52068F393a8EDA";
              const res = await getChainInfo(
                address,
                tk.value.label,
                nw.rpc[0]
              );
              //序列化后再赋值 that.showdebug

              tk.value.chainamount = res.balance;
            } else {
              //合token
              const res = await getTokenInfo(
                tk.value.networkId,
                tk.value.tokenaddress,
                nw.rpc[0]
              );
              tk.value.chainamount = res.balance;
            }
          }
        })
      );
    },

    mergeAccounts(accounts) {
      this.stklist.forEach((tk) => {
        const matchingAccount = accounts.find(
          (account) =>
            account.type === tk.value.label &&
            account.network === tk.value.network
        );

        if (matchingAccount) {
          if (tk.value.chainamount !== undefined) {
            const chainAmount = parseFloat(tk.value.chainamount);
            const balance = parseFloat(matchingAccount.balance);

            if (!isNaN(chainAmount) && !isNaN(balance)) {
              tk.value.amount = chainAmount + balance;
            } else {
              // 处理无效数据的情况
              console.error("Invalid chainamount or balance values");
              tk.value.amount = parseFloat(matchingAccount.balance);
            }
          } else {
            tk.value.amount = parseFloat(matchingAccount.balance);
          }
        } else {
          tk.value.amount = parseFloat(tk.value.chainamount || 0);
        }

        console.log(this.stklist);
      });
    },
  },
};
</script>

<style lang="scss">
.title {
  display: flex;
  width: 85%;
  justify-content: space-between;
  font-size: 32px;
  font-weight: 800;
  font-family: monospace;
  margin: 6px 0 0 16px;
}

.search {
  padding: 16px;
}

.tcardlist {
  display: flex;
  justify-content: center;
  margin-top: 16rpx;
}

.tlist {
  .stcard {
    margin: 14rpx 0;
    width: 650rpx;
    height: 160rpx;
    background: white;
    // background-color: $uni-bg-assist;
    border-radius: 18rpx;
    // box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
    color: dimgrey;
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
        // background-color: #000333;
        // border: 2px solid #ccc;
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
      display: flex;
      margin-top: 24px;
      width: 100;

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
      color: black;

      image {
        border-radius: 16px;
      }
    }
  }
}

.pop {
  height: 560px;

  .ntilte {
    font-size: 22px;
    font-weight: 800;
    font-family: monospace;
    margin: 26px 0 0 26px;
  }
}

.spop {
  height: 560px;

  .ntilte {
    font-size: 22px;
    font-weight: 800;
    font-family: monospace;
    margin: 26px 0 0 26px;
  }

  .stcardlist {
    display: flex;
    justify-content: center;
    margin-top: 16rpx;
    background-color: #f0f0f0;
  }
}

.tcard {
  margin: 14rpx 0;
  width: 650rpx;
  height: 160rpx;
  background: #e2e2e2;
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
    // display: flex;
    margin-top: 20rpx;
    width: 100;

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
      float: right;
    }
  }

  .tlogo {
    font-size: 13px;
    color: orangered;

    image {
      border-radius: 16px;
    }
  }
}
</style>
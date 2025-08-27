<template>
  <view class="main">
    <view class="imgwrap">
      <view class="img" id="ton-connect">
        <!-- <image mode="widthFix" src="@/static/image/cyc/ banner.png"></image> -->
        <u-swiper
          :list="banner"
          mode="dot"
          :border-radius="20"
          height="364"
          :effect3d="true"
          bg-color="#be8bde"
          indicator-pos="bottomRight"
        ></u-swiper>
      </view>
    </view>
    <view class="games" v-for="(lgitem, lgindex) in labelgames" :key="lgindex">
      <view class="gtitle">
        <view class="gtitle-text"> {{ lgitem.labelname }}</view>
        <view class="gtitle-icon" @click="jumpToMoreList(lgitem.LabelId,lgitem.labelname)">
          <image mode="widthFix" src="@/static/icon/moregame.png"></image>
        </view>
      </view>
      <view class="cardinfo">
        <view class="cards">
          <view class="card" v-for="(item, index) in lgitem.data" :key="index">
            <view class="cardimg">
              <image
                mode="widthFix"
                :src="item.icon"
                :style="{
                  backgroundColor:
                    danbgs[Math.floor(Math.random() * danbgs.length)],
                  width: '96px',
                  height: '96px',
                }"
              ></image>
            </view>
            <view class="text"> {{ item.gameName }}</view>
            <view class="btn" @click="jumpToLink(item.link)">
              <image mode="widthFix" src="@/static/icon/playbtn.png"></image>
            </view>
          </view>
        </view>
      </view>
    </view>
    <!--    <view class="footer">
      <view class="title"> Expenio </view>
      <view class="img">
        <image mode="widthFix" style="border-radius: 40rpx;" :src="footer ? footer.value : ''"></image>
      </view>
    </view> -->
  </view>
</template>

<script>
import { postEvent, hapticFeedback } from "@telegram-apps/sdk";
import { OKXUniversalProvider } from "@okxconnect/universal-provider";
import { OKXTonConnect, OkxConnectError } from "okxconnect";
import { getUserProfile, bindAddress, getUserInfo } from "../../api/user";
import { connectOkxWallet } from "@/utils/okx.js";
import { Address } from "@ton/core/dist/address/Address";
import { getSystemList } from "../../api/system";
import { getGameList } from "../../api/game";
import * as TON_CONNECT_UI from "@tonconnect/ui/dist/tonconnect-ui.min.js";
const tonConnectUI = new TON_CONNECT_UI.TonConnectUI({
  manifestUrl: "https://cyclonpixel.com/static/tonconnect-manifest.json",
});
tonConnectUI.uiOptions = {
  twaReturnUrl: "https://t.me/easy_come_easy_go_bot/tgbot",
};

export default {
  onLoad() {
    postEvent("web_app_expand");
    if (hapticFeedback.isSupported()) {
      hapticFeedback.notificationOccurred("success");
    }
  },
  onShow() {
    this.isConnected = uni.getStorageSync("isConnected") || false;
    uni.setStorageSync("number", "1");
    this.getSystemList();
    this.getGames();
    this.getUserInfo();
  },
  data() {
    return {
      isConnected: false,
      userInfo: {},
      systemInfo: {},
      dandan: [],
      banner: [],
      footer: {},
      labelgames: [],
      danbgs: [
        "#458CEB",
        "#E587CA",
        "#F44848",
        "#FDBF6B",
        "#BC375B",
        "#BCEAF5",
      ],
    };
  },
  methods: {
    async jumpToMoreList(labelid,labeltext) {
      uni.navigateTo({
        url: `/pages/morelist/morelist?labelid=${labelid}&&labeltext=${labeltext}`,
      });
    },
    async getGames() {
      const gameListRes = await getGameList({
        pageNum: 1,
        pageSize: 10,
      });
      const games = gameListRes.result;
      // 初始化一个空对象用于分组
      const groupedGames = {};

      // 遍历游戏列表，根据 LabelName 进行分组
      games.forEach((game) => {
        const labelName = game.LabelName;
        if (!groupedGames[labelName]) {
          groupedGames[labelName] = [];
        }
        groupedGames[labelName].push(game);
      });

      // 将分组后的数据转换为目标格式
      const formattedGames = Object.entries(groupedGames).map(
        ([labelName, data]) => ({
          LabelId: data[0].LabelId, // 假设每个分组的第一个元素的 LabelId 是一致的
          labelname: labelName,
          data: data.sort((a, b) => a.displayOrder - b.displayOrder), // 按 displayOrder 排序
        })
      );

      // 将整理后的数据赋值给 labelgames
      this.labelgames = formattedGames;
    },

    async getSystemList() {
      const systemListRes = await getSystemList({
        page: "/pages/index/index",
      });
      this.systemInfo = systemListRes.result.data;

      // 检查 this.systemInfo 是否为有效数组
      if (Array.isArray(this.systemInfo)) {
        this.banner = this.systemInfo
          .filter((item) => item.key === "banner") // 筛选 key 为 banner 的元素
          .map(({ value, description, link }) => ({
            // 使用解构赋值简化映射
            image: value,
            title: description,
            link,
          }));
      } else {
        console.warn(
          "systemInfo is not a valid array. Please check the data source."
        );
        this.banner = []; // 如果数据无效，设置为空数组
      }
    },
    async getUserInfo() {
  // 判断是否有登录态（Telegram 或钱包连接）
  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const walletAddress = uni.getStorageSync("address");

  if (!tgUser && !walletAddress) {
    // 未登录，清空用户信息
    this.userInfo = {};
    uni.removeStorageSync("userInfo");
    return;
  }

  // 已登录，再请求用户信息
  const userInfoRes = await getUserInfo();
  this.userInfo = userInfoRes.result;
},

    async jumpToWallet() {
      // if (this.isConnected) {
      //   uni.showToast({
      //     title: "OKX is connected",
      //     icon: "info",
      //   });
      // } else {
      //   this.initOKX();
      // }
      const connectedWallet = await tonConnectUI.connectWallet();
      // Do something with connectedWallet if needed
      if (tonConnectUI.connected) {
        const currentAccount = tonConnectUI.account;
        const preaddress = currentAccount.address;
        const TonAddress = Address.parse(preaddress);
        const addressRes = TonAddress.toString({
          bounceable: false,
          testOnly: true,
        });

        console.log(TonAddress.toString());
        console.log(
          TonAddress.toString({
            urlSafe: false,
          })
        );
        console.log(
          TonAddress.toString({
            bounceable: false,
          })
        );
        console.log(
          TonAddress.toString({
            testOnly: true,
          })
        );
        console.log(
          TonAddress.toString({
            bounceable: false,
            testOnly: true,
          })
        );
        uni.setStorageSync("wallet", "Tonkeeper");
        this.isConnected = true;
        uni.setStorageSync("isConnected", true);
        this.walletaddress = addressRes;
        uni.setStorageSync("address", addressRes);
        uni.setStorageSync("chainId", currentAccount.chain);

        uni.showToast({
          title: "Connection Ton Successfully",
          icon: "success",
        });
      }
    },
	async jumpToLink(link){
		postEvent("web_app_open_tg_link", {
		  path_full: link,
		});
	},
    async jumpToGame(id) {
      if (id == 2) {
        postEvent("web_app_open_tg_link", {
          path_full: "/R_mageBot/RageMageApp?startapp=mantle",
        });
        const cres = await complete({
          userId: this.nowUser.id,
          promotionId: 1,
        });
        if (cres.status === "success") {
          uni.showToast({
            title: "promotion complete",
            icon: "success",
          });

          this.show = false;
          this.getPromotionList();
        }
      } else {
        uni.showToast({
          title: "coming soon ",
          icon: "error",
        });
      }
    },
    async jumpToEarn() {
      await tonConnectUI.disconnect();
      uni.removeStorageSync("address");
      uni.setStorageSync("chainId", "0xxoo");
      uni.setStorageSync("isConnected", false);

      uni.showToast({
        title: "Disonnected already done",
        icon: "success",
      });
      // uni.switchTab({
      // 	url: "/pages/earn/earn",
      // });
    },
    async initOKX() {
      //测试
      // uni.setStorageSync("wallet", "OKX");
      // this.isConnected = true;
      // uni.setStorageSync("isConnected", true);
      // this.walletaddress = "0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"; // uni.getStorageSync("address");
      // uni.setStorageSync(
      //   "address",
      //   "0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"
      // );
      // uni.setStorageSync("chainId", "0x5000");
      // uni.showToast({
      //   title: "okx connected",
      //   icon: "success",
      // });

      try {
        // uni.showLoading({
        //   title: "okx connecting...",
        // });

        const timeout = new Promise((_, reject) => {
          setTimeout(() => {
            reject(new Error("Connection timed out"));
          }, 300000); // 30 seconds
        });

        const session = await Promise.race([connectOkxWallet(), timeout]).catch(
          (err) => {
            uni.hideLoading();
            if (err.message === "Connection timed out") {
              uni.showToast({
                title: "Connection timed out",
                icon: "none",
              });
            } else {
              alert(err);
            }
            return null; // 返回 null 表示连接失败
          }
        );

        if (!session) {
          throw new Error("Session not returned");
        } else {
          //   this.isConnected = true;
          //   await this.getNetWork();
          //   this.getMyTokenList();
        }

        if (
          session.namespaces &&
          session.namespaces["eip155"] &&
          session.namespaces["eip155"].accounts
        ) {
          const fullAddress = session.namespaces["eip155"].accounts[0];
          const editAddress =
            fullAddress.split("eip155:5000:")[1] || fullAddress;
          this.walletaddress = editAddress;
          //成功处理
          // uni.setStorageSync("address", editAddress);
          // uni.setStorageSync("chainId", "0x5000");
          // uni.setStorageSync("wallet", "OKX");
          // uni.setStorageSync("isConnected", true);

          // 绑定地址
          // const bandres = await bindAddress({
          //   address: editAddress,
          // });
          // if (bandres.status == "success") {
          //   // 同步存储
          //   uni.showToast({
          //     title: "Bind address successfully",
          //     icon: "success",
          //   });
          // }
        } else {
          console.error("Bind address fail");
        }
      } catch (error) {
        uni.hideLoading();

        if (error instanceof OkxConnectError) {
          if (error.code === OKX_CONNECT_ERROR_CODES.USER_REJECTS_ERROR) {
            alert("User reject");
          } else if (
            error.code === OKX_CONNECT_ERROR_CODES.ALREADY_CONNECTED_ERROR
          ) {
            alert("Already connected");
          } else {
            alert("Unknown error happened");
          }
        } else if (error instanceof NetworkError) {
          alert("Network error occurred");
        } else if (error.message === "Session not returned") {
          alert("Session not returned");
        } else {
          alert(
            JSON.stringify(error) == {}
              ? "cancel"
              : JSON.stringify(error).substring(0, 20)
          );
        }
      }
    },
  },
};
</script>

<style lang="scss" >
.main {
  background-color: #DBE6FF;
  padding: 24px 10px;
  min-height: 100vh;
  margin-bottom: 50px;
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

.u-swiper-image {
  border-radius: 40rpx;
}

.cardinfo {
  display: flex;
  justify-content: center;
  margin-top: 16px;
  padding: 10px 0;
  width: 90;
  border-radius: 8px;
  background-color: #ffffff;
}

.cards {
  display: grid; /* 使用 grid 布局 */
  grid-template-columns: repeat(3, 1fr); /* 每行显示3个卡片 */
  gap: 16px; /* 设置卡片之间的间距 */
  width: 90%;

  .card {
    width: 100%; /* 卡片宽度占满网格单元 */
    text-align: center;

    .cardimg {
      image {
        border-radius: 10px;
      }
    }

    image {
      width: 100%;
    }

    .text {
      font-size: 12px;
    }

    .btn {
      margin: 10rpx auto;
      width: 80px;
      height: 24px;
      color: #ffffff;
      background-color: #c0c0c0;
      font-weight: 700;
      line-height: 24px;
      text-align: center;
      font-family: monospace;
      margin-top: 10rpx;
      border-radius: 20px;
    }

    .btnactive {
      margin: 10rpx auto;
      width: 80px;
      height: 24px;
      color: #ffffff;
      background: linear-gradient(to right, #7cc7e8, #309add);
      font-weight: 700;
      line-height: 24px;
      text-align: center;
      font-family: monospace;
      border-radius: 20px;
    }
  }
}

.footer {
  margin-bottom: 28px;

  .title {
    margin: 20px 2px 16px 2px;
    font-weight: 800;
    font-family: Kadwa;
    font-size: 20px;
    line-height: 100%;
    letter-spacing: 10.94px;
    text-transform: uppercase;
  }

  .img {
    border-radius: 40rpx;
  }
}

.games {
  margin-top: 16px;
}

.gtitle {
  width: 40%;
  display: flex;
  align-items: center;
  .gtitle-text {
    margin-left: 10px; // 重置左边距，垂直外边距设为 0;
    font-family: Inter;
    font-weight: 700;
    font-size: 24px;
    line-height: 100%;
    letter-spacing: 2px;
    text-align: center;
    text-transform: uppercase;
  }

  .gtitle-icon {
    margin: 0 10px; // 重置左右外边距，垂直外边距设为 0
    display: flex; // 使用 Flexbox 布局
    align-items: center; // 垂直居中
    image {
      width: 12px;
      height: 12px;
    }
  }
}
</style>
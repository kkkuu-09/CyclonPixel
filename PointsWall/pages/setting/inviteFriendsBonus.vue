<template>
	<view class="main tn-padding-lg">
		<view class="navbar">

			<view class="historylst" @click="jumpToHis">
				<view class="btn">
					<image mode="widthFix" src="@/static/icon/start.svg"></image>
				</view>
				<view class="wdtext"> WD HIST </view>
			</view>
			<view id="ton-connect"> </view>
			<!-- <view class="disconnect"> </view> -->
		</view>
		<!-- 图片 -->
		<view class="template-about">
			<!-- 顶部背景图 -->
			<view class="top-backgroup">
<!-- 				<img src="@/static/image/cyc/mybanner.png" alt="background"
					class="backgroud-image" /> -->
				<img src="https://resource.tuniaokj.com/images/swiper/summer.jpg" alt="background"
					class="backgroud-image" />
			</view>

			<!-- 主内容 -->
			<view class="about__wrap" style="padding-top: 30px;">
				<!-- 用户信息 -->
				<view
					class="user-info__container tn-flex tn-flex-direction-column tn-flex-col-center tn-flex-row-center">
					<view class="user-info__avatar tn-bg-grey--light tn-flex tn-flex-col-center tn-flex-row-center">
						<view class="tn-shadow-blur" style="
              background-image: url('https://static.zscmct.com/avatar3.png');
              width: 85px;
              height: 85px;
              background-size: cover;
            "></view>
					</view>
					<view class="user-info__nick-name">{{userinfo.username||'Cycer'}}</view>
				</view>

				<!-- 数据统计 -->
				<view class="tn-shadow-warp">
					<view class="tn-flex">
						<view class="tn-flex-1 tn-padding-sm tn-margin-xs">
							<view class="tn-flex tn-flex-direction-column tn-flex-row-center tn-flex-col-center">
								<view class="tn-text-xxl tn-color-orange">{{ userinfo.experience || 0 }}</view>
								<view class="tn-margin-top-xs tn-color-gray tn-text-df tn-text-center">
									<span class="tn-icon-fire"></span>
									<span class="tn-padding-left-xs">经验值</span>
								</view>
							</view>
						</view>
						<view class="tn-flex-1 tn-padding-sm tn-margin-xs">
							<view class="tn-flex tn-flex-direction-column tn-flex-row-center tn-flex-col-center">
								<view class="tn-text-xxl tn-color-blue">{{ userinfo.level || 0 }}</view>
								<view class="tn-margin-top-xs tn-color-gray tn-text-df tn-text-center">
									<span class="tn-icon-share-circle"></span>
									<span class="tn-padding-left-xs">等级</span>
								</view>
							</view>
						</view>
					</view>
				</view>


			</view>

			<view class="tn-padding-xl"></view>
		</view>
		<view ref="info" class="info tn-padding-sm" :style="{ height: infoHeight }">
			<view class="tn-flex tn-flex-row-between tn-flex-col-center info-t">
				<view class="">
					<view class="tn-text-sm info-title"> TotalReward </view>
					<view class="tn-flex tn-flex-col-center">
						<image class="tn-margin-right-sm" style="width: 30px; height: 30px"
							src="@/static/image/Frame 112.png" mode=""></image>
						<view class="in-text-lg tn-text-bold p">{{ total }}</view>
						<view class="in-text-lg tn-text-bold">{{
              defaulttoken.label
            }}</view>
					</view>
				</view>
				<view class="" @click="isOpen">
					<image v-if="open" src="../../static/ifb/down.png" style="width: 30rpx; height: 30rpx" mode="">
					</image>
					<image v-else src="../../static/ifb/up.png" style="width: 30rpx; height: 30rpx" mode=""></image>
					<!-- <image src="../../static/ifb/down.png" mode=""></image> -->
				</view>
			</view>

			<view class="tn-flex info_b">
				<view class="tn-flex-1">
					<view class="tn-text-sm info-title"> TaskCommission </view>
					<view class="tnff">
						<view class="tninfo-text-lg tn-text-mid p">{{ earn }}</view>
						<view class="tndd-text-lg-l tn-text-mid">{{
              defaulttoken.label
            }}</view>
					</view>
				</view>
				<view class="tn-flex-1 tn-float-right">
					<view class="tn-text-sm info-title"> InviteRewards </view>
					<view class="tnffend">
						<view class="tninfo-text-lg tn-text-mid p">{{ invite }}</view>
						<view class="tndd-text-lg-r tn-text-mid">{{
              defaulttoken.label
            }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="nav-wrap">
			<view class="item" @click="sendTrade()">
				<view>
					<image src="@/static/image/send.png" />
				</view>
				<view class="titletext">send</view>
			</view>
			<view class="item" @click="gainTrade()">
				<view>
					<image src="@/static/image/receive.png" />
				</view>
				<view class="titletext">receive</view>
			</view>
			<view class="item" @click="withDraw()">
				<view>
					<image src="@/static/image/withdraw.png" />
				</view>
				<view class="titletext">withdraw</view>
			</view>
			<!-- <view class="item" @click="OpenScan">
	  <view>
	    <image src="@/static/icon/scan.png" />
	  </view>
	  <view class="titletext">扫码</view>
	</view> -->
			<!-- <view class="item" @click="handleToPage('/pages/rate/conversion')">
					<view><image src="@/static/icon/rate.png" /></view>
					<text>换汇</text>
				</view> -->
		</view>

		<view class="btn">
			<view class="btn1" @click="shareAPP"> Invite </view>
			<view class="btn2" @click="createQRCode">
				<image style="width: 50rpx; height: 50rpx" src="../../static/ifb/qr_code.png" mode=""></image>
			</view>
			<view class="btn3" @click="copyInvite">
				<image style="width: 50rpx; height: 50rpx" src="../../static/ifb/copy.png" mode=""></image>
			</view>
		</view>
		<view class="bottom tn-padding-sm">
			<view class="tn-text-bold tn-text-sm tn-margin-bottom-lg" @click="jumpToSign">
				Reward
			</view>
			<view class="tn-margin-bottom-sm">
				<view class="tn-flex">
					<view class="icclass">
						<u-image width="20px" height="20px" src="@/static/image/Frame 112.png"></u-image>
					</view>

					<view class="">
						<view class="tn-text-bold tn-text-md title">
							Salvo Points Distribution:
						</view>
						<view class="tn-text-sm color">
							For every 1 USDT recharged: 10,000 points will be rewarded.
						</view>
						<view class="tn-text-sm color">
							For each new referral (up to 5 people): 10,000 points per
							referral, with a maximum of 50,000 points (after 5 referrals, no
							further points will be rewarded).
						</view>
					</view>
				</view>
			</view>
<!-- 			<view class="tn-margin-bottom-sm">
				<view class="tn-flex">
					<view class="icclass">
						<u-image width="20px" height="20px" src="@/static/image/Frame 114.png"></u-image>
					</view>
					<view class="">
						<view class="tn-text-bold tn-text-md title" @click="setToken"> $MNT Rewards : </view>
						<view class="tn-text-sm color">
							Login through SalvoGames bot, link OKX, and enter the game: Reward
							of 0.05 MNT.
						</view>
						<view class="tn-text-sm color">
							For every 1 USDT recharged in Rage Mage: Reward of 0.1 MNT.
							Reaching certain levels in the game:
						</view>
						<view class="tn-text-sm color">
							Level 10: Reward of 0.05 MNT.
						</view>
						<view class="tn-text-sm color">
							Level 50: Reward of 0.15 MNT.
						</view>
						<view class="tn-text-sm color">
							Level 100: Reward of 0.5 MNT.
						</view>
					</view>
				</view>
			</view> -->
			<!-- <view class="tn-margin-bottom-sm">
        <view class="tn-flex">
          <image
            style="width: 49px; height: 20px; margin-right: 14rpx"
            src="../../static/ifb/guanxi.png"
            mode=""
          ></image>
          <view class="">
            <view class="tn-text-bold tn-text-md title">
              30% rebate on the transaction
            </view>
            <view class="tn-text-sm color">
              For each transaction completed by a friend, you will receive 30%
              of the permanent transaction rebate
            </view>
          </view>
        </view>
      </view>
      <view class="tn-margin-bottom-sm">
        <view class="tn-flex">
          <image
            style="
              width: 34px;
              height: 24px;
              margin-right: 14rpx;
              margin-left: 1px;
            "
            src="../../static/ifb/jifen.png"
            mode=""
          ></image>
          <view class="">
            <view class="tn-text-bold tn-text-md title"> Bonus points </view>
            <view class="tn-text-sm color">
              The more people you invite, the platform points will be awarded
            </view>
          </view>
        </view>
      </view> -->
		</view>

		<u-popup v-model="qshow" :closeable="true" close-icon="close" border-radius="80" mode="bottom">
			<view class="qr-box">
				<view class="qrcode"><canvas canvas-id="qrcode" style="width: 250px; height: 250px; margin: auto" />
				</view>
				<view class="set">{{ address }}</view>
				<view class="footer">
					<view class="divider">
						<u-line dashed></u-line>
					</view>
					<view class="tips">
						Scan the code and use Wallet to win great rewards!
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import uQRCode from "@/js_sdk/Sansnn-uQRCode/uqrcode.js";
	import {
		getUserTotalCommission,
		complete
	} from "@/api/promotions.js";
	import {
		shareURL
	} from "@telegram-apps/sdk";
	import {
		Bot
	} from "../../utils/config";
	import {
		now
	} from "lodash";
	import {
		getUserInfo,
		getUserProfile
	} from "@/api/user.js";
	import {
		getDefalutDictionary
	} from "@/api/dictionary.js";
	import {
		Address
	} from "@ton/core/dist/address/Address";
	import * as TON_CONNECT_UI from "@tonconnect/ui/dist/tonconnect-ui.min.js";

	export default {
		data() {
			return {
				userinfo: {},
				open: false,
				infoHeight: "300rpx",
				total: 0,
				earn: 0,
				invite: 0,
				nowUser: {
					openid: "",
				},
				address: "",
				qshow: false,
				defaulttoken: {},
				isConnected: false,
				address: "",
				tonConnectUI: null,
			};
		},
		onShow() {
			this.isConnected = uni.getStorageSync("isConnected") || false;
			this.address = uni.getStorageSync("address") || "";
			uni.setStorageSync("number", "1");
			this.getInviteTotal();
			this.getPromotionTotal();
			this.getUser();
			this.getUserInfo();
			this.getDefalutDictionary();
			// this.getUserProfile();
			this.$nextTick(() => {
				this.tonConnectUI = new TON_CONNECT_UI.TonConnectUI({
					manifestUrl: "https://cyclonpixel.com/static/tonconnect-manifest.json",
					buttonRootId: "ton-connect",
				});
				this.tonConnectUI.uiOptions = {
					twaReturnUrl: "https://t.me/easy_come_easy_go_bot/tgbot",
				};
				const unsubscribe = this.tonConnectUI.onStatusChange(
					async (walletAndwalletInfo) => {
						if (!walletAndwalletInfo) {
							uni.removeStorageSync("address");
							uni.setStorageSync("chainId", "0xxoo");
							uni.setStorageSync("isConnected", false);
							this.isConnected = false;
						} else {
							// Do something with connectedWallet if needed
							if (this.tonConnectUI.connected) {
								const currentAccount = this.tonConnectUI.account;
								const preaddress = currentAccount.address;
								const TonAddress = Address.parse(preaddress);
								const addressRes = TonAddress.toString({
									bounceable: false,
									testOnly: false,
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
								this.address = addressRes;
								uni.setStorageSync("address", addressRes);
								uni.setStorageSync("chainId", currentAccount.chain);

								uni.showToast({
									title: "Connection Ton Successfully",
									icon: "success",
								});
							}
						}
						// update state/reactive variables to show updates in the ui
					}
				);
			});
		},

		methods: {
			setToken() {
				uni.setStorageSync(
					"login_status",
					"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Im9wZW5pZCI6Ijc4OTIyNzg2NDkiLCJ0eXBlIjoidXNlciJ9LCJpYXQiOjE3NDI5NTIxODIsImV4cCI6MTc0Mjk1NTc4Mn0.gv5qJTlCsh4sTTiUbnqn-Hd4V_SfL8zJ6VAg95ub23I"
				)
			},
			sendTrade() {
				uni.navigateTo({
					url: "/pages/index/tokenindex?token=" +
						"Salvo Points" +
						"&network=" +
						"Mantle" +
						"&tokenId=" +
						"24",
				});
			},
			gainTrade() {
				uni.navigateTo({
					url: "/pages/index/Qrcode?token=" +
						"Salvo Points" +
						"&network=" +
						"Mantle",
				});
			},
			withDraw() {
				if (!this.isConnected) {
					uni.showToast({
						title: "Connect wallet first",
						icon: "error",
					});
					return;
				}
				uni.navigateTo({
					url: "/pages/index/withdraw?token=" +
						"Salvo Points" +
						"&network=" +
						"Mantle" +
						"&tokenId=" +
						"24" +
						"&chainId=" +
						"29",
				});
				//如果没有确定的token则跳转选择token
				//   if (this.stklist.length == 1) {
				//     this.seltoken = this.stklist[0].value;
				//     this.selTokenId = this.stklist[0].id;
				//     uni.navigateTo({
				//       url:
				//         "/pages/index/withdraw?token=" +
				//         this.seltoken.label +
				//         "&network=" +
				//         this.seltoken.network +
				//         "&tokenId=" +
				//         this.selTokenId +
				//         "&chainId=" +
				//         this.seltoken.chainId,
				//     });
				//   } else {
				//     uni.navigateTo({
				//       url: "/pages/transfer/selectToken?action=send",
				//     });
				//   }
			},
			async ConnectTon() {},

			jumpToHis() {
				uni.navigateTo({
					url: "/pages/withdrawlist/index",
				});
			},

			jumpToSign() {
				//清理所有缓存
				uni.removeStorageSync("user");
				uni.removeStorageSync("login_status");
				uni.setStorageSync("number", "1");
				uni.removeStorageSync("address");
				uni.removeStorageSync("chainId");
				uni.removeStorageSync("wallet");
				uni.setStorageSync("isConnected", false);
				uni.showToast({
					title: "userinfo:" + JSON.stringify(uni.getStorageSync("user")),
					icon: "success",
				});
				uni.removeStorageSync("user");
				uni.removeStorageSync("login_status");
			},
			async getDefalutDictionary() {
				const deres = await getDefalutDictionary();
				this.defaulttoken = deres.result[0].value;
			},
			copyInvite() {
				this.address = `https://t.me${Bot}?startapp=I_` + this.nowUser.openid;
				uni.setClipboardData({
					data: this.address,
					success: function() {
						uni.showToast({
							title: "复制成功",
							icon: "none",
						});
					},
				});
			},
			async getUserInfo() {
				this.nowUser =
					uni.getStorageSync("user") == "" ? {} : uni.getStorageSync("user");

				if (!this.nowUser || !this.nowUser.openid) {
					this.nowUser.openid = "001";
				}
			},

			createQRCode() {
				this.qshow = true;
				this.address = `https://t.me${Bot}?startapp=I_` + this.nowUser.openid
				uQRCode.make({
					canvasId: "qrcode",
					componentInstance: this,
					text: this.address,
					size: 250,
					margin: 5,
					backgroundColor: "#ffffff",
					foregroundColor: "#000000",
					fileType: "jpg",
					correctLevel: uQRCode.errorCorrectLevel.H,
					success: (res) => {
						// console.log(res)
					},
				});
			},
			async shareAPP() {
				shareURL(
					`https://t.me${Bot}?startapp=I_` + this.nowUser.openid,
					`???? A New Wallet to invite You To Use ～ Click to claim it in your Cyclonpixel Wallet ????`
				);
			},
			async getUser(){
				const res = await getUserInfo();
				if (res.status==='success') {
					this.userinfo = res.result;
				}
			},
			async getUserProfile() {
				const userporfile = await getUserProfile();
				this.total = userporfile.result.data.totalPoints.toFixed(0);
				this.invite = userporfile.result.data.invitePoints.toFixed(0);
				this.earn = userporfile.result.data.taskPoints.toFixed(0);
			},
			formatNumber(numstr) {
				const num = Number(numstr);
				if (num < 1000) {
					return num.toFixed(2);
				} else if (num < 100000) {
					return (num / 1000).toFixed(2) + "k";
				} else if (num < 100000000) {
					return (num / 1000000).toFixed(2) + "m";
				} else {
					return (num / 1000000000).toFixed(2) + "bm";
				}
			},
			async getPromotionTotal() {
				const totalres = await getUserTotalCommission();

				if (totalres.status == "success") {
					this.total = totalres.result.toFixed(0);
					this.earn = (totalres.result - this.invite).toFixed(0);
				}
			},
			async getInviteTotal() {
				this.invite = 0;
			},
			isOpen() {
				this.open = !this.open;
				this.infoHeight = this.open ? "300rpx" : "160rpx";
				// // #ifdef H5
				// const infoElement = this.$refs.info.$el;
				// infoElement.style.height = this.open?'123px':'60px';

				// // #endif

				// // #ifdef MP
				// const query = uni.createSelectorQuery().in(this)
				// query.select(".info").boundingClientRect((data)=>{
				// 	console.log("得到布局位置信息" + JSON.stringify(data));
				// }).exec();
				// // #endif
			},
		},
	};
</script>

<style lang="scss" scoped>
	$primary-color: #53a6ff;

	.template-about {
		// background-color: #121212;
		padding-bottom: 16px;
		color: #ffffff;
	}

	/* 顶部背景图 */
	.top-backgroup {
		height: 225px;
		/* 450rpx ≈ 225px (假设 2rpx = 1px) */
		z-index: -1;

		.backgroud-image {
			width: 100%;
			height: 160px;
			filter: brightness(0.5);
			border-radius: 8px;
		}
	}

	/* 页面样式 */
	.about-shadow {
		border-radius: 7.5px;
		/* 15rpx */
		box-shadow: 0 0 25px 0 rgba(255, 255,255 , 0.5);
		/* 50rpx */
		background-color: #ffffff;
	}

	.about__wrap {
		position: relative;
		z-index: 1;
		margin-top: -220px;
		/* -330rpx */
		// background-color: #1e1e1e;
	}

	/* 用户信息 */
	.user-info__container {}

	.user-info__avatar {
		width: 85px;
		/* 170rpx */
		height: 85px;
		border: 4px solid rgba(255, 255, 255, 0.05);
		/* 8rpx */
		border-radius: 50%;
		overflow: hidden;
		box-shadow: 0 0 40px 0 rgba(0, 0, 0, 0.5);
		/* 80rpx */
		background-color: #1e1e1e;
	}

	.user-info__nick-name {
		margin-top: 13px;
		/* 26rpx */
		font-size: 18px;
		/* 36rpx */
		font-weight: 600;
		text-align: center;
		color: #ffffff;
	}

	/* 列表项 */
	.list-item {
		padding: 10px 15px;
		border-radius: 7.5px;
		cursor: pointer;
		transition: background-color 0.3s;
		background-color: #2c2c2c;

		&:hover {
			background-color: #3c3c3c;
		}
	}

	/* 图标容器 */
	.icon1__item--icon {
		width: 20px;
		/* 40rpx */
		height: 20px;
		font-size: 14px;
		/* 28rpx */
		border-radius: 50%;
		position: relative;
		z-index: 1;
		background-color: #3c3c3c;

		&::after {
			content: ' ';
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

	.bimg {
		width: 100%;
		padding-bottom: 10px;

		image {
			width: 100%;
			/* 设置图片宽度为页面的90% */
			height: auto;
			/* 保持图片比例 */
		}
	}
	
	/* 通用样式类 */
	.tn-flex {
	  display: flex;
	}
	
	.tn-flex-direction-column {
	  flex-direction: column;
	}
	
	.tn-flex-col-center {
	  align-items: center;
	}
	
	.tn-flex-row-center {
	  justify-content: center;
	}
	
	.tn-flex-1 {
	  flex: 1;
	}
	
	.tn-padding-sm {
	  padding: 10px;
	}
	
	.tn-margin-xs {
	  margin: 5px;
	}
	
	.tn-margin-top-xs {
	  margin-top: 5px;
	}
	
	.tn-margin-top-xl {
	  margin-top: 40px;
	}
	
	.tn-padding-top-sm {
	  padding-top: 10px;
	}
	
	.tn-padding-bottom-sm {
	  padding-bottom: 10px;
	}
	
	.tn-margin-left {
	  margin-left: 15px;
	}
	
	.tn-margin-right {
	  margin-right: 15px;
	}
	
	.tn-text-xxl {
	  font-size: 24px;
	}
	
	.tn-text-df {
	  font-size: 14px;
	}
	
	.tn-color-orange {
	  color: #ff9800;
	}
	
	.tn-color-blue {
	  color: #2196f3;
	}
	
	.tn-color-red {
	  color: #f44336;
	}
	
	.tn-color-gray {
	  color: #a0a0a0;
	}
	
	.tn-color-black {
	  color: #ffffff;
	}
	
	.tn-color-white {
	  color: #ffffff;
	}
	
	.tn-bg-grey--light {
	  background-color: #1e1e1e;
	}
	
	.tn-shadow-blur {
	  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
	}
	
	.tn-shadow-warp {
	  box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
	}
	
	.tn-round {
	  border-radius: 9999px;
	}
	
	.tn-padding-left-xs {
	  padding-left: 5px;
	}
	
	.tn-padding-right-xs {
	  padding-right: 5px;
	}
	
	.tn-text-sm {
	  font-size: 12px;
	}
	
	.tn-bg-orange--disabled {
	  background-color: #3c3c3c;
	}
	
	/* 模拟图标 */
	.tn-icon-fire::before {
	  content: '';
	}
	
	.tn-icon-share-circle::before {
	  content: '';
	}
	
	.tn-icon-like::before {
	  content: '❤️';
	}
	
	.tn-icon-logo-tuniao::before {
	  content: '';
	}
	
	.tn-icon-like-fill::before {
	  content: '❤️';
	}
	
	.tn-icon-set-fill::before {
	  content: '⚙️';
	}
	
	.tn-icon-wechat-fill::before {
	  content: '';
	}
	
	.tn-icon-message-fill::before {
	  content: '✉️';
	}
	
	.tn-icon-phone-fill::before {
	  content: '';
	}
	
	.tn-icon-safe-fill::before {
	  content: '';
	}
	
	.tn-icon-link::before {
	  content: '';
	}
	
	.tn-icon-copy-fill::before {
	  content: '';
	}
	
	.tn-icon-fire-fill::before {
	  content: '';
	}
	
	/* 模拟 tn-cool-bg-color-x */
	.tn-cool-bg-color-5 {
	  background-color: #4caf50;
	}
	
	.tn-cool-bg-color-1 {
	  background-color: #2196f3;
	}
	
	.tn-cool-bg-color-2 {
	  background-color: #ff9800;
	}
	
	.tn-cool-bg-color-16 {
	  background-color: #9c27b0;
	}
	
	.tn-cool-bg-color-8 {
	  background-color: #f44336;
	}
	
	.tn-cool-bg-color-6 {
	  background-color: #ffeb3b;
	}
	
	.tn-cool-bg-color-12 {
	  background-color: #00bcd4;
	}
	
	.tn-padding-lg {
		padding: 21px;
	}

	.in-text-lg {
		font-size: 22px;
	}

	.tn-text-bold {
		font-weight: bold;
		font-family: monospace;
	}

	.tnff {
		display: flex;
		justify-content: space-between;
	}

	.tnffend {
		display: flex;
		justify-content: end;
		float: right;
	}

	.tn-text-mid {
		font-weight: 600;
		font-family: sans-serif;
	}

	.tn-text-lg {
		font-size: 17px;
	}

	.tninfo-text-lg {
		font-size: 26px;
	}

	.tndd-text-lg-l {
		width: 60px;
		font-size: 12px;
		word-wrap: break-word;
		text-align: left;
	}

	.tndd-text-lg-r {
		width: 60px;
		font-size: 12px;
		word-wrap: break-word;
		text-align: right;
	}

	.tn-flex-1 {
		flex: 1;
	}

	.tn-float-right {
		text-align: right;
	}

	.tn-text-xxl {
		font-size: 21px;
	}

	.tn-padding-sm {
		padding: 10px;
	}

	.tn-flex-row-between {
		justify-content: space-between;
	}

	.tn-flex-col-center {
		align-items: center;
	}

	.tn-flex {
		display: -webkit-flex;
		display: flex;
	}

	.tn-margin-right-sm {
		margin-right: 10px;
	}

	.tn-margin-bottom-sm {
		margin: 10px 5px;
	}

	.tn-text-sm {
		font-size: 15px;
		font-family: sans-serif;
		// margin: 5px;
	}

	.tn-text-md {
		font-size: 16px;
		font-family: monospace;
	}

	.icclass {
		margin-right: 14rpx;
	}

	.qr-box {
		// margin-top: 50rpx;
		display: flex;
		flex-direction: column;
		background-color: $uni-bg-color-white;
		border-radius: 10rpx;
		box-shadow: 0 2px 12px 0 rgba(255, 255, 255, 0.1);
		flex: 1;
		/* 允许 .qr-box 占据可用空间 */
		max-height: 100%;
		/* 最大高度为父容器的高度 */
		overflow-y: auto;
		/* 当内容超过最大高度时显示滚动条 */

		.qrcode {
			margin-top: 50rpx;
			padding-top: 50rpx;
		}

		.set {
			margin: 30rpx auto 100rpx auto;

			color: $uni-bg-assist;
			width: 360rpx;
			overflow: hidden;
			// white-space: nowrap;
			text-overflow: ellipsis;
			font-size: 16px;
			text-align: center;
		}

		.footer {
			position: absolute;
			bottom: 0;
			left: 0;
			right: 0;
			// background-color: #333;
			color: white;
			padding: 20px;
			text-align: center;
			height: 60px;
			/* 固定高度 */
		}

		.divider {
			// margin-top: 16px;
		}

		.tips {
			font-size: 14px;
			padding: 10px;
			text-align: center;
			color: gray;
			// color: whitesmoke;
		}

		.history {
			width: 100%;
			position: absolute;
			bottom: 8rpx;
		}
	}

	.main {
		background-color: #DBE6FF;
		min-height: 100vh;

		.navbar {
			display: flex;
			padding: 10rpx 0;
			height: 100rpx;
			justify-content: space-between;
			width: 100%;

			.historylst {
				font-size: 0.875rem;
				line-height: 1.25rem;
				padding-left: 0.2rem;
				padding-right: 0.5rem;
				justify-content: space-around;
				border: #7f7e7e 1px dashed;
				border-radius: 100vh;
				align-items: center;
				background-color: white;
				height: 2.5rem;
				display: flex;
				width: 30%;
				cursor: pointer;

				.btn {
					margin: 0 10rpx;

					image {
						height: 50rpx;
						width: 50rpx;
					}
				}

				.wdtext {
					font-size: 10px;
					font-weight: 800;
					font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
				}
			}

			.addOrbtn {
				display: flex;
				justify-items: center;

				.btn {
					image {
						height: 50rpx;
						width: 50rpx;
					}
				}

				.address {
					font-size: 12px;
					line-height: 50rpx;
					margin-left: 10rpx;
					width: 50%;

					//超出部分中间用点号代替
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
				}
			}
		}

		.header {
			.img {
				width: 240rpx;
				height: 200rpx;
				margin-bottom: 40rpx;
			}

			.title {
				letter-spacing: 4rpx;
				width: 200px;
				text-align: center;
				//
			}

			display: flex;
			flex-direction: column;
			align-items: center;
			margin-bottom: 50rpx;
		}

		.info {
			background-color: #fff;
			border-radius: 20rpx;
			transition: all 0.5s;
			overflow: hidden;

			.info-title {
				margin-bottom: 10rpx;
				color: #666;
				font-weight: 900;
				font-family: monospace;
			}

			.p {
				margin-right: 10rpx;
				// color: $primary-color;
			}

			.info-t {
				padding-bottom: 24rpx;
				border-bottom: 1rpx solid #ccc;
				margin-bottom: 24rpx;
			}

			.info_b {
				// position: fixed;

				// border: 1px solid #ccc;
				// background-color: #53a6ff;
				// transform: translateY(-40rpx);
			}
		}

		.nav-wrap {
			display: flex;
			padding: 20rpx 0;
			color: $uni-text-color;
			// margin: 10rpx 0;
			justify-content: space-between;
			font-weight: bold;

			.item {
				width: 45%;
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
					width: 80rpx;
					height: 80rpx;
					padding: 20rpx 20rpx 0rpx 20rpx;
				}

				.titletext {
					font-family: Inter;
					font-weight: 600;
					letter-spacing: 0px;
					text-align: center;
					margin-bottom: 10rpx;
				}
			}
		}

		.btn {
			display: flex;
			justify-content: space-between;
			margin-bottom: 30rpx;
			gap: 16rpx;

			.btn1 {
				max-width: 60%;
				height: 100rpx;
				background-color: $primary-color;
				border-radius: 20rpx;
				flex: 1;
				color: #fff;
				display: flex;
				justify-content: center;
				align-items: center;
				font-size: 32rpx;
				font-weight: 900;
				font-family: monospace;
				letter-spacing: 4rpx;
			}

			.btn2,
			.btn3 {
				width: 100rpx;
				height: 100rpx;
				background-color: #fff;
				border-radius: 20rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}

		.bottom {
			border-radius: 20rpx;
			background-color: #fff;
			margin-bottom: 40px;

			.title {
				margin-bottom: 6rpx;
			}

			.color {
				color: #666;
				margin: 5px 0;
			}
		}
	}
</style>
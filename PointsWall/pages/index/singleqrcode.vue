<template>
	<view class="qr-content">
		<view class="">
			<view class="user-box">
				<u-avatar :src="wallect.logo" size="150"></u-avatar>
				<view class="unit">接收{{wallect.title}}</view>
				<view class="user-name">{{wallect.network}}网络</view>
			</view>
			<view class="qr-box">
				<view class="qrcode"><canvas canvas-id="qrcode" style="width: 250px; height: 250px; margin: auto" />
				</view>
				<view class="set">{{address}}</view>
				<view class="footer">
					<view class="divider">
						<u-line dashed></u-line>
					</view>
					<view class="tips">
						此地址仅用于接收{{wallect.title}}资产
					</view>
				</view>

				<!-- 	<view class="history" @click="handleHistory">
					<u-cell-group :border="false"><u-cell-item :border-bottom="false"
							title="交易记录"></u-cell-item></u-cell-group>
				</view> -->
			</view>
		</view>
		<view class="btn">
			<button type="default">分享给Telegram联系人</button>
		</view>

	</view>

</template>

<script>
	import {
		mapState,
		mapMutations
	} from "vuex";
	import uQRCode from "@/js_sdk/Sansnn-uQRCode/uqrcode.js";
	export default {
		data() {
			return {
				list: ["TG URL", "LN URL", "票据"],
				current: 0,
				address: "",
				nowUser: {},
				wallect: {}
			};
		},
		computed: {
			...mapState("user", ["usdtWalletAddr"]),
		},
		async onLoad(option) {
			this.getUserInfo();
			//通过当前opiton传入的token获取用户信息中的地址
			this.getTradeAddress(option.token || "SATS");
			this.createQRCode();
		},
		methods: {
			getUserInfo() {
				this.nowUser = uni.getStorageSync("user");
				if (!this.nowUser) {
					this.nowUser = {
						lang: "ESP",
						trades_completed: 7,
						admin: false,
						banned: false,
						disputes: 0,
						id: "61006f0e85ad4f96cde94141",
						balance: 0,
						open_id: "wx34235234",
						wallect: [{
								code: "2f23f2f",
								title: "SATS",
								amount: 51,
								network: "Lightning",
								address: "ln1cldrs087kj35npyxnyqetqcp3a9nl3dke840g6",
								exrate: 0.0005905,
								logo: "@/static/image/bitcoin.png",
								nw: "LN",
							},
							{
								code: "g34gjoejofj",
								title: "ETH",
								amount: 241,
								address: "0x29cd5270b61aa43b0c9c89ba0d21d174d9969026",
								network: "Ethereum",
								exrate: 2439.41,
								logo: "@/static/image/eth-logo.png",
								nw: "ETH",
							},
						],
						username: "negrunch",
						account: "logy",
						created_at: "2021-07-27T20:39:42.403Z",
						isPwd: false,
					};
					uni.setStorageSync("user", this.nowUser);
				}
			},

			getTradeAddress(token) {

				//根据token和nowUser 获取地址
				this.wallect = this.nowUser.wallect.find((item) => item.title == token);
				this.address = this.wallect.address
			},
			createQRCode() {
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

			handleToSet() {
				let url = "/pages/index/setAmount";
				let param = {
					amount: 10,
				};
				this.$api.navTo.togo(url, param);
			},
			handleHistory() {
				uni.navigateTo({
					url: "./history",
				});
			},
		},
	};
</script>

<style lang="scss" scoped>
	.qr-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		height: 100%;
		background: linear-gradient(to bottom, #4c9fff, #2f72ff);

		.user-box {
			margin-top: 50rpx;
			text-align: center;

			.unit {
				font-size: 24px;
				color: whitesmoke;
				font-weight: 800;
				font-family: sans-serif;
			}

			.user-name {
				color: #ffffff;
				// padding: 20rpx 0;
			}
		}

		.qr-box {
			position: relative;
			width: 600rpx;
			height: 780rpx;
			background-color: $uni-bg-color-white;
			border-radius: 10rpx;
			box-shadow: 0 2px 12px 0 rgba(255, 255, 255, 0.1);

			.qrcode {
				margin-top: 50rpx;
				padding-top: 50rpx;
			}

			.set {
				margin: auto;
				margin-top: 40rpx;
				color: $uni-bg-assist;
				width: 360rpx;
				overflow: hidden;
				white-space: nowrap;
				text-overflow: ellipsis;
				font-size: 16px;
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
			}

			.history {
				width: 100%;
				position: absolute;
				bottom: 8rpx;
			}
		}
	}

	.tabs {
		width: 90%;
	}

	.btn {
		margin: auto;

	}
</style>
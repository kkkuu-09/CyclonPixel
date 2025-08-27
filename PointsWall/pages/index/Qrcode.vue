<template>
	<view class="qr-content">
		<view class="tabs" v-if="addresslist.length > 0">
			<u-subsection :list="list" :current="current" @change="setUrl"></u-subsection>
		</view>

		<view class="">
			<view class="user-box">
				<u-avatar :src="wallet.logo" size="150"></u-avatar>
				<view class="unit">Receive {{ wallet.label }}</view>
				<view class="user-name">{{ wallet.network }} Network</view>
			</view>
			<view class="qr-box">
				<view class="qrcode"><canvas canvas-id="qrcode" style="width: 250px; height: 250px; margin: auto" />
				</view>
				<view>
					<view class="set" v-if="address != ''">{{ address }}</view>
					<view class="set" v-else @click="show = true">set amount to generate invoice</view>
					<view class="set-btn" v-if="address != ''" @click="copyAddress">
						<u-image width="24px" height="24px" src="@/static/image/copy_icon.png" mode=""></u-image>
					</view>
				</view>

				<!-- 	<view class="history" @click="handleHistory">
					<u-cell-group :border="false"><u-cell-item :border-bottom="false"
							title="交易记录"></u-cell-item></u-cell-group>
				</view> -->
				<view class="footer">
					<view class="divider">
						<u-line dashed></u-line>
					</view>
					<view class="tips">
						Only for {{ wallet.label || "SATS" }} assets
					</view>
					<view class="tips2" v-if="this.list.length < 1 && wallet.label != 'SATS'">
						Note: This is an internal address, if you need to receive other
						wallet sent assets, please go to the home page for authorization
						link
					</view>
				</view>
			</view>
		</view>
		<u-popup v-model="show" :closeable="true" close-icon="close" border-radius="80" mode="bottom">
			<view class="amountsend">
				<u-form :model="form" :rules="rules" ref="uForm">
					<u-form-item label="Amount" prop="amount">
						<view class="desclass">
							<u-input :border="true" placeholder="enter amount" v-model="form.amount" type="number" />
						</view>
					</u-form-item>
					<u-form-item label="Description" prop="description">
						<view class="desclass">
							<u-input :border="true" placeholder="enter description" v-model="form.description"
								type="text" />
						</view>
					</u-form-item>
				</u-form>
				<u-button @click="submitInvoice" :custom-style="cbtnstyle">Submit</u-button>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from "vuex";
	import uQRCode from "@/js_sdk/Sansnn-uQRCode/uqrcode.js";
	import {
		getLnurls,
		getInvoice
	} from "@/api/lnurl.js";
	import {
		getAccount
	} from "@/api/user.js";
	import {
		getTokenList
	} from "../../api/dictionary";
	export default {
		data() {
			return {
				cbtnstyle: {
					"background-color": "black",
					color: "white",
					"font-weight": "800",
				},
				cstyle: {
					"margin-left": "10px",
					width: "100px",
				},
				form: {
					amount: 0,
					description: "",
				},
				show: false,
				list: [],
				addresslist: [],
				current: 0,
				address: "",
				token: "",
				network: "",
				nowUser: {},
				wallet: {},
				rules: {
					amount: [{
							required: true,
							message: "enter the amount",
							trigger: ["change", "blur"],
						},
						{
							validator: (rule, value, callback) => {
								return !isNaN(value) && value !== "";
							},
							message: "amount is not correct",
							trigger: ["change", "blur"],
						},
					],
				},
			};
		},
		computed: {
			...mapState("user", ["usdtWalletAddr"]),
		},
		onReady() {
			// this.$refs.uForm.setRules(this.rules);
		},
		async onLoad(option) {
			this.getUserInfo();
			this.token = option.token || "SATS";
			this.network = option.network || "Lightning";
			//通过当前opiton传入的token获取用户信息中的地址
			await this.getTradeAddress(
				option.token || "SATS",
				option.network || "Lightning"
			);
			this.createQRCode();
			this.getWallet();
		},
		methods: {
			copyAddress() {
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
			setUrl(index) {
				this.current = index;
				//使用switch根据this.current的值来判断
				switch (this.current) {
					case 0:
						this.address = this.addresslist[0];
						break;
					case 1:
						this.address = this.addresslist[1];
						break;
					case 2:
						this.address = this.addresslist[2];
						break;
				}
				this.createQRCode();
			},
			async submitInvoice() {
				const inres = await getInvoice(this.form);
				if (inres.status == "success") {
					this.addresslist[2] = inres.lightning_invoice.payreq;
					this.address = this.addresslist[2];
					this.show = false;
					this.createQRCode();
				}
			},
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
						wallet: [{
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
			async getWallet() {
				let that = this;
				//根据token和nowUser 获取地址
				const tkres = await getTokenList(null);
				const tklist = tkres.result;

				//通过接口获取tokenlist
				const ftoken = tklist.find(
					(item) =>
					item.value.label == that.token && item.value.network == that.network
				);

				if (ftoken) {
					that.wallet = ftoken.value;
				}
			},

			async getTradeAddress(token, network) {
				this.addresslist = [];
				if (network == "Lightning") {
					const urls = await getLnurls();
					this.list = ["TG URL", "LN URL", "Invoice"];
					this.addresslist = [urls.tgurl, urls.lnurl, urls.invoice];
					this.address = this.addresslist[this.current];
				} else {
					const accountres = await getAccount(token, network);
					if (uni.getStorageSync("isConnected")) {
						this.list = [uni.getStorageSync("wallet") || "Wallet", "Inner Web"];
						this.addresslist = [
							uni.getStorageSync("address"),
							accountres.result.address,
						];
						this.address = uni.getStorageSync("address");
					} else {
						this.address = accountres.result.address;
					}
				}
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
		// background: linear-gradient(to bottom, #4c9fff, #2f72ff);

		.user-box {
			margin-top: 50rpx;
			text-align: center;

			.unit {
				font-size: 24px;
				color: black;
				font-weight: 800;
				font-family: sans-serif;
			}

			.user-name {
				color: grey;
				// padding: 20rpx 0;
			}
		}

		.qr-box {
			margin-bottom: 10px;
			display: flex;
			flex-direction: column;
			width: 600rpx;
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
				padding-top: 50rpx;
			}

			.set {
				margin: 30rpx auto 10rpx auto;
				color: $uni-bg-assist;
				width: 400rpx;
				overflow: hidden;
				white-space: nowrap;
				text-overflow: ellipsis;
				font-size: 16px;
				text-align: center;
			}

			.set-btn {
				display: flex;
				justify-content: center;
				margin-bottom: 16rpx;
			}

			.footer {
				// position: absolute;
				bottom: 0;
				left: 0;
				right: 0;
				// background-color: #333;
				color: white;
				padding: 10px 20px;
				text-align: center;
				/* 固定高度 */
			}

			.divider {
				// margin-top: 16px;
			}

			.tips {
				font-size: 14px;
				padding: 5px 10px;
				text-align: center;
				// color: gray;
				color: black;
			}

			.tips2 {
				font-size: 12px;
				text-align: center;
				// color: gray;
				color: black;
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

	.amountsend {
		padding: 60rpx;
	}

	.desclass {
		margin-left: 30px;
		width: 100%;
	}
</style>
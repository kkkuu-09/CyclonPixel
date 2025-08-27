<template>
	<view class="recharge-wrap">
		<view class="more">
			<view class="more-btn" @click="handleOpen">View More>></view>
		</view>
		<view class="card">
			<u-form :model="model" :rules="rules" ref="uForm">
				<view class="name"> WalletAddress </view>
				<u-form-item label-width="120" prop="address">
					<u-input :border="false" placeholder="Please enter the withdraw address" v-model="model.address"
						type="text"></u-input>
				</u-form-item>
				<view class="name"> Amount </view>
				<u-form-item label-width="120" prop="amount">
					<u-input :border="false" placeholder="Please enter the amount" v-model="model.amount"
						type="number"></u-input>
				</u-form-item>
				<view class="name"> Remark </view>
				<u-form-item label-width="120" prop="remark">
					<u-input :border="false" placeholder="Please enter the remark if need" v-model="model.remark"
						type="text"></u-input>
				</u-form-item>
			</u-form>
			<view class="tips">
				Instructions： 1 USDT can be withdrawn for every 10,000 Salvo Points.
				The withdrawal amount must be an integer multiple of 10,000.
			</view>
			<view class="balance-container">
				<view class="bl">Balance: {{ balance }}{{ token.label }}</view>
			</view>
			<u-button class="ub" @click="handleSubmit" :custom-style="cstyle" :loading="buttonLoading"
				:disabled="buttonLoading">Next</u-button>
		</view>
	</view>
</template>

<script>
	import {
		sendTransaction,
		sendTokenTransaction
	} from "@/utils/uxuy";
	import {
		createWithdraw
	} from "@/api/withdraw";
	import {
		getAccount,
		getUserProfile
	} from "../../api/user";
	import {
		Network
	} from "ethers";
	import {
		getDictionary
	} from "@/api/dictionary";
	export default {
		onLoad(options) {
			this.chainId = options.chainId;
			this.tokenId = options.tokenId;
			this.getChainInfo();
			this.getTokenInfo();
			this.getAccountInfo(options.token, options.network);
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
					address: "",
					amount: "",
					remark: "",
				},
				buttonLoading: false,
				rules: {
					address: [{
						required: true,
						message: "enter the address",
						trigger: "blur",
					}, ],
					amount: [{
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
						//必须为10000的整数倍
						{
							validator: (rule, value, callback) => {
								return Number(value) % 10000 === 0;
							},
							message: "must be an integer multiple of 10000",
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
			handleOpen() {
				uni.navigateTo({
					url: "/pages/withdrawlist/index",
				});
			},
			// 获取token信息
			async getTokenInfo() {
				const res = await getDictionary(this.tokenId);
				this.token = res.result.value;
			},
			async getChainInfo() {
				const res = await getDictionary(this.chainId);
				this.chain = res.result;
			},
			// 获取余额
			async getAccountInfo(token, network) {
				const accres = await getAccount(token, network);
				// const porfile = await getUserProfile();
				debugger
				if (accres.status == "success") {
					(this.balance = accres.result.balance),
					(this.model.address =
						uni.getStorageSync("address") && uni.getStorageSync("address") != "" ?
						uni.getStorageSync("address") :
						accres.result.address);
						debugger
				}
				//如果是默认的 lightning 则直接获取
			},

			async handleSubmit() {
				const withdrawRes = await createWithdraw(this.model);
				if (withdrawRes.status === "success") {
					//send success
					uni.showToast({
						title: "Application for withdrawal successfully",
						icon: "success",
					});
					setTimeout(() => {
						uni.navigateBack();
					}, 1500);
				} else {
					uni.showToast({
						title: withdrawRes.console.error,
						icon: "error",
						duration: 3000,
					});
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

		.more {
			position: absolute;
			top: 10px; // 增加上间距
			right: 20px; // 移动到右上角

			.more-btn {
				font-size: 12px;
				/* 调整字体大小 */
				color: #007aff;
				/* 调整字体颜色 */
				font-weight: 400;
				/* 加粗字体 */
				cursor: pointer;
				/* 添加鼠标悬停效果 */
				margin-bottom: 10px; // 增加下间距
			}
		}

		.card {
			width: 90%;
			margin: auto;
			margin-top: 70rpx;
			height: calc(100vh - 60px);
			background-color: $uni-bg-color-white;
			border-radius: 18rpx;
			box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
			padding: 30rpx 50rpx;
			position: relative;

			.tips {
				padding: 0 20rpx;
				margin-top: 30rpx;
				font-size: 12px;
				color: cadetblue;
			}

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
<template>
	<view class="main">
		<view class="qr-box">
			<view class="qrcode"><canvas canvas-id="qrcode" style="width: 240px; height: 240px; margin: auto" />
			</view>
		</view>
		<view class="btn">
			<view class="btn1" @click="shareApp"> Invite <view class="btn-icon">
					<u-icon style="" name="attach" color="#fff" size="48"></u-icon>
				</view>
			</view>
			<!-- <view class="btn2" @click="createQRCode">
				<image style="width: 50rpx; height: 50rpx" src="../../static/ifb/qr_code.png" mode=""></image>
			</view> -->
			<view class="btn3" @click="copyInvite">
				<image style="width: 50rpx; height: 50rpx" src="../../static/ifb/copy.png" mode=""></image>
			</view>
		</view>
		<!-- 列表 -->
		<view class="">
			<view class="list-wrap">
				<view>
					<view class="items" v-for="(trade, index) in showList">

						<view class=" card">
							<view class="top">
								<view>Invited succeed </view>
								<!-- <view class="typelogo">
										<image style="width: 20px; height: 20px" :src="trade.typelogo"
											mode="widthFix">
										</image>
									</view> -->
							</view>
							<view class="item">
								<view class="icon-wrap">
									<view :class="index%2==0?'red':'blue'" class="uicon"></view>
									<!-- 	<u-line class="u-line" length="50rpx" border-style="dotted" color="#333333"
													direction="col"></u-line> -->
								</view>

								<view class="left">

									<view class="address">Invited Time:{{ getTime(trade.createdAt,1) }}</view>
									<!-- <view class="time">{{ trade.time }}</view> -->
								</view>
								<view class="right receive">
									<view class="amountsize">
										<view>+{{ trade.score }}</view>
									</view>
									<!--   <view class="labelsize">
									  {{ trade.unit }}
									</view> -->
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
	import {
		Bot
	} from "../../utils/config";
	import {
		getUserInfo,
	} from "@/api/user.js";
	import uQRCode from "@/js_sdk/Sansnn-uQRCode/uqrcode.js";
	import {
		getMyCompleteLog
	} from "@/api/promotions.js";
	export default {
		data() {
			return {
				address: "",
				nowUser: {
					openid: "",
				},
				showList: [],
				seltoken: {}
			}
		},
		onLoad(option) {
			this.seltoken = {
				title: option.token || "Salvo Points",
				network: option.network || "Mantle",
			};

		},
		onShow() {
			this.getUserInfo()

		},
		mounted() {
			this.createQRCode()
		},
		methods: {
			createQRCode() {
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
						console.log(res)
					},
				});
			},
			async getUserInfo() {
				this.nowUser =
					uni.getStorageSync("user") == "" ? {} : uni.getStorageSync("user");

				if (!this.nowUser || !this.nowUser.openid) {
					this.nowUser.openid = "001";
				}
				this.address = `https://t.me${Bot}?startapp=I_` + this.nowUser.openid

				this.getMyTrade();
			},
			async getMyTrade() {
				let pageLoad = {
					promotionType: 1,
					pageNum: 1,
					pageSize: 5,
				};
				const res = await getMyCompleteLog(pageLoad);
				if (res.status == "success") {
					let list = res.result.data;
					// const dlist = await this.groupByDate(list);
					this.showList = list
				}
			},
			groupByDate(ttlist) {
				const groups = {};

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
						trader: td.userId == this.nowUser.id ?
							td.to ?
							td.to :
							"=》（waiting）" : td.from,
						time: td.confirmTime ?
							this.getTime(td.confirmTime, 1) : this.getTime(td.updatedAt, 1),
						amount: td.total,
						unit: td.currency,
						network: td.network,
						status: td.status,
						fee: td.fee,
						remark: td.remark,
						type: td.type,
						typelogo: td.type == 0 ?
							"@/static/image/trade.png" : td.type == 3 ?
							"@/static/image/candy.png" : "@/static/image/transfer.png",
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
				let month = today.getMonth() + 1; // 获取当前月份（注意:月份从 0 开始计数，所以需要加 1）
				let day = today.getDate(); // 获取当前日（几号）
				let hour = today.getHours(); // 获取当前小时
				let minute = today.getMinutes(); // 获取当前分钟
				let second = today.getSeconds(); // 获取当前秒钟

				// 格式化输出当前时间
				let nowDate =
					year +
					"/" +
					month +
					"/" +
					day +
					"/" +
					" " +
					hour +
					":" +
					minute ;
				let nowDay = year + "/" + month + "/" + day + "/";
				let nowTime = hour + ":" + minute + ":";
				return type == 1 ? nowDate : type == 2 ? nowDay : nowTime;
			},
			async shareAPP() {
				shareURL(
					`https://t.me${Bot}?startapp=I_` + this.nowUser.openid,
					`???? A New Wallet to invite You To Use ～ Click to claim it in your Cyclonpixel Wallet ????`
				);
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
		}
	}
</script>
<style lang="scss" scoped>
	$primary-color: #53a6ff;

	.main {
		min-height: 100vh;
		background-color: #DBE6FF;
		padding: 40rpx;

		.qr-box {
			// margin-top: 50rpx;
			margin: 0px 50rpx;
			display: flex;
			flex-direction: column;
			background-color: $uni-bg-color-white;
			border-radius: 40rpx;
			box-shadow: 0 2px 12px 0 rgba(255, 255, 255, 0.1);
			flex: 1;
			/* 允许 .qr-box 占据可用空间 */
			// max-height: 100%;
			/* 最大高度为父容器的高度 */
			/* 当内容超过最大高度时显示滚动条 */

			.qrcode {
				// margin:0 50rpx;
				padding-top: 50rpx;
				padding-bottom: 50rpx;
			}
		}

		.btn {
			display: flex;
			justify-content: space-between;
			// margin-bottom: 30rpx;
			// gap: 16rpx;
			margin: 0px 50rpx;
			margin-top: 20rpx;

			.btn1 {
				position: relative;
				max-width: 80%;
				height: 80rpx;
				background-color: $primary-color;
				border-radius: 10rpx;
				flex: 1;
				color: #fff;
				display: flex;
				justify-content: center;
				align-items: center;
				font-size: 36rpx;
				font-weight: 900;
				font-family: monospace;
				letter-spacing: 4rpx;

				.btn-icon {
					position: absolute;
					left: 76%;
					top: 50%;
					transform: translateY(-50%);
					// font-size: 34rpx;
					// top: 50%;
					// translate: transfromY(50%)
				}
			}

			.btn2,
			.btn3 {
				width: 80rpx;
				height: 80rpx;
				background-color: #fff;
				border-radius: 10rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}

		.list-wrap {
			display: flex;
			justify-content: center;
			height: 100vh;
			// margin-bottom: 50rpx;

			.datetext {
				margin-top: 16rpx;
				font-size: 28rpx;
				font-weight: 600;
				color: slategrey;
			}

			.card {
				margin-top: 32rpx;
				padding: 20rpx;
				width: 650rpx;
				height: 100%;
				background-color: $uni-bg-color-white;
				border-radius: 18rpx;
				box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

				.top {
				font-family: Inter;
				font-weight: 800;
				font-size: 16px;
				line-height: 16.68px;
				letter-spacing: 0px;

				}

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
							width: 60rpx;
							height: 60rpx;
							border-radius: 50%;
							display: flex;
							justify-content: center;
							color: #ffffff;
							margin: auto 0;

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
						margin: auto 10px;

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
						text-align: right;
						margin: auto 0px;

						.amountsize {
							font-size: 32rpx;
							font-family: Inter;
							font-weight: 700;
							letter-spacing: 0px;
							text-align: center;
						}

						.labelsize {
							font-size: 26rpx;
						}
					}
				}
			}
		}
	}
</style>
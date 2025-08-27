<template>
	<view class="info-content">
		<view class="text">
			<view class="title">Assets ：USDT</view>
			<view class="desc">
				<view class="left">8745.000</view>
				<view class="right">8745.000</view>
			</view>
			<view class="title chartTitle">Price Action</view>
		</view>
		<view class="charts">
			<view class="transaction">
				<view class="canvas"><canvas canvas-id="canvasLine" id="canvasLine" class="charts"></canvas></view>
			</view>
		</view>
		<!-- <view class="card" @click="handleOpen()">
			<u-icon name="arrow-up" class="icon"></u-icon>
			<view class="card-title">Transaction History</view>
			<view class="list-wrap">
				<view class="item" v-for="i in 3">
					<view class="left">
						<view class="title">dhfskjfhsdukh</view>
						<view class="time">2015-10-10 10:20:20</view>
					</view>
					<view class="right">+10.0000 EOS</view>
				</view>
			</view>
		</view> -->
		<SkayZ-ModernPopupView ref="mpv" class="popup" background="#ffffff" >
			<view class="list-wrap">
				<view class="item" v-for="i in 20">
					<view class="left">
						<view class="title">dhfskjfhsdukh {{i}}</view>
						<view class="time">2015-10-10 10:20:20</view>
					</view>
					<view class="right">+10.0000 EOS</view>
				</view>
			</view>
		</SkayZ-ModernPopupView>
	</view>
</template>
<script>
import uCharts from '@/js_sdk/u-charts/u-charts/u-charts.js';
var _self;
var canvasLine = null;

export default {
	data() {
		return {
			cWidth: '',
			cHeight: '',
			pixelRatio: 1,
			serverData: ''
		};
	},
	onShow() {
		this.$refs.mpv.fold();
	},
	methods: {
		getServerData() {
			let json = {
				success: true,
				data: {
					LineA: {
						categories: ['2012-10', '2013', '2014', '2015', '2016', '2017'],
						series: [
							{
								name: '',
								data: [35, 8, 25, 37, 4, 20],
								type: 'line',
								style: 'curve',
								color: '#2f72ff'
							}
						]
					}
				}
			};
			let LineA = { categories: [], series: [] };
			//这里我后台返回的是数组，所以用等于，如果您后台返回的是单条数据，需要push进去
			LineA.categories = json.data.LineA.categories;
			LineA.series = json.data.LineA.series;
			_self.showLineA('canvasLine', LineA);
		},
		showLineA(canvasId, chartData) {
			canvasLine = new uCharts({
				$this: _self,
				canvasId: canvasId,
				type: 'mix',
				line: 'curve',
				fontSize: 11,
				legend: { show: false },
				dataLabel: false,
				dataPointShape: true,
				background: '#FFFFFF',
				pixelRatio: _self.pixelRatio,
				categories: chartData.categories,
				series: chartData.series,
				animation: true,
				xAxis: {
					disableGrid: true, //刻度线
					type: 'grid',
					gridColor: '#CCCCCC',
					gridType: 'dash',
					dashLength: 8
				},
				yAxis: {
					disableGrid: true,
					gridType: 'dash',
					gridColor: '#CCCCCC',
					dashLength: 8,
					splitNumber: 5,
					format: val => {
						return val.toFixed(0) + '元';
					}
				},
				width: _self.cWidth * _self.pixelRatio,
				height: _self.cHeight * _self.pixelRatio,
				extra: {
					line: {
						type: 'straight'
					}
				}
			});
		},

		handleOpen() {
			this.$refs.mpv.open();
		}
	},
	onLoad() {
		_self = this;
		//#ifdef MP-ALIPAY
		uni.getSystemInfo({
			success: function(res) {
				if (res.pixelRatio > 1) {
					_self.pixelRatio = 2;
				}
			}
		});
		//#endif
		this.cWidth = uni.upx2px(690);
		this.cHeight = uni.upx2px(400);
		this.getServerData();
	},
	onShow() {}
};
</script>

<style lang="scss" scoped>
.info-content {
	height: 100%;
	padding-top: 110rpx;
	background-color: #27303f;
	color: #ffffff;
}
.text {
	width: 90%;
	margin: auto;
	.title {
		font-size: $uni-font-size-title-text;
	}
	.chartTitle {
		margin-top: 50rpx;
	}
	.desc {
		margin-top: 20rpx;
		display: flex;
		justify-content: space-between;
		.right {
			color: $uni-text-color-two;
		}
	}
}
// .card {
// 	background-color: #ffffff;
// 	color: $uni-text-color;
// 	padding: 30rpx 40rpx;
// 	position: absolute;
// 	bottom: 0;
// 	height: auto;
// 	right: 30rpx;
// 	left: 30rpx;
// 	border-top-left-radius: 20rpx;
// 	border-top-right-radius: 20rpx;
// 	box-shadow: 0 2px 12px 0 rgba(255, 255, 255, 0.1);
// 	.card-title {
// 		font-weight: bold;
// 		font-size: $uni-font-size-lg;
// 		margin: 20rpx 0;
// 	}
// 	.icon {
// 		font-size: 50rpx;
// 		color: $uni-text-color-placeholder;
// 		display: flex;
// 		justify-content: center;
// 	}
// 	.list-wrap {
// 		.item {
// 			display: flex;
// 			border-bottom: 1px solid $uni-text-color-placeholder;
// 			justify-content: space-between;
// 			align-items: center;
// 			height: 100rpx;
// 			.left {
// 				.title {
// 				}
// 				.time {
// 					margin-top: 8rpx;
// 					font-size: $uni-font-size-sm;
// 					color: $uni-text-color-two;
// 				}
// 			}
// 			.right {
// 				font-weight: bold;
// 			}
// 		}
// 	}
// }
.popup{
	.list-wrap {
		height: 580px;
		
		overflow-y: auto;
		color: $uni-text-color;
		padding: 30rpx 40rpx;
		padding-bottom: 180rpx;
		.item {
			display: flex;
			border-bottom: 1px solid $uni-text-color-placeholder;
			justify-content: space-between;
			align-items: center;
			height: 100rpx;
			.left {
				.title {
				}
				.time {
					margin-top: 8rpx;
					font-size: $uni-font-size-sm;
					color: $uni-text-color-two;
				}
			}
			.right {
				font-weight: bold;
			}
		}
	}
}

/*样式的width和height一定要与定义的cWidth和cHeight相对应*/
.transaction {
	.canvas,
	.charts {
		width: 690upx;
		height: 400upx;
		margin: 30rpx auto;
	}
}
</style>

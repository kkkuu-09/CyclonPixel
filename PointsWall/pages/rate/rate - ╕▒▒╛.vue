<template>
	<view class="rate-content">
		<view class="title">
			<view class="item">
				<view class="name">
					币种
				</view>
				<view class="amount">最新</view>
				<view class="rate">涨跌额</view>
			</view>
		</view>
		<view class="content">
			
		<view class="list-wrap"  @click="handleConversion">
			<view class="item">
				<view class="name">
					<view><image src="@/static/icon/zhongguo.png" /></view>
					<text>USDT/CNY</text>
				</view>
				<view class="amount">1.0245</view>
				<view class="rate red">0.0002</view>
			</view>
			<u-line></u-line>
		</view>
		<view class="list-wrap"  @click="handleConversion">
			<view class="item">
				<view class="name">
					<view><image src="@/static/icon/meiguo.png" /></view>
					<text>USDT/USD</text>
				</view>
				<view class="amount">1.0245</view>
				<view class="rate red">0.0002</view>
			</view>
			<u-line></u-line>
		</view>
		<view class="list-wrap"  @click="handleConversion">
			<view class="item">
				<view class="name">
					<view><image src="@/static/icon/malaixiya.png" style="width: 70rpx;height: 70rpx; padding: 20rpx;"  /></view>
					<text>USDT/MY</text>
				</view>
				<view class="amount">1.0245</view>
				<view class="rate green">-0.0002</view>
			</view>
			<u-line></u-line>
		</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {};
	},
	methods: {
		handleConversion() {
			uni.navigateTo({
				url: './conversion'
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.rate-content {
	padding-top: 120rpx;
	color: #fff;
	height: 100%;
	background-color: #0c0e0d;
	padding-bottom: 100rpx;
	.content{
		margin-top: 60rpx;
	}
	.list-wrap {
		margin: 0rpx 40rpx;
		.item {
			height: 120rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			.name {
				width: 300rpx;
				display: flex;
				align-items: center;
				font-weight: bold;
			}
			.amount {
				flex: 1;
				text-align: center;
				// color: $uni-color-error;
			}
			.rate {
				flex: 1;
				text-align: center;
			}
			.red{
				color: $uni-color-error;
			}
			.green{
				color: $uni-color-success;
			}
			image {
				width: 88rpx;
				height: 88rpx;
				padding: 10rpx;
			}
		}
	}
	.title {
		position: fixed;
		width: 100%;
		padding: 0rpx 40rpx;
		background-color: #222222;
		color: $uni-text-color-two;
		.item {
			height: 60rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			.name {
				width: 300rpx;
				text-align: center;
			}
			.amount {
				flex: 1;
				text-align: center;
				// color: $uni-color-error;
			}
			.rate {
				flex: 1;
				text-align: center;
			}
			
			
		}
	}
}
</style>

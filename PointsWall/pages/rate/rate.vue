<template>
	<view class="rate-content">
		<view class="card-wrap">
			<view class="card" @click="handleClick()">
				<view class="card-title">
					<view class="left">USDT/CNY</view>
					<view class="right"><image src="@/static/icon/meiguo.png" /></view>
				</view>
				<view class="amount-wrap">
					<view></view>
					<view class="amount"></view>
				</view>
				<view class="buttom">
					<view class="">最新：1.2220</view>
					<view class="">涨跌额：<text class="red">0.0002</text></view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isSelect: false,
			toUrl: '',
			list: [
				{
					id: '4564646545464545'
				}
			]
		};
	},
	methods: {},
	onNavigationBarButtonTap(e) {
		uni.navigateTo({
			url: './add'
		});
	},
	onLoad(options) {
		if (options.url) {
			this.isSelect = true;
			this.toUrl = options.url;
		}
	},
	methods: {
		handleClick(i) {
			if (this.isSelect) {
				let url = this.toUrl;
				let param = {
					info: JSON.stringify(i)
				};
				this.$api.navTo.togo(url, param);
			}
		}
	}
};
</script>

<style lang="scss" scoped>
.rate-content {
	padding-top: 120rpx;
}
.card-wrap {
	display: flex;
	flex-direction: column;
	align-items: center;

	.card {
		width: 650rpx;
		height: 350rpx;
		background: linear-gradient(to right, #4c9fff, #2f72ff);
		// background-color: $uni-bg-assist;
		border-radius: 18rpx;
		// box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
		color: #ffffff;
		padding: 40rpx;
		margin-bottom: 50rpx;
		image {
			width: 88rpx;
			height: 88rpx;
			// padding: 10rpx;
		}
		.card-title {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: $uni-font-size-lg-title;
		}
		.amount-wrap {

			.amount {
				font-size: $uni-font-size-lg-title;
				display: flex;

				.unit {
					font-size: $uni-font-size-base;

					margin-left: 20rpx;
				}
			}
			.fewAmount {
				margin-top: 20rpx;
				font-size: $uni-font-size-lg;
			}
		}
		.buttom {
			margin-top: 100rpx;
			display: flex;
			justify-content: space-between;
			font-size: $uni-font-size-base;
			// color: $uni-text-color-placeholder;
			.red{
				color: $uni-color-error;
			}
			.green{
				color: $uni-color-success;
			}
		}
	}
}
</style>

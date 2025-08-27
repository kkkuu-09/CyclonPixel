<template>
	<view class="his-content">
		<view class="card">
			<view class="list-wrap">
				<view class="item" v-for="i in 3">
					<view class="left">
						<view class="title">dhfskjfhsdukh</view>
						<view class="time">2015-10-10 10:20:20</view>
					</view>
					<view class="right">+10.0000 USDT</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	
</script>

<style lang="scss" scoped>
.his-content {
	color: #ffffff;
	.card {
		color: $uni-text-color;
		padding: 30rpx 40rpx;

		border-radius: 20rpx;

		.list-wrap {
			.item {
				height: 140rpx;
				display: flex;
				border-bottom: 1px solid $uni-text-color-placeholder;
				justify-content: space-between;
				align-items: center;
			
				.left {
					.title {
						color: $uni-text-color;
					}
					.time {
						margin-top: 10rpx;
						font-size: $uni-font-size-sm;
						color: $uni-text-color-two;
					}
				}
				.right {
					color: $uni-color-error;
					font-weight: bold;
				}
			}
		}
	}
}
</style>

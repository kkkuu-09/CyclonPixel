<template>
	<view>
		<view class="card-wrap">
			<view class="card" @click="handleClick(i)" v-for=" i in list">
				<view class="card-title">
					<view class="left">招商银行</view>
					<view class="right"><!-- <u-icon name="grid-fill" size="40"></u-icon> --></view>
				</view>
				<view class="amount-wrap">
					<view></view>
					<view class="amount">{{ i.id.replace(/(.{4})/g, '$1 ') }}</view>
				</view>
				<view class="buttom">
					<view class="">Staked</view>
					<view class="">07/12</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isSelect:false,
			toUrl:'',
			list:[
				{
					id:'4564646545464545'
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
		if(options.url){
			this.isSelect=true
			this.toUrl=options.url
		}
	},
	methods:{
		handleClick(i){
			if(this.isSelect){
				let url = this.toUrl;
				let param = {
					info:JSON.stringify(i)
				};
				this.$api.navTo.togo(url, param);
			}
		}
	}
};
</script>

<style lang="scss" scoped>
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
		.card-title {
			display: flex;
			justify-content: space-between;
		}
		.amount-wrap {
			margin-top: 50rpx;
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
			margin-top: 50rpx;
			display: flex;
			justify-content: space-between;
			font-size: $uni-font-size-sm;
			color: $uni-text-color-placeholder;
		}
	}
}
</style>

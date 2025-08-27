<template>
	<view class="prompt_content">
		<view class="prompt">
			<image src="/static/suc.png" mode="aspectFill"></image>
			<text class="text">{{ info }}</text>
			<view class="btn">
			<u-button type="primary" @click="handleTo">{{buttonInfo}}</u-button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			info:'操作成功',
			buttonUrl:'/pages/index/index',
			buttonInfo: '返回主页',
			
		};
	},
	onLoad(options) {
		// if(options.buttonInfo){
		// 	this.info=options.info
		// 	this.buttonUrl=options.buttonUrl
		// 	this.buttonInfo=options.buttonInfo
		// }
	},
	mounted() {
		//#ifdef H5
		document.getElementsByClassName('uni-page-head-hd')[0].style.display='none'
		//#endif
	},
	methods: {
		handleTo(){
			console.log();
			if(this.buttonUrl==='/pages/index/index'){
				uni.switchTab({
					url:this.buttonUrl
				})
				
			}else{
				uni.redirectTo({
					url:this.buttonUrl
				})
			}
		
		}
	}
};
</script>

<style lang="scss" scoped>
.prompt_content {
	.prompt {
		margin-top: 20%;
		height: 600rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		.text{
			padding: 50rpx;
			font-weight: bold;
		}
		.btn{
			padding: 20rpx;
		}
	}
}
</style>

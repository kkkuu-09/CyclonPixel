<template>
	<view class="user-content">
		<view class="u-flex user-box u-p-l-30 u-p-r-20 u-p-b-30">
			<view class="u-m-r-10"><u-avatar :src="'/static/man.png'" size="100"></u-avatar></view>
			<view class="u-flex-1">
				<view class="u-font-18 u-p-b-20">{{ userInfo.nickname || '18912345678' }}</view>
				<!-- <view class="u-font-14 u-tips-color">微信号:helang_uView</view> -->
			</view>
			<view class="u-m-r-10"><u-button type="primary" shape="circle" size="mini" @click="handleLogout">Exit</u-button></view>
		</view>
		<view class="settings-wrap">
			<view class="settings">
				<u-cell-group :border="false">
					<!-- <u-cell-item icon="lock-open" title="ww" @click="handlePrompt"></u-cell-item> -->

					<u-cell-item title="银行卡" @click="handleToPage('/pages/bankCard/bankCard')">
						<view slot="icon" style="margin-right: 10rpx;"><u-image width="50rpx" height="50rpx" :src="'/static/icon/bankcard.png'"></u-image></view>
					</u-cell-item>
					<u-cell-item title="交易密码" @click="handleToPage('/pages/setting/password')">
						<view slot="icon" style="margin-right: 10rpx;"><u-image width="50rpx" height="50rpx" :src="'/static/icon/password.png'"></u-image></view>
					</u-cell-item>
					<u-cell-item title="当地货币" @click="handleToPage('/pages/setting/localCurrency')">
						<view slot="icon" style="margin-right: 10rpx;"><u-image width="50rpx" height="50rpx" :src="'/static/icon/currency.png'"></u-image></view>
					</u-cell-item>
				</u-cell-group>
			</view>
		</view>
	</view>
</template>

<script>
import { chooseImage } from '@/utils/utils.js';
import { mapGetters, mapMutations } from 'vuex';
export default {
	data() {
		return {
			pic: '/static/man.png',
			show: true,
			version_number: ''
		};
	},
	computed: {
		...mapGetters(['userInfo'])
	},
	onLoad() {
		uni.getSystemInfo({
			success: function(res) {
				console.log(res);
			}
		});
		//#ifdef MP-WEIXIN
		const accountInfo = wx.getAccountInfoSync();
		this.version_number = accountInfo.miniProgram.version; // 小程序 版本号
		//#endif
	},
	methods: {
		async handleToPage(page) {
			uni.navigateTo({
				url: page
			});
		},
		handlePrompt() {
			let url = '/pages/prompt/prompt';
			let param = {};
			this.$api.navTo.togo(url, param);
		},
		chooseImage() {
			chooseImage(img => {
				console.log(img);
				this.avatar = img;
			});
		},
		handleLogout() {
			var _this = this;
			uni.showModal({
				title: '提示',
				content: '退出登录？',
				showCancel: true,
				success: res => {
					if (res.confirm) {
						_this.$store.commit('logout');
						uni.reLaunch({
							url: '/pages/login/index'
						});
					}
				}
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.user-content {
	// padding: 20rpx ;
	color: $uni-text-color;
}
.user-box {
	padding-top: 180rpx;
}
.settings-wrap {
	display: flex;
	justify-content: center;
	.settings {
		margin-top: 50rpx;
		width: 98%;
		height: 480rpx;
		background-color: #ffffff;
		border-radius: 18rpx;
		padding: 10rpx;
		display: flex;
		align-items: center;
		font-weight: bold;
		
	}
}
</style>

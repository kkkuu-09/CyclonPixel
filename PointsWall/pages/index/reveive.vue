<template>
	<view class="qr-content">
		<view class="user-box">
			<u-avatar :src="'/static/man.png'" size="100"></u-avatar>
			<view class="user-name">Deme</view>
		</view>
		<view class="qr-box">
			<view class="qrcode"><canvas canvas-id="qrcode" style="width: 250px;height: 250px;margin: auto;" /></view>
			<view class="set">0x29cd5270b61aa43b0c9c89ba0d21d174d9969026</view>
			<view class="history" @click="handleHistory">
				<u-cell-group :border="false"><u-cell-item :border-bottom="false" title="Collection history"></u-cell-item></u-cell-group>
			</view>
		</view>
	</view>
</template>

<script>
import { mapState, mapMutations } from 'vuex';
import uQRCode from '@/js_sdk/Sansnn-uQRCode/uqrcode.js';
export default {
	data() {
		return {};
	},
	computed: {
		...mapState('user', ['usdtWalletAddr'])
	},
	async onLoad() {
		uQRCode.make({
			canvasId: 'qrcode',
			componentInstance: this,
			text: '8674654645645454455454',
			size: 250,
			margin: 5,
			backgroundColor: '#ffffff',
			foregroundColor: '#000000',
			fileType: 'jpg',
			correctLevel: uQRCode.errorCorrectLevel.H,
			success: res => {
				// console.log(res)
			}
		});
	},
	methods: {
		handleToSet() {
			let url = '/pages/index/setAmount';
			let param = {
				amount: 10
			};
			this.$api.navTo.togo(url, param);
		},
		handleHistory() {
			uni.navigateTo({
				url: './history'
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.qr-content {
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	background: linear-gradient(to bottom, #4c9fff, #2f72ff);
	.user-box {
		margin-top: 50rpx;
		text-align: center;
		.user-name {
			color: #ffffff;
			padding: 20rpx 0;
		}
	}
	.qr-box {
		position: relative;
		width: 600rpx;
		height: 780rpx;
		background-color: $uni-bg-color-white;
		border-radius: 10rpx;
		box-shadow: 0 2px 12px 0 rgba(255, 255, 255, 0.1);
		.qrcode {
			margin-top: 50rpx;
		}
		.set {
			margin: auto;
			margin-top: 40rpx;
			color: $uni-bg-assist;
			width: 300rpx;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
		.history {
			width: 100%;
			position: absolute;
			bottom: 8rpx;
		}
	}
}
</style>

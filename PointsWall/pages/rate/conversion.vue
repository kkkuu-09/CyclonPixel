<template>
	<view class="conversion-wrap">
		<view class="card">
			<view class="top">
				<view class="left">
					<view class="text">
						<text class="name">{{ topName }}</text>
						<br />
						<text class="Ename">{{ topEname }}</text>
					</view>
					<!-- <u-icon name="arrow-down" color="#999"></u-icon> -->
				</view>
				<view class="right"><u-input v-model="topValue" input-align="right" :custom-style="customStyle" :border="false" /></view>
			</view>
			<view class="line">
				<u-line border-style="dashed" :hair-line="false" color="#999"></u-line>
				<!-- <image src="../../static/icon/tansfer.png" mode="aspectFit"></image> -->
				<!-- <u-line border-style="dashed" :hair-line="false" color="#999"></u-line> -->
			</view>
			<view class="bottom">
				<view class="left" @click="botShow = true">
					<view class="text">
						<text class="name">{{ botName }}</text>
						<br />
						<text class="Ename">{{ botEname }}</text>
					</view>
					<u-icon name="arrow-down" color="#999"></u-icon>
				</view>
				<view class="right">
					<u-input v-model="botValue" input-align="right" :custom-style="customStyle" :border="false" />
					<view class="desc">基准汇率</view>
				</view>
			</view>
			<!-- <view class="time">更新时间 2018/12/13 13：00</view> -->
			<u-form :model="model" :rules="rules" ref="uForm" class="form">
				<u-form-item label="银行卡号" label-width="150" prop="bank">
					<u-input :border="false" :disabled="true" placeholder="请选择银行卡号" v-model="model.bank" type="text"></u-input>
					<view slot="right"><u-button size="mini" @click="handleSelect">选择</u-button></view>
				</u-form-item>

				<view class="btn"><u-button type="primary" @click="submit">确定</u-button></view>
			</u-form>
		</view>
		<u-select v-model="topShow" :list="topList" @confirm="topConfirm"></u-select>
		<u-select v-model="botShow" :list="botList" @confirm="botConfirm"></u-select>
	</view>
</template>

<script>
export default {
	data() {
		return {
			topName: '泰达币',
			topEname: 'USDT',
			botName: '美元',
			botEname: 'USD',
			topValue: '100',
			botValue: '789.2100',
			topShow: false,
			botShow: false,
			botList: [
				{
					value: 'USD',
					label: '美元'
				},
				{
					value: 'CNY',
					label: '人民币'
				}
			],

			topList: [
				{
					value: 'USD',
					label: '美元'
				}
			],
			customStyle: {
				fontWeight: 'bold',
				fontSize: '28px'
			},
			model: {
				bank: ''
			},
			rules: {
				bank: [
					{
						required: true,
						message: '请填写银行卡号',
						trigger: ['blur', 'change']
					}
				]
			}
		};
	},
	onReady() {
		this.$refs.uForm.setRules(this.rules);
	},
	onLoad(options) {
		if (options.info) {
			let inf = JSON.parse(options.info);
			this.model.bank = inf.id;
		}
	},
	methods: {
		handleSelect() {
			let url = '/pages/bankCard/bankCard';
			let param = {
				url: '/pages/index/swap'
			};
			this.$api.navTo.togo(url, param);
		},
		submit(){
			
		},
		topConfirm(e) {
			this.topName = e[0].label;
			this.topEname = e[0].value;
		},
		botConfirm(e) {
			this.botName = e[0].label;
			this.botEname = e[0].value;
		}
	}
};
</script>

<style lang="scss" scoped>
.conversion-wrap {
	display: flex;
	justify-content: center;
	margin-top: 100rpx;
	.card {
		width: 98%;
		height: 670rpx;
		background-color: $uni-bg-color-white;
		border-radius: 18rpx;
		box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
		padding: 40rpx 40rpx;
		display: flex;
		flex-direction: column;
		.top {
			display: flex;
			.left {
				flex: 0.6;
				display: flex;
				justify-content: space-between;
				padding: 0 20rpx;
				.text {
					.name {
						font-size: $uni-font-size-lg;
						font-weight: bold;
					}
					.Ename {
						color: $uni-text-color-two;
					}
				}
			}
			.right {
				flex: 1;
			}
		}
		.line {
			height: 100rpx;
			width: 100%;
			align-items: center;
			display: flex;
			image {
				width: 100rpx;
				height: 100rpx;
				padding: 0 20rpx;
			}
		}
		.bottom {
			display: flex;
			align-items: baseline;
			.left {
				flex: 0.6;
				display: flex;
				justify-content: space-between;
				padding: 0 20rpx;
				.text {
					.name {
						font-size: $uni-font-size-lg;
						font-weight: bold;
					}
					.Ename {
						color: $uni-text-color-two;
					}
				}
			}
			.right {
				flex: 1;
				display: flex;
				flex-direction: column;
				align-items: flex-end;
				.desc {
					color: $uni-text-color-two;
				}
			}
		}
		.time {
			text-align: center;
			margin-top: 50rpx;
			color: $uni-text-color-two;
		}
		.form,
		.btn {
			margin-top: 40rpx;
		}
	}
}
</style>

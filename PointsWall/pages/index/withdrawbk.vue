<template>
	<view class="recharge-wrap">
		<view class="card">
			<u-form :model="model" :rules="rules" ref="uForm">
				<view class="name">Wallet地址</view>
				<u-form-item label-width="10" prop="withdrawAddress">
					<u-input :border="false" placeholder="请输入Wallet地址" v-model="model.withdrawAddress" type="text"></u-input>
					<view class="" slot="right" @click="scanCode"><u-icon name="scan" size="50" color="#666"></u-icon></view>
				</u-form-item>
				<view class="name">金额</view>

				<u-form-item label-width="10" prop="totalAmount"><u-input :border="false" placeholder="请输入金额" v-model="model.totalAmount" type="text"></u-input></u-form-item>
				<view class="name">交易密码</view>
				<u-form-item label-width="10" prop="password"><u-input :password-icon="true" placeholder="请输入密码" v-model="model.password" type="text"></u-input></u-form-item>
			</u-form>
			<u-button @click="handleSubmit" type="primary" :loading="buttonLoading" :disabled="buttonLoading">提交</u-button>
		</view>
	</view>
</template>

<script>
import { applyWalletWithdraw } from '@/api/index.js';
export default {
	data() {
		return {
			model: {
				withdrawAddress: 'fgsdfgdfgd',
				totalAmount: '2',
				password: '1'
			},
			buttonLoading: false,
			rules: {
				withdrawAddress: [
					{
						required: true,
						message: '请输入Wallet地址',
						trigger: 'blur'
					}
					// {
					// 	min: 3,
					// 	max: 5,
					// 	message: '姓名长度在3到5个字符',
					// 	trigger: ['change', 'blur']
					// }
				],
				password: [
					{
						required: true,
						message: '请输入密码',
						trigger: ['change', 'blur']
					}
				],
				totalAmount: [
					{
						required: true,
						message: '请输入金额',
						// 可以单个或者同时写两个触发验证方式
						trigger: ['change', 'blur']
					},
					{
						// 自定义验证函数，见上说明
						validator: (rule, value, callback) => {
							return this.$u.test.amount(value);
						},
						message: '输入金额不正确',
						// 触发器可以同时用blur和change
						trigger: ['change', 'blur']
					}
				]
			}
		};
	},
	onReady() {
		this.$refs.uForm.setRules(this.rules);
	},
	methods: {
		scanCode() {
			uni.scanCode({
				success: function(res) {
					console.log('条码类型：' + res.scanType);
					console.log('条码内容：' + res.result);
					this.model.withdrawAddress = res.result;
				}
			});
		},
		handleSubmit() {
			this.$refs.uForm.validate(async valid => {
				console.log(valid);
				if (valid) {
					this.buttonLoading = true;
					var res = await applyWalletWithdraw(this.model);
					this.buttonLoading = false;
					if(res.success){
						uni.showToast({
							title: res.msg,
							icon: 'success',
							duration: 2000
						});
					}else{
						
					uni.showToast({
						title: res.msg,
						icon: 'none',
						duration: 2000
					});
					}
				} else {
					console.log('验证失败');
				}
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.recharge-wrap {
	display: flex;
	justify-content: center;
	margin-top: 100rpx;
	.card {
		width: 98%;
		height: 700rpx;
		background-color: $uni-bg-color-white;
		border-radius: 18rpx;
		box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
		padding: 30rpx 40rpx;
		.name {
			margin-top: 10rpx;
		}
	}
}
</style>

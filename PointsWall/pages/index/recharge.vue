<template>
	<view class="recharge-wrap">
		<view class="card">
			<u-form :model="model" :rules="rules" ref="uForm" >
				Receiving account
				<u-form-item label-width="120" prop="account"><u-input :border="false" placeholder="请输入姓名" v-model="model.account" type="text"></u-input></u-form-item>
				
				Amount
				<u-form-item label-width="120" prop="account"><u-input :border="false" placeholder="请输入姓名" v-model="model.account" type="text"></u-input></u-form-item>
				Meno
				<u-form-item label-width="120" prop="password"><u-input :password-icon="true" placeholder="请输入密码" v-model="model.password" type="text"></u-input></u-form-item>
			</u-form>
			<u-button @click="handleSubmit" type="primary"  :loading="buttonLoading" :disabled="buttonLoading">提交</u-button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			model: {
				account: '',
				password: ''
			},
			buttonLoading:false,
			rules: {
				account: [
					{
						required: true,
						message: '请输入账号',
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
					// {
					// 	// 正则不能含有两边的引号
					// 	pattern: /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]+\S{5,12}$/,
					// 	message: '需同时含有字母和数字，长度在6-12之间',
					// 	trigger: ['change', 'blur']
					// }
				]
			}
		};
	},
	methods: {
		handleSubmit() {
			this.$refs.uForm.validate(async valid => {
				console.log(valid);
				if (valid) {
					this.$refs.uToast.show({
						title: '登录成功',
						type: 'success',
						isTab: true,
						url: '/pages/index/index',
						position: 'top',
						duration: 500,
						callback: () => {
							this.buttonLoading = false;
						}
					});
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
	margin-top: 20rpx;
	.card {
		width: 670rpx;
		height: 600rpx;
		background-color: $uni-bg-color-white;
		border-radius: 18rpx;
		box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
		padding: 30rpx 40rpx;
	}
}
</style>

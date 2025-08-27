<template>
	<view style="height: 100%;width: 100%;background-color: #FFFFFF;">
		<view class="t-login">
			<view v-if="formItem === 1">
				<view class="t-b" :class="current === index ? 'on' : ''" v-for="(item, index) in navList" @click="navTap(index)" :key="index">{{ item }}</view>

				<view :hidden="current !== 0">
					<form @submit.prevent="submit" class="cl">
						<view class="t-a">
							<image src="@/static/login/sj.png" mode="aspectFit"></image>
							<input type="text" placeholder="输入手机号码" v-model="account" required />
						</view>
						<view class="t-a">
							<image src="@/static/login/mima.png" mode="aspectFit"></image>
							<input type="password" placeholder="填写登录密码" v-model="password" required />
						</view>
						<view class="passwordClass"><view class="password" @click="forget">忘记密码</view></view>
						<view class="t-d">
							<!-- 登录即同意
							<text class="clickClass" @click="handleGoUser">《注册协议》</text>
							和
							<text class="clickClass" @click="handleGoPrivacy">《隐私政策》</text> -->
						</view>
						<button class="logon" @click="submit" :hidden="current === 1">登录</button>
					</form>
				</view>

				<view class="tip">
					没有账号?
					<text @click="formItem = 2" class="font-color-red">立即注册</text>
				</view>
			
			</view>
			<view v-else>
				<view class="t-b">注册账号</view>
				<view class="cl">
					<view class="t-a">
						<image src="@/static/login/sj.png" mode="aspectFit"></image>
						<input name="account" type="text" placeholder="输入手机号码" v-model="account" />
					</view>
					<view class="t-a">
						<image src="@/static/login/yz.png" mode="aspectFit"></image>
						<input name="verifyCode" type="text" placeholder="填写验证码" class="codeIput" v-model="captcha" />
						<button class="t-c" :disabled="disabled" :class="disabled === true ? 'on' : ''" @click="code">{{ text }}</button>
					</view>
					<view class="t-a">
						<image src="@/static/login/mima.png" mode="aspectFit"></image>
						<input name="password" type="password" placeholder="填写您的登录密码" v-model="password" />
					</view>

					<view class="t-a">
						<image src="@/static/login/yq.png" mode="aspectFit"></image>
						<input name="inviteCode" type="text" placeholder="输入邀请码" v-model="inviteCode" />
					</view>
					<view class="desc">
						<view>
							<checkbox-group @change="changeChecked">
								<label>
									<checkbox value="check" :checked="isChecked" color="#000000" style="transform:scale(0.7)" />
									注册且同意
									<text class="clickClass" @click="handleGoUser">《注册协议》</text>
									和
									<text class="clickClass" @click="handleGoPrivacy">《隐私政策》</text>
								</label>
							</checkbox-group>
						</view>
					</view>
					<button class="logon" @click="register">注册</button>
				</view>
				<view class="tip">
					已有账号?
					<text @click="formItem = 1" class="font-color-red">立即登录</text>
				</view>
			</view>
		</view>
		
	</view>


</template>
<script>
import sendVerifyCode from '@/mixins/SendVerifyCode';
import { login, loginMobile, registerVerify, register } from '@/api/user';
import attrs, { required, alpha_num, chs_phone } from '@/utils/validate';
import { validatorDefaultCatch } from '@/utils/dialog';
import dayjs from 'dayjs';
import cookie from '@/utils/store/cookie';

// import { handleGetUserInfo } from '@/utils';

const BACK_URL = 'login_back_url';

export default {
	name: 'Login',
	mixins: [sendVerifyCode],
	data: function() {
		return {
			navList: ['账号登录'],
			current: 0,
			account: '',
			password: '',
			captcha: '',
			inviteCode: '',
			formItem: 1,
			type: 'login',
			check: '1',
			isChecked: false,
			modal:false
		};
	},
	onShow() {
	console.log(Boolean(uni.getStorageSync('number')));
		if(!uni.getStorageSync('number')){
			this.modal=true
		}
	},
	methods: {
		async loginMobile() {
			console.log(loginMobile);
			var that = this;
			const { account, captcha } = that;
			try {
				await that
					.$validator({
						account: [required(required.message('手机号码')), chs_phone(chs_phone.message())],
						captcha: [required(required.message('验证码')), alpha_num(alpha_num.message('验证码'))]
					})
					.validate({
						account,
						captcha
					});
			} catch (e) {
				return validatorDefaultCatch(e);
			}
			loginMobile({
				phone: that.account,
				captcha: that.captcha,
				spread: cookie.get('spread')
			})
				.then(res => {
					var data = res.data;
					uni.setStorageSync('number','1')
					that.$store.commit('login', data.token, dayjs(data.expires_time));
					// handleGetUserInfo();
				})
				.catch(err => {
					uni.showToast({
						title: err.msg || err.response.data.msg || err.response.data.message,
						icon: 'none',
						duration: 2000
					});
				});
		},
		async register() {
			if (!this.isChecked) {
				uni.showToast({
					title: '请勾选《注册协议》和《隐私政策》',
					icon: 'none',
					duration: 2000
				});
				return;
			}
			var that = this;
			const { account, captcha, password } = that;
			try {
				await that
					.$validator({
						account: [required(required.message('手机号码')), chs_phone(chs_phone.message())],
						captcha: [required(required.message('验证码')), alpha_num(alpha_num.message('验证码'))],
						password: [required(required.message('密码')), attrs.range([6, 16], attrs.range.message('密码')), alpha_num(alpha_num.message('密码'))]
					})
					.validate({
						account,
						captcha,
						password
					});
			} catch (e) {
				return validatorDefaultCatch(e);
			}
			register({
				account: that.account,
				captcha: that.captcha,
				password: that.password,
				inviteCode: that.inviteCode,
				spread: cookie.get('spread')
			})
				.then(res => {
					uni.showToast({
						title: res.msg,
						icon: 'success',
						duration: 2000
					});
					that.formItem = 1;
				})
				.catch(err => {
					uni.showToast({
						title: err.msg || err.response.data.msg || err.response.data.message,
						icon: 'none',
						duration: 2000
					});
				});
		},
		async code() {
			var that = this;
			const { account } = that;
			try {
				await that
					.$validator({
						account: [required(required.message('手机号码')), chs_phone(chs_phone.message())]
					})
					.validate({
						account
					});
			} catch (e) {
				return validatorDefaultCatch(e);
			}
			if (that.formItem == 2) that.type = 'register';
			await registerVerify({
				phone: that.account,
				type: that.type
			})
				.then(res => {
					uni.showToast({
						title: res.msg,
						icon: 'success',
						duration: 2000
					});
					that.sendCode();
				})
				.catch(err => {
					uni.showToast({
						title: err.msg || err.response.data.msg || err.response.data.message,
						icon: 'none',
						duration: 2000
					});
				});
		},
		navTap: function(index) {
			this.current = index;
		},
		changeChecked(c) {
			console.log(c.detail.value);
			if (c.detail.value.length === 0) {
				this.isChecked = false;
			} else {
				this.isChecked = true;
			}
		},
		handleGoUser() {
			
		},
		forget() {
			uni.navigateTo({
				url:'/pages/login/forget'
			})
		},
		handleGoPrivacy() {
			
		},
		async submit() {
			console.log('submit');
			const { account, password } = this;
			try {
				await this.$validator({
					account: [required(required.message('账号')), attrs.range([5, 16], attrs.range.message('账号')), alpha_num(alpha_num.message('账号'))],
					password: [required(required.message('密码')), attrs.range([6, 16], attrs.range.message('密码')), alpha_num(alpha_num.message('密码'))]
				}).validate({
					account,
					password
				});
			} catch (e) {
				return validatorDefaultCatch(e);
			}

			login({
				username: account,
				password,
				spread: cookie.get('spread')
			})
				.then(({ data }) => {
					this.$store.commit('login', data.token, dayjs(data.expires_time));
					// handleGetUserInfo();
					// let replace=this.$yroute.query.replace
					// if(replace){

					// }
					this.$yrouter.replace({
						path: '/pages/home/index'
					});
				})
				.catch(err => {
					console.log(err);
					uni.showToast({
						title: err.msg || err.response.data.msg || err.response.data.message,
						icon: 'none',
						duration: 2000
					});
				});
		}
	}
};
</script>
<style lang="less" scoped>
.tip {
	font-size: 24rpx;
	margin: 40rpx auto;
	text-align: center;
}
.desc {
	font-size: 24rpx;
	margin: 20rpx 0;
}
.clickClass {
	color: #2f72ff;
}
.passwordClass {
	width: 100%;
}
.password {
	font-size: 24rpx;
	text-align: right;
	padding: 0rpx 0;
}
.t-login {
	width: 600rpx;
	margin: 0 auto;
	font-size: 28rpx;
	color: #000;
}

.t-login button {
	font-size: 28rpx;
	background: #2f72ff;
	color: #fff;
	height: 90rpx;
	line-height: 90rpx;
	border-radius: 50rpx;
}

.t-login input {
	padding: 0 20rpx 0 120rpx;
	height: 90rpx;
	line-height: 90rpx;
	margin-bottom: 50rpx;
	background: #f4f4f4;
	font-size: 28rpx;
	border-radius: 50rpx;
}

.t-login .t-a {
	position: relative;
}

.t-login .t-a image {
	width: 52rpx;
	height: 32rpx;
	position: absolute;
	left: 40rpx;
	top: 28rpx;
	border-right: 2rpx solid #dedede;
	padding-right: 20rpx;
}

.t-login .t-b {
	text-align: center;
	font-size: 46rpx;
	color: #000;
	padding: 100rpx 0;
}

.t-login .t-c {
	position: absolute;
	right: 22rpx;
	top: 22rpx;
	background: #2f72ff;
	color: #fff;
	font-size: 24rpx;
	border-radius: 50rpx;
	height: 50rpx;
	line-height: 50rpx;
	padding: 0 25rpx;
}

.t-login .t-d {
	text-align: center;
	color: #999;
	margin: 50rpx 0;
	font-size: 24rpx;
}

.t-login .t-e {
	text-align: center;
	width: 250rpx;
	margin: 80rpx auto 0;
}

.t-login .t-g {
	float: left;
	width: 50%;
}

.t-login .t-e image {
	width: 50rpx;
	height: 50rpx;
}

.t-login .t-f {
	text-align: center;
	margin: 80rpx 0 0 0;
	color: #666;
}

.t-login .t-f text {
	margin-left: 8rpx;
	color: #999;
}

.t-login .uni-input-placeholder {
	color: #000;
}

.cl {
	zoom: 1;
}

.cl:after {
	clear: both;
	display: block;
	visibility: hidden;
	height: 0;
	content: '\20';
}
/*拼团玩法介绍 modal*/
.tui-modal__title {
	
	text-align: center;
	font-weight: bold;
	padding-bottom: 8rpx;
}
.tui-modal__p {
	font-size: 26rpx;
	color: #888;
	padding: 20rpx 10rpx 0 10rpx;
}
.tui-modal__btn {
	width: 100%;
	padding: 60rpx 0 20rpx;
	display: flex;
	justify-content: center;
}

</style>

<template>
	<view class="pass-content">
		<u-form :model="uForm" ref="uForm" label-width="200rpx">
			<view class="" v-if="reset">
				<view class="pw">原密码</view>
				<view class="codeinput" @click="showkb">
					<u-code-input mode="box" :bold="true" :dot="false" size="50" fontSize="42" :disabledKeyboard="false"
						:focus="false" :value="originvalue" @finish="finishInput"></u-code-input>
				</view>
			</view>
			<view class="" v-if="newOrconfirm">
				<view class="pw">新密码</view>
				<view class="codeinput" @click="showkb">
					<u-code-input mode="box" :bold="true" :dot="false" size="50" fontSize="42" :disabledKeyboard="false"
						:focus="false" :value="pwdvalue" @finish="finishInput"></u-code-input>
				</view>
			</view>
			<view class="" v-else>
				<view class="pw">确认密码</view>
				<view class="codeinput" @click="showkb">
					<u-code-input mode="box" :bold="true" :dot="false" size="50" fontSize="42" :disabledKeyboard="false"
						:focus="false" :value="pwdvalue" @finish="finishInput"></u-code-input>
				</view>
			</view>
		</u-form>
		<view class="">
			<u-keyboard mode="number" @change="listenValue" :dotEnabled="false" :random="true" v-model="show"
				@backspace="backspace" :safeAreaInsetBottom="true" @confirm="submitValue"></u-keyboard>
		</view>
	</view>
</template>
<script>
	import {
		getEncrypt
	} from "../../utils/sign.js";
	import {
		setPayPwd,
		login
	} from "../../api/user";
	import {
		retrieveLaunchParams
	} from "@telegram-apps/sdk";
	export default {
		onLoad() {
			// WebApp.showAlert('Hey there!');

			this.getUserInfo();
		},
		data: function() {
			return {
				show: false,
				nowUser: {},
				uForm: {
					oldPassword: "",
					newpassword: "",
					repassword: "",
				},
				maxlength: 6,
				pwdvalue: "",
				reset: false,
				newOrconfirm: true,
			// 	rules: {
			// 		oldPassword: [{
			// 			required: true,
			// 			message: "请填写旧密码",
			// 			trigger: ["blur", "change"],
			// 		}, ],
			// 		newpassword: [{
			// 			required: true,
			// 			message: "请填写新密码",
			// 			trigger: ["blur", "change"],
			// 		}, ],
			// 		repassword: [{
			// 				required: true,
			// 				message: "请填写旧密码",
			// 				trigger: ["blur", "change"],
			// 			},
			// 			{
			// 				// 自定义验证函数，见上说明
			// 				validator: (rule, value, callback) => {
			// 					if (value !== this.uForm.newpassword) {
			// 						return false;
			// 					} else {
			// 						return true;
			// 					}
			// 				},
			// 				message: "两次密码输入不一致",
			// 				// 触发器可以同时用blur和change
			// 				trigger: ["change", "blur"],
			// 			},
			// 		],
			// 	},
			
			};
		},
		onReady() {
			// this.$refs.uForm.setRules(this.rules);
			this.newOrconfirm = true;
		},
		methods: {
			submitOriginValue(){
				this.uForm.oldPassword=this.pwdvalue
				this.pwdvalue=""
			},
			submitValue() {
				
				if(this.newOrconfirm){
					this.uForm.newpassword=this.pwdvalue
					this.pwdvalue=""
				}
				else{
					this.uForm.repassword=this.pwdvalue
					this.pwdvalue=""
					//检查两次是否一样
					
				}
				this.newOrconfirm = false;
			},
			finishInput(value) {},
			backspace(e) {
				//删除最后一位
				this.pwdvalue = this.pwdvalue.slice(0, -1);
			},
			listenValue(e) {
				//根据maxlength限制输入位数，自动截取
				if (this.pwdvalue.length < this.maxlength) {
					this.pwdvalue = this.pwdvalue + e.toString();
				}
			},
			showkb() {
				this.show = true;
			},
			async getUserInfo() {
				this.nowUser = uni.getStorageSync("user");
			},
			async submit() {
				let data = {
					password: getEncrypt(this.uForm.newpassword),
				};
				if (this.nowUser.hasPaymentPwd) {
					data.oldPassword = getEncrypt(this.uForm.oldPassword);
				}
				const res = await setPayPwd(data);

				//设置成功后弹出提示
				uni.showToast({
					title: "设置密码成功",
					icon: "success",
				});

				//更新store中的user信息
				const {
					initDataRaw,
					initData
				} = retrieveLaunchParams();
				console.log(initDataRaw);
				console.log(initData);
				//调用注册接口注册然后调用登陆接口返回最新用户信息
				const userres = await login({
					openid: initData.user.id.toString(),
					//如果有有username则使用username没有则使用fistname+lastname
					username: initData.user.username ?
						initData.user.username :
						initData.user.firstName + initData.user.lastName,
					nickname: initData.user.firstName + initData.user.lastName,
				});

				uni.setStorageSync("user", userres.result.user);
				//返回首页
				uni.switchTab({
					url: "/pages/index/index",
				});
			},
		},
	};
</script>
<style lang="less" scoped>
	.pass-content {
		margin: 0 auto;
		width: 100%;
	}

	.codeinput {
		margin: 30px auto;
		display: flex;
		justify-content: center;
	}

	.pw {
		margin: 20px 20px 10px 20px;
		font-size: 18px;
		font-weight: 600;
	}
</style>
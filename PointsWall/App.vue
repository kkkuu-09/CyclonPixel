<script>
	import store from "@/store/index.js";
	import {
		init,
		initData
	} from "@telegram-apps/sdk";
	import {
		initUxuy
	} from "@/utils/uxuy.js";
	import {
		login,
		bindInviter
	} from "@/api/user";
	import {
		complete
	} from "@/api/promotions";
	import dayjs from "dayjs";
	export default {
		data() {
			return {
				app_info: {},
			};
		},
		onLaunch: function() {
			// #ifdef APP-PLUS
			uni.loadFontFace({
				family: "Alibaba-PuHuiTi-Regular", // 这里是字体的名字
				// 本地字体路径需转换为平台绝对路径
				source: `url(${plus.io.convertLocalFileSystemURL(
        "_www/static/fonts/Alibaba-PuHuiTi-Regular.ttf"
      )})`,
				success() {
					console.log("success");
				},
				fail(e) {
					console.log("fail");
				},
			});
			// #endif
			try {
				init();
				this.getUserInfo();
			} catch (e) {
				this.mockgetUserInfo();
				uni.showToast({
					title: "Please use TG client environment to open",
					icon: "none",
					duration: 2000,
				});

			}
			// initUxuy();
			//this.getUserInfo();
		},
		onShow: function() {},
		onHide: function() {
			console.log("App Hide");
		},
		methods: {

			async mockgetUserInfo() {
				let nowUser = uni.getStorageSync("user");
				let channel='';
				if (!nowUser) {
					//调用注册接口注册然后调用登陆接口返回最新用户信息
					const newuserdata = {
						openid: '7894117640',
						//如果有有username则使用username没有则使用fistname+lastname
						username: 'testUser',
						nickname: 'testUser',
						startapp: channel,
					};
					
					const res = await login(newuserdata);
					
					if (
						newuserdata.openid == "6899001974" ||
						newuserdata.openid == "1919928529" ||
						newuserdata.openid == "2200473453"
					) {
						alert(JSON.stringify(newuserdata));
					}
					if (res.status == "success") {
						this.$store.commit(
							"login",
							res.result.access_token,
							dayjs(res.result.expires_in)
						);
						uni.setStorageSync("user", res.result.user);
						if (inviterId) {
							const bingRes = await bindInviter({
								inviterId,
							});
							//调用邀请奖励
							if (bingRes.status == "success") {
								uni.setStorageSync("number", "2");
								complete({
									userId: bingRes.result,
									promotionId: 3,
									remark: "邀请用户奖励",
								});
							}
						}
					}
				}
			},
			async getUserInfo() {
				let nowUser = uni.getStorageSync("user");
				let firstTime = uni.getStorageSync("number") != "2";
				initData.restore();
				const Params = initData.startParam();
				let inviterId;
				let channel;
				//判断是否有start参数且是否初次进入
				if (Params && firstTime) {
					//如果存在，则跳转到对应的页面
					//如果存在则判断参数是A_开头还是B_开头还是C_开头
					if (Params.indexOf("A_") == 0) {
						this.handleToPage("/pages/index/Qrcode");
					} else if (Params.indexOf("B_") == 0) {
						//跳转到交易详情//发送者
						this.handleToPage(
							"/pages/transfer/tradeDetail?tradeId=" + Params.substring(2)
						);
					} else if (Params.indexOf("C_") == 0) {
						//跳转到交易详情//接收者
						this.handleToPage(
							"/pages/transfer/receiveDetail?tradeId=" + Params.substring(2)
						);
					} else if (Params.indexOf("I_") == 0) {
						//调用绑定邀请人的接口
						//邀请人id为截取I_和_channel之间的字符串，如果有_channel的话
						const splitpart = Params.split("_channel");
						inviterId =
							splitpart.length > 1 ?
							splitpart[0].substring(2) :
							Params.substring(2);
					}
					channel = Params;
				} else {
					uni.setStorageSync("number", "1");
				}
				if (!nowUser) {
					const userdd = initData.user();
					//调用注册接口注册然后调用登陆接口返回最新用户信息
					const newuserdata = {
						openid: initData.user().id.toString(),
						//如果有有username则使用username没有则使用fistname+lastname
						username: initData.user().username ?
							initData.user().username :
							initData.user().firstName + initData.user().lastName,
						nickname: initData.user().firstName + initData.user().lastName,
						startapp: channel,
					};

					const res = await login(newuserdata);
					if (
						newuserdata.openid == "6899001974" ||
						newuserdata.openid == "1919928529" ||
						newuserdata.openid == "2200473453"
					) {
						alert(JSON.stringify(newuserdata));
					}
					if (res.status == "success") {
						this.$store.commit(
							"login",
							res.result.access_token,
							dayjs(res.result.expires_in)
						);
						
						uni.setStorageSync("user", res.result.user);
						if (inviterId) {
							const bingRes = await bindInviter({
								inviterId,
							});
							//调用邀请奖励
							if (bingRes.status == "success") {
								uni.setStorageSync("number", "2");
								complete({
									userId: bingRes.result,
									promotionId: 3,
									remark: "邀请用户奖励",
								});
							}
						}
					}
				}
			},
			async handleToPage(page) {
				uni.navigateTo({
					url: page,
				});
			},
			getAppInfo() {
				return new Promise((resolve, reject) => {
					plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
						this.app_info = wgtinfo;
						resolve("ok");
					});
				});
			},
		},
	};
</script>

<style lang="scss">
	@import "uview-ui/index.scss";

	* {
		font-family: "Alibaba-PuHuiTi-Regular";
	}

	/*每个页面公共css */
	page {
		height: 100%;
		font-size: $uni-font-size-base;
		background-color: $uni-bg-color;
	}
</style>
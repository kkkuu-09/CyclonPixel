   <template>
   	<view class="main">
   		<view class="gian">
   			<!-- <view class="gtips">Accumulated Earnings</view> -->
   			<view class="switchlogo">
   				<image @click="switchClick" style="width: 100%; height: 100%;" src="@/static/icon/switchlogo.png">
   				</image>
   			</view>
   			<view class="ginfo" v-if="showt">

   				<view class="unit">Salvo Points </view>
   			</view>
   			<view class="uginfo" v-if="showt">
   				<view class="gvalue">
   					<u-count-to class="gamount" ref="uCountTo" fontSize="80" :end-val="total"
   						:autoplay="true"></u-count-to>
   				</view>

   			</view>

   			<view class="ginfos" v-else>
   				<view class="text"> Will be rewarded
   				</view>
				<view class="center">
					<view class="value">
						10,000
					</view>
					<view class="unit">
						points/1 USDT
					</view>
				</view>
   				<view class="texts">
					<view class="">
						For each new referral:
					</view>
					<view class="value">
						10,000 
					</view>
					<view class="">
							points per referral
					</view>				
   				</view>
				<view class="texts">
					<view class="">
						 (up to 
					</view>
					<view class="value">
						5
					</view>
					<view class="">
						 people)
					</view>
					 
					  
					 
				</view>
   			</view>



   		</view>
   		<view class="bimg">
   			<image mode="scaleToFill" src="@/static/image/cyc/indexcard.png"></image>
   			<!-- <image mode="widthFix" :src="banner.value"></image> -->
   		</view>

   		<view class="listmask" v-if="data.length > 0">
   			<view class="tasktitle"> TaskList </view>
   			<uni-list :border="false">
   				<!-- to 属性携带参数跳转详情页面，当前只为参考 -->
   				<uni-list-item class="litem" direction="column" v-for="item in data" :key="item.id" :clickable="true"
   					:border="false">
   					<!-- 通过header插槽定义列表的标题 -->
   					<template v-slot:header>
   						<view class="taskname" @click="showDetail(item.id)">{{
              item.name
            }}</view>
   					</template>
   					<!-- 通过body插槽定义列表内容显示 -->
   					<template v-slot:body>
   						<view class="uni-list-box ll">
   							<view class="uni-thumb limage" @click="showDetail(item.id)">
   								<!-- 当前判断长度只为简单判断类型，实际业务中，根据逻辑直接渲染即可 -->
   								<image :src="item.logo" mode="aspectFill"> </image>
   							</view>
   							<view class="uni-content">
   								<view class="info-title" @click="showDetail(item.id)">
   									<view class="ltitle">
   										{{ item.desc }}
   									</view>
   									<!-- <view class="uni-note dtime">{{
                    getTime(item.createdAt, 1)
                  }}</view> -->
   								</view>
   								<view class="info-footer">
   									<!-- 同步footer插槽定义列表底部的显示效果 -->
   									<view class="taskfooter">
   										<view class="info-text" @click="showDetail(item.id)">
   											<text
   												class="uni-footer-text footitem">Experience:{{ item.experience || 0 }}</text>
   											<text class="uni-footer-text footitem"
   												v-if="item.refreshCycle && item.refreshCycle !== null">RefreshTime:{{ item.refreshCycle }}Mins</text>
   											<!-- 									<text class="uni-footer-text footitem"
   												v-else>EstimatedTime:{{ item.predicateAt }}</text>
   											<text
   												class="uni-footer-text footitem">Participants:{{ item.count }}</text>
   											<text class="uni-footer-text footitem">Completable:{{
                          item.maxTimes === -1 ? "unlimited" : item.maxTimes
                        }}</text> --> <text class="uni-footer-text footitem" v-if="item.needTake">Requirements Met:{{
													checkTakeConditions(item)
												}}</text>
   										</view>
   										<view class="uni-footer-text btnma">
   											<view class="btn">
   												<u-button :disabled="shouldDisableButton(item)" :ripple="true"
   													shape="circle" @click="
								getButtonTextForTask(item) === 'Detail'?showDetail(item.id):					
                            getButtonTextForTask(item) === 'Receive'
                              ? acceptTask(item)
                              : handleLink(item)
                          " :class="getButtonClass(item)">
   													<view class="btntextinfo">
   														<view class="btnicon" v-if="
                                !isNaN(getButtonTextForTask(item)) &&
                                getButtonTextForTask(item) > 0
                              ">
   															<u-avatar size="30" src="../../static/icon/icon.png"
   																shape="square"></u-avatar>
   														</view>
   														<view class="btntext">
   															{{ getButtonTextForTask(item) }}
   														</view>
   													</view>
   												</u-button>
   											</view>
   										</view>
   									</view>
   								</view>
   							</view>
   						</view>
   					</template>
   				</uni-list-item>
   			</uni-list>
   			<!-- 通过 loadMore 组件实现上拉加载效果，如需自定义显示内容，可参考：https://ext.dcloud.net.cn/plugin?id=29 -->
   			<uni-load-more v-if="loading || options.status === 'noMore'" :status="options.status" />
   		</view>
   		<view v-else>
   			<view class="finishTips">
   				Congrats! You have completed all current tasks. More rewarding quests
   				coming soon, stay tuned to....
   			</view>
   		</view>
   		<u-popup v-model="show" :closeable="true" close-icon="close" border-radius="80" mode="bottom">
   			<view class="pop">
   				<view class="poptitle">
   					<text>Task Details</text>
   				</view>
   				<!-- <view class="divider"> </view> -->
   				<!-- <view class="buttonClass">
   					{{ getButtonText(detail.type) }}
   				</view> -->

   				<image style="width:100%;height:100%;" :src="detail.image" mode="widthFix">
   				</image>
   				<view class="popname">
   					{{ detail.name }}
   				</view>
   				<!--  				<view class="poppos">
   					<view class="popdetail">
   						<view class="popimg">
   							<image style="margin: 0; border-radius: 10px" :src="detail.image" mode="widthFix">
   							</image>
   						</view>

   					</view>
   				</view> -->
   				<view class="popdes">
   					{{ detail.desc }}
   				</view>
   				<view class="poptext">
   					{{ getSimple(detail.condiiton) }}
   					<!-- {{ detail.condiiton }} -->
   				</view>

   				<view class="poptips">
   					<view class="tipstitle">
   						Detials：
   					</view>
   					<view class="tipscontent">
   						<text class="uni-footer-text">Experience:{{ detail.experience || 0 }}</text>
   						<text class="uni-footer-text"
   							v-if="detail.refreshCycle && detail.refreshCycle !== null">RefreshTime:{{ detail.refreshCycle }}Mins</text>
   						<!-- <text class="uni-footer-text" else>EstimatedTime:{{ detail.predicateAt }}</text>
						<text class="uni-footer-text">Participants:{{ detail.count }}</text>
						<text class="uni-footer-text">Completable:{{ detail.maxTimes }}</text> -->
   						<text class="uni-footer-text" v-if="detail.needTake">Requirements Met:{{
													checkTakeConditions(detail)
												}}</text>
   					</view>

   				</view>
   				<view class="poptake" v-if="detail.needTake">
   					<view class="taketitle">
   						接取条件：
   					</view>

   					<view class="popcon" v-for="con in showCondition(detail.precondition)">
   						{{con}}
   					</view>
   				</view>

   				<view class="divider"> </view>
   				<view class="popfooter">
   					<view class="popaward">
   						<view class="pawardtext"> Rewards </view>
   						<view class="pawardcontext">
   							<view class="pawardicon">
   								<image style="width: 30px; height: 30px; margin: 0"
   									src="@/static/image/Frame 112.png" mode=""></image>
   							</view>
   							<view class="popawardamount">
   								{{ detail.score }}
   							</view>
   							<view class="popawardtext">{{ detail.currency }}</view>
   						</view>
   					</view>
   					<view class="popbtn">
   						<u-button :disabled="shouldDisableButton(detail)" :ripple="true" shape="circle" @click="
                getButtonTextForTask(detail) === 'Receive'
                  ? acceptTask(detail)
                  : handleLink(detail)
              " :class="getButtonClass(detail)">
   							<view class="btntextinfo">
   								<view class="btntext">
   									{{ getButtonTextForTask(detail) }}
   								</view>
   							</view>
   						</u-button>
   					</view>
   				</view>
   				<view class="divider"> </view>
   				<!-- <view class="copyright"> @Cyclonpixel </view> -->
   			</view>
   		</u-popup>
   	</view>
   </template>

   <script>
   	import {
   		postEvent
   	} from "@telegram-apps/sdk";
   	import {
   		getMyPromotionsList,
   		complete,
   		getUserTotalCommission,
   		takeTask,
   	} from "@/api/promotions.js";
   	import {
   		OKXUniversalProvider
   	} from "@okxconnect/universal-provider";
   	import {
   		OKXTonConnect,
   		OkxConnectError
   	} from "okxconnect";
   	import {
   		getDefalutDictionary
   	} from "@/api/dictionary.js";
   	import {
   		retrieveLaunchParams
   	} from "@telegram-apps/sdk";
   	import {
   		getSystemList
   	} from "../../api/system";
   	import {
   		connectOkxWallet,
   		connectMovementWallet
   	} from "@/utils/okx.js";
   	import {
   		getUserProfile,
   		bindAddress,
   		bindMovementAddress,
   		gettUserInfo,
   		getUserInfo,
   		getAccount
   	} from "../../api/user";
   	import {
   		id
   	} from "ethers";
   	import {
   		forEach
   	} from "lodash";
   	export default {
   		components: {},
   		data() {
   			return {
   				defaulttoken: {},
   				// 数据表名
   				collection: "opendb-news-articles",
   				// 查询字段，多个字段用 , 分割
   				field: "_id,mode,avatar,title,title,excerpt,last_modify_date",
   				formData: {
   					status: "loading", // 加载状态
   				},
   				data: [],
   				showt: true,
   				nowUser: {},
   				UserInfo: {},
   				loading: true,
   				tipShow: false, // 是否显示顶部提示框
   				messages: [{
   						text: "欢迎来到我们的网站！",
   						id: 1,
   					},
   					{
   						text: "请查看我们的最新优惠！",
   						id: 2,
   					},
   					{
   						text: "感谢您的支持！",
   						id: 3,
   					},
   				],
   				text1: "uView UI众多组件覆盖开发过程的各个需求，组件功能丰富，多端兼容。让您快速集成，开箱即用",
   				msgs: [
   					"Welcome to our website！",
   					"Check out our latest events！",
   					"Thank you for your support！",
   				],
   				total: 0,
   				currentIndex: 0,
   				animationDirection: "up",
   				isAnimating: true,
   				show: false,
   				cstyle: {},
   				detail: {},
   				conneted: false,
   				banner: {},
   			};
   		},
   		onLoad() {
   			this.nowUser = uni.getStorageSync("user");
   			// this.getDefalutDictionary();
   			this.getUser();
   		},

   		async onShow() {
   			// await this.getUserProfile();
   			this.getSystemList();
   			this.getPromotionList();
   			uni.setStorageSync("number", "1");
   		},
   		methods: {
   			async getMyAccount() {
   				const ares = await getAccount('Salvo Points', 'Mantle')
   				if (ares.status == "success") {
   					this.total = ares.result.balance
   				}

   			},
   			switchClick() {
   				this.showt = !this.showt
   			},

   			async acceptTask(item) {
   				const res = await takeTask({
   					promotionId: item.id
   				});
   				if (res.status === "success") {
   					if (this.show) {
   						this.show = false
   					}
   					this.getPromotionList();
   					uni.showToast({
   						title: "Task accepted successfully",
   						icon: "success",
   					});
   				}
   			},
   			// 判断按钮是否禁用
   			shouldDisableButton(item) {
   				if (item.needTake) {
   					// if (item.taked === 0) {
   					// 	return !this.checkTakeConditions(item);
   					// }
   					return item.taked === 2;
   				}
   				return !item.available;
   			},
   			// 获取按钮样式类
   			getButtonClass(item) {
   				if (item.needTake) {
   					if (item.taked === 0) {
   						return this.checkTakeConditions(item) ? "lightGreenBtn" : "disfbi";
   					} else if (item.taked === 1) {
   						return "fbi";
   					} else if (item.taked === 2) {
   						return "disfbi";
   					}
   				}
   				return !item.available ? "disfbi" : "fbi";
   			},
   			// 获取按钮显示文本
   			getButtonTextForTask(item) {
   				if (item.needTake) {
   					if (item.taked === 0) {
   						return this.checkTakeConditions(item) ? "Receive" : "Detail";
   					} else if (item.taked === 1) {
   						return item.score > 0 ? item.score : "Claim";
   					} else if (item.taked === 2) {
   						return "Expired";
   					}
   				}
   				return !item.available ?
   					"Claimed" :
   					item.score > 0 ?
   					item.score :
   					"Claim";
   			},
   			// 检查接取任务的条件
   			checkTakeConditions(item) {
   				if (item.takeLimit === 1) {
   					const conditions = item.precondition.split("|");
   					return conditions.some((condition) => {
   						const [key, value] = condition.split(":");
   						if (key === "wallet") {
   							const storage = uni.getStorageSync(key);
   							return storage === value;
   						} else if (key === "level") {
   							return this.UserInfo.level >= parseInt(value);
   						} else if (key === "register") {
   							const userCreatedAt = new Date(this.UserInfo.createdAt).getTime();
   							const targetDate = new Date(value).getTime();
   							return userCreatedAt <= targetDate;
   						}
   						const storage = uni.getStorageSync(key);
   						return storage === value;
   					});
   				} else if (item.takeLimit === 2) {
   					const conditions = item.precondition.split("|");
   					const meted = conditions.every((condition) => {
   						const [key, value] = condition.split(":");
   						if (key === "wallet") {
   							const storage = uni.getStorageSync(key);
   							return storage === value;
   						} else if (key === "level") {
   							return this.UserInfo.level >= parseInt(value);
   						} else if (key === "register") {
   							const userCreatedAt = new Date(this.UserInfo.createdAt).getTime();
   							const targetDate = new Date(value).getTime();
   							return userCreatedAt <= targetDate;
   						}

   					});
   					return meted
   				}
   				return true;
   			},
   			async getUser() {
   				const res = await getUserInfo();
   				if (res.status === "success") {
   					this.UserInfo = res.result;
   				}
   			},
   			async getSystemList() {
   				const systemListRes = await getSystemList({
   					page: "/pages/earn/earn",
   				});

   				// 检查 this.systemInfo 是否为有效数组
   				if (Array.isArray(systemListRes.result.data)) {
   					const fin = systemListRes.result.data.filter(
   						(item) => item.key === "banner"
   					);
   					this.banner = fin.length > 0 ? fin[0] : {};
   				} else {
   					console.warn(
   						"systemInfo is not a valid array. Please check the data source."
   					);

   					this.banner = {};
   				}
   			},
   			isConditionMet(item) {
   				if (item.precondition) {
   					//condition通过冒号:分割
   					const conditionkeyvalue = item.precondition.split(":");
   					//condition都存在于uni.getStorageSync中
   					const storage = uni.getStorageSync(conditionkeyvalue[0]);
   					if (storage) {
   						return storage == conditionkeyvalue[1];
   					}
   					return false;
   				}
   				return true;
   			},

   			ConditionPre(item) {
   				if (item.precondition) {
   					//condition通过冒号:分割
   					const conditionkeyvalue = item.precondition.split(":");

   					return conditionkeyvalue[1];
   				}
   				return "";
   			},

   			formatNumber(numstr) {
   				const num = Number(numstr);
   				if (num < 1000) {
   					return num.toFixed(0);
   				} else if (num < 100000) {
   					return (num / 1000).toFixed(0) + "k";
   				} else if (num < 100000000) {
   					return (num / 1000000).toFixed(1) + "m";
   				} else {
   					return (num / 1000000000).toFixed(1) + "bm";
   				}
   			},
   			async initAptos() {
   				//测试
   				// uni.setStorageSync("wallet", "MOVEMENT");
   				// this.isConnected = true;
   				// uni.setStorageSync("isConnected", true);
   				// this.walletaddress =
   				//   "0x82c7dada4a0741bea81cf4dac2c921eb8534e8dac7eef6050cd6631376fbfb01"; // uni.getStorageSync("address");
   				// uni.setStorageSync(
   				//   "address",
   				//   "0x82c7dada4a0741bea81cf4dac2c921eb8534e8dac7eef6050cd6631376fbfb01"
   				// );
   				// uni.setStorageSync("chainId", "70000060");

   				try {
   					// uni.showLoading({
   					//   title: "okx connecting...",
   					// });

   					const timeout = new Promise((_, reject) => {
   						setTimeout(() => {
   							reject(new Error("Connection timed out"));
   						}, 300000); // 30 seconds
   					});

   					const session = await Promise.race([
   						connectMovementWallet(),
   						timeout,
   					]).catch((err) => {
   						uni.hideLoading();
   						if (err.message === "Connection timed out") {
   							uni.showToast({
   								title: "Connection timed out",
   								icon: "none",
   							});
   						} else {
   							alert(err);
   						}
   						return null; // 返回 null 表示连接失败
   					});

   					if (!session) {
   						throw new Error("Session not returned");
   					} else {
   						this.walletaddress = uni.getStorageSync("address");
   						this.isConnected = true;
   						this.$forceUpdate();
   						await this.getNetWork();
   						this.getMyTokenList();
   					}

   					if (
   						session.namespaces &&
   						session.namespaces["aptos"] &&
   						session.namespaces["aptos"].accounts
   					) {
   						const fullAddress = session.namespaces["aptos"].accounts[0];
   						const editAddress =
   							fullAddress.split("aptos:70000060:")[1] || fullAddress;
   						this.walletaddress = editAddress;

   						// 绑定地址
   						// const bandres = await bindMovementAddress({
   						// 	address: editAddress,
   						// });
   						// if (bandres.status == "success") {
   						// 	// 同步存储
   						// 	uni.showToast({
   						// 		title: "Bind address successfully",
   						// 		icon: "success",
   						// 	});
   						// }
   					} else {
   						console.error("Bind address fail");
   					}
   				} catch (error) {
   					uni.hideLoading();
   				}
   			},
   			async initOKX() {
   				//测试
   				// uni.setStorageSync("wallet", "OKX");
   				// this.isConnected = true;
   				// uni.setStorageSync("isConnected", true);
   				// this.walletaddress = "0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"; // uni.getStorageSync("address");
   				// uni.setStorageSync(
   				//   "address",
   				//   "0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"
   				// );
   				// uni.setStorageSync("chainId", "0x5000");
   				// await this.getNetWork();
   				// this.getMyTokenList();
   				try {
   					// uni.showLoading({
   					//   title: "okx connecting...",
   					// });

   					const timeout = new Promise((_, reject) => {
   						setTimeout(() => {
   							reject(new Error("Connection timed out"));
   						}, 300000); // 30 seconds
   					});

   					const session = await Promise.race([connectOkxWallet(), timeout]).catch(
   						(err) => {
   							uni.hideLoading();
   							if (err.message === "Connection timed out") {
   								uni.showToast({
   									title: "Connection timed out",
   									icon: "none",
   								});
   							} else {
   								alert(err);
   							}
   							return null; // 返回 null 表示连接失败
   						}
   					);

   					if (!session) {
   						throw new Error("Session not returned");
   					} else {}

   					if (
   						session.namespaces &&
   						session.namespaces["eip155"] &&
   						session.namespaces["eip155"].accounts
   					) {
   						const fullAddress = session.namespaces["eip155"].accounts[0];
   						const editAddress =
   							fullAddress.split("eip155:5000:")[1] || fullAddress;
   						this.walletaddress = editAddress;
   						//成功处理
   						this.getPromotionList();
   						// 绑定地址
   						// const bandres = await bindAddress({
   						// 	address: editAddress,
   						// });
   						// if (bandres.status == "success") {
   						// 	// 同步存储
   						// 	// await this.getUserProfile();
   						// 	uni.showToast({
   						// 		title: "Bind address successfully",
   						// 		icon: "success",
   						// 	});
   						// }
   					} else {
   						console.error("Bind address fail");
   					}
   				} catch (error) {
   					uni.hideLoading();

   					if (error instanceof OkxConnectError) {
   						if (error.code === OKX_CONNECT_ERROR_CODES.USER_REJECTS_ERROR) {
   							alert("User reject");
   						} else if (
   							error.code === OKX_CONNECT_ERROR_CODES.ALREADY_CONNECTED_ERROR
   						) {
   							alert("Already connected");
   						} else {
   							alert("Unknown error happened");
   						}
   					} else if (error instanceof NetworkError) {
   						alert("Network error occurred");
   					} else if (error.message === "Session not returned") {
   						alert("Session not returned");
   					} else {
   						alert(
   							JSON.stringify(error) == {} ?
   							"cancel" :
   							JSON.stringify(error).substring(0, 20)
   						);
   					}
   				}
   			},
   			async getDefalutDictionary() {
   				const deres = await getDefalutDictionary();
   				this.defaulttoken = deres.result[0].value;
   			},
   			async getUserProfile() {
   				const userporfile = await getUserProfile();
   				if (userporfile && userporfile.result) {
   					this.total = userporfile.result.data.totalPoints;
   					this.conneted = userporfile.result.data.okxMantleAddress != null;
   				}
   			},
   			async getPromotionTotal() {
   				const totalres = await getUserTotalCommission();

   				if (totalres.status == "success") {
   					this.total = totalres.result;
   				}
   			},
   			showCondition(precondition) {
   				let conlist = []
   				const conditions = precondition.split("|");
   				conditions.forEach((condition) => {
   					const [key, value] = condition.split(":");
   					if (key === "wallet") {
   						conlist.push("需要先链接钱包：" + value)
   					} else if (key === "level") {
   						conlist.push("需要用户等级大于：" + value)
   					} else if (key === "register") {
   						conlist.push("需要用户是早于：" + value + "注册")
   					}

   				});
   				return conlist
   			},
   			getTime(time, type) {
   				let today = new Date(time);
   				let year = today.getFullYear(); // 获取当前年份
   				let month = today.getMonth() + 1; // 获取当前月份（注意：月份从 0 开始计数，所以需要加 1）
   				let day = today.getDate(); // 获取当前日（几号）
   				let hour = today.getHours(); // 获取当前小时
   				let minute = today.getMinutes(); // 获取当前分钟
   				let second = today.getSeconds(); // 获取当前秒钟

   				// 格式化输出当前时间
   				let nowDate =
   					year + "-" + month + "-" + day + "-" + " " + hour + ":" + minute + " ";
   				let nowDay = year + "-" + month + "-" + day + "-";
   				let nowTime = hour + ":" + minute + " ";
   				return type == 1 ? nowDate : type == 2 ? nowDay : nowTime;
   			},

   			async getPromotionList() {
   				const pres = await getMyPromotionsList();
   				//测试代码、、、过滤一下id为6的任务，只对uni.getStorageSync("userInfo").openid == "2200473453"或者"1919928529"或者"6899001974"的用户显示
   				let showUserId = uni.getStorageSync("user").openid;
   				// let showList = [];
   				// pres.result.forEach((item) => {
   				//   if (item.id == 13) {
   				//     if (
   				//       showUserId == "2200473453" ||
   				//       showUserId == "1919928529" ||
   				//       showUserId == "6899001974" ||
   				//       showUserId == "6922607519" ||
   				//       showUserId == "7662686804"
   				//     ) {
   				//       showList.push(item);
   				//     }
   				//   } else {
   				//     showList.push(item);
   				//   }
   				// });
   				let that = this;
   				if (pres.status == "success") {
   					// 过滤结果列表，根据 showLimits 和 showcondition 进行条件判断
   					this.data = pres.result.filter((item) => {
   						if (item.showLimit === 1) {
   							// showLimit 为 1 时，判断 showcondition 中的条件是否满足其中之一
   							const conditions = item.showcondition.split("|");
   							return conditions.some((condition) => {
   								const [key, value] = condition.split(":");
   								if (key === "wallet") {
   									const storage = uni.getStorageSync(key);
   									return storage === value;
   								} else if (key === "level") {
   									return that.UserInfo.level >= parseInt(value);
   								} else if (key === "register") {
   									const userCreatedAt = new Date(
   										that.UserInfo.createdAt
   									).getTime();
   									const targetDate = new Date(value).getTime();
   									return userCreatedAt <= targetDate;
   								}
   								const storage = uni.getStorageSync(key);
   								return storage === value;
   							});
   						} else if (item.showLimit === 2) {
   							// showLimit 为 2 时，判断 showcondition 中的条件是否都满足
   							const conditions = item.showcondition.split("|");
   							return conditions.every((condition) => {
   								const [key, value] = condition.split(":");
   								if (key === "wallet") {
   									const storage = uni.getStorageSync(key);
   									return storage === value;
   								} else if (key === "level") {
   									return that.UserInfo.level >= parseInt(value);
   								} else if (key === "register") {
   									const userCreatedAt = new Date(
   										that.UserInfo.createdAt
   									).getTime();
   									const targetDate = new Date(value).getTime();
   									return userCreatedAt <= targetDate;
   								}
   								const storage = uni.getStorageSync(key);
   								return storage === value;
   							});
   						}
   						// 若 showLimits 不为 1 或 2，则默认显示该任务
   						return true;
   					});
   					//遍历this.data如果connected则主动完成socre==0的任务
   					if (this.conneted) {
   						for (let i = 0; i < this.data.length; i++) {
   							const element = this.data[i];
   							if (element.score == 0 && element.available) {
   								const completeRes = await complete({
   									userId: this.nowUser.id,
   									promotionId: element.id,
   								});
   								if (completeRes.status == "success") {
   									this.getPromotionList();
   								}
   							}
   						}
   					}
   				}
   				this.getMyAccount();
   			},
   			getSimple(text) {
   				if (text) {
   					if (text.length > 100) {
   						return text.substr(0, 100) + "...";
   					} else {
   						return text;
   					}
   				}
   			},

   			async handleLink(item) {
   				const {
   					type,
   					link,
   					id
   				} = item;
   				const pid = id;
   				// 2以上的任务点击就视为完成任务
   				const actionMap = {
   					0: {
   						event: "web_app_open_tg_link",
   						text: "Register",
   					},
   					1: {
   						event: "web_app_open_tg_link",
   						text: "Invite",
   					},
   					2: {
   						event: "web_app_open_tg_link",
   						text: "Telegram Links/Channels",
   					},
   					3: {
   						event: "web_app_open_tg_link",
   						text: "Join Group",
   					},
   					4: {
   						event: "web_app_open_tg_link",
   						text: "Open App",
   					},
   					5: {
   						event: "web_app_open_tg_link",
   						text: "Play Games",
   					},
   					6: {
   						event: "web_app_open_tg_link",
   						text: "Bot",
   					},
   					7: {
   						event: "web_app_open_link",
   						text: "X Link",
   					},
   					8: {
   						event: "web_app_open_link",
   						text: "Website",
   					},
   					9: {
   						event: "innerPage",
   						text: "go to page",
   					},
   					10: {
   						event: "share",
   						text: "share game",
   					},
   					10: {
   						event: "share",
   						text: "share channel",
   					},
   					99: {
   						event: "web_app_open_link",
   						text: "Opne Link",
   					},
   					999: {
   						event: "okx",
   					},
   				};

   				const action = actionMap[type] || {};
   				const data =
   					type === 8 || type === 7 ? {
   						url: link,
   						try_instant_view: true,
   					} :
   					type === 99 ? {
   						url: link,
   						try_instant_view: false,
   					} : {
   						path_full: link,
   					};
   				if (link) {
   					if (action.event) {
   						//链接
   						if (action.event === "okx") {
   							this.initOKX();
   						} else if (action.event == "innerPage") {
   							const predd = !this.isConditionMet(item);
   							if (predd) {
   								const need = this.ConditionPre(item);
   								if (need == "OKX") {
   									this.show = false;
   									this.initOKX();
   								} else if (need == "MOVEMENT") {
   									this.show = false;
   									this.initAptos();
   								}
   							} else {
   								uni.navigateTo({
   									url: link + "?promotionId=" + pid,
   									//参数
   								});
   							}
   						} else {
   							//调用tgPostEvent
   							postEvent(action.event, data);
   						}
   					} else {
   						//直接打开链接
   						window.open(link);
   					}
   				}
   				if (action.event !== "okx" && action.event !== "innerPage") {
   					//不是okx链接，点击就算完成任务//okx不需要本地奖励
   					const cres = await complete({
   						userId: this.nowUser.id,
   						promotionId: pid,
   					});
   					if (cres.status === "success") {
   						uni.showToast({
   							title: "promotion complete",
   							icon: "success",
   						});

   						this.show = false;
   						this.getUser();
   						this.getPromotionList();
   						// this.getUserProfile();
   					}
   				}

   				return action.text || "";
   			},

   			getButtonText(type) {
   				switch (type) {
   					case 0:
   						return "Register";
   					case 1:
   						return "Invite";
   					case 2:
   						return "Telegram Links/Channels";
   					case 3:
   						return "Join Group";
   					case 4:
   						return "Open App";
   					case 5:
   						return "Play Games";
   					case 6:
   						return "Bot";
   					case 7:
   						return "Twitter Link";
   					case 8:
   						return "Website";
   					case 9:
   						return "InnerPage";
   					default:
   						return "Link";
   				}
   			},

   			showDetail(id) {
   				const details = this.data.filter((i) => i.id == id);
   				this.detail = details.length > 0 ? details[0] : [];
   				this.show = true;
   			},
   			startAnimation() {
   				this.isAnimating = true;
   				setTimeout(() => {
   					this.currentIndex = (this.currentIndex + 1) % this.messages.length;
   					this.animationDirection =
   						this.animationDirection === "up" ? "down" : "up";
   					this.isAnimating = false;
   				}, 3000); // 每个消息显示 3 秒
   			},
   			load(data, ended) {
   				if (ended) {
   					this.formData.status = "noMore";
   				}
   			},
   		},
   		/**
   		 * 下拉刷新回调函数
   		 */
   		async onPullDownRefresh() {
   			this.formData.status = "more";
   			await this.getPromotionList();
   			uni.stopPullDownRefresh();
   			// this.$refs.udb.loadData({ clear: true }, () => {
   			//   this.tipShow = true;
   			//   clearTimeout(this.timer);
   			//   this.timer = setTimeout(() => {
   			//     this.tipShow = false;
   			//   }, 1000);
   			//   uni.stopPullDownRefresh();
   			// });
   		},
   		/**
   		 * 上拉加载回调函数
   		 */
   		onReachBottom() {
   			// this.$refs.udb.loadMore();
   		},
   	};
   </script>

   <style lang="scss">
   	@import "@/common/uni-ui.scss";

   	// shadowcolor : #383482;//#2844d0;
   	.main {
   		background-color: #DBE6FF;
   		min-height: 100vh;
   	}

   	.img {
   		display: flex;
   		justify-content: center;
   		margin: 50px 20px 20px 0;
   	}

   	.switchlogo {
   		width: 20px;
   		height: 28px;
   		float: right;
   		margin-right: 24rpx;
   	}

   	.bimg {
   		width: 100%;
   		padding: 10px;
   		position: relative;
   		/* 确保伪元素定位在图片上 */
   	}

   	.bimg image {
   		width: 100%;
   		height: 400rpx;
   		// background: #bceaf5;
   		border-radius: 40rpx;
   		position: relative;
   		/* 确保伪元素定位在图片上 */
   		z-index: 1;
   		/* 确保图片在蒙版之上 */
   	}

   	.bimg::after {
   		// content: "";
   		// position: absolute;
   		// top: 10px;
   		// left: 10px;
   		// width: calc(100% - 20px);
   		// /* 减去左右padding的总和 */
   		// height: 400rpx;
   		// /* 减去上下padding的总和 */
   		// // background-color: rgba(34, 33, 33, 0.4);
   		// /* 半透明白色 */
   		// border-radius: 40rpx;
   		// z-index: 2;
   		// /* 确保蒙版在图片之上 */
   		// padding: 10px;
   		// /* 添加padding */
   		// box-sizing: border-box;
   		// /* 确保padding不影响宽度和高度 */
   	}

   	.gian {
   		position: absolute;
   		top: 20px;
   		z-index: 99;
   		width: 90%;
   		left: 50%;
   		transform: translateX(-50%);

   		.gtips {
   			font-size: 16px;
   			font-weight: 800;
   			font-family: sans-serif;
   		}

   		.ginfo {
   			margin: 10px;

   			.unit {
   				font-family: sans-serif;
   				;
   				font-weight: 600;
   				font-size: 26px;
   				line-height: 28px;
   				letter-spacing: -0.63px;
   				color: #033346 !important;
   				// text-shadow: -0.5px -0.5px 0 #383482, 0.5px -0.5px 0 #383482,
   				// 	-0.5px 0.5px 0 #383482, 0.5px 0.5px 0 #383482;
   			}

   		}

   		.uginfo {
   			    text-align: center;
   			    margin-top: 60px;

   			.gamount {
				
   				font-size: 24px;
   				line-height: 25px;
   				letter-spacing: -0.63px;
   				margin: 10px 0;
   				font-weight: 900!important;;
   				font-family: sans-serif;
   				;
   				color: #033346 !important;
   				// text-shadow: -0.5px -0.5px 0 #383482, 0.5px -0.5px 0 #383482,
   				// 	-0.5px 0.5px 0 #383482, 0.5px 0.5px 0 #383482;
   			}


   		}

   		.ginfos {
   			text-align: center;
   			margin-top: 120rpx;
			color: #033346 !important;
			.text {
				padding: 0 40rpx;
				font-size: 16px;
				
			
			}
			
			.center{
				display: flex;
				justify-content: center;
				.value{
					font-weight: 800;
					font-size: 28px;
				}
				.unit{
					margin: auto 5px;
				}
			}
			

   			.texts {
				display: flex;
				justify-content: center;
   				padding: 0 40rpx;
   				font-size: 12px;
				.value{
					font-weight: 800;
					margin: auto 5px;
				}
   				
   			}
   		}
   	}

   	.finishTips {
   		padding: 20px;
   		font-size: 16px;
   		font-family: monospace;
   		font-weight: 600;
   		color: dimgrey;
   		text-align: center;
   	}

   	.listmask {
   		padding: 30rpx;

   		.tasktitle {
   			font-size: 36rpx;
   			font-weight: 900;
   			font-family: monospace;
   			margin-bottom: 30rpx;
   		}
   	}

   	.ll {
   		justify-content: space-between;

   		.uni-content {
   			margin-left: 5px;
   			width: 70vw;
   			padding-left: 5rpx;

   			.info-title {
   				display: flex;
   				justify-content: space-between;
   			}

   			.info-footer {
   				.taskfooter {
   					margin-top: 10rpx;

   					display: flex;
   					justify-content: space-between;

   					.info-text {
   						display: grid;
   					}

   					.footitem {
   						margin-left: 0px;
   						font-size: 12px;
   					}
   				}
   			}
   		}

   		.ltitle {
   			width: 90%;
   			margin-bottom: 6px;
   			color: dimgray;
   			font-weight: 400;
   			font-size: 12px;
   			font-family: monospace;
   			/* 自动折行 */
   			word-wrap: break-word;
   			/* 新增属性 */
   			display: -webkit-box;
   			-webkit-box-orient: vertical;
   			-webkit-line-clamp: 3;
   			overflow: hidden;
   			text-overflow: ellipsis;
   		}

   		.limage {
   			width: 25vw;
   			height: 25vw;
   			margin-right: 5px;
   		}
   	}

   	page {
   		display: flex;
   		flex-direction: column;
   		box-sizing: border-box;
   		background-color: #efeff4;
   		min-height: 100%;
   		height: auto;
   	}

   	.tips {
   		color: #67c23a;
   		font-size: 14px;
   		line-height: 40px;
   		text-align: center;
   		background-color: #f0f9eb;
   		height: 0;
   		opacity: 0;
   		transform: translateY(-100%);
   		transition: all 0.3s;
   	}

   	.tips-ani {
   		transform: translateY(0);
   		height: 40px;
   		opacity: 1;
   	}

   	.content {
   		width: 100%;
   		display: flex;
   	}

   	.litem {
   		border-radius: 30rpx;
   		margin: 10rpx 0;
   		// margin-bottom:10px;
   		// margin-top: 10px;
   	}

   	.list-picture {
   		width: 100%;
   		height: 145px;
   	}

   	.thumb-image {
   		width: 100%;
   		height: 100%;
   	}

   	.ellipsis {
   		display: flex;
   		overflow: hidden;
   	}

   	.uni-ellipsis-1 {
   		overflow: hidden;
   		white-space: nowrap;
   		text-overflow: ellipsis;
   	}

   	.uni-ellipsis-2 {
   		overflow: hidden;
   		text-overflow: ellipsis;
   		display: -webkit-box;
   		-webkit-line-clamp: 2;
   		-webkit-box-orient: vertical;
   	}

   	.dtime {
   		margin-top: 5rpx;
   		word-wrap: break-word;
   	}

   	/* styles.css */
   	.notification-bar {
   		width: 85%;
   		margin: auto;
   		// border-radius: 10px;
   		overflow: hidden;
   		background-color: #f8f9fa;
   		padding: 10px;
   		position: relative;
   		transition: transform 1s ease;
   	}

   	.message {
   		display: flex;
   		align-items: center;
   		gap: 10px;
   	}

   	.fa-bullhorn {
   		font-size: 24px;
   		color: #007bff;
   	}

   	.animate-up {
   		animation: moveUp 2s forwards;
   	}

   	.animate-down {
   		animation: moveDown 2s forwards;
   	}

   	@keyframes moveUp {
   		from {
   			transform: translateY(100%);
   		}

   		to {
   			transform: translateY(-100%);
   		}
   	}

   	@keyframes moveDown {
   		from {
   			transform: translateY(-100%);
   		}

   		to {
   			transform: translateY(0);
   		}
   	}

   	.notice {
   		// height: 80rpx;

   		width: 85%;
   		/* 设置宽度为85% */
   		margin: 30rpx auto 0 auto;
   		// /* 水平居中 */
   		// border-radius: 40rpx;
   		// /* 设置圆角边框 */
   		// border: 1px solid #ccc;
   		// /* 可选：添加边框 */
   		// // padding: 10px;
   		// /* 可选：添加内边距 */
   		// background-color: #f8f9fa;
   		// /* 可选：设置背景颜色 */
   		// box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
   		/* 可选：添加阴影效果 */
   	}

   	.taskname {
   		display: flex;
   		// margin-bottom: 8px;
   		font-size: 16px;
   		font-weight: bold;
   		font-family: monospace;
   		color: #3b4144;
   		/* 新增属性 */
   		display: -webkit-box;
   		-webkit-box-orient: vertical;
   		-webkit-line-clamp: 1;
   		overflow: hidden;
   		text-overflow: ellipsis;
   	}

   	.btnma {
   		margin: auto 0;
   	}

   	.btn {
   		margin-left: 10rpx;
   		width: 180rpx;

   		.btnicon {
   			// width: 20rpx;
   			margin-top: 5rpx;
   		}

   		.btntext {
   			// width: 80rpx;
   			font-size: 16px;
   			margin: auto 0;
   		}
   	}

   	.btntextinfo {
   		display: flex;
   		font-size: 32rpx;
   		font-weight: 700;
   		justify-content: space-evenly;
   		width: 100%;
   	}

   	.u-btn {
   		padding: 0 10rpx !important;
   	}

   	.fbi {
   		height: 36px;
   		background: linear-gradient(to right, #7cc7e8 0%, #309add 100%);
   		color: white;
   	}

   	.disfbi {
   		height: 36px;
   		background: lightgray !important;
   		color: white !important;
   	}

   	.firstfbi {
   		height: 36px;
   		background: lightgray !important;
   		color: white !important;
   		pointer-events: none;

   		.btntext {
   			font-size: 13px;
   		}
   	}

   	.pop {
   		height: 500px;

   		// image {
   		// 	width: 100px;
   		// 	margin: 10px 0 0 20px;
   		// }
   	}

   	.poptitle {
   		margin: 20px;
   		font-size: 24px;
   		font-weight: 900;
   		font-family: monospace;
   		text-align: center;
   	}

   	.divider {
   		width: 100%;
   		/* 分割线宽度 */
   		height: 1px;
   		/* 分割线高度 */
   		background-color: #ccc;
   		/* 灰色背景 */
   	}

   	.buttonClass {
   		display: flex;
   		align-items: center;
   		justify-content: center;
   		text-align: center;
   		padding: 8px;
   		font-size: 12px;
   		background-color: aliceblue;
   		border-radius: 25px;
   		border: none;
   		width: 120px;
   		margin: 20px 0 10px 20px;
   		font-weight: 800;
   	}

   	.popdes {
   		font-size: 13px;
   		font-weight: 300;
   		// font-family: monospace;
   		margin: 0px 20px 10px 20px;
   		text-indent: 2em;
   		color: darkslategrey;
   	}

   	.poptips {
   		width: 90%;
   		margin: 10px 0 0 20px;

   		.tipstitle {
   			font-size: 12px;
   			font-weight: 800;
   		}

   		.tipscontent {
   			display: flex;
   			justify-content: space-between;
   		}

   	}

   	.poppos {
   		margin-bottom: 40rpx;
   		display: flex;
   		justify-content: center;

   	}

   	.poptake {
   		margin-bottom: 20rpx;
   		padding: 6px 20px;

   		.taketitle {
   			font-size: 12px;
   			font-weight: 800;
   		}

   		.popcon {
   			font-size: 11px;
   			font-weight: 400;
   			text-indent: 2em;
   		}
   	}

   	.popname {
   		font-family: monospace;
   		margin: 10px 20px 0px 20px;
   		font-size: 14px;
   		font-weight: 900;
   		/* 新增属性 */
   		display: -webkit-box;
   		-webkit-box-orient: vertical;
   		-webkit-line-clamp: 1;
   		overflow: hidden;
   		text-overflow: ellipsis;
   	}

   	.poptext {
   		margin: 10px 20px;
   		margin-top: 10rpx;
   		font-size: 13px;
   		font-weight: 600;
   		// color: darkslategrey;
   		word-wrap: break-word;
   	}


   	.popdetail {
   		padding: 10px;
   		font-size: 16px;
   		color: #333;
   		background-color: #f5f5fa;
   		border-radius: 14px;
   		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
   		width: 90%;
   		margin: 6px auto;
   		display: flex;
   		justify-content: space-between;

   		.popimg {
   			margin: auto 8px;
   		}

   		.popcontent {
   			margin-left: 20rpx;

   		}
   	}

   	.popfooter {
   		padding: 40rpx;
   		display: flex;
   		justify-content: space-between;

   		.popaward {
   			.pawardtext {
   				font-weight: 800;
   				font-family: monospace;
   				margin-left: 5px;
   				color: #999999;
   			}

   			.pawardcontext {
   				display: flex;
   				margin-top: 10rpx;

   				.pawardicon {
   					font-size: 24px;
   					color: #53a6ff;
   				}

   				.popawardamount {
   					font-size: 20px;
   					font-weight: 900;
   					margin: auto 8px;
   				}

   				.popawardtext {
   					font-size: 20px;
   					font-weight: 900;
   					margin: auto;
   				}
   			}
   		}

   		.popbtn {
   			width: 30%;
   			margin: auto 0;
   		}
   	}

   	.copyright {
   		text-align: center;
   		line-height: 50px;
   		color: gray;
   		font-weight: 400;
   		font-family: monospace;
   		height: 30px;
   		margin: auto 0;
   	}

   	.lightGreenBtn {
   		height: 36px;
   		background: lightgreen !important;
   		color: white !important;
   	}
   </style>
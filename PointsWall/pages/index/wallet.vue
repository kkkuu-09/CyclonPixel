<template>
	<view class="content-wrap">
		<view class="header-wrap">
			<view class="header-left">
				<view class="hltext"> Network </view>
				<view class="hlicon" @click="openNetwork">
					<u-icon name="list" size="40"></u-icon>
				</view>
			</view>
			<view class="header-right" v-if="!isConnected">
				<image src="@/static/image/newcon.png" @click="toggleDropdown" />

				<transition name="fade">
					<view v-if="showDropdown" class="dropdown">
						<view class="dropdown-item" @click="selWallet(index)" v-for="(item, index) in walletlist"
							:key="index">
							<view class="" v-if="item.logo">
								<u-avatar size="80" :src="item.logo" shape="square"></u-avatar>
							</view>
							<view class="" v-else>
								<u-avatar :text="item.text" size="80" fontSize="12" bg-color="#99eff2"
									shape="square"></u-avatar>
							</view>
							<view class="nwname">
								{{ item.name }}
							</view>
						</view>
					</view>
				</transition>
			</view>
			<view class="header-right" v-else>
				<image src="@/static/image/newdis.png" @click="disWallet" />
			</view>
		</view>
		<view class="card-wrap">
			<view class="card">
				<view class="card-title">
					<view class="left">Total assets</view>
					<view class="right"> </view>
				</view>
				<view class="amount-wrap">
					<view class="amount">
						$ {{ totalamount.toFixed(2) }}
						<!-- <text class="unit">sats</text> -->
					</view>
					<view class="few">
						<!-- {{ showdebug }} -->
						<!-- <span class="fewUnit">= ¥</span>
            <span class="fewAmount">{{
              (totalamount * 7.132).toFixed(2)
            }}</span> -->
					</view>
				</view>
				<view class="buttom">
					<!-- <view>chainId{{ isConnected }}</view> -->
				</view>
			</view>
		</view>
		<view class="nav-wrap">
			<view class="item" @click="sendTrade()">
				<view>
					<image src="@/static/image/send.png" />
				</view>
				<view class="titletext">send</view>
			</view>
			<view class="item" @click="gainTrade()">
				<view>
					<image src="@/static/image/receive.png" />
				</view>
				<view class="titletext">receive</view>
			</view>
			<view class="item" @click="withDraw()">
				<view>
					<image src="@/static/image/withdraw.png" />
				</view>
				<view class="titletext">withdraw</view>
			</view>
			<!-- <view class="item" @click="OpenScan">
        <view>
          <image src="@/static/icon/scan.png" />
        </view>
        <view class="titletext">扫码</view>
      </view> -->
			<!-- <view class="item" @click="handleToPage('/pages/rate/conversion')">
				<view><image src="@/static/icon/rate.png" /></view>
				<text>换汇</text>
			</view> -->
		</view>

		<!-- <view class="scard" v-if="!nowUser.hasPaymentPwd">
      <view class="securitytips">
        <view class="stips">
          <view class="stipstext">
            For the safety of your assets, please set your wallet password in
            time!
          </view>
          <view class="stipsdiret" @click="setpwd"> Set up now > </view>
        </view>
        <view class="slogo">
          <image src="@/static/image/needpwd.png" />
        </view>
      </view>
    </view> -->

		<view class="tcardlist">
			<view class="tlist">
				<view class="tcard" v-for="(tk, index) in stklist" :key="index" @click="jumptoToken(tk.value, tk.id)">
					<view class="tinfo">
						<view class="tlogo">
							<image :src="tk.value.logo" />
							<view class="tnw">
								<!-- {{ tk.value.networkinfo.logo }} -->
								<u-avatar size="40" :src="tk.value.networkinfo.logo" shape="square"></u-avatar>
							</view>
						</view>
						<view class="tcontext">
							<view class="ttext">
								{{
                  tk.value.label.length > 12
                    ? tk.value.label.slice(0, 12) + "..."
                    : tk.value.label
                }}
							</view>
							<view class="sub"> ${{ tk.value.price * tk.value.exrate }} </view>
						</view>
					</view>
					<view class="tbalance">
						<view class="btext">
							<view class="amount">{{
                tk.value.amount > 0
                  ? tk.value.amount.toFixed(2)
                  : tk.value.amount
              }}</view>
							<view class="chainamount" v-if="
                  tk.value.network != 'Lightning' &&
                  !isNaN(tk.value.chainamount) &&
                  tk.value.chainamount > 0
                ">({{ (tk.value.chainamount || 0).toFixed(2) }})</view>
						</view>
						<view class="btips" v-if="
                tk.value.network != 'Lightning' && !isNaN(tk.value.chainamount)
              ">
							${{
                (
                  (tk.value.chainamount || 0) *
                    tk.value.price *
                    tk.value.exrate +
                  tk.value.amount * tk.value.price * tk.value.exrate
                ).toFixed(2)
              }}
						</view>
						<view class="btips" v-else>
							${{
                (tk.value.amount * tk.value.price * tk.value.exrate).toFixed(2)
              }}
						</view>
					</view>
				</view>
			</view>
		</view>

		<u-popup v-model="tshow" :closeable="true" close-icon="close" border-radius="80" mode="bottom">
			<view class="pop">
				<view class="">
					<image src="../../static/image/setpwd.png" mode=""></image>
				</view>
				<view class="settitle"> Setup Password </view>
				<view class="setsub">
					For the safety of your assets, please set your wallet password!
				</view>
				<view class="setnow">
					<button class="setnowbtn" @click="setpwd">Set up now</button>
				</view>
				<view class="notnow" @click="DoNotSet"> Not Now </view>
				<view class="divider"> </view>
				<!-- <view class="copyright"> @Cyclonpixel </view> -->
			</view>
		</u-popup>
		<u-popup v-model="nshow" :closeable="true" close-icon="close" border-radius="80" mode="bottom">
			<view class="spop">
				<view class="ntilte"> Change Network </view>
				<view class="stcardlist">
					<view class="tlist">
						<view class="stcard" v-for="(tk, index) in nwlist" :key="index"
							@click="selectNetWork(tk.chainId)">
							<view class="tinfo">
								<view class="tlogo">
									<image :src="tk.logo" />
									<view class="tnw" v-if="tk.chainId == connectId">
										<u-image width="24px" height="24px" src="@/static/image/connected.png"
											mode=""></u-image>
									</view>
								</view>
								<view class="tcontext">
									<view class="ttext">
										{{ tk.label }}
									</view>
									<view class="nwaddress" v-if="tk.chainId != '0xxoo'">
										{{
                      tk.chainId == "0x00"
                        ? nowUser.username + "@salvo.games"
                        : walletaddress
                    }}
									</view>
								</view>
							</view>
							<view class="tbalance">
								<!-- <view class="">
                  <u-icon name="grid" size="60"></u-icon>
                </view> -->
								<view class="" v-if="tk.chainId != '0xxoo'" @click="copyAddress(tk.chainId)">
									<u-icon name="file-text-fill" size="60"></u-icon>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>
<script>
	import WebApp from "@twa-dev/sdk";
	import {
		bind,
		forEach
	} from "lodash";
	import {
		login,
		bindInviter,
		getAccountList,
		getUserProfile,
		bindAddress,
		bindMovementAddress,
	} from "../../api/user";
	import {
		complete
	} from "../../api/promotions";
	import {
		getNetWorkList,
		getTokenList
	} from "../../api/dictionary";
	import {
		connectWallet,
		disConnectWallet,
		getChainInfo,
		getTokenInfo,
		switchChain,
	} from "@/utils/uxuy.js";
	import dayjs from "dayjs";

	import {
		closeQrScanner,
		initData,
		initQRScanner,
		postEvent,
	} from "@telegram-apps/sdk";
	import {
		connectOkxWallet,
		disConnectOkxWallet,
		connectMovementWallet,
		disConnectMovementWallet,
	} from "@/utils/okx.js";
	import {
		connectBitgetWallet,
		disConnectBitgetWallet
	} from "@/utils/bitget.js";

	export default {
		onShow() {
			this.isConnected = uni.getStorageSync("isConnected") || false;
			this.walletaddress = uni.getStorageSync("address") || "";
			this.connectId = uni.getStorageSync("connectId") || "0xxoo";
			this.nowUser = uni.getStorageSync("user");
			this.getUserInfo();
			uni.setStorageSync("number", "1");
		},
		data() {
			return {
				showDropdown: false,
				isConnected: false,
				walletaddress: "",
				connectId: "0xxoo",
				conicon: "@/static/image/newcon.png",
				walletopen: false,
				walletlist: [{
						name: "UXUY",
						logo: "https://tgbot.salvo.games/static/image/uxuy_logo_iOS.png",
					},
					{
						name: "OKX",
						logo: "https://tgbot.salvo.games/static/image/Frame 114.png",
					},
					{
						name: "MOVEMENT",
						logo: "https://tgbot.salvo.games/static/image/aptos.png",
					},
					{
						name: "BITGET",
						logo: "https://tgbot.salvo.games/static/image/Bitget.jpg",
					},
					{
						name: "SAFE",
						text: "S",
					},
				],
				accounts: [],
				nshow: false,
				seltoken: {},
				selnetwork: "",
				nowUser: {},
				tshow: false,
				showList: [],
				tklist: [],
				nwlist: [],
				stklist: [],
				action: "",
				aclist: [],
				selTokenId: "",
				// showdebug:[]
			};
		},
		//利用computed计算totalamount
		computed: {
			totalamount() {
				let total = 0;
				this.stklist.forEach((tk) => {
					total += tk.value.amount * tk.value.price * tk.value.exrate;
				});
				return total;
			},
		},
		methods: {
			toggleDropdown() {
				this.showDropdown = !this.showDropdown;
			},
			async disWallet() {
				if (uni.getStorageSync("wallet") == "OKX") {
					disConnectOkxWallet()
						.then(async (res) => {
							this.toggleDropdown();
							uni.removeStorageSync("address");
							uni.setStorageSync("chainId", "0xxoo");
							uni.setStorageSync("isConnected", false);
							this.isConnected = false;
							await this.getNetWork();
							this.getMyTokenList();
							uni.showToast({
								title: "Disconnect successfully",
								icon: "success",
							});
						})
						.catch((err) => {
							uni.showToast({
								title: "Disconnect failed",
								icon: "error",
							});
						});
				} else if (uni.getStorageSync("wallet") == "MOVEMENT") {
					disConnectMovementWallet()
						.then(async (res) => {
							this.toggleDropdown();
							uni.removeStorageSync("address");
							uni.setStorageSync("chainId", "0xxoo");
							uni.setStorageSync("isConnected", false);
							this.isConnected = false;
							await this.getNetWork();
							this.getMyTokenList();
							uni.showToast({
								title: "Disconnect successfully",
								icon: "success",
							});
						})
						.catch((err) => {
							uni.showToast({
								title: "Disconnect failed",
								icon: "error",
							});
						});
				} else if (uni.getStorageSync("wallet") == "UXUY") {
					disConnectWallet()
						.then(async (res) => {
							this.isConnected = uni.getStorageSync("isConnected");
							await this.getNetWork();
							this.getMyTokenList();

							uni.showToast({
								title: "Disconnect successfully",
								icon: "success",
							});
						})
						.catch((err) => {
							uni.showToast({
								title: "Disconnect failed",
								icon: "error",
							});
						});
				} else if (uni.getStorageSync("wallet") == "Bitget") {
					try {
						uni.showLoading({
							title: "bitget disconnecting...",
						});
						const timeout = new Promise((_, reject) => {
							setTimeout(() => {
								reject(new Error("Disconnect timed out"));
							}, 30000); // 30 seconds
						});

						const bitgetDis = await Promise.race([
							disConnectBitgetWallet(),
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
						// alert("connectRes:" + JSON.stringify(bitgetsession));
						if (!bitgetDis) {
							throw new Error("bitgetDis not returned");
						} else {
							// this.isConnected = uni.getStorageSync("isConnected");
							this.walletaddress = uni.getStorageSync("address");
							this.isConnected = false;
							this.$forceUpdate();
							await this.getNetWork();
							this.getMyTokenList();
						}
					} catch (error) {
						uni.hideLoading();
					}
				} else if (uni.getStorageSync("wallet") == "Aptos") {
					disconnectMovementWallet()
						.then(async (res) => {
							this.toggleDropdown();
							uni.removeStorageSync("address");
							uni.setStorageSync("chainId", "0xxoo");
							uni.setStorageSync("isConnected", false);
							this.isConnected = false;
							await this.getNetWork();
							this.getMyTokenList();
							uni.showToast({
								title: "Disconnect successfully",
								icon: "success",
							});
						})
						.catch((err) => {
							uni.showToast({
								title: "Disconnect failed",
								icon: "error",
							});
						});
				}
			},
			async initOKX() {
				//测试
				// uni.setStorageSync("wallet", "OKX");
				// this.isConnected = true;
				// uni.setStorageSync("isConnected", true);
				// this.walletaddress = "0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"; // uni.getStorageSync("address");
				// uni.setStorageSync(
				// 	"address",
				// 	"0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"
				// );
				// uni.setStorageSync("chainId", "0x5000");
				// await this.getNetWork();
				// this.getMyTokenList();
				try {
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
					} else {
						this.walletaddress = uni.getStorageSync("address");
						this.isConnected = true;
						this.$forceUpdate();
						await this.getNetWork();
						this.getMyTokenList();
					}

					if (
						session.namespaces &&
						session.namespaces["eip155"] &&
						session.namespaces["eip155"].accounts
					) {
						const fullAddress = session.namespaces["eip155"].accounts[0];
						const editAddress =
							fullAddress.split("eip155:5000:")[1] || fullAddress;
						this.walletaddress = editAddress;

						// 绑定地址
						// const bandres = await bindAddress({
						//   address: editAddress,
						// });
						// if (bandres.status == "success") {
						//   // 同步存储
						//   uni.showToast({
						//     title: "Bind address successfully",
						//     icon: "success",
						//   });
						// }
					} else {
						console.error("Bind address fail");
					}
				} catch (error) {
					uni.hideLoading();
				}
			},

			async initMOVEMENT() {
				//测试
				// uni.setStorageSync("wallet", "MOVEMENT");
				// this.isConnected = true;
				// uni.setStorageSync("isConnected", true);
				// this.walletaddress = "0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"; // uni.getStorageSync("address");
				// uni.setStorageSync(
				// 	"address",
				// 	"0xD499A341f612ae2fa7F4f01DA0D38D8688048E72"
				// );
				// uni.setStorageSync("chainId", "0x5000");
				// await this.getNetWork();
				// this.getMyTokenList();
				try {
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
						//   address: editAddress,
						// });
						// if (bandres.status == "success") {
						//   // 同步存储
						//   uni.showToast({
						//     title: "Bind address successfully",
						//     icon: "success",
						//   });
						// }
					} else {
						console.error("Bind address fail");
					}
				} catch (error) {
					uni.hideLoading();
				}
			},

			async initBitget() {
				//测试
				// uni.setStorageSync("wallet", "Bitget");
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
					uni.showLoading({
						title: "bitget connecting...",
					});
					const timeout = new Promise((_, reject) => {
						setTimeout(() => {
							reject(new Error("Connection timed out"));
						}, 300000); // 30 seconds
					});

					const bitgetsession = await Promise.race([
						connectBitgetWallet(),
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
					// alert("connectRes:" + JSON.stringify(bitgetsession));
					if (!bitgetsession) {
						throw new Error("Session not returned");
					} else {
						this.isConnected = uni.getStorageSync("isConnected");
						this.walletaddress = uni.getStorageSync("address");
						this.$forceUpdate();
						await this.getNetWork();
						this.getMyTokenList();
					}

					// 绑定地址
					// const bandres = await bindAddress({
					//   address: bitgetsession,
					// });
					// if (bandres.status == "success") {
					//   // 同步存储

					//   uni.showToast({
					//     title: "Bind address successfully",
					//     icon: "success",
					//   });
					// }
				} catch (error) {
					uni.hideLoading();
				}
			},
			async setStorageItems(items) {
				for (const [key, value] of Object.entries(items)) {
					uni.setStorageSync(key, value);
				}
			},
			async initUXUY() {
				//测试
				// this.isConnected = true;
				// uni.setStorageSync("isConnected", true);
				// this.walletaddress  = "0x2DD5c414086F9692f943858eCB52068F393a8EDA"; // uni.getStorageSync("address");
				// uni.setStorageSync(
				//   "address",
				//   "0x2DD5c414086F9692f943858eCB52068F393a8EDA"
				// );
				// await this.getNetWork();
				// this.getMyTokenList();
				connectWallet()
					.then(async (res) => {
						if (res) {
							this.isConnected = uni.getStorageSync("isConnected");
							this.walletaddress = uni.getStorageSync("address");
							// this.connectId = uni.getStorageSync("chainId");
							uni.setStorageSync("wallet", "UXUY");
							await this.getNetWork();
							this.getMyTokenList();

							uni.showToast({
								title: "Connect successfully",
								icon: "success",
							});
						} else {
							uni.showToast({
								title: "Connect failed",
								icon: "error",
							});
						}
					})
					.catch((err) => {
						uni.showToast({
							title: "Connect failed",
							icon: "error",
						});
					});
			},
			openWallet() {
				this.walletopen = true;
			},
			async selWallet(index) {
				console.log(index);
				this.walletopen = false;
				if (index == 0) {
					await this.initUXUY();
				} else if (index == 1) {
					await this.initOKX();
				} else if (index == 2) {
					await this.initMOVEMENT();
				} else if (index == 3) {
					await this.initBitget();
				} else {
					uni.showToast({
						title: "coming soon ",
						icon: "error",
					});
				}
			},
			selectNetWork(chainId) {
				this.nshow = false;
				//如果token不等于all,则过滤this.tklis的title等于token的token放入this.stklist
				if (chainId == "0xxoo") {
					this.connectId = "0xxoo";
					// uni.setStorageSync("chainId", "0xxoo");
					this.stklist = this.tklist;
				} else if (chainId == "0x00") {
					this.connectId = "0x00";
					this.stklist = this.tklist.filter((tks) => tks.relevanceId == 2);
				} else {
					this.stklist = this.tklist.filter(
						(tks) => tks.value.chainId == chainId
					);
					switchChain(chainId);
					this.connectId = uni.getStorageSync("chainId");
				}

				if (this.stklist.length == 1) {
					this.seltoken = this.stklist[0].value;
					this.selTokenId = this.stklist[0].id;
				}

				this.getMyTokenList();
			},
			async getNetWork() {
				let that = this;
				this.nwlist = [{
					label: "All NetWorks",
					logo: "https://tgbot.salvo.games/static/image/all.png",
					address: "",
					chainId: "0xxoo",
				}, ];
				const nwRes = await getNetWorkList();
				if (nwRes.status == "success") {
					// if (!that.isConnected) {
					// 	//用find只pushid为2的网络
					// 	const foundNw = nwRes.result.find((nw) => nw.id === 2);
					// 	if (foundNw) {
					// 		this.nwlist.push({
					// 			...foundNw.value,
					// 			fid: foundNw.id,
					// 		});
					// 	}
					// } else {
					// 	forEach(nwRes.result, (nw) => {
					// 		this.nwlist.push({
					// 			...nw.value,
					// 			fid: nw.id,
					// 		});
					// 	});
					// }
					forEach(nwRes.result, (nw) => {
						this.nwlist.push({
							...nw.value,
							fid: nw.id,
						});
					});
				}
			},
			async getMyTokenList() {
				let that = this;
				try {
					//避免重复查询
					if (this.tklist.length == 0) {
						// 查询平台已经配置的 token 列表（全部）
						const tkres = await getTokenList(null, 1, 5);
						that.tklist = tkres.result;
					}
					if (!that.isConnected) {
						that.stklist = that.tklist.filter((tk) => tk.default === true);
					} else {
						if (that.connectId == "0xxoo") {
							//相当于初始化
							that.stklist = that.tklist;
						} else {
							that.stklist = that.tklist.filter(
								(tks) => tks.value.chainId == that.connectId
							);
						}
					}

					// 处理 tklist 并更新 stklist，并检查链上余额
					await this.processTklist();
					await this.getMyAccountList();
				} catch (error) {
					console.error("发生错误:", error);
				}
			},
			async processTklist() {
				let that = this;

				await Promise.all(
					that.stklist.map(async (tk) => {
						const nw = that.nwlist.find((nw) => nw.fid === tk.relevanceId);

						tk.value.networkinfo = nw;
						if (tk.relevanceId !== 2 && !tk.default) {
							if (tk.value.tokenaddress === "") {
								//主token
								const res = await getChainInfo(
									that.walletaddress,
									tk.value.label,
									nw.rpc[0]
								);
								//序列化后再赋值 that.showdebug

								tk.value.chainamount = Number(res.balance);
							} else {
								//合token
								const res = await getTokenInfo(
									tk.value.chainId,
									tk.value.tokenaddress,
									nw.rpc[0]
								);
								tk.value.chainamount = Number(res.balance);
							}
						} else {
							tk.value.chainamount = 0;
						}
					})
				);
				this.$forceUpdate();
			},
			formatNumber(numstr) {
				const num = Number(numstr);
				if (num < 1000) {
					return num.toFixed(3);
				} else if (num < 100000) {
					return (num / 1000).toFixed(2) + "k";
				} else if (num < 100000000) {
					return (num / 1000000).toFixed(2) + "m";
				} else {
					return (num / 1000000000).toFixed(2) + "bm";
				}
			},
			async getMyAccountList() {
				// 查询当前用户的 account 列表
				const ares = await getAccountList(this.nowUser.id);

				let accountlist;

				//展开应用
				postEvent("web_app_expand");
				if (ares.status === "success") {
					accountlist = ares.result;
					this.mergeAccounts(accountlist);
					postEvent("web_app_trigger_haptic_feedback");
				}
			},
			mergeAccounts(accounts) {
				this.stklist.forEach(async (tk) => {

					const matchingAccount = accounts.find(
						(account) =>
						account.type === tk.value.label &&
						account.network === tk.value.network
					);

					if (matchingAccount) {
						tk.value.amount = parseFloat(matchingAccount.balance);
						if (tk.value.chainamount !== undefined) {
							const chainAmount = parseFloat(tk.value.chainamount);
							const balance = parseFloat(matchingAccount.balance);

							if (!isNaN(chainAmount) && !isNaN(balance)) {
								tk.value.amount = balance;
							} else {
								// 处理无效数据的情况
								console.error("Invalid chainamount or balance values");
								tk.value.amount = parseFloat(matchingAccount.balance);
							}
						} else {
							tk.value.amount = parseFloat(matchingAccount.balance);
						}
					} else {
						tk.value.amount = tk.value.amount > 0 ? tk.value.amount : 0;
					}

				});
				console.log("stklist", this.stklist);
			},
			DoNotSet() {
				this.tshow = false;
				switch (this.action) {
					case "jtt":
						uni.navigateTo({
							url: "/pages/index/tokenindex?token=" +
								this.seltoken.label +
								"&network=" +
								this.seltoken.network +
								"&tokenId=" +
								this.selTokenId,
						});
						break;
					case "st":
						//如果没有确定的token则跳转选择token
						if (this.stklist.length == 1) {
							this.seltoken = this.stklist[0].value;
							this.selTokenId = this.stklist[0].id;
							//直接发送
						} else {
							uni.navigateTo({
								url: "/pages/transfer/selectToken?action=send",
							});
						}
						break;
					case "gt":
						//如果没有确定的token则跳转选择token
						if (this.stklist.length == 1) {
							this.seltoken = this.stklist[0].value;
							this.selTokenId = this.stklist[0].id;
							uni.navigateTo({
								url: "/pages/index/Qrcode?token=" +
									this.seltoken.label +
									"&network=" +
									this.seltoken.network,
							});
						} else {
							uni.navigateTo({
								url: "/pages/transfer/selectToken?action=gain",
							});
						}
						break;
					default:
						return;
				}
			},
			copyAddress(chainId) {
				let copyaddress =
					chainId == "0x00" ?
					this.nowUser.username + "@salvo.games" :
					this.walletaddress;
				uni.setClipboardData({
					data: copyaddress,
					success: function() {
						uni.showToast({
							title: "复制成功",
							icon: "none",
						});
					},
				});
			},
			openNetwork() {
				this.nshow = true;
			},
			async getUserInfo() {
				await this.getNetWork();
				this.getMyTokenList();
			},
			setpwd() {
				this.tshow = false;
				uni.navigateTo({
					url: "/pages/setting/password",
				});
			},
			jumpToSend() {
				//判断网络和token是否唯一
				if (this.stklist.length == 1) {
					this.seltoken = this.stklist[0].value;
					this.selTokenId = this.stklist[0].id;
					uni.navigateTo({
						url: "/pages/index/tokenindex?token=" +
							this.seltoken.label +
							"&network=" +
							this.seltoken.network +
							"&tokenId=" +
							this.selTokenId,
					});
				} else {
					uni.navigateTo({
						url: "/pages/transfer/selectToken?action=send",
					});
				}
			},
			jumptoToken(token, id) {
				this.seltoken = token;
				// if (!this.nowUser.hasPaymentPwd) {
				//   this.tshow = true;
				//   this.action = "jtt";
				//   return;
				// }

				uni.navigateTo({
					url: "/pages/index/tokenindex?token=" +
						this.seltoken.label +
						"&network=" +
						this.seltoken.network +
						"&tokenId=" +
						id,
				});
			},
			sendTrade() {
				// if (!this.nowUser.hasPaymentPwd) {
				//   this.tshow = true;
				//   this.action = "st";
				//   return;
				// }
				//如果没有确定的token则跳转选择token
				if (this.stklist.length == 1) {
					this.seltoken = this.stklist[0].value;
					this.selTokenId = this.stklist[0].id;
					uni.navigateTo({
						url: "/pages/index/tokenindex?token=" +
							this.seltoken.label +
							"&network=" +
							this.seltoken.network +
							"&tokenId=" +
							this.selTokenId,
					});
				} else {
					uni.navigateTo({
						url: "/pages/transfer/selectToken?action=send",
					});
				}
			},
			gainTrade() {
				// if (!this.nowUser.hasPaymentPwd) {
				//   this.tshow = true;
				//   this.action = "gt";
				//   return;
				// }
				//如果没有确定的token则跳转选择token
				if (this.stklist.length == 1) {
					this.seltoken = this.stklist[0].value;
					this.selTokenId = this.stklist[0].id;
					uni.navigateTo({
						url: "/pages/index/Qrcode?token=" +
							this.seltoken.label +
							"&network=" +
							this.seltoken.network,
					});
				} else {
					uni.navigateTo({
						url: "/pages/transfer/selectToken?action=gain",
					});
				}
			},
			withDraw() {
				// if (!this.nowUser.hasPaymentPwd) {
				//   this.tshow = true;
				//   this.action = "st";
				//   return;
				// }
				//如果没有确定的token则跳转选择token
				if (this.stklist.length == 1) {
					this.seltoken = this.stklist[0].value;
					this.selTokenId = this.stklist[0].id;
					uni.navigateTo({
						url: "/pages/index/withdraw?token=" +
							this.seltoken.label +
							"&network=" +
							this.seltoken.network +
							"&tokenId=" +
							this.selTokenId+
							"&chainId=" +
							this.seltoken.chainId
					});
				} else {
					uni.navigateTo({
						url: "/pages/transfer/selectToken?action=send",
					});
				}
			},
			countBalance() {
				this.tklist.forEach((assets) => {
					this.totalamount += assets.amount * assets.price;
				});
			},
			groupByDate(ttlist) {
				const groups = {};

				ttlist.forEach((td) => {
					// 将时间戳转换为 Date 对象
					const date = new Date(td.time);

					// 获取日期部分 (年-月-日)
					const dateString = `${date.getFullYear()}-${(date.getMonth() + 1)
          .toString()
          .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

					// 如果这一天还没有出现在分组中，则添加一个新的数组
					if (!groups[dateString]) {
						groups[dateString] = [];
					}

					// 将当前时间戳添加到对应的日期数组中
					groups[dateString].push(td);
				});

				// return groups;
				this.showList = groups;
			},
			async handleToPage(page) {
				uni.navigateTo({
					url: page,
				});
			},
			async OpenScan() {
				const scanner = initQRScanner();
				const promise = openQrScanner({
					text: "Scan some specific QR",
					capture(qr) {
						return qr === "some-specific-qr";
					},
				});
				// isQrScannerOpened() -> true
				const sacnres = await promise;
				alert(1 + sacnres);
				closeQrScanner();
				alert(2 + sacnres);
				// isQrScannerOpened() -> false
			},
		},
	};
</script>
<style lang="scss" scoped>
	.content-wrap {
		padding-top: 20rpx;
		padding-bottom: 40rpx;
	}

	.card-wrap {
		display: flex;
		justify-content: center;

		.card {
			width: 650rpx;
			height: 350rpx;
			//使用static/image/main_wallet_card_0.webp作为背景，并且背景自动缩放
			background: url("../../static/image/main_wallet_card_1.webp");
			background-size: cover;
			// background: linear-gradient(to right, #000333, #2f72ff);
			// background-color: $uni-bg-assist;
			border-radius: 18rpx;
			// box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
			color: #ffffff;
			padding: 40rpx;

			.card-title {
				display: flex;
				justify-content: space-between;

				.right {
					text-align: right;
					position: absolute;
					right: 35px;
				}
			}

			.amount-wrap {
				margin-top: 20rpx;
				float: right;

				.amount {
					font-size: 80rpx;
					margin-top: 100rpx;
					font-weight: 800;

					.unit {
						font-size: 72rpx;
						margin-top: 10rpx;
						margin-left: 20rpx;
					}
				}

				.few {
					// margin-top: 20rpx;
					text-align: right;

					.fewUnit {
						font-size: 36rpx;
						font-weight: 600;
					}

					.fewAmount {
						margin-left: 6rpx;
						font-size: $uni-font-size-lg;
					}
				}
			}

			.buttom {
				font-size: $uni-font-size-sm;
				color: $uni-text-color-placeholder;
			}
		}
	}

	.nav-wrap {
		display: flex;
		height: 220rpx;
		padding: 20rpx 40rpx;
		color: $uni-text-color;
		// margin: 10rpx 0;
		justify-content: space-between;
		font-weight: bold;

		.item {
			// width: 150rpx;
			// height: 150rpx;
			// display: flex;
			// flex-direction: column;
			// justify-content: center;
			// align-items: center;

			width: 45%;
			/* 设置宽度为父元素的30% */
			// padding: 20px;
			/* 内边距 */
			background-color: #f9f9f9;
			/* 背景颜色 */
			border-radius: 10px;
			/* 圆角 */
			box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
			/* 阴影 */
			display: inline-block;
			/* 设置为内联块级元素，方便排列 */
			margin: 10rpx;
			/* 外边距 */
			text-align: center;

			/* 文字居中 */
			image {
				width: 80rpx;
				height: 80rpx;
				padding: 20rpx 20rpx 0rpx 20rpx;
			}

			.titletext {
				font-family: Inter;
				font-weight: 600;
				letter-spacing: 0px;
				text-align: center;

			}
		}
	}

	.scard {
		display: flex;
		justify-content: center;
	}

	.securitytips {
		width: 650rpx;
		height: 200rpx;
		background: url("../../static/image/main_wallet_card_1.webp");
		background-size: cover;
		// background: linear-gradient(to right, #4c9fff, #2f72ff);
		// background-color: $uni-bg-assist;
		border-radius: 18rpx;
		// box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
		color: #ffffff;
		padding: 20rpx;
		display: flex;
		justify-content: space-between;
		font-weight: 800;

		image {
			width: 140rpx;
			height: 150rpx;
		}

		font-family: monospace;
		// margin:14rpx;

		.stips {
			margin: 5px 10px;

			.stipstext {
				font-size: 15px;
				font-weight: 900;
				font-family: sans-serif;
			}

			.stipsdiret {
				font-size: 13px;
				font-weight: 800;
				margin-top: 8px;
				margin-left: 10px;
				color: black;
			}
		}

		.slogo {
			margin-top: 18rpx;
			font-size: 13px;
			color: black;
		}
	}

	.Tradetitle {
		margin-left: 36rpx;
		padding: 20rpx;
		font-size: 28rpx;
		font-weight: 100;
	}

	.list-wrap {
		display: flex;
		justify-content: center;
		height: 44vh;
		margin-bottom: 200rpx;

		.datetext {
			margin-top: 16rpx;
			font-size: 28rpx;
			font-weight: 600;
			color: slategrey;
		}

		.card {
			padding: 20rpx;
			width: 650rpx;
			height: 100%;
			background-color: $uni-bg-color-white;
			border-radius: 18rpx;
			box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

			.receive {
				color: #1aad19;
			}
		}

		.items {
			.item {
				height: 17%;
				display: flex;
				font-size: $uni-font-size-base;
				justify-content: space-between;
				margin: 16rpx 20rpx 10rpx 20rpx;
				color: $uni-text-color;

				.icon-wrap {
					display: flex;
					flex-direction: column;
					align-items: center;

					.uicon {
						width: 40rpx;
						height: 40rpx;
						border-radius: 50%;
						display: flex;
						justify-content: center;
						color: #ffffff;

						&.blue {
							background-color: $uni-bg-assist;
						}

						&.red {
							background-color: $uni-color-error;
						}

						&.orange {
							background-color: $uni-color-warning;
						}
					}

					.u-line {
						color: $uni-text-color-one;
					}
				}

				.left {
					flex: 1;
					margin-left: 20rpx;

					.top {
						// font-weight: 600;
					}

					.time {
						font-size: $uni-font-size-sm;
						color: $uni-text-color-two;
					}
				}

				.right {
					font-weight: 600;
					font-size: 32rpx;
				}
			}
		}
	}

	.pop {
		height: 560px;
		text-align: center;

		image {
			width: 240px;
			height: 240px;
			margin: 70px 24px 0 0;
		}

		.settitle {
			font-size: 24px;
			font-weight: 800;
			font-family: monospace;
		}

		.setsub {
			margin-top: 10px;
			font-size: 18px;
			font-weight: 600;
			/* font-family: monospace; */
			color: darkslategrey;
		}

		.setnow {
			margin: 20px;

			.setnowbtn {
				color: white;
				background-color: #53a6ff;
				font-weight: 800;
				font-family: monospace;
				border-radius: 16px;
			}
		}

		.notnow {
			font-size: 18px;
			font-weight: 800;
			font-family: monospace;
			margin-bottom: 20px;
		}
	}

	.poptitle {
		margin: 20px;
		font-size: 20px;
		font-weight: 900;
		font-family: monospace;
	}

	.popcard {
		padding: 10px;
		font-size: 16px;
		color: #333;
		background-color: #f5f5fa;
		border-radius: 14px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		width: 90%;
		margin: 10px auto;
		display: flex;
		justify-content: space-between;

		.popcontext {
			width: 80%;
			display: flex;
			justify-content: space-evenly;

			.popicon {
				display: inline-block;
				padding: 14px;
				font-size: 20px;
				color: white;
				background-color: #cbe4ff;
				color: #53a6ff;
				border: none;
				border-radius: 50%;
				cursor: pointer;
				transition: background-color 0.3s ease;
			}

			.poptext {
				font-weight: 900;
				font-family: monospace;
				margin: auto;
			}
		}

		.popdiret {
			color: darkgrey;
			font-size: 20px;
			margin: auto 0;
		}
	}

	.divider {
		width: 100%;
		/* 分割线宽度 */
		height: 1px;
		/* 分割线高度 */
		background-color: #ccc;
		/* 灰色背景 */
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

	.tcardlist {
		display: flex;
		justify-content: center;
		margin-bottom: 80rpx;
	}

	.tcard {
		margin: 14rpx 0;
		width: 650rpx;
		height: 170rpx;
		background: white; //linear-gradient(to right, #4c9fff, #f9f9f9);
		// background-color: $uni-bg-assist;
		border-radius: 18rpx;
		// box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
		color: #ffffff;
		padding: 20rpx;
		display: flex;
		justify-content: space-between;
		font-weight: 800;

		image {
			width: 124rpx;
			height: 124rpx;
		}

		.tinfo {
			display: flex;

			.tnw {
				//   background-color: #000333;
				//   border: 2px solid #ccc;
				/* 原先的边框样式 */
				position: relative;
				bottom: 30px;
				right: -40px;
				width: 26px;
				height: 26px;
				border-radius: 12px;
				color: white;
				font-size: 9px;
				// line-height: 24px;
				padding: 6px 0;
				text-align: center;
			}
		}

		.tcontext {
			margin: auto 0px auto 16px;

			.sub {
				margin-top: 6px;
				margin-left: 5px;
				color: lightgray;
			}
		}

		.ttext {
			font-size: 18px;
			font-weight: 800;
			font-family: monospace;
			color: black;
			// margin-top: -2px;
		}

		.tbalance {
			margin: auto 0px;

			.btext {
				display: flex;
				justify-content: right;

				.amount {
					// margin-top: 2px;
					font-size: 18px;
					font-weight: 600;
					font-family: monospace;
					color: black;
				}

				.chainamount {
					text-align: right;
					margin-top: 8px;
					font-size: 12px;
					font-weight: 300;
					font-family: monospace;
					color: red;
				}
			}

			.btips {
				color: grey;
				margin-top: 7px;
				margin-left: 5px;
				font-size: 14px;
				font-weight: 400;
				float: right;
			}
		}

		.tlogo {
			font-size: 13px;
			color: black;
			margin-top: 10rpx;
		}
	}

	.label {
		display: flex;
		width: 85%;
		justify-content: space-between;
		font-size: 32px;
		font-weight: 800;
		font-family: monospace;
		margin: 16px 0 0 16px;
	}

	.stcardlist {
		display: flex;
		justify-content: center;
		margin-top: 16rpx;
		background-color: #f0f0f0;
	}

	.spop {
		height: 560px;

		.ntilte {
			font-size: 22px;
			font-weight: 800;
			font-family: monospace;
			margin: 26px 0 0 26px;
		}
	}

	.stcard {
		margin: 14rpx 0;
		width: 650rpx;
		height: 160rpx;
		background: white;
		// background-color: $uni-bg-assist;
		border-radius: 18rpx;
		// box-shadow: 0 2px 12px 0 rgba(56, 130, 255, 0.6);
		color: dimgrey;
		padding: 20rpx;
		display: flex;
		justify-content: space-between;
		font-weight: 800;

		image {
			width: 120rpx;
			height: 120rpx;
		}

		.tinfo {
			display: flex;

			.tnw {
				// background-color: #000333;
				// border: 2px solid #ccc;
				/* 原先的边框样式 */
				position: relative;
				bottom: 25px;
				right: -45px;
				width: 26px;
				height: 26px;
				border-radius: 12px;
				color: white;
				font-size: 9px;
				// line-height: 24px;
				padding: 6px 0;
				text-align: center;
			}
		}

		.tcontext {
			margin-left: 16px;
			margin-top: 10px;
		}

		.ttext {
			font-size: 18px;
			font-weight: 800;
			font-family: monospace;
			color: black;
		}

		.sub {
			color: gray;
			margin-top: 6px;
			margin-left: 5px;
			font-size: 14px;
			font-weight: 400;
		}

		.tbalance {
			display: flex;
			margin-top: 24px;
			width: 100;

			.btext {
				text-align: right;
				margin-top: 2px;
				font-size: 18px;
				font-weight: 600;
				font-family: monospace;
				color: black;
			}

			.btips {
				color: grey;
				margin-top: 7px;
				margin-left: 5px;
				font-size: 14px;
				font-weight: 400;
			}
		}

		.tlogo {
			font-size: 13px;
			color: black;

			image {
				border-radius: 16px;
			}
		}
	}

	.acbtns {
		display: flex;
	}

	.acbtn {
		background: linear-gradient(to right, lightblue, white);
		color: #3772ff;
		border-radius: 15px;
		font-weight: 400;
		font-size: 12px;
		border: none;
		padding: 10px 0;
		width: 40px;
		height: 16px;
		transition: background 0.3s;
	}

	.hstyle {
		background: linear-gradient(to right, white, lightblue);
		color: #3772ff;
		border-radius: 15px;
		font-weight: 600;
		font-size: 12px;
		border: none;
		padding: 10px 5px;
		width: 40px;
		height: 16px;
		transition: background 0.3s;
	}

	.disbtn {
		background: linear-gradient(to right, rgb(255, 0, 0), rgb(250, 250, 250));
		color: #3d3f43;
		border-radius: 15px;
		font-weight: 600;
		font-size: 12px;
		border: none;
		padding: 10px 5px;
		width: 80px;
		height: 16px;
		transition: background 0.3s;
	}

	.nwaddress {
		color: gray;
		margin: 5px;
		font-size: 13px;
		font-weight: 400;
		width: 160px;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.header-wrap {
		display: flex;
		padding: 10px 20px;
		justify-content: space-between;
	}

	.header-left {
		display: flex;
		font-size: 16px;
		font-weight: 800;
		width: 100px;
		justify-content: space-evenly;

		.hltext {
			margin-top: 5px;
		}

		.hlicon {
			margin-top: 6px;
		}
	}

	.header-right {
		margin-right: 10px;

		image {
			width: 60px;
			height: 30px;
		}
	}

	//下拉框实现
	.dropdown {
		position: absolute;
		top: 50px;
		right: 30px;
		background-color: white; //rgba(255, 255, 255, 0.95);
		border: 1px solid #ccc;
		padding: 10px;
		z-index: 1000;
		margin-top: 5px;
		border-radius: 5px;
	}

	.dropdown-item {
		padding: 3px;
		cursor: pointer;
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 165px;
		font-size: 16px;
		font-weight: 800;
		font-family: monospace;

		.nwname {
			margin-right: 8px;
			// width: 50px;
		}
	}

	.dropdown-item:hover {
		background-color: #f0f0f0;
	}

	/* 过渡动画 */
	.fade-enter-active,
	.fade-leave-active {
		transition: opacity 0.3s, transform 0.3s ease;
	}

	.fade-enter-from,
	.fade-leave-to {
		opacity: 0;
		transform: translateY(-10px);
	}
</style>
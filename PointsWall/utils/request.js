// #ifdef H5
// h5端
import Fly from "flyio/dist/npm/fly";
// #endif

// #ifdef APP-PLUS
// app端
import Fly from "flyio/dist/npm/wx";
// #endif


import store from "../store";
// import {
// 	handleLoginFailure
// } from "./utils.js";
import {
	VUE_APP_API_URL
} from "./config";
import cookie from "@/utils/store/cookie";

//tg环境
import {
	retrieveLaunchParams
} from "@telegram-apps/sdk";

import {
	getUserInfo,
	getUser,
	login
} from "@/api/user.js";
import dayjs from "dayjs";




const fly = new Fly()
fly.config.baseURL = VUE_APP_API_URL

fly.interceptors.response.use(
	response => {
		// console.log(response)
		// 定时刷新access-token
		return response;
	},
	error => {
		if (error.toString() == 'Error: Network Error') {
			console.log('————————')
			console.log('发送请求失败', error)
			console.log('————————')

			return Promise.reject({
				msg: "未登录",
				toLogin: true
			});
		}
		if (error.status == 401) {
			console.log('————————')
			console.log('登录失效 401', error)
			console.log('————————')
			//退出登录
			uni.removeStorageSync('login_status');
			uni.removeStorageSync('userInfo');
			uni.removeStorageSync('user');
			//
			handleLoginFailure();
			return Promise.reject({
				msg: "未登录",
				toLogin: true
			});
		}
		if (error.response.data.status == 5109) {
			uni.showToast({
				title: error.response.data.msg,
				icon: "none",
				duration: 2000
			});
		}
		if (error.response.data.status == 500) {
			uni.showToast({
				title: error.response.data.msg,
				icon: "none",
				duration: 2000
			});
		}
		return Promise.reject(error);
	}
);

const defaultOpt = {
	login: true
};

function baseRequest(options) {

	// 从缓存中获取 token 防止 token 失效后还会继续请求的情况
	const token = cookie.get('login_status');

	// 合并传参过来的 headers
	// 如果接口需要登录，携带 token 去请求

	options.headers = {
		...options.headers
	}

	if (options.login === true) {
		options.headers = {
			...options.headers,
			Authorization: "Bearer " + token
		}
	}

	// 如果需要登录才可访问的接口没有拿到 token 视为登录失效
	if (options.login === true && !token) {
		// 跳转到登录或授权页面
		handleLoginFailure();
		// 提示错误信息
		return Promise.reject({
			msg: "未登录",
			toLogin: true
		});
	}
	// 结构请求需要的参数
	const {
		url,
		params,
		data,
		login,
		...option
	} = options
	uni.showLoading({
		title: 'Loading'
	});

	// 发起请求
	return fly.request(url, params || data, {
			...option
		}).then(res => {

			uni.hideLoading();

			const data = res.data || {};
			console.log('information' + data.status);

			if (res.status !== 200 && res.status !== 201) {

				return Promise.reject({
					msg: "请求失败",
					res,
					data
				});
			}
			if ([401, 403].indexOf(data.status) !== -1) {

				handleLoginFailure();
				return Promise.reject({
					msg: res.data.msg,
					res,
					data,
					toLogin: true
				});
			} else if (data.status = "success") {
				return Promise.resolve(data, res);
			} else {
				uni.showToast({
					title: data.msg,
					icon: "none",
					duration: 2000,
				});
				return Promise.reject({
					msg: res.data.msg,
					res,
					data
				});
			}

		})
		.catch(err => {

			uni.hideLoading();


			if (err.toLogin) {
				handleLoginFailure()
			}
			if (err.status == 500) {
				uni.showToast({
					title: err.response.data.error || "请求失败",
					icon: "error",
					duration: 2000
				});
			}

			return Promise.reject(err);
		});
}

async function handleLoginFailure() {
	//无需跳转，静默登陆
	// return
	const {
		initDataRaw,
		initData
	} = retrieveLaunchParams();
	console.log(initDataRaw);
	console.log(initData);

	//调用注册接口注册然后调用登陆接口返回最新用户信息
	const res = await login({
		openid: initData.user.id.toString(),
		//如果有有username则使用username没有则使用fistname+lastname
		username: initData.user.username ?
			initData.user.username : initData.user.firstName + initData.user.lastName,
		nickname: initData.user.firstName + initData.user.lastName,
		//   password: "123456",
		//   email: initData.user.email,
		//   phone: initData.user.phone,
		//   country: "CN",
		//   //如果用户有头像则使用头像否则使用默认头像
		//   avatar: initData.user.avatar?initData.user.avatar:"https://static.zscmct.com/avatar
	});
	uni.setStorageSync("number", "1");
	store.commit(
		"login",
		res.result.access_token,
		dayjs(res.result.expires_in)
	);

	uni.setStorageSync("user", res.result.user);


	//登陆后重试
	location.reload();

}

/**
 * http 请求基础类
 * 参考文档 https://www.kancloud.cn/yunye/axios/234845
 *
 */
const request = ["post", "put", "patch"].reduce((request, method) => {
	/**
	 *
	 * @param url string 接口地址
	 * @param data object get参数
	 * @param options object axios 配置项
	 * @returns {AxiosPromise}
	 */
	request[method] = (url, data = {}, options = {}) => {

		return baseRequest(
			Object.assign({
				url,
				data,
				method
			}, defaultOpt, options)
		);
	};
	return request;
}, {});

["get", "delete", "head"].forEach(method => {
	/**
	 *
	 * @param url string 接口地址
	 * @param params object get参数
	 * @param options object axios 配置项
	 * @returns {AxiosPromise}
	 */
	request[method] = (url, params = {}, options = {}) => {
		return baseRequest(
			Object.assign({
				url,
				params,
				method
			}, defaultOpt, options)
		);
	};
});



export default request;
import request from "@/utils/request";


/**
 * 用户登录
 * @param data object 用户账号密码
 */
export function login(data) {
	return request.post("/auth/login/user", data, {
		login: false
	});
}

/**
 * 用户手机号登录
 * @param data object 用户手机号 也只能
 */
export function loginMobile(data) {
	return request.post("/login/mobile", data, {
		login: false
	});
}
/**
 * 修改密码
 * @param data object 用户手机号 验证码 密码
 */
export function update(data) {
	return request.post("/app/retrieve", data, {
		login: false
	});
}
/**
 * 用户发送验证码
 * @param data object 用户手机号
 */
export function registerVerify(data) {
	return request.post("/app/verify", data, {
		login: false
	});
}

/**
 * 用户手机号注册
 * @param data object 用户手机号 验证码 密码
 */
export function register(data) {
	return request.post("/app/register", data, {
		login: false
	});
}

/**
 * 用户手机号修改密码
 * @param data object 用户手机号 验证码 密码
 */
export function registerReset(data) {
	return request.post("/register/reset", data, {
		login: false
	});
}

/*
 * receive地址
 * */
export function getLnurls() {
	return request.get("/lnurl/urllist", null, {
		login: true
	});
}

/*
 * 用户信息
 * */
export function getUserInfo() {

	return request.get("/app/getInfo", {
		login: true
	});
}

/**
 * 闪电支付
 */

export function payLnUrl(data) {
	return request.post("/trade/payRequest", data, {
		login: true
	});
}

/**
 * 解析发票
 */
export function parseLnUrl(data) {
	return request.post("/trade/parseRequest", data, {
		login: true
	});
}

/**
 * 获取票据
 */
export function getInvoice(data) {
	return request.post("/lnurl/getInvoice", data, {
		login: true
	});
}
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
 * 设置支付密码
 * @param {Object} data
 * 
 * 
 */
export function setPayPwd(data) {
	return request.post("/cyclonpixel/user/paymentPwd", data, {
		login: true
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
 * 个人中心
 * */
export function getUser() {
	return request.get("/user");
}

/*
 * 用户信息
 * */
export function getUserInfo() {

	return request.get("/cyclonpixel/user/userinfo");
}

/*
 * 具体账户信息
 * */
export function getAccount(token, network) {
	return request.get("/account/detail?token=" + token + "&network=" + network, {
		login: true
	});
}

/*
 * 具体账户信息
 * */
export function getAccountInfo(aid) {
	return request.get("/account/info?accountId=" + aid, {
		login: true
	});
}


/*
 * 用户账户列表
 * */
export function getAccountList(userId) {
	return request.get("/account/all?userId=" + userId + "&isActive=true");
}

/**
 * 绑定邀请人
 */
export function bindInviter(data) {
	return request.post("/user/bindInviter", data, {
		login: true
	});
}

/**
 * 获取userProfile
 */
export function getUserProfile() {
	return request.get("/salvo/account/profile", null, {
		login: true
	})
}

/**
 * 绑定okx地址
 */
export function bindAddress(data) {
	return request.post("/salvo/account/bandokxaddress", data, {
		login: true
	});
}

/**
 * 绑定movement地址
 */
export function bindMovementAddress(data) {
	return request.post("/salvo/account/bandaptosaddress", data, {
		login: true
	});
}
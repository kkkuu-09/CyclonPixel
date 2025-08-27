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

/*
 * 交易detail
 * */
export function getTradeDetail(tradeId) {
	return request.get("trade/detail/", {
		tradeId
	});
}

/*
 * 我的交易列表
 * */
export function getMyTradeList(pageLoad) {
	return request.post("/trade/my", pageLoad, {
		login: true
	});
}

//发送待接收的交易
export function sendPendingTrade(data) {
	return request.post("/trade/pdtransfer", data, {
		login: true
	});
}

//确认交易
export function confirmTrade(data) {

	return request.post("/trade/confirm", data, {
		login: true
	});
}

//创建交易记录
export function createTrade(data) {
	return request.post("/trade", data, {
		login: true
	});
}

//内外部交易
export function transferTrade(data) {
	return request.post("/trade/transfer", data, {
		login: true
	});
}
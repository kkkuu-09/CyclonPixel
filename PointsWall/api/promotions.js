import request from "@/utils/request";


/**
 * 用户完成任务
 * @param data object 用户ID，任务id
 */
export function complete(data) {
	return request.post("/promotion/complete", data, {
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
 * 我可以做的任务
 * */
export function getMyPromotionsList() {
	return request.get("/promotion/available", {
		login: true
	});
}

/**
 * 接取任务
 * @param data object 任务id
 */
export function takeTask(data) {
	return request.post("/promotion/take", data, {
		login: true
	});
}


/*
 * 获取任务完成列表
 * */

export function getPromotionComplete(promotionId) {
	return request.get("/promotion/promotionComplete", {
		promotionId
	})
}

/*
 * 任务detail
 * */
export function getPromotionDetail(promotionId) {
	return request.get("promotion/detail", {
		promotionId
	});
}


/*
 * 我可以做的任务
 * */
export function getMyShowPromotionsList() {
	return request.get("/promotion/showavailable", {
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

//计算用户总的佣金
export function getUserTotalCommission() {
	return request.get("/cyclonpixel/promotion/total", {
		login: true
	});
}

//签到recordOkxMantleSign
export function signInToSalvo(signdata) {
	return request.post("/promotion/sign", signdata, {
		login: true
	});
}

//签到recordOkxMovementSign
export function signInMovementToSalvo(signdata) {
	return request.post("/promotion/signmovement", signdata, {
		login: true
	});
}


//查询签到记录
export function signHistory(signquery) {
	return request.get("/signin", signquery, {
		login: true
	});
}

//签到
export function signIn(signdata) {
	return request.post("/signin", signdata, {
		login: true
	});
}

//补签
export function reSignIn(resigndata) {
	return request.post("/signin/resignin", resigndata, {
		login: true
	});
}

export function getMyCompleteLog(data){
	return request.get("/promotion/mylog", data, {
		login: true
	});
}
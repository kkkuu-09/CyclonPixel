import request from "@/utils/request";


/**
 * 发起提现申请
 * @param {Object} payload
 */
export function createWithdraw(payload) {
	return request.post("/withdraw", payload, {
		login: true
	})
}


/**
 * 分页查询我的提现列表
 * @param {number} pageSize
 * @param {number} pageNum
 * 
 */
export function getMyWithdrawList(pageSize, pageNum) {
	return request.post("/withdraw/my", {
		pageSize,
		pageNum
	}, {
		login: true
	})
}


/**
 * 根据id获取提现详情
 * */
export function getWithdrawDetail(wdId) {
	return request.get("/dictionary/" + wdId, null, {
		login: true
	});
}
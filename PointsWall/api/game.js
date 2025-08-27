import request from "@/utils/request";


/**
 * 获取游戏列表
 * 
 */
export function getGameList(data) {
	return request.get("/Label/groupSearchGameByLabel", data, {
		login: false
	});
}



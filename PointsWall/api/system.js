import request from "@/utils/request";


/**
 * 获取网络字典表
 * 
 */
export function getSystemList(data) {
	return request.get("/system/all", data, {
		login: false
	});
}

/**
 * 查询升级需要经验值
 */
export function getNextLevel(data) {
	return request.get("/system/nextLevel", data, {
		login: true
	});
}


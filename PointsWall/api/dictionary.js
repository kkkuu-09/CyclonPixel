import request from "@/utils/request";


/**
 * 获取网络字典表
 * 
 */
export function getNetWorkList() {
	return request.post("/dictionary/all", {
		key: "CHAIN"
	}, {
		login: false
	});
}



/*
 * 获取token字典表（根据network)
 * */
export function getTokenList(networkId, pageNum, pageSize) {
	if (!networkId) {
		return request.post("/dictionary/all", {
			key: "TOKEN",
			pageNum,
			pageSize
		}, {
			login: false
		});
	} else {
		return request.post("/dictionary/all", {
			key: "TOKEN",
			relevanceId: networkId,
			pageNum,
			pageSize
		}, {
			login: false
		});
	}
}

/**
 * 获取token字典表（根据network)
 * */
export function getToken(dictionaryId) {
	return request.get("/dictionary/" + dictionaryId, null, {
		login: false
	});
}

/**
 * 获取token字典表（根据network)
 * */
export function getDefalutDictionary(key) {
	return request.post("/dictionary/all", {
		key,
		default: true,
		pageNum: 1,
		pageSize: 1
	}, {
		login: false
	});
}

/**
 * 根据id获取字典表
 * */
export function getDictionary(dictionaryId) {
	return request.get("/dictionary/" + dictionaryId, null, {
		login: false
	});
}
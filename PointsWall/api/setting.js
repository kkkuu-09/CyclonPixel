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
 * receive地址
 * */
export function getLnurls() {
	return request.get("/lnurl/urllist", null, {
		login: true
	});
}
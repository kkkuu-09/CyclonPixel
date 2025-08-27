import {
	OmniConnect,
	PreventType
} from "@bitget-wallet/omni-connect";

let connector; // 定义全局变量

async function init() {
	connector = new OmniConnect({
		metadata: {
			name: "Cyclonpixel",
			iconUrl: "https://tgbot.salvo.games/static/image/Frame 112.png",
			url: "https://tgbot.salvo.games",
			privacyPolicyUrl: "", // optional
			termsOfUseUrl: "", // optional
		},
		namespace: {
			eip155: {
				chains: ["1", "56"],
			},
		},
	});
}

init();

const SIGN_DATA_ERROR_CODES = {
	UNKNOWN_ERROR: 0,
	BAD_REQUEST_ERROR: 1,
	UNKNOWN_APP_ERROR: 100,
	USER_REJECTS_ERROR: 300,
	METHOD_NOT_SUPPORTED: 400
};

function handleWalletStatus(walletInfo) {
	const {
		id,
		namespaceKey,
		event,
		connected,
		result
	} = walletInfo;
	switch (event) {
		case "connect":
			if (connected) {
				// alert("Connected" + JSON.stringify(result));
				try {
					uni.setStorageSync("address", result.address);
					uni.setStorageSync("wallet", "Bitget");
					uni.setStorageSync("isConnected", true);
				} catch (e) {
					console.error("Error setting storage:", e);
				}
				return result;
			}
			break;
		case "disconnect":
			if (!connected) {
				// alert("Disconnected" + JSON.stringify(result))
				try {
					uni.removeStorageSync('address');
					uni.removeStorageSync('chainId');
					uni.removeStorageSync('wallet');
					uni.setStorageSync("isConnected", false);
				} catch (e) {
					console.error("Error removing storage:", e);
				}
				return result;
			}
			break;
		case "signMessage":
			return result;
		case "signTransaction":
			return result;
		case "sendTransaction":
			return result;
		default:
			break;
	}
}

async function listenToStatusChanges(callback, errorCallback) {
	return new Promise((resolve, reject) => {
		let resolved = false;
		connector.onStatusChange((walletInfo) => {
			try {
				const result = callback(walletInfo);
				if (!resolved) {
					resolved = true;
					resolve(result);
				}
			} catch (err) {
				if (!resolved) {
					resolved = true;
					reject(err);
				}
			}
		}, (err) => {
			const {
				code,
				message
			} = err;
			console.error(`error stream: code: ${code}, message: ${message}`);
			if (errorCallback) {
				errorCallback(err);
			}
			if (!resolved) {
				resolved = true;
				reject(err);
			}
		});
	});
}

export async function connectBitgetWallet() {
	try {
		const res = await connector.connect();
		debugger
		const statusRes = await listenToStatusChanges((walletInfo) => {
			debugger
			const {
				event,
				connected,
				result
			} = walletInfo;
			// alert(JSON.stringify(walletInfo));
			// alert("event: " + event + " connected: " + connected + " result: " + result)
			if (event === "connect" && connected) {
				try {
					uni.setStorageSync("address", result.address);
					uni.setStorageSync("wallet", "Bitget");
					uni.setStorageSync("isConnected", true);
				} catch (e) {
					console.error("Error setting storage:", e);
				}
				return result;
			}
			return handleWalletStatus(walletInfo);
		});

		console.log("connect success", JSON.stringify(statusRes));
		return statusRes;
	} catch (error) {
		console.error(error);
		throw error;
	}
}

export async function disConnectBitgetWallet() {
	try {
		const res = await connector.disconnect();
		const statusRes = await listenToStatusChanges((walletInfo) => {
			const {
				event,
				connected,
				result
			} = walletInfo;
			alert(JSON.stringify(walletInfo));
			alert("event: " + event + " disconnected: " + connected + " result: " + result)
			if (event === "disconnect" && !connected) {
				try {
					uni.removeStorageSync('address');
					uni.removeStorageSync('chainId');
					uni.removeStorageSync('wallet');
					uni.setStorageSync("isConnected", false);
				} catch (e) {
					uni.showToast({
						title: "Error: " + e,
						icon: "none"
					});
				}

				return result;
			}
			return handleWalletStatus(walletInfo);
		});
		console.log("disconnect success", JSON.stringify(statusRes));
		return statusRes;
	} catch (error) {
		console.error(error);
		throw error;
	}
}

export async function sign(predata) {
	const address = uni.getStorageSync('address');

	try {
		await connector.signMessage({
			method: "eth_sign",
			params: [address, predata],
		});

		const statusRes = await listenToStatusChanges((walletInfo) => {
			const {
				event,
				result
			} = walletInfo;
			if (event === "signMessage") {
				return result;
			}
			return handleWalletStatus(walletInfo);
		});

		return statusRes;
	} catch (error) {
		console.error(error);
		throw error;
	}
}

export async function sendTransaction(tdata) {
	try {
		await connector.signTransaction({
			method: "eth_signTransaction",
			params: [tdata],
		});

		const statusRes = await listenToStatusChanges((walletInfo) => {
			const {
				event,
				result
			} = walletInfo;
			if (event === "sendTransaction") {
				return result;
			}
			return handleWalletStatus(walletInfo);
		});

		return statusRes;
	} catch (error) {
		console.error(error);
		throw error;
	}
}
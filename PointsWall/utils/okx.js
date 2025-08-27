import {
	OKXUniversalProvider
} from "@okxconnect/universal-provider";
import {
	OkxConnectError
} from "okxconnect";
import {
	OKXUniversalConnectUI
} from "@okxconnect/ui/lib";
import {
	OKXAptosProvider
} from "@okxconnect/aptos-provider";
import {
	Account,
	Aptos,
	AptosConfig,
	Network,
} from "@aptos-labs/ts-sdk";
let okxAptosProvider;
let universalUi; // 定义全局变量
async function init() {
	universalUi = await OKXUniversalConnectUI.init({
		dappMetaData: {
			name: "Cyclonpixel",
			icon: "https://tgbot.salvo.games/static/image/Frame 112.png",
		},
		actionsConfiguration: {
			returnStrategy: 'tg://resolve',
			modals: "all",
			tmaReturnUrl: 'back'
		},
		language: "en_US",
		uiPreferences: {
			theme: "SYSTEM"
		},
		restoreConnection: true
	})
}

init()

const rpcUrl = process.env.RPC_URL || "https://rpc.mantle.xyz";

export async function connectOkxWallet() {
	try {
		const session = await universalUi.openModal({
			namespaces: {
				eip155: {
					chains: ["eip155:5000"],
					rpcMap: {
						1: rpcUrl,
					},
					defaultChain: "5000",
				},
			},
			optionalNamespaces: {
				// eip155: {
				// 	chains: ["eip155:5000"],
				// },
			},
			sessionConfig: {
				redirect: "tg://resolve",
			},
		})
		if (session) {
			const fullAddress = session.namespaces["eip155"].accounts[0];
			const editAddress =
				fullAddress.split("eip155:5000:")[1] || fullAddress;
			//成功处理
			uni.setStorageSync("address", editAddress);
			// uni.setStorageSync("chainId", "0x5000");
			uni.setStorageSync("wallet", "OKX");
			uni.setStorageSync("isConnected", true);

		}
		return session
	} catch (error) {
		debugger
		if (error instanceof OkxConnectError) {
			if (error.code === OKX_CONNECT_ERROR_CODES.USER_REJECTS_ERROR) {
				alert("User reject");
			} else if (
				error.code === OKX_CONNECT_ERROR_CODES.ALREADY_CONNECTED_ERROR
			) {
				disConnectOkxWallet()
				alert("Already connected");
			} else {
				alert("Unknown error happened");
			}
		} else if (error.message === "Session not returned") {
			alert("Session not returned");
		} else {
			alert(
				JSON.stringify(error) == "{}" ?
				"Unsupport,reload and try again" :
				JSON.stringify(error).substring(0, 40)
			);
		}
	}


}

export async function disConnectOkxWallet() {
	try {
		uni.removeStorageSync('address');
		uni.removeStorageSync('chainId');
		uni.removeStorageSync('wallet');
		uni.setStorageSync("isConnected", false);
		const disRes = await universalUi.disconnect();
		return disRes
	} catch (e) {
		debugger
		alert(e)
	}


}

export async function sign(predata) {
	let chain = 'eip155:5000'
	let data = {}
	data = {
		"method": "personal_sign",
		"params": [
			predata,
			uni.getStorageSync("address") || ""
		]
	}
	let personalSignResult = await universalUi.request(data, chain, 'all')

	return personalSignResult

}

export async function sendTransaction(tdata) {
	let chain = 'eip155:5000'
	let data = {}

	try {
		// 在chain链上执行 sendTransaction,
		data = {
			"method": "eth_sendTransaction",
			"params": [tdata]
		}
		// alert(JSON.stringify(data))
		let personalSendResult = await universalUi.request(data, chain, 'all')
		return personalSendResult
	} catch (err) {
		//如果err信息包含Connect wallet to your wallet，则提示用户未连接钱包
		if (err.toString().includes("Connect wallet to")) {
			await disConnectOkxWallet()
			alert("Reconnect wallet and Try again!")
			connectOkxWallet()
		} else if (err.toString().includes("undefined")) {
			alert("Back to home page and reconnect okx wallet to Try again!")
		} else {
			alert(err + "Try again!")
		}
	}
}

export async function connectMovementWallet() {
	try {
		const session = await universalUi.openModal({
			namespaces: {
				aptos: {
					chains: [
						// "aptos:mainnet", // aptos mainnet
						"movement:testnet", // movement testnet
					],
				}
			},
			sessionConfig: {
				redirect: "tg://resolve",
			},
		})
		if (session) {
			const fullAddress = session.namespaces["aptos"].accounts[0];
			const editAddress =
				fullAddress.split("aptos:70000060:")[1] || fullAddress;
			//成功处理
			// alert("Connected Address:" + editAddress)
			uni.setStorageSync("address", editAddress);
			// uni.setStorageSync("chainId", "0x5000");
			uni.setStorageSync("wallet", "MOVEMENT");
			uni.setStorageSync("isConnected", true);
			okxAptosProvider = new OKXAptosProvider(universalUi)
		}
		return session
	} catch (error) {
		debugger
		if (error instanceof OkxConnectError) {
			if (error.code === OKX_CONNECT_ERROR_CODES.USER_REJECTS_ERROR) {
				alert("User reject");
			} else if (
				error.code === OKX_CONNECT_ERROR_CODES.ALREADY_CONNECTED_ERROR
			) {
				disConnectMovementWallet()
				alert("Already connected");
			} else {
				alert("Unknown error happened");
			}
		} else if (error.message === "Session not returned") {
			alert("Session not returned");
		} else {
			alert(JSON.stringify(error))
			disConnectMovementWallet()
			// alert(
			// 	JSON.stringify(error) == "{}" ?
			// 	"Unsupport,reload and try again" :
			// 	JSON.stringify(error).substring(0, 40)
			// );
		}
	}


}

export async function disConnectMovementWallet() {
	try {
		uni.removeStorageSync('address');
		uni.removeStorageSync('chainId');
		uni.removeStorageSync('wallet');
		uni.setStorageSync("isConnected", false);
		const disRes = await universalUi.disconnect();
		return disRes
	} catch (e) {
		debugger
		alert(e)
	}


}

export async function signMovement(predata) {
	let chain = 'movement:testnet'

	//签名消息
	let data = {
		address: true,
		application: true,
		chainId: true,
		message: predata,
		nonce: "salvo"
	}


	let personalSignResult = await okxAptosProvider.signMessage(data, "aptos:mainnet")

	return personalSignResult

}

export async function sendMovementTransaction(receiver, amount) {
	uni.showLoading({
		title: "making transation ...",
	});
	//签名交易并上链
	const config = new AptosConfig({
		network: Network.DEVNET
	});
	const aptos = new Aptos(config);

	try {

		// 0. Setup the client and test accounts
		const sender = uni.getStorageSync('address')
		await aptos.fundAccount({
			accountAddress: sender,
			amount: 100000000,
		});
		// 1. Build the transaction to preview the impact of it
		const transaction = await aptos.transaction.build.simple({
			sender: sender,
			data: {
				// All transactions on Aptos are implemented via smart contracts.
				function: "0x1::aptos_account::transfer",
				functionArguments: [receiver, amount],
			},
		});
		//同时支持下方数据格式的交易
		// let transaction = {
		// 	"arguments": ["100000", ["0", "0", "10533"],
		// 		["10", "5", "5"],
		// 		["false", "false", "true"]
		// 	],
		// 	"function": "0x80273859084bc47f92a6c2d3e9257ebb2349668a1b0fb3db1d759a04c7628855::router::swap_exact_coin_for_coin_x3",
		// 	"type": "entry_function_payload",
		// 	"type_arguments": ["0x1::aptos_coin::AptosCoin", "0x73eb84966be67e4697fc5ae75173ca6c35089e802650f75422ab49a8729704ec::coin::DooDoo", "0x53a30a6e5936c0a4c5140daed34de39d17ca7fcae08f947c02e979cef98a3719::coin::LSD", "0xf22bede237a07e121b56d91a491eb7bcdfd1f5907926a9e58338f964a01b17fa::asset::USDC", "0x80273859084bc47f92a6c2d3e9257ebb2349668a1b0fb3db1d759a04c7628855::router::CurveV1", "0x0163df34fccbf003ce219d3f1d9e70d140b60622cb9dd47599c25fb2f797ba6e::curves::Uncorrelated", "0x0163df34fccbf003ce219d3f1d9e70d140b60622cb9dd47599c25fb2f797ba6e::curves::Uncorrelated", "0x54cb0bb2c18564b86e34539b9f89cfe1186e39d89fce54e1cd007b8e61673a85::bin_steps::X80", "0x80273859084bc47f92a6c2d3e9257ebb2349668a1b0fb3db1d759a04c7628855::router::BinStepV0V05", "0x80273859084bc47f92a6c2d3e9257ebb2349668a1b0fb3db1d759a04c7628855::router::BinStepV0V05"]
		// }
		alert("TRANSATION:" + transaction)
		uni.hideLoading();
		let personalSendResult = await okxAptosProvider.signAndSubmitTransaction(transaction, "movement:testnet")
		alert("Send transaction success!" + JSON.stringify(personalSendResult))
		return personalSendResult
	} catch (err) {
		uni.hideLoading();
		//如果err信息包含Connect wallet to your wallet，则提示用户未连接钱包
		if (err.toString().includes("Connect wallet to")) {
			await disConnectMovementWallet()
			alert("Reconnect wallet and Try again!")
			connectMovementWallet()
		} else if (err.toString().includes("undefined")) {
			await disConnectMovementWallet()
			alert("Back to home page and reconnect movement wallet to Try again!")
		} else {
			alert(err + "Try again!")
		}
	}
}
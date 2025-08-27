import {
	WalletTgSdk
} from '@uxuycom/web3-tg-sdk'
import {
	ethers
} from 'ethers'

import {
	approveABI,
	CHAINS,
	erc20Abi
} from './uxuyconfig.js'

const KEY_STORE = {
	Cache_BSC: "Cache_BSC",
}
const DEFAULT_CHAIN_ID = '0x1' // ETH


const {
	ethereum
} = new WalletTgSdk({
	metaData: {
		name: "Cyclonpixel",
		icon: "https://tgbot.salvo.games/static/image/Frame 112.png",
	},
});


export async function getChainInfo(address, symbol, tokenrpc) {
	//通过symbol获取rpc
	const sel = CHAINS.find(chain => String(chain.chainSymbol) === symbol)
	const rpc = tokenrpc || sel.chainRPCs[0]
	const provider = new ethers.JsonRpcProvider(rpc)
	try {
		const [fee, balance] = await Promise.all([
			provider.getFeeData(),
			//如果address为空，返回0
			address ? provider.getBalance(address) : Promise.resolve(0),


		])
		const decimals = 18
		const formatebalance = ethers.formatUnits(balance, decimals)
		provider.destroy()
		const result = {
			name,
			symbol,
			decimals,
			...fee,
			balance: parseFloat(formatebalance) //: parseFloat(ethers.formatUnits(balance, decimals))
		}
		return result
	} catch (error) {
		provider.destroy()
		throw error
	}
}

export async function getTokenInfo(networkId, contract, tokenrpc) {
	//通过symbol获取rpc
	const sel = CHAINS.find(chain => String(chain.chainId) === networkId)
	const rpc = tokenrpc || sel.chainRPCs[0]
	const provider = new ethers.JsonRpcProvider(rpc)
	const address = ethereum.selectedAddress || uni.getStorageSync("address")

	try {
		const tokenContract = new ethers.Contract(contract, erc20Abi, provider);
		const [name, symbol, totalSupply, decimals, balance] = await Promise.all([
			tokenContract.name?.()?.catch(_ => ""),
			tokenContract.symbol(),
			tokenContract.totalSupply(),
			tokenContract.decimals(),
			address ? tokenContract.balanceOf(address) : Promise.resolve(
				0)

		])


		provider.destroy()
		return {
			name,
			symbol,
			totalSupply,
			decimals,
			balance: ethers.formatUnits(balance, decimals)
		}

	} catch (error) {
		provider.destroy()
		throw error
	}
}

const defaultChainConfig = CHAINS.find(chain => String(chain.chainId) === DEFAULT_CHAIN_ID)


export function initEventListener() {}



// get chainId, address
export function initUxuy() {
	window?.Telegram?.WebApp?.expand?.()

	// const accounts = await ethereum.request({
	// 	method: 'eth_accounts',
	// 	params: []
	// })
	// const chainId = await ethereum.request({
	// 	method: 'eth_chainId',
	// 	params: []
	// })
	// const isConnected = accounts[0]

	// uni.setStorageSync("address", accounts[0]);
	// uni.setStorageSync("chainId", chainId);
	// isConnected && switchChain(DEFAULT_CHAIN_ID)

	initEventListener()

}


// Get App Info Event
export const getAppInfo = () => {
	const appInfo = ethereum?.getAppInfo?.()
	setState({
		...state,
		appInfo
	});
	showNotification("App info retrieved successfully");
};

// Connect Wallet Event

export async function connectWallet() {
	try {
		// 请求账户
		const list = await ethereum.request({
			method: 'eth_requestAccounts',
			params: []
		});

		// 获取账户
		const accounts = await getAccounts();
		if (!accounts || accounts.length === 0) {
			throw new Error('No accounts found');
		}

		// 获取链ID
		const chainId = await getChainId();
		if (!chainId) {
			throw new Error('Failed to get chain ID');
		}

		// 存储账户信息
		uni.setStorageSync("address", accounts[0]);
		uni.setStorageSync("chainId", chainId);
		uni.setStorageSync("isConnected", true);

		let notificationMessage = 'Wallet connected successfully';
		if (DEFAULT_CHAIN_ID !== chainId) {
			try {
				await switchChain(DEFAULT_CHAIN_ID);
			} catch (switchError) {
				notificationMessage += '\nSwitching chain failed: ' + switchError.message;
			}
		}

		showNotification(notificationMessage, true);

		return true;
	} catch (error) {
		console.error('Connection failed:', error);
		showNotification('Failed to connect wallet: ' + error.message, false);
		return false;
	}
}

async function getAccounts() {
	try {
		const accounts = await ethereum.request({
			method: 'eth_accounts',
			params: []
		});
		return accounts;
	} catch (error) {
		console.error('Failed to get accounts:', error);
		throw error;
	}
}

async function getChainId() {
	try {
		const chainId = await ethereum.request({
			method: 'eth_chainId',
			params: []
		});
		return chainId;
	} catch (error) {
		console.error('Failed to get chain ID:', error);
		throw error;
	}
}

export async function disConnectWallet() {
	try {
		ethereum?.disconnect && ethereum?.disconnect?.();
		//清空缓存
		uni.removeStorageSync('address');
		// uni.removeStorageSync('chainId');
		uni.setStorageSync("chainId", "0xxoo");
		uni.setStorageSync("isConnected", false);
		showNotification("Disconnect successfully");
		return true
	} catch (error) {
		console.error("Disconnect failed:", error);
		showNotification("Failed to Disconnect chain", false);
		return false
	}

}

// Switch chian Event
export const switchChain = async (chainId) => {
	try {
		uni.setStorageSync("chainId", chainId);
		await ethereum.request({
			method: 'wallet_switchEthereumChain',
			params: [{
				chainId: chainId
			}],
		});

		showNotification("Chain switched successfully");
	} catch (error) {
		console.error("Chain switch failed:", error);
		showNotification("Failed to switch chain", false);
	}
};

// Sign Message Event
export const signMessage = async (signMessageContext) => {
	const signMessage = ethers.isHexString(signMessageContext) ? signMessageContext : ethers.hexlify(ethers
		.toUtf8Bytes(signMessageContext))

	try {
		let address = uni.getStorageSync('address');
		const result = await ethereum.request({
			method: 'personal_sign',
			params: [signMessage, address],
		})
		showNotification('Message signed successfully')

		return result
	} catch (error) {
		console.error('Message signing failed:', error)
		showNotification('Failed to sign message', false)
	}
}

export function verifySignMessage(signMessageContext, signature) {


	const recoveredAddress = ethers.verifyMessage(signMessageContext, state.signature);

	return recoveredAddress
}

// Sign Message v4 Event
export const signMessage_v4 = async (signV4Value) => {
	const message = signV4Value

	try {
		const result = await ethereum.request({
			method: 'eth_signTypedData_v4',
			params: [message],
		})
		showNotification('Message signed successfully')

		return result
	} catch (error) {
		console.error('Message signing failed:', error)
		showNotification('Failed to sign message', false)
	}
}

// Send Transaction Event
export const sendTransaction = async (amount, to) => {
	let address = uni.getStorageSync('address');
	if (!address) {
		showNotification('Please connect wallet first', false)
		return
	}
	try {
		const value = amount.trim()

		if (value === '') {
			throw new Error('Please enter an amount.')
		}

		if (!/^\d*\.?\d+$/.test(value)) {
			throw new Error('Invalid amount. Please enter a valid number.')
		}

		const numValue = parseFloat(value)
		if (numValue <= 0) {
			throw new Error('Invalid amount. Please enter a positive number.')
		}

		if (!to || !ethers.isAddress(to)) {
			throw new Error('Invalid recipient address.')
		}

		const valueInWei = ethers.parseEther(value).toString()

		const result = await ethereum.request({
			method: 'eth_sendTransaction',
			params: [{
				from: address,
				to: to,
				value: valueInWei,
			}, ],
		})
		showNotification('Transaction sent successfully')

		return result
	} catch (error) {
		console.error('Transaction failed:', error)
		showNotification(error.message || 'Failed to send transaction', false)
	}
}

export const sendTokenTransaction = async (contractAddress, amountvalue, toAddress, chainrpc) => {

	let address = uni.getStorageSync('address');
	if (!address) {
		showNotification('Please connect wallet first', false)
		return
	}
	try {
		const state = uni.getStorageSync('uxuystate')
		const rpc = chainrpc || state.chainRPCs[0]
		const amount = amountvalue
		const to = toAddress
		const contract = contractAddress
		const provider = new ethers.JsonRpcProvider(rpc);
		const tokenContract = new ethers.Contract(contract, erc20Abi, provider);
		const decimals = await tokenContract.decimals();
		const data = tokenContract.interface.encodeFunctionData('transfer', [to, ethers.parseUnits(String(
			amount), decimals)]);

		const transaction = {
			from: address,
			to: contract,
			data: data
		}

		const result = await ethereum.request({
			method: 'eth_sendTransaction',
			params: [transaction],
		})


		showNotification('Token Transaction sent successfully')
		return result
	} catch (error) {

		console.error('Token Transaction failed:', error)
		showNotification(error.message || 'Failed to send Token transaction', false)
	}
}

// Get Transaction Receipt Event
export const getTransactionReceipt = async (hash) => {

	try {
		const result = await ethereum.request({
			method: 'eth_getTransactionReceipt',
			params: [hash],
		})

		showNotification('Transaction receipt retrieved successfully')
		return result
	} catch (error) {
		console.error('Get transaction receipt failed:', error)
		showNotification('Failed to get transaction receipt', false)
	}
}

// Get transaction token Receipt Event
export const getTransactionHash = async (tokenhash) => {

	try {
		const result = await ethereum.request({
			method: 'eth_getTransactionReceipt',
			params: [tokenhash],
		})

		showNotification('Token Transaction receipt retrieved successfully')
		return result
	} catch (error) {
		console.error(error.message || 'error')
		showNotification('Failed', false)
	}
}


// Approve Contract Event
export const approveEvent = async (domSelect, domInput, tokenAddress, uniswapAddress) => {


	const approveUnLimit = domSelect.value == 1
	const amount = approveUnLimit ?
		ethers.MaxUint256 :
		(domInput.value == 0 || domInput.value == 2) ?
		0n :
		ethers.parseUnits(domInput.value, 0);

	s

	// Create an instance of ethers.Contract
	const abiCoder = new ethers.AbiCoder();
	const iface = new ethers.Interface(approveABI);
	const data = iface.encodeFunctionData('approve', [uniswapAddress, amount]);

	// const amount = ethers.utils.parseUnits('1', 'ether'); // Adjust amount as needed
	const transaction = {
		from: address,
		to: tokenAddress,
		// value: "0x",
		data: data
	}
	try {
		const result = await ethereum.request({
			method: 'eth_sendTransaction',
			params: [transaction],
		})

		showNotification('successfully')

		return result
	} catch (error) {
		console.error(error.message || 'error')
		showNotification('Failed', false)
	}
	setBtnLoadingApprove(false)
}

const showNotification = (message, isSuccess = true) => {
	uni.showToast({
		title: message,
		icon: isSuccess ? "success" : "error",
	})
}
const { createWallet, createSeed, getWalletInfo, getWalletStatus, unauthenticatedLndGrpc } = require('ln-service');
const { logger } = require('./logger');
const { lnd, lnnd } = require('./connect');
export class Wallet {
    constructor() {

    }

    genWallect = async () => {
        try {
            try {


                // 继续使用 lndd 进行后续操作
                const { seed } = await createSeed({ lnd });
                const wallet = await createWallet({ lnd, seed, password: 'password' });
                return wallet;

            } catch (error) {
                console.error('Error during unauthenticatedLndGrpc call:', error);
                // 可以在这里添加更详细的错误处理逻辑
            }



        } catch (error) {
            logger.error(error);
        }
    };

    //getWalletInfo - 获取一般钱包信息
    getPocketInfo = async () => {
        try {
            const info = await getWalletInfo({ lnd });
            return info;
        } catch (error) {
            logger.error(error);
        }
    };

    //getWalletStatus - 获取钱包状态
    getPocketStatus = async () => {
        try {
            // Determine if the wallet is active
            const isWalletActive = (await getWalletStatus({ lnd })).is_active;
            return isWalletActive;
        } catch (error) {
            logger.error(error);
        }
    };
}







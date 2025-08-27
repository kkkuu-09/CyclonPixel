const lightning = require('lightning');
const lnd = require('./connect');
const { logger } = require('./logger');

const getInfo = async () => {
  try {
    const res =  await lightning.getWalletInfo({ lnd });
    return res;
  } catch (error) {
    logger.error(error);
  }
};

// module.exports = { getInfo };
export default getInfo;

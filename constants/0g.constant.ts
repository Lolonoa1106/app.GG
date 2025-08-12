import { ZG_TESTNET_NETWORK } from './network.constant'

export const FEE_TIER_500 = 500
export const FEE_TIER_3000 = 3000
export const FEE_TIER_10000 = 10000
export const FEE_TIER_LIST: number[] = [ FEE_TIER_500, FEE_TIER_3000, FEE_TIER_10000 ]
export const FEE_TIER: { [key: number]: number } = {
  500: 0.05,
  3000: 0.3,
  10000: 1,
}
export const DEFAULT_SLIPPAGE = '0.5'

export const OG_TOKEN_INFO = {
  name: 'OG',
  symbol: 'OG',
  logoURI: 'https://s3.ap-northeast-2.amazonaws.com/upload.xangle.io/images/project/676ce0a44b1980a54df08249/64.png',
  chainId: ZG_TESTNET_NETWORK.id,
  decimals: 18,
}

export const TWITTER_LOGIN_URL_PARAM_KEY = {
  LOGIN_STATUS: 'login_status',
  QUALIFICATION: 'qualification',
  ERROR_CODE: 'error_code',
}

export const TWITTER_RESPONSE = {
  SUCCESS: 'success',
  FAIL: 'fail',
}

export const FAUCET_ERROR_CODE = {
  FAIL_TO_GET_AUTH_DOMAIN: 9000,
  FAIL_TO_TWITTER_LOGIN: 9001,
  FAIL_TO_SET_COOKIE: 9002,
  FAIL_TO_GET_USER_IFNO: 9003,
  FAIL_TO_GET_COOKIE: 9004,
  TOKEN_EXPIRED: 9005,
  ZEROG_INTERNAL_SERVER_ERROR: 9006,
}
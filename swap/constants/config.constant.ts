import { arbitrumSepolia, mainnet } from '@reown/appkit/networks'

import { ARB_ONE_GRAVITY_ABI } from '~/abi/arbitrum-sepolia/one-gravity'
import { ARB_ONE_GRAVITY_IMPLEMENT_ABI } from '~/abi/arbitrum-sepolia/one-gravity-impl'
import { ETH_ONE_GRAVITY_ABI } from '~/abi/ethereum/one-gravity'
import { ETH_ONE_GRAVITY_IMPLEMENT_ABI } from '~/abi/ethereum/one-gravity-impl'
import type { IAddressType } from '~/types/address.type'

export const MINTING_CHAIN = import.meta.env.VITE_APP_NODE_ENV === 'production' ? mainnet : arbitrumSepolia
export const MINTING_CHAIN_ID = import.meta.env.VITE_APP_NODE_ENV === 'production' ? mainnet.id : arbitrumSepolia.id
export const ONE_GRAVITY_CONTRACT_ADDRESS =
  (import.meta.env.VITE_APP_NODE_ENV === 'production'
    ? ETH_ONE_GRAVITY_ABI.address
    : ARB_ONE_GRAVITY_ABI.address) as IAddressType

export const ONE_GRAVITY_ABI =
  import.meta.env.VITE_APP_NODE_ENV === 'production'
    ? ETH_ONE_GRAVITY_IMPLEMENT_ABI.abi
    : ARB_ONE_GRAVITY_IMPLEMENT_ABI.abi

export const OPEN_SEA_COLLECTION_URL = import.meta.env.VITE_APP_NODE_ENV === 'production' ? 'https://opensea.io/collection/one-gravity-7' : 'https://testnets.opensea.io/collection/one-gravity'
export const OPEN_SEA_ITEM_URL = import.meta.env.VITE_APP_NODE_ENV === 'production' ?
  `https://opensea.io/assets/ethereum/${ONE_GRAVITY_CONTRACT_ADDRESS}/` :
  `https://testnets.opensea.io/assets/arbitrum_sepolia/${ONE_GRAVITY_CONTRACT_ADDRESS}/`
export const BLUR_COLLECTION_URL = import.meta.env.VITE_APP_NODE_ENV === 'production' ?
  `https://blur.io/eth/collection/${ONE_GRAVITY_CONTRACT_ADDRESS}` :
  `https://blur.io/eth/collection/${ONE_GRAVITY_CONTRACT_ADDRESS}`
export const BLUR_ITEM_URL = import.meta.env.VITE_APP_NODE_ENV === 'production' ?
  `https://blur.io/eth/asset/${ONE_GRAVITY_CONTRACT_ADDRESS}/` :
  `https://blur.io/eth/asset/${ONE_GRAVITY_CONTRACT_ADDRESS}/`
export const MINTING_EXPLORER_URL = import.meta.env.VITE_APP_NODE_ENV === 'production' ?
  'https://etherscan.io/tx/' :
  'https://sepolia.arbiscan.io/tx/'


export const ZG_SWAP_ROUTER_ADDRESS = '0xb95B5953FF8ee5D5d9818CdbEfE363ff2191318c'
export const ZG_QUOTER_ROUTER_ADDRESS = '0x8d5E064d2EF44C29eE349e71CF70F751ECD62892'
export const ZG_SWAP_FACTORY_ADDRESS = '0x7453582657F056ce5CfcEeE9E31E4BC390fa2b3c'
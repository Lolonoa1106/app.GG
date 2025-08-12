import { defineChain } from '@reown/appkit/networks'

export const ZG_TESTNET_NETWORK = defineChain({
  id: 16601,
  caipNetworkId: 'eip155:16601',
  chainNamespace: 'eip155',
  name: '0G-Galileo-Testnet',
  nativeCurrency: {
    name: 'OG',
    symbol: 'OG',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      // http: [ 'https://16600.rpc.thirdweb.com/' ],
      http: [ 'https://evmrpc-testnet.0g.ai/' ],
      // webSocket: [ 'wss://rpc.ankr.com/0g_newton' ],
    },
  },
  blockExplorers: {
    default: { name: 'Chain Scan', url: 'https://chainscan-galileo.0g.ai/' },
  },
  contracts: {
    // 필요한 경우 여기에 계약 주소를 추가하세요
  },
})

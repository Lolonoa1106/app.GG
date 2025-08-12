import {
  type AppKitNetwork,
  arbitrumSepolia,
  mainnet,
} from '@reown/appkit/networks'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { http } from '@wagmi/vue'

import {
  ZG_TESTNET_NETWORK,
} from '~/constants/network.constant'

// export const wagmiNetworks:[AppKitNetwork, ...AppKitNetwork[]] = [ ZG_TESTNET_NETWORK ]
export const wagmiNetworks: [AppKitNetwork, ...AppKitNetwork[]] = [
  ZG_TESTNET_NETWORK,
  arbitrumSepolia,
  mainnet,
]

const projectId = import.meta.env.VITE_APP_REOWN_PROJECT_ID
const clientId = import.meta.env.VITE_APP_THIRDWEB_CLIENT_ID
const secretKey = import.meta.env.VITE_APP_THIRDWEB_SECRET_KEY

export const wagmiAdapter = new WagmiAdapter({
  networks: wagmiNetworks,
  projectId,
  transports: {
    [ZG_TESTNET_NETWORK.id]: http(ZG_TESTNET_NETWORK.rpcUrls.default.http[0], {
      // fetchOptions: {
      //   headers: {
      //     'x-client-id': clientId,
      //     'x-secret-key': secretKey,
      //   }
      // }
    }),
  },
})
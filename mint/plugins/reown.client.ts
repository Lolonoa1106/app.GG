import { createAppKit } from '@reown/appkit/vue'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { cookieStorage, createStorage, WagmiPlugin } from '@wagmi/vue'

import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'
import { wagmiAdapter, wagmiNetworks } from '~/constants/wagmi.constant'

export default defineNuxtPlugin((nuxtApp) => {
  const projectId = import.meta.env.VITE_APP_REOWN_PROJECT_ID
  if (!projectId) {
    throw new Error('Project ID is not defined')
  }

  const appKit = createAppKit({
    adapters: [ wagmiAdapter ],
    networks: wagmiNetworks,
    defaultNetwork: ZG_TESTNET_NETWORK,
    projectId,
    features: {
      connectMethodsOrder: [ 'wallet' ]
    },
    featuredWalletIds: [
      'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96', // 메타마스크
      '6adb6082c909901b9e7189af3a4a0223102cd6f8d5c39e39f3d49acb92b578bb', // 케플러
      '38f5d18bd8522c244bdd70cb4a68e0e718865155811c043f052fb9f1c51de662', // bitget
      'fd20dc426fb37566d803205b19bbc1d4096b248ac04548e3cfb6b3a38bd033aa', // 코인베이스
    ],
    includeWalletIds: [
    ],
    excludeWalletIds: [
      '1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369', // 레인보우
      'a797aa35c0fadbfc1a53e7f675162ed5226968b44a19ee3d24385c64d1d3c393', // 팬텀
    ],
    enableAuthLogger: false,
    enableAnalytics: false,
    // metadata: ZG_METADATA,
  })

  nuxtApp.vueApp.use(WagmiPlugin, { config: wagmiAdapter.wagmiConfig })
  nuxtApp.vueApp.use(appKit)
})
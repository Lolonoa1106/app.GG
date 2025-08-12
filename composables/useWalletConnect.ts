import type { UseAppKitNetworkReturn } from '@reown/appkit'
import { useAppKit, useAppKitNetwork, useAppKitTheme, useDisconnect } from '@reown/appkit/vue'
import { useAccount, useDisconnect as useWagmiDisconnect } from '@wagmi/vue'

import type { IAddressType } from '~/types/address.type'

export const useWalletConnect = () => {
  const open = ref<() => void>()
  const close = ref<() => void>()
  const disconnect = ref<() => void>()
  const address = ref<IAddressType | undefined>()
  const appkitNetwork = ref<UseAppKitNetworkReturn>()

  const switchNetwork = ref<(network: any) => void>()
  const chainId = ref<number | undefined>()
  const caipNetworkId = ref<string | undefined>()

  const isConnected = computed(() => {
    return !!(address.value && address.value.length > 0)
  })
  const formattedAddress = computed(() => {
    if (address.value) {
      return address.value.slice(0, 6) + ' ... ' + address.value.slice(-4)
    }
    return '-'
  })

  onBeforeMount(() => {
    const { setThemeMode } = useAppKitTheme()
    setThemeMode('light')

    const { open: appKitOpen, close: appKitClose } = useAppKit()
    const { disconnect: appKitDisconnect } = useDisconnect()
    
    const network = useAppKitNetwork()
    appkitNetwork.value = network.value
    switchNetwork.value = network.value.switchNetwork

    const { address: wagmiAddress } = useAccount()
    const { disconnect: wagmiDisconnect } = useWagmiDisconnect()

    open.value = () => {
      appKitOpen({ view: 'Connect' })
    }
    close.value = () => {
      appKitClose()
    }
    disconnect.value = async () => {
      wagmiDisconnect()
      await appKitDisconnect()
    }

    watch(() => wagmiAddress.value, () => { 
      address.value = wagmiAddress.value 
    },
    { immediate: true, deep: true }
    )

    watch(() => network.value, (newNetwork) => {
      if (newNetwork) {
        chainId.value = newNetwork.chainId
        caipNetworkId.value = newNetwork.caipNetworkId
      }
    },
    { immediate: true, deep: true }
    )
  })

  return {
    open,
    close,
    disconnect,
    address,
    appkitNetwork,
    chainId,
    switchNetwork,
    isConnected,
    formattedAddress,
  }
}

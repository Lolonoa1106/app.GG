<template>
  <div
    class="metamask-btn zerog-transition"
    @click="addTestnetToMetaMask"
  >
    <NuxtImg
      :src="getGlobalStaticImagesPath('metamask-icon.svg')"
      alt="metamask-icon"
      width="20"
      height="20"
    />
    <p class="metamask-btn-label">
      Add 0G Testnet
    </p>
  </div>
</template>

<script setup lang="ts">
import { useAccount, useSwitchChain } from '@wagmi/vue'

import ZgConfirmModal from '~/components/modal/ZgConfirmModal.vue'
import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

// Todo: 향후 다양한 지갑 가능하도록 기능 확장
interface IProps {
  label: string
  wallet?: unknown
}
defineProps<IProps>()

const { switchChain } = useSwitchChain()
const account = useAccount()

const { isConnected } = useWalletConnect()

const { dialog } = useGlobalDialog()

const isMetamaskConnected = computed(() => {
  return isConnected.value && account.connector?.value?.name === 'MetaMask'
})

const isZgTestnetAdded = computed(() => {
  return account.chainId?.value === ZG_TESTNET_NETWORK.id
})

const addZgTestnet = async () => {
  try {
    // if (typeof window === 'undefined' || typeof window.ethereum === 'undefined') return

    // await window.ethereum.request({
    //   method: 'wallet_addEthereumChain',
    //   params: [
    //     {
    //       chainId: '0x' + ZG_TESTNET_NETWORK.id.toString(16),
    //       chainName: ZG_TESTNET_NETWORK.name,
    //       nativeCurrency: ZG_TESTNET_NETWORK.nativeCurrency,
    //       rpcUrls: ZG_TESTNET_NETWORK.rpcUrls.default.http,
    //       blockExplorerUrls: [ ZG_TESTNET_NETWORK.blockExplorers.default.url ],
    //     },
    //   ]
    // })
    // console.log('?')
    switchChain({ chainId: ZG_TESTNET_NETWORK.id })
  } catch (error) {
    console.error('error', error)
  }
}

const addTestnetToMetaMask = () => {
  if (!isMetamaskConnected.value) {
    dialog({
      component: ZgConfirmModal,
      componentProps: {
        message: 'MetaMask not connected. Please connect to proceed.',
        showCancelButton: false,
        confirmButtonText: 'OK',
      },
    }).onDialogConfirm(() => {
      return
    })
    return
  }

  if (isZgTestnetAdded.value) {
    dialog({
      component: ZgConfirmModal,
      componentProps: {
        message: '0G Testnet is already added!',
        showCancelButton: false,
        confirmButtonText: 'OK',
      },
    }).onDialogConfirm(() => {
      return
    })
    return
  }

  addZgTestnet()
}
</script>
<style scoped lang="scss">
.metamask-btn {
  @apply w-full rounded-full px-6 py-3 flex items-center justify-center gap-2 z-[1] cursor-pointer mobile:px-4 mobile:py-2;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(255, 58, 179, 0.2) 0%, rgba(255, 131, 121, 0.2) 50%, rgba(252, 189, 206, 0.2) 100%);
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }

  &:hover::before {
    opacity: 1;
  }

  .metamask-btn-label {
    @apply text-sm font-bold;
    background: linear-gradient(90deg, #FF3AB3 0%, #FF8379 50%, #FCBDCE 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}
</style>
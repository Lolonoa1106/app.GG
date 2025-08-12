<template>
  <div
    v-if="isMintingProcess"
    class="flex flex-col items-center gap-4"
  >
    <Spinner
      width="24px"
      height="24px"
    />
    <p class="text-gradient text-[32px] font-bold leading-normal">
      In Progress
    </p>
    <p class="text-center text-base">
      Your request is being processed. Please wait, and the page will
      update when it's done.
    </p>
  </div>
  <template
    v-else
  >
    <div
      v-if="isMintingSuccess"
      class="flex w-full flex-col items-center gap-4"
    >
      <p class="rounded-full bg-dark/10 px-4 py-2 text-2xl font-bold">
        #{{ nftMetadata?.tokenId }}
      </p>
      <div
        class="nft-image-container"
        :class="{'bg-gray/10': isLoadingNFTMeta}"
      >
        <Spinner
          v-if="isLoadingNFTMeta"
          width="32px"
          height="32px"
        />
        <NuxtImg
          v-else-if="nftMetadata"
          :src="nftMetadata.image"
          alt="nft"
        />
        <div class="absolute bottom-0 left-0 flex w-full items-center justify-between gap-2 rounded-b-8e bg-dark/40 px-8 py-2 backdrop-blur-lg">
          <p class="text-xs font-bold text-white">
            See on Marketplace
          </p>
          <div class="flex items-center justify-center gap-2">
            <NuxtLink
              class="w-8"
              :to="OPEN_SEA_ITEM_URL + nftMetadata?.tokenId"
              target="_blank"
            >
              <NuxtImg
                class="marketplace-link rounded-full"
                :src="getGlobalStaticImagesPath('opensea-logo.png')"
                alt="opensea"
              />
            </NuxtLink>
            <NuxtLink
              class="w-8"
              :to="BLUR_ITEM_URL + nftMetadata?.tokenId"
              target="_blank"
            >
              <NuxtImg
                class="marketplace-link rounded-full"
                :src="getGlobalStaticImagesPath('blur-logo.png')"
                alt="blur"
              />
            </NuxtLink>
          </div>
        </div>
      </div>
      <p class="text-gradient pt-12 text-[32px] font-bold leading-none">
        Mint Successful!
      </p>
      <p class="break-keep text-center">
        Thanks for participating. It's time to defy gravity 🚀
      </p>
      <ZgButton
        v-if="data?.amount !== 0"
        class="flex w-full !rounded-4e !p-4 text-base font-bold"
        bg-color="skyblue-radius-gradient"
        label="Mint New NFT"
        label-align="center"
        @click="mintNewNFT"
      />
    </div>
    <MintError
      v-else
      :user-mint-state="props.userMintState"
    />
  </template>
</template>
<script setup lang="ts">
import { arbitrumSepolia, mainnet } from '@reown/appkit/networks'
import { useQueryClient } from '@tanstack/vue-query'
import { getTransactionReceipt } from '@wagmi/core'
import JSConfetti from 'js-confetti'
import { decodeEventLog } from 'viem'

import { mintService } from '~/api/service/mint.service'
import MintError from '~/components/@pages/mint/MintError.vue'
import ZgButton from '~/components/button/ZgButton.vue'
import Spinner from '~/components/loading/Spinner.vue'
import ToastMintFail from '~/components/toast/ToastMintFail.vue'
import ToastMintSuccess from '~/components/toast/ToastMintSuccess.vue'
import { useTimerWorker } from '~/composables/useTimerWorker'
import { useWalletConnect } from '~/composables/useWalletConnect'
import { PURCHASABLE_TYPE } from '~/constants/@pages/mint/mint.constant'
import {
  BLUR_COLLECTION_URL, BLUR_ITEM_URL, MINTING_CHAIN_ID,
  ONE_GRAVITY_ABI,
  ONE_GRAVITY_CONTRACT_ADDRESS,
  OPEN_SEA_ITEM_URL
} from '~/constants/config.constant'
import { PID } from '~/constants/default.constants'
import {
  MINT_NFT_MINTING_STATE_QUERY_KEY, MINT_NFT_PURCHASABLE_QUERY_KEY,
  MINT_TOTAL_SUPPLY_QUERY_KEY
} from '~/constants/query-keys/mint-query-keys.constant'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import { CMintStateModel } from '~/types/model/mint/mint-state.model'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

export type IProps = {
  userMintState: CMintStateModel
}
const props = defineProps<IProps>()

const { toast } = useVueToast()
const queryClient = useQueryClient()
const { address } = useWalletConnect()
const { data } = mintService.getNFTPurchasable(address)
const { mutate: updateMintState } = mintService.updateUserMintingState()
const { startWorker: receiptWorker, terminateWorker: receiptWorkerTerminate } = useTimerWorker('timer')
const { startWorker: nftWorker, terminateWorker: nftWorkerTerminate } = useTimerWorker('timer')

const isMintingProcess = ref(true)
const isMintingSuccess = ref(false)
const isLoadingNFTMeta = ref(true)
// const isMintingProcess = ref(false)
// const isMintingSuccess = ref(true)
// const isLoadingNFTMeta = ref(true)
const nftMetadata = ref()

const mintNewNFT = () => {
  queryClient.invalidateQueries({ queryKey: [ ...MINT_NFT_MINTING_STATE_QUERY_KEY, address ] })
}

const mintingFail = () => {
  isMintingProcess.value = false
  updateMintState({
    projectId: PID,
    collectionAddress: ONE_GRAVITY_CONTRACT_ADDRESS,
    address: address.value,
    trxHash: props.userMintState.txHash,
    mintSubmitType: props.userMintState.step,
    mintProcessType: 'NONE',
  })
  toast?.({
    component: ToastMintFail,
  })
}

watch(()=>props.userMintState, async ()=> {
  if (!props.userMintState) return
  if (props.userMintState.isProcessing) {

    const getNFTMetaInterval = async (tokenID: string) => {
      try {
        nftMetadata.value = await mintService.getPureNFTMetadata(tokenID)
        isLoadingNFTMeta.value = false
        nftWorkerTerminate()
      } catch (e) {
        nftWorker(()=> {getNFTMetaInterval(tokenID)}, 3000)
      }
    }

    const receiptCheck = async () => {
      try {
        const receipt = await getTransactionReceipt(wagmiAdapter.wagmiConfig, {
          chainId: MINTING_CHAIN_ID,
          hash: props.userMintState.txHash,
        })
        receiptWorkerTerminate()
        if (receipt.status !== 'success') mintingFail()
  
        const transferLog = receipt.logs.find(log => {
          try {
            const event = decodeEventLog({
              abi: ONE_GRAVITY_ABI,
              data: log.data,
              topics: log.topics,
            })
            return event.eventName === 'Transfer'
          } catch (e) {
            return false
          }
        })
        if (!transferLog) mintingFail()
  
        const event = decodeEventLog({
          abi: ONE_GRAVITY_ABI,
          data: transferLog.data,
          topics: transferLog.topics,
        })
        if (!event.args?.tokenId) mintingFail()
  
        updateMintState({
          projectId: PID,
          collectionAddress: ONE_GRAVITY_CONTRACT_ADDRESS,
          address: address.value,
          trxHash: props.userMintState.txHash,
          mintSubmitType: props.userMintState.step,
          mintProcessType: 'SUCCESS',
          nftId: event.args?.tokenId?.toString(),
        }, {
          onSuccess: async () => {
            isMintingProcess.value = false
            isMintingSuccess.value = true
            await queryClient.invalidateQueries({ queryKey: MINT_TOTAL_SUPPLY_QUERY_KEY })
            await queryClient.invalidateQueries({ queryKey: [ MINT_NFT_PURCHASABLE_QUERY_KEY, address ] })
            toast?.({
              component: ToastMintSuccess,
              props: {
                propsModel: {
                  hash: props.userMintState.txHash,
                  tokenId: event.args.tokenId.toString(),
                }
              }
            })
  
            const jsConfetti = new JSConfetti()
            jsConfetti.addConfetti()
  
            await getNFTMetaInterval(event.args.tokenId.toString())
          },
        })
      } catch (e) {
        receiptWorker(receiptCheck, 3000)
      }
    }
    await receiptCheck()
  }
}, { immediate: true, deep: true })
</script>
<style scoped lang="scss">
.nft-image-container {
  //@apply w-full rounded-8e relative overflow-hidden flex justify-center items-center aspect-square border border-solid border-white/20;
  @apply w-full rounded-8e relative overflow-hidden flex justify-center items-center aspect-square;
  box-shadow: 0px 32px 64px 0px rgba(177, 78, 255, 0.40);
}

.text-gradient {
  background: radial-gradient(
          247.61% 128.74% at 0% 100%,
          #b14eff 6.06%,
          #3fb2ff 55.67%,
          #6be5ff 98.78%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.marketplace-link {
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  &:hover {
    box-shadow: 0px 8px 16px 0px rgba(177, 78, 255, 0.20);
    transform: translateY(-0.25rem);
  }
}
</style>
<template>
  <div class="flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-red bg-white p-4 text-sm">
    <div class="flex w-full flex-col gap-2">
      <div class="flex items-center justify-between">
        <p class="flex items-center gap-1 font-bold text-red">
          <BcIcon
            icon="check-circle"
            color="red"
          />
          <span>The minting request was failed.</span>
        </p>
        <BcButton
          type="glass"
          color="dark"
          icon="x"
        />
      </div>
      <p class="text-dark">
        Your transaction has failed in processing. You may not have selected the Ethereum chain in your wallet or your wallet may not have enough ETH.
      </p>
    </div>
    <!--    <BcButton-->
    <!--      class="w-full font-bold"-->
    <!--      type="line"-->
    <!--      color="dark"-->
    <!--      right-icon="refresh"-->
    <!--      @click="handleClick"-->
    <!--    >-->
    <!--      Retry-->
    <!--    </BcButton>-->
  </div>
</template>
<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query'
import { BcButton, BcIcon } from 'xangle-ui'

import { useWalletConnect } from '~/composables/useWalletConnect'
import { MINT_NFT_MINTING_STATE_QUERY_KEY } from '~/constants/query-keys/mint-query-keys.constant'

type IProps = {
  isApiError?: boolean
}
const props = defineProps<IProps>()

const router = useRouter()
const queryClient = useQueryClient()
const { address } = useWalletConnect()

const handleClick = () => {
  queryClient.invalidateQueries({ queryKey: [ ...MINT_NFT_MINTING_STATE_QUERY_KEY, address ] })
  router.push('/mint')
}
</script>
<style scoped lang="scss">
:deep(.button-wrapper) {
  @apply w-full justify-center;
}
</style>
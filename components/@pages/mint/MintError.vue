<template>
  <div
    class="flex flex-col items-center gap-4"
  >
    <p
      class="text-secondary-gradient text-[32px] font-bold leading-normal"
    >
      Something wrong!
    </p>
    <p class="text-center text-base">
      An error occurred while processing your request. Please try again
      by clicking the button below.
    </p>
    <ZgButton
      class="flex w-full !rounded-4e !p-4 font-bold"
      bg-color="secondary-gradient"
      label="Mint again"
      label-align="center"
      @click="startMinting"
    />
  </div>
</template>
<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query'

import { mintService } from '~/api/service/mint.service'
import ZgButton from '~/components/button/ZgButton.vue'
import { ONE_GRAVITY_CONTRACT_ADDRESS } from '~/constants/config.constant'
import { PID } from '~/constants/default.constants'
import { MINT_NFT_MINTING_STATE_QUERY_KEY } from '~/constants/query-keys/mint-query-keys.constant'
import type { CMintStateModel } from '~/types/model/mint/mint-state.model'

export type IProps = {
  userMintState: CMintStateModel
}
const props = defineProps<IProps>()

const queryClient = useQueryClient()

const { address } = useWalletConnect()
const { mutate: updateMintState } = mintService.updateUserMintingState()

const startMinting = () => {
  updateMintState({
    projectId: PID,
    collectionAddress: ONE_GRAVITY_CONTRACT_ADDRESS,
    address: address.value,
    trxHash: props.userMintState.txHash,
    mintSubmitType: props.userMintState.step,
    mintProcessType: 'NONE',
  }, {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ MINT_NFT_MINTING_STATE_QUERY_KEY, address ] })
    },
  })
}
</script>
<style scoped lang="scss">
.text-secondary-gradient {
  @apply whitespace-nowrap;
  background: linear-gradient(90deg, #ff3ab3 0%, #ff8379 50%, #fcbdce 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
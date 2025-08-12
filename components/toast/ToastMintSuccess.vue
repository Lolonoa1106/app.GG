<template>
  <div class="flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-green bg-white p-4 text-sm">
    <div class="flex w-full flex-col gap-2">
      <div class="flex items-center justify-between">
        <p class="flex items-center gap-1 font-bold text-green">
          <BcIcon
            icon="check-circle"
            color="green"
          />
          <span>New NFT Minting Success!</span>
        </p>
        <BcButton
          type="glass"
          color="dark"
          icon="x"
        />
      </div>
      <p class="text-dark">
        {{ text }}
      </p>
    </div>
    <BcButton
      class="w-full font-bold"
      type="line"
      color="dark"
      right-icon="external-link"
      @click="handleClick"
    >
      View Transaction
    </BcButton>
  </div>
</template>
<script setup lang="ts">
import { BcButton, BcIcon } from 'xangle-ui'

import { MINTING_EXPLORER_URL } from '~/constants/config.constant'

export type IProps = {
  propsModel: {
    hash: string
    tokenId: string
  }
}
const props = defineProps<IProps>()

const text = computed(()=> {
  return `You’ve got new NFT(#${props.propsModel.tokenId}) of ‘One Gravity’ collection.`
})

const handleClick = () => {
  window.open(`${MINTING_EXPLORER_URL}${props.propsModel.hash}`, '_blank')
}
</script>
<style scoped lang="scss">
:deep(.button-wrapper) {
  @apply w-full justify-center;
}
</style>
<template>
  <div class="flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-green bg-white p-4 text-sm">
    <div class="flex w-full flex-col gap-2">
      <div class="flex items-center justify-between">
        <p class="flex items-center gap-1 font-bold text-green">
          <BcIcon
            icon="check-circle"
            color="green"
          />
          <span>Faucet Completed!</span>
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

import { OG_TOKEN_INFO } from '~/constants/0g.constant'
import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'

export type IProps = {
  propsModel: {
    outputAmount: string
    outputSymbol: string
    hash: string
  }
}
const props = defineProps<IProps>()

const text = computed(()=> {
  if (props.propsModel.outputSymbol === OG_TOKEN_INFO.symbol) {
    return 'Successfully Faucet 0G.'
  }
  return `Successfully Faucet ${props.propsModel.outputAmount} ${props.propsModel.outputSymbol}.`
})

const handleClick = () => {
  window.open(`${ZG_TESTNET_NETWORK.blockExplorers.default.url}tx/${props.propsModel.hash}`, '_blank')
}
</script>
<style scoped lang="scss">
:deep(.button-wrapper) {
  @apply w-full justify-center;
}
</style>
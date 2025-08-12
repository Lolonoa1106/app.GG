<template>
  <BcAccordion
    v-if="props.simulateResult && props.inputAmount"
    class="w-full bg-gray/10"
    :is-show="isExpand"
    :label="displayResultAmount"
    @update:is-show="isExpand = !isExpand"
  >
    <div class="flex w-full flex-col gap-4 text-xs">
      <div class="flex w-full items-center justify-between">
        <p class="text-dark/40">
          {{ `Fee (${FEE_TIER[props.simulateResult.feeTier]}%)` }}
        </p>
        <p>{{ displayFee }}</p>
      </div>
      <div class="flex w-full items-center justify-between">
        <p class="text-dark/40">
          Network cost
        </p>
        <p>{{ simulateResult.getFormattedGasEstimate() }}</p>
      </div>
      <div class="flex w-full items-center justify-between">
        <p class="text-dark/40">
          Price impact
        </p>
        <p>{{ props.priceImpact }}</p>
      </div>
      <div class="flex w-full items-center justify-between">
        <p class="text-dark/40">
          Max slippage
        </p>
        <div class="flex items-center gap-2">
          <EpBadge
            v-if="slippage === DEFAULT_SLIPPAGE"
            class="!p-1"
            label="Auto"
            bg-color="dark"
            bg-opacity="10"
            text-color="dark"
          />
          {{ slippage }}%
        </div>
      </div>
    </div>
  </BcAccordion>
</template>
<script setup lang="ts">

import { computed, ref } from 'vue'
import { BcAccordion } from 'xangle-ui'

import EpBadge from '~/components/badge/EpBadge.vue'
import { DEFAULT_SLIPPAGE, FEE_TIER } from '~/constants/0g.constant'
import { CSwapSimulateModel } from '~/types/model/swap/swap-simulate.model'
import type { CSwapTokenModel } from '~/types/model/swap/swap-token.model'
import { roundToSixDecimals } from '~/utils/number'

type IProps = {
  slippage: string
  inputAmount?: string
  outputAmount?: string
  tokenIn?: CSwapTokenModel
  simulateResult?: CSwapSimulateModel
  priceImpact?: string
}
const props = defineProps<IProps>()

const isExpand = ref(false)

const displayFee = computed(()=> {
  if (!props.simulateResult) return ''
  return `${roundToSixDecimals(Number(props.inputAmount) * FEE_TIER[props.simulateResult.feeTier] / 100)}`
})

const displayResultAmount = computed(() => {
  if (!props.simulateResult) return ''
  return `1 ${props.tokenIn?.symbol} = ${roundToSixDecimals(Number(props.outputAmount) / Number(props.inputAmount))} ${props.simulateResult.tokenModel.symbol}`
})
</script>
<style scoped lang="scss">
</style>
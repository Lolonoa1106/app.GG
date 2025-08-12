<template>
  <div class="token-selector-item-container zerog-transition">
    <BcAssetTicker
      :image-src="props.propsModel.logoUrl"
      :label="props.propsModel.symbol"
      :desc="props.propsModel.name"
    />
    <p class="text-xs text-dark/40">
      {{ contractionAddress }}
    </p>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { BcAssetTicker } from 'xangle-ui'

import { CSwapTokenModel } from '~/types/model/swap/swap-token.model'

type IProps = {
  propsModel: CSwapTokenModel
}
const props = defineProps<IProps>()

const contractionAddress = computed(()=> {
  return props.propsModel.address.slice(0, 6) + '...' + props.propsModel.address.slice(-4)
})
</script>
<style scoped lang="scss">
.token-selector-item-container {
  @apply flex w-full items-end justify-between rounded-lg p-2;

  &:hover {
    @apply cursor-pointer bg-xangle-banner/10;

    :deep(.title) {
      @apply text-xangle-banner #{!important};
    }
  }

  :deep(.desc) {
    @apply font-bold #{!important};
  }
}
</style>
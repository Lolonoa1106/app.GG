<template>
  <div
    class="max-w-1/2 zerog-transition z-[1] flex w-fit shrink-0 items-center gap-2 rounded-lg p-2 hover:cursor-pointer"
    :class="props.propsModel ? 'hover:bg-gray/20' : ''"
  >
    <template v-if="props.propsModel">
      <BcAssetCoin
        :image-src="props.propsModel.logoUrl"
        width="26"
      />
      <p class="shrink-0 text-sm font-bold">
        {{ props.propsModel.symbol }}
      </p>
    </template>
    <template v-else>
      <BcAssetCoin
        :image-src="getGlobalStaticImagesPath('0g-asset-default-logo.png')"
        width="26"
      />
      <p class="shrink-0 text-sm font-bold">
        Select Token
      </p>
    </template>
    <EpIcon
      class="font-bold"
      name="expand_more"
      size="24"
    />
  </div>
</template>
<script setup lang="ts">

import { BcAssetCoin } from 'xangle-ui'

import EpIcon from '~/components/icon/EpIcon.vue'
import { CSwapTokenModel } from '~/types/model/swap/swap-token.model'

type IProps = {
  propsModel?: CSwapTokenModel
}
const props = defineProps<IProps>()
</script>
<style scoped lang="scss">
</style>
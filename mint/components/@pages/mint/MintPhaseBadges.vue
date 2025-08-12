<template>
  <div class="flex w-full items-center justify-between gap-2">
    <MintActiveBadge
      :active="props.phase === MINT_PHASE.COUNT_DOWN || props.phase === MINT_PHASE.PRIVATE_1"
      label="Private 1"
    />
    <NuxtImg
      class="!h-[2px]"
      :src="getGlobalStaticImagesPath('gradient-line.png')"
      :width="isMobile ? 24 : '100%'"
    />
    <MintActiveBadge
      :active="props.phase === MINT_PHASE.PRIVATE_2"
      label="Private 2"
    />
    <NuxtImg
      class="!h-[2px]"
      :src="getGlobalStaticImagesPath('gradient-line.png')"
      :width="isMobile ? 24 : '100%'"
    />
    <MintActiveBadge
      :active="props.phase === MINT_PHASE.PUBLIC"
      label="Public"
    />
  </div>
</template>

<script setup lang="ts">
import { useBrowserResize } from 'xangle-ui/src/composables/useBrowserResize'

import MintActiveBadge from '~/components/@pages/mint/MintActiveBadge.vue'
import { MINT_PHASE } from '~/constants/@pages/mint/mint.constant'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

export type IProps = {
  phase: MINT_PHASE
}
const props = defineProps<IProps>()

const { isMobile } = useBrowserResize()
</script>

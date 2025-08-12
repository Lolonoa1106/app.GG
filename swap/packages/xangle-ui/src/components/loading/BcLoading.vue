<template>
  <BcLottie
    :width="parseWidth"
    :height="parseWidth"
    :path="loadingLottiePath"
  />
</template>
<script setup lang="ts">
import { computed } from 'vue'

import { parseDomSizeValue } from '../../utils/string.utils'
import BcLottie from '../lottie/BcLottie.vue'

export type LoadingProps = {
  width?: number | string
  color?: 'white' | 'theme'
  dark?: boolean
}

const props = withDefaults(defineProps<LoadingProps>(), {
  width: 32,
  color: 'theme',
  dark: false,
})
const parseWidth = computed(()=> parseDomSizeValue(props.width))

const loadingLottiePath = computed(()=>{
  const path = 'https://globalstatic.xangle.io/lottie'

  if (props.color === 'white' || props.dark)
    return `${path}/processing-white.json`

  return `${path}/processing.json`
})
</script>
<style scoped lang="scss">
</style>
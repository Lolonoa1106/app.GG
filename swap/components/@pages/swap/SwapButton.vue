<template>
  <div
    class="flex w-full items-center justify-center rounded-2xl p-4"
    :class="isEnable ? 'bg-skyblue-radius-gradient cursor-pointer text-white' : 'bg-gray/10 text-gray cursor-not-allowed'"
    @click="handleClick"
  >
    <Spinner
      v-if="isSwapLoading"
      width="20px"
      height="20px"
    />
    <p
      v-else
      class="text-center font-bold"
    >
      {{ btnLabel }}
    </p>
  </div>
</template>
<script setup lang="ts">
import Spinner from '~/components/loading/Spinner.vue'
import { CSwapTokenModel } from '~/types/model/swap/swap-token.model'

type IProps = {
  isEnable: boolean
  isSwapLoading: boolean
  btnLabel: string
}
const props = defineProps<IProps>()
const emits = defineEmits([ 'swap' ])

const handleClick = () => {
  if (props.isEnable) emits('swap')
}
</script>
<style scoped lang="scss">
:deep(.spinner) {
  @apply border-t-white border-r-white border-b-transparent border-l-transparent;
}
</style>
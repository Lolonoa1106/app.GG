<template>
  <div
    class="slippage-container"
    ref="slippageContainer"
  >
    <div class="flex items-center justify-between">
      <p class="font-bold">
        Slippage
      </p>
      <BcButton
        class="!hidden mobile:!flex"
        icon="x"
        type="glass"
        color="dark"
        @click="handleClose"
      />
    </div>
    <div class="flex w-full gap-1">
      <EpGlassChip
        class="!w-1/3 !max-w-[33%]"
        :active="'0.1' === innerSlippage"
        label="0.1%"
        value="0.1"
        @click="innerSlippage = $event"
      />
      <EpGlassChip
        class="!w-1/3 !max-w-[33%]"
        :active="'0.5' === innerSlippage"
        label="0.5%"
        value="0.5"
        @click="innerSlippage = $event"
      />
      <EpGlassChip
        class="!w-1/3 !max-w-[33%]"
        :active="'1' === innerSlippage"
        label="1%"
        value="1"
        @click="innerSlippage = $event"
      />
    </div>
    <XInput
      class="w-full text-base font-bold"
      v-model="innerSlippage"
    >
      <template #suffix>
        <p class="text-dark/20">
          %
        </p>
      </template>
    </XInput>
  </div>
</template>
<script setup lang="ts">

import { onClickOutside, useVModel } from '@vueuse/core'
import { ref } from 'vue'
import { BcButton, XInput } from 'xangle-ui'

import EpGlassChip from '~/components/chip/EpGlassChip.vue'

export type IProps = {
  slippage: string;
}
const props = defineProps<IProps>()
const emits = defineEmits([ 'updateSlippage' ])


const innerSlippage = ref(props.slippage)
const { onDialogClose } = useGlobalDialog()

const slippageContainer = ref<HTMLDivElement | null>(null)

const handleClose = () => {
  onDialogClose(innerSlippage.value)
}

onClickOutside(slippageContainer, () => {
  setTimeout(() => {
    emits('updateSlippage', innerSlippage.value)
    handleClose()
  }, 50)
})
</script>
<style scoped lang="scss">
.slippage-container {
  @apply flex flex-col gap-2 bg-white p-4 rounded-2xl w-full;

  @media (max-width: 1280px) {
    @apply mt-auto rounded-b-none;
    box-shadow: 0px -16px 32px 0px rgba(177, 78, 255, 0.20);
    backdrop-filter: blur(16px);
    animation: slide-up 0.3s ease-out forwards;
  }
}
</style>
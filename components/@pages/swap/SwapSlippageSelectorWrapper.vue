<template>
  <div
    class="zerog-transition absolute right-0 flex items-center justify-center rounded-lg p-2 leading-[0] hover:cursor-pointer hover:bg-dark/10"
    ref="btnContainer"
    @click="handleShow"
  >
    <EpIcon
      name="settings"
      size="24"
    />
  </div>
  <ClientOnly>
    <BcTeleport
      :is-show="isShow"
      :target-element="btnContainer"
      align="center"
    >
      <SwapSlippageSelector
        :slippage="vmSlippage"
        @update-slippage="handleUpdate"
      />
    </BcTeleport>
  </ClientOnly>
</template>
<script setup lang="ts">

import { useVModel } from '@vueuse/core'
import { ref } from 'vue'
import { BcTeleport } from 'xangle-ui'

import SwapSlippageSelector from '~/components/@pages/swap/SwapSlippageSelector.vue'
import EpIcon from '~/components/icon/EpIcon.vue'

export type IProps = {
  modelValue: string;
}
const props = defineProps<IProps>()
const emits = defineEmits([ 'update:modelValue' ])

const { isDesktop } = useMedia()
const { dialog } = useGlobalDialog()
const vmSlippage = useVModel(props, 'modelValue', emits)

const isShow = ref(false)
const btnContainer = ref<HTMLDivElement | null>(null)

const handleShow = () => {
  if (isDesktop.value) {
    isShow.value = true
  } else {
    dialog({
      component: SwapSlippageSelector,
      componentProps: {
        slippage: vmSlippage.value
      },
    }).onDialogClose((value: string) => {
      vmSlippage.value = value
    })
  }
}

const handleUpdate = (value: string) => {
  vmSlippage.value = value
  isShow.value = false
}
</script>
<style scoped lang="scss">
</style>
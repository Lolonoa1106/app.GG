<template>
  <button
    v-if="!isConnected"
    class="rounded-8e bg-skyblue-radius-gradient py-2 pl-3 pr-4 text-3.5e font-bold !text-white transition-transform hover:scale-105"
    @click="open"
  >
    {{ props.label }}
  </button>
  <div
    v-else
    class="flex w-fit items-center gap-1 rounded-full bg-white p-1 pl-3"
  >
    <!--    <p class="bg-skyblue-gradient bg-clip-text font-bold text-transparent">-->
    <p class="font-bold">
      {{ formattedAddress }}
    </p>
    <EpIcon
      v-if="props.showCopyBtn"
      color="bg-skyblue-gradient bg-clip-text text-transparent cursor-pointer hover:transform hover:scale-105 transition-transform p-1"
      :name="copyIconName"
      size="16"
      @click="copyAddress"
    />
    <div
      class="flex cursor-pointer items-center justify-center rounded-full border-[1px] border-skyblue p-1 transition-transform hover:scale-105"
      @click="disconnect"
    >
      <EpIcon
        color="bg-skyblue-gradient bg-clip-text text-transparent"
        name="power_settings_new"
        size="16"
      />
    </div>
  </div>
</template>
<script setup lang="ts">

import EpIcon from '~/components/icon/EpIcon.vue'
import { useWalletConnect } from '~/composables/useWalletConnect'

export type IProps = {
  showCopyBtn?: boolean
  label?: string
}
const props = withDefaults(defineProps<IProps>(), {
  showCopyBtn: true,
  label: 'Connect',
})

const { open, disconnect, isConnected, formattedAddress, address } = useWalletConnect()

let timout: NodeJS.Timeout | null = null
const copyIconName = ref('copy_all')

const copyAddress = async () => {
  try {
    await navigator.clipboard.writeText(address.value ?? '')
    copyIconName.value = 'check'
    timout = setTimeout(() => {
      copyIconName.value = 'copy_all'
      timout = null
    }, 2000)
  } catch (error) {
    console.error('Failed to copy address:', error)
  }
}
</script>
<style scoped lang="scss">

</style>
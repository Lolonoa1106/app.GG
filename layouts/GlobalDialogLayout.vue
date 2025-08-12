<template>
  <div
    class="global-dialog-layout"
    :style="{
      top: topPos + 'px',
    }"
  >
    <slot v-if="isShow" />
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import { useBodyScrollLock } from '~/composables/useBodyScrollLock'

type IProps = {
  randomKey: string
}
const props = defineProps<IProps>()
const { lockBodyScroll, initBodyScroll } = useBodyScrollLock()

const isShow = ref(false)
const topPos = ref(0)

onMounted(() => {
  isShow.value = true
  topPos.value = document.documentElement.scrollTop
  lockBodyScroll()
})

onBeforeUnmount(() => {
  initBodyScroll()
})
</script>
<style scoped lang="scss">
.global-dialog-layout {
  @apply absolute left-0 z-[3000] flex w-[calc(100%-267px)] ml-[267px] items-center justify-center overflow-hidden p-4 mobile:ml-0 mobile:w-full mobile:p-0;
  height: 100svh;
  background: rgba(255, 251, 246, 0.40);
  backdrop-filter: blur(32px);
}
</style>
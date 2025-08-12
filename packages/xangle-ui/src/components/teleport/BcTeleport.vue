<template>
  <teleport
    v-if="props.isShow"
    to="body"
  >
    <div
      class="teleport-container"
      ref="teleportContainer"
      :style="teleportStyle"
    >
      <slot />
    </div>
  </teleport>
</template>
<script setup lang="ts">

import { computed, ref, watch } from 'vue'

import { ITeleport } from './types'

const props = withDefaults(defineProps<ITeleport>(), {
  align: 'left',
})
const screenWidth = document.documentElement.clientWidth
const screenHeight = document.documentElement.clientHeight

const teleportContainer = ref<HTMLDivElement>()
const teleportStyle = ref({})

const oneRem = computed(()=> {
  if (document) {
    return parseFloat(getComputedStyle(document.documentElement).fontSize)
  }
  return 16
})
const marginForTarget = computed(()=> props.align === 'left' ? 8 : 16)

watch(()=>teleportContainer.value, ()=> {
  if (!teleportContainer.value || !props.targetElement) return

  const targetRect = props.targetElement.getBoundingClientRect()
  const teleportRect = teleportContainer.value.getBoundingClientRect()

  let leftPos
  if (props.align === 'left') {
    leftPos = Math.min(targetRect.left, screenWidth - teleportRect.width - oneRem.value)
  } else {
    leftPos = targetRect.left + (targetRect.width / 2) - (teleportRect.width / 2)
    leftPos = Math.max(Math.min(leftPos, screenWidth - teleportRect.width - oneRem.value), oneRem.value)
  }

  if (targetRect.top / screenHeight > 0.6) {
    teleportStyle.value = {
      bottom: `${screenHeight - window.scrollY - targetRect.top + marginForTarget.value}px`,
      left: `${leftPos}px`,
      'max-height': `${targetRect.top - marginForTarget.value - oneRem.value}px`,
    }
  } else {
    teleportStyle.value = {
      top: `${targetRect.bottom + window.scrollY + marginForTarget.value}px`,
      left: `${leftPos}px`,
      'max-height': `${screenHeight - targetRect.bottom - marginForTarget.value - oneRem.value}px`,
    }
  }
})
</script>
<style scoped lang="scss">
.teleport-container {
  position: absolute;
  z-index: 9999;
  max-width: calc(100% - 2rem);
  overflow: auto;
}
</style>
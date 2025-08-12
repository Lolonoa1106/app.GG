<template>
  <transition
    name="expand"
    @enter="enter"
    @leave="leave"
    @after-enter="afterEnter"
  >
    <slot />
  </transition>
</template>

<script lang="ts" setup>
const enter = (element: Element) => {
  const el = element as HTMLElement
  const { width } = getComputedStyle(element)
  el.style.width = width
  el.style.position = 'absolute'
  el.style.visibility = 'hidden'
  el.style.height = 'auto'
  const { height } = getComputedStyle(element)
  el.style.width = ''
  el.style.position = ''
  el.style.visibility = ''
  el.style.height = '0'
  requestAnimationFrame(() => {
    el.style.height = height
  })
}

const afterEnter = (element: Element) => {
  const el = element as HTMLElement
  el.style.height = 'auto'
}
const leave = (element: Element) => {
  const el = element as HTMLElement
  const height = getComputedStyle(el).height
  el.style.height = height
  requestAnimationFrame(() => {
    el.style.height = '0'
  })
}
</script>

<style lang="scss" scoped>
.expand-enter-active,
.expand-leave-active {
  transition: height 0.3s ease-out;
  overflow: hidden;
}
.expand-enter,
.expand-leave-to {
  height: 0;
}
/* 하드웨어 가속 사용 */
* {
  will-change: height;
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}
</style>

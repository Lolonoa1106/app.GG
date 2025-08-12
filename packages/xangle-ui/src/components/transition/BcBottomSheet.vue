<template>
  <transition>
    <div
      v-if="isShow"
      class="background-overlay"
      @click.self="handleOverlayClicked"
    >
      <div class="bottom-sheet">
        <slot />
      </div>
    </div>
  </transition>
</template>

<script lang="ts" setup>
import { watch } from 'vue'

import { useBodyScrollLock } from '../../composables/useBodyScrollLock'


const props = defineProps<{ isShow: boolean }>()

const emit = defineEmits([ 'onOverlayClick', 'update:isShow' ])
const { lockBodyScroll, initBodyScroll } = useBodyScrollLock()

function handleOverlayClicked() {
  emit('update:isShow', false)
  emit('onOverlayClick')
}

watch(
  () => props.isShow,
  () => {
    if (props.isShow) {
      lockBodyScroll()
    } else {
      initBodyScroll()
    }
  },
)
</script>

<style lang="scss" scoped>
.background-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  width: 100%;
  height: 100%;
}

.bottom-sheet {
  width: 100%;
  position: absolute;
  z-index: 1001; // 쟁글 헤더가 999여서 1001로 했습니다.
  bottom: 0;
  display: flex;
  justify-content: center;
}

.background-overlay.v-enter-from,
.background-overlay.v-leave-to {
  opacity: 0;
}

.background-overlay.v-enter-active,
.background-overlay.v-leave-active {
  transition: opacity 0.4s;
}

.background-overlay.v-enter-from .bottom-sheet,
.background-overlay.v-leave-to .bottom-sheet {
  transform: translate3d(0, 100%, 0);
}

.background-overlay.v-enter-active .bottom-sheet,
.background-overlay.v-leave-active .bottom-sheet {
  transition: transform 0.4s;
}
</style>
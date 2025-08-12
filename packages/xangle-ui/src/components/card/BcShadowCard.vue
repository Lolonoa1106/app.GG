<template>
  <div class="bc-shadow-card">
    <slot />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue'

// TODO: 추 후 내부 컨텐츠 width가 부모보다 크면 100% 작으면 width를 inherit로 하는 것 검토하기 (드롭다운 때문)
export interface IBcShadowCardProps {
  shadowColor?: string
  cardWidth?: string
  cardMaxHeight?: string
  overflowY?: string
}

const props = withDefaults(defineProps<IBcShadowCardProps>(), {
  shadowColor: 'var(--bc-shadowColor)',
  cardWidth: '352px',
  overflowY: 'auto',
})

const shadowColor = computed(() => props.shadowColor)
const cardWidth = computed(() => props.cardWidth)
const cardMaxHeight = computed(() => props.cardMaxHeight)
</script>

<style lang="scss" scoped>
.bc-shadow-card {
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  box-sizing: border-box;
  box-shadow: v-bind(shadowColor);
  background-color: rgba(var(--bc-black), var(--o08));
  z-index: 100;
  width: v-bind(cardWidth);
  max-height: v-bind(cardMaxHeight);
  overflow-y: v-bind(overflowY);
  border: 1px solid rgba(var(--bc-gray), var(--o02));
  backdrop-filter: blur(32px);

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(var(--bc-gray), var(--o04));
    border-radius: 4px;
  }
}
</style>
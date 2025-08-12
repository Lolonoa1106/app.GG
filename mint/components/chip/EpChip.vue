<script setup lang="ts">
import { getBorderRadius } from '~/utils/style'

interface IProps {
  label: string;
  value: unknown;
  bold?: boolean;
  borderRadius?: number | string;
  active: boolean;
}

const props = withDefaults(defineProps<IProps>(), {
  bold: true,
  active: false,
})

const emits = defineEmits([ 'click' ])

const borderRadius = computed(() => {
  return `${props.borderRadius ?? getBorderRadius()}px`
})
</script>

<template>
  <div
    class="chip-wrapper"
    :class="{ active: active }"
    @click="emits('click', value)"
  >
    <span
      class="chip"
      :class="[bold && 'font-bold']"
    >{{ label }}</span>
  </div>
</template>

<style scoped lang="scss">
.chip-wrapper {
  @apply max-w-fit truncate px-2 py-1 cursor-pointer bg-primary/20 text-primary flex border border-primary;
  border-radius: v-bind(borderRadius);
  transition: all 0.3s ease;

  &:not(.active):hover {
    @apply bg-primary/40;
  }

  &.active {
    @apply bg-primary text-white;
  }

  .chip {
    @apply truncate text-xs;
  }
}
</style>
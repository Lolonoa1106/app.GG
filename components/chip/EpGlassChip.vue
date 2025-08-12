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
  @apply min-w-[50px] max-w-fit p-1 cursor-pointer flex items-center justify-center border border-gray/20;
  border-radius: v-bind(borderRadius);
  transition: all 0.3s ease;

  &:not(.active):hover {
    @apply bg-dark/10;
  }

  &.active {
    @apply bg-primary text-white;
  }

  .chip {
    @apply text-sm;
  }
}
</style>
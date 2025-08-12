<script setup lang="ts">
interface IProps {
  label: string
  value?: unknown
}

defineProps<IProps>()

const emits = defineEmits([ 'click' ])
</script>

<template>
  <button
    class="button"
    @click="emits('click', value)"
  >
    <slot name="prefix" />
    <slot name="middle">
      <span>{{ label }}</span>
    </slot>
    <slot name="suffix" />
  </button>
</template>

<style scoped lang="scss">
.button {
  @apply flex items-center justify-center gap-x-2 p-2 font-bold text-primary rounded-primary;
  transition: all 0.3s ease;

  &:hover {
    @apply bg-primary/10;
  }

  &:active {
    @apply bg-primary/20;
  }
}
</style>
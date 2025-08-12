<template>
  <button
    :class="[
      'button',
      `bg-${bgColor}`,
      variant,
      align,
      {'!pointer-events-none': isLoading || disabled},
      {'gradient-button':isGradient},
    ]"
    :disabled="disabled"
    @click="emits('click', props.value)"
  >
    <BcLoading
      v-if="isLoading"
      color="white"
      class="!h-6 !w-6"
    />
    <template v-else>
      <slot name="prefix" />
      <span>{{ label }}</span>
      <slot name="suffix" />
    </template>
  </button>
</template>
<script setup lang="ts">

import { BcLoading } from 'xangle-ui'

import Spinner from '~/components/loading/Spinner.vue'

interface IProps {
  label: string;
  value?: unknown;
  variant?: 'solid' | 'border';
  labelAlign?: 'left' | 'center' | 'right';
  disabled?: boolean;
  isLoading?: boolean;
  bgColor?:
      | 'primary'
      | 'secondary'
      | 'skyblue'
      | 'primary-gradient'
      | 'skyblue-gradient'
      | 'skyblue-radius-gradient'
      | 'secondary-gradient';
}

const props = withDefaults(defineProps<IProps>(), {
  variant: 'solid',
  bgColor: 'primary',
})

const emits = defineEmits([ 'click' ])

const isGradient = computed(() => {
  return props.bgColor?.toString().endsWith('-gradient')
})

const align = computed(() => {
  switch (props.labelAlign) {
    case 'left':
      return 'justify-start'
    case 'center':
      return 'justify-center'
    case 'right':
      return 'justify-end'
    default:
      return 'justify-start'
  }
})

const handleClick = () => {
  if (!props.disabled && !props.isLoading) {
    emits('click', props.value)
  }
}
</script>
<style scoped lang="scss">
.button {
  @apply relative overflow-hidden px-6 py-3 text-white rounded-full flex items-center gap-2 transition-all;

  &::after {
    content: "";
    @apply absolute inset-0;
    background-color: transparent;
    transition: background-color 0.3s ease;
    pointer-events: none;
  }

  &:hover::after {
    background-color: rgba(0, 0, 0, 0.1);
  }

  &:active::after {
    background-color: rgba(0, 0, 0, 0.1);
  }

  &:disabled {
    @apply opacity-20;
  }

  &.solid {
    @apply text-white;
    height: 100%;
  }

  &.border {
    @apply text-dark;
    border: 1px solid rgb(255, 28, 230);
  }

  &.gradient-button {
    transition: transform 0.3s ease;
    
    &:hover {
      transform: scale(1.05);
      
      &::after {
        background-color: transparent;
      }
    }
  }
}
</style>

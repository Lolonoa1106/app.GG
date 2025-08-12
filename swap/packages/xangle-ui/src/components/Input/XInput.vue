<template>
  <div
    :class="['x-input-container', state, type]"
  >
    <slot name="prefix" />
    <input
      class="input"
      :type="type"
      :data-maska="mask"
      v-maska
      :value="_value"
      :placeholder="placeholder"
      :disabled="disabled"
      :maxlength="maxlength"
      :readonly="readonly"
      :name="name"
      @input="handleInput"
      @change="$emit('change', $event)"
      @focusin="$emit('focusin', $event)"
      @focusout="$emit('focusout', $event)"
      @keyup="$emit('keyup', $event)"
      @mouseleave="$emit('mouseleave', $event)"
      @mousemove="$emit('mousemove', $event)"
    >
    <slot name="suffix" />
  </div>
</template>

<script setup lang="ts">
import { useDebounceFn, useVModel } from '@vueuse/core'
import { vMaska } from 'maska'

import { XInputProps } from './x-input.types'

const props = withDefaults(defineProps<XInputProps>(), {
  type: 'text',
  state: null,
  debounce: 0
})

const emits = defineEmits([
  'update:modelValue',
  'change',
  'focusin',
  'focusout',
  'input',
  'keyup',
  'mouseleave',
  'mousemove',
])
const _value = useVModel(props, 'modelValue')

const handleInput = useDebounceFn((e: Event) => {
  emits('update:modelValue', (e.target as HTMLInputElement).value)
}, props.debounce)

</script>

<style scoped lang="scss">
.x-input-container {
  @apply flex h-[2.5em] gap-[0.5em] rounded-[0.5em] bg-dark/5 p-[0.5em] text-dark transition border-[1px] border-transparent items-center;
  backdrop-filter: blur(64px);

  .input{
    @apply bg-transparent text-[0.88em] outline-none w-full;
  }

  // default
  &:focus-within:has(.input:enabled:read-write) {
    @apply border-[1px] border-theme;
    box-shadow: 0 0 16px 0 rgba(var(--bc-theme), 0.2);
  }

  &:hover:has(.input:enabled:read-write) {
    @apply bg-dark/10;
  }


  &.success {
    @apply bg-green/5 text-green;

    &:focus-within:has(.input:enabled:read-write) {
      @apply border-green;
      box-shadow: 0 0 16px 0 rgba(var(--bc-green), 0.2);
    }

    &:hover:has(.input:enabled:read-write) {
      @apply bg-green/10;
    }
  }

  &.fail {
    @apply bg-red/5 text-red;

    &:focus-within:has(.input:enabled:read-write) {
      @apply border-red;
      box-shadow: 0 0 16px 0 rgba(var(--bc-red), 0.2);
    }

    &:hover:has(.input:enabled:read-write) {
      @apply bg-red/10;
    }
  }

  &:has(.input:disabled) {
    @apply opacity-20 cursor-not-allowed;
    * {
      @apply cursor-not-allowed;
    }
  }

  &.dropdown {
    @apply cursor-pointer;
    * {
      @apply cursor-pointer;
    }
  }

  &:not(.dropdown):has(.input:read-only) {
    @apply cursor-default bg-dark/[.025];
    * {
      @apply cursor-default;
    }
  }
}
</style>

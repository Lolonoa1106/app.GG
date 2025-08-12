<template>
  <div class="bc-input-container">
    <BcLabelWrapper
      :label="label"
      :value="modelValue"
      :max-counter="maxCounter"
    >
      <XInput
        ref="inputEl"
        :type="_type"
        :mask="mask"
        v-model="_value"
        @change="$emit('change', $event)"
        @focusin="$emit('focusin', $event)"
        @focusout="$emit('focusout', $event)"
        @keyup="$emit('keyup', $event)"
        @mouseleave="$emit('mouseleave', $event)"
        @mousemove="$emit('mousemove', $event)"
        :placeholder="placeholder"
        :disabled="disabled"
        :maxlength="maxCounter"
        :readonly="readonly || dropdown"
        :name="name"
        :state="state"
        :debounce="debounce"
      >
        <template #prefix>
          <BcIcon
            class="min-w-[24px]"
            v-if="leftIcon"
            :icon="leftIcon"
            svg
            @click="emit('onLeftIconClick')"
          />
          <slot name="prefix" />
        </template>
        <template #suffix>
          <BcIcon
            class="min-w-[24px]"
            v-if="rightIcon"
            :icon="rightIcon"
            svg
            @click="emit('onRightIconClick')"
          />
          <slot name="suffix" />
          <BcIcon
            class="min-w-[24px]"
            v-if="clearButton && modelValue && modelValue.length > 0"
            icon="x"
            @click="handleClear"
            svg
          />
        </template>
      </XInput>
    </BcLabelWrapper>

    <ValidationMessage
      :message="message"
      :state="state"
      :message-icon="messageIcon"
    />
  </div>
</template>

<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { computed, ref } from 'vue'

import BcLabelWrapper from '../common/BcLabelWrapper.vue'
import BcIcon from '../icon/BcIcon.vue'
import ValidationMessage from '../validation-message/ValidationMessage.vue'
import XInput from './XInput.vue'

export type BcInputProps = {
  modelValue: string | undefined;
  disabled?: boolean;
  placeholder?: string;
  label?: string;
  leftIcon?: string;
  rightIcon?: string;
  clearButton?: boolean;
  maxCounter?: number;
  type?: 'text' | 'password' | 'number' | 'dropdown';
  readonly?: boolean;
  message?: string;
  messageIcon?: string;
  state?: 'success' | 'fail' | null;
  ellipsis?: boolean;
  dropdown?: boolean;
  isPrefix?: boolean;
  isSuffix?: boolean;
  mask?: string;
  name?: string;
  debounce?: number;
};

const props = withDefaults(defineProps<BcInputProps>(), {
  type: 'text',
  state: null,
  messageIcon: 'warning',
  debounce: 0,
})

const inputEl = ref<HTMLInputElement | null>(null)

const emit = defineEmits([
  'update:modelValue',
  'change',
  'focusin',
  'focusout',
  'input',
  'keyup',
  'mouseleave',
  'mousemove',
  'onLeftIconClick',
  'onRightIconClick',
])
const _value = useVModel(props, 'modelValue')

const _type = computed(()=> props.dropdown ? 'dropdown' : props.type)

function handleClear() {
  emit('update:modelValue', '')
}
</script>

<style scoped lang="scss">
.bc-input-container {
  @apply flex flex-col gap-1;
}
</style>

<template>
  <div
    v-if="messageIcon && message"
    :class="['validation-message-container', stateMessage]"
  >
    <bc-icon
      v-if="messageIcon"
      :icon="messageIcon"
      :color="messageIconColor"
      svg
    />
    <span class="text-3e">{{ message }}</span>
  </div>
</template>

<script setup lang="ts">

import { computed } from 'vue'

import BcIcon from '../icon/BcIcon.vue'

export type ValidationMessageProps = {
  message?: string
  state?: 'success' | 'fail' | null
  messageIcon?: string
}

const props = withDefaults(defineProps<ValidationMessageProps>(), {
  state: null,
  messageIcon: 'warning',
})

const stateMessage = computed(()=>{
  switch (props.state) {
    case 'success':
      return 'text-green'
    case 'fail':
      return 'text-red'
    default:
      return 'text-dark/40'
  }
})

const messageIconColor = computed(()=>{
  switch (props.state){
    case 'success':
      return 'green'
    case 'fail':
      return 'red'
    default:
      return 'dark'
  }
})
</script>

<style scoped lang="scss">
.validation-message-container{
  @apply flex gap-2e items-center;
}
</style>
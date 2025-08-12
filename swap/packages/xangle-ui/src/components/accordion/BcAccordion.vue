<template>
  <div
    class="bc-accordion-container"
    :class="[isShow ? 'expand' : 'contract']"
  >
    <div
      class="title-wrapper"
      @click="emits('update:isShow')"
    >
      <span class="title">{{ label }}</span>
      <BcIcon
        class="expand-icon"
        icon="caret-down"
        size="24px"
      />
    </div>
    <BcSlide>
      <div v-if="isShow">
        <slot />
      </div>
    </BcSlide>
  </div>
</template>

<script lang="ts" setup>
import { IBcAccordionProps } from '@/components/accordion/accordion.types'

import BcIcon from '../icon/BcIcon.vue'
import BcSlide from '../transition/BcSlide.vue'

defineProps<IBcAccordionProps>()
const emits = defineEmits([ 'update:isShow' ])
</script>

<style lang="scss" scoped>
.bc-accordion-container {
  @apply flex flex-col rounded-lg gap-y-4 p-4;

  &, & * {
    transition: all 0.3s ease;
  }

  .title-wrapper {
    @apply flex items-center justify-between rounded-lg cursor-pointer;

    .title {
      @apply text-dark font-bold text-sm;
    }
  }

  &.expand {
    @apply bg-primary/10 hover:bg-primary/20;

    .title {
      @apply text-primary;
    }

    .expand-icon {
      @apply rotate-180;
    }
  }

  &.contract {
    &:hover {
      @apply bg-dark/10;
    }

    .expand-icon {
      @apply rotate-0;
    }
  }
}
</style>

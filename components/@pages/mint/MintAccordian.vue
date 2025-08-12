<template>
  <BcAccordion
    class="w-full !rounded-4e bg-gray/10"
    :is-show="isExpand"
    :label="title"
    @update:is-show="isExpand = !isExpand"
  >
    <div class="flex w-full flex-col gap-4 text-xs">
      {{ description }}
    </div>
  </BcAccordion>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { BcAccordion } from 'xangle-ui'

type IProps = {
  title: string;
  description: string;
};
const props = defineProps<IProps>()

const isExpand = ref(false)
</script>
<style scoped lang="scss">
</style>

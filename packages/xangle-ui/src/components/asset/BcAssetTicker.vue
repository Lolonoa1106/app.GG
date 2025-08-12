<template>
  <div class="bc-asset-ticker-container">
    <bc-asset-coin :image-src="imageSrc" />
    <div class="bc-title-wrapper">
      <span class="title">{{ label }}</span>
      <span class="desc">{{ desc }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import BcAssetCoin from './BcAssetCoin.vue'

export interface IBcAssetTicker {
  imageSrc: string
  label: string
  desc?: string
  isTitleHorizontal?: boolean
}

const props = defineProps<IBcAssetTicker>()

const titleWrapperFlexDirection = computed(() => {
  if (props.isTitleHorizontal) return 'row'
  return 'column'
})

const titleWrapperAlignItems = computed(() => {
  if (props.isTitleHorizontal) return 'center'
  return 'initial'
})

const descMarginLeft = computed(() => {
  if (props.isTitleHorizontal) return '8px'
  return 'initial'
})
</script>

<style lang="scss" scoped>
.bc-asset-ticker-container {
  display: flex;

  .bc-title-wrapper {
    display: flex;
    flex-direction: v-bind(titleWrapperFlexDirection);
    margin-left: 8px;
    align-items: v-bind(titleWrapperAlignItems);
    .title {
      font-weight: 700;
      font-size: 14px;
      line-height: 17px;
      color: var(--bc-dark);
    }
    .desc {
      font-weight: 400;
      font-size: 12px;
      line-height: 15px;
      color: rgba(var(--bc-dark), var(--o04));
      margin-left: v-bind(descMarginLeft);
    }
  }
}
</style>

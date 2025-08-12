<template>
  <div
    :class="[
      'bc-dropdown-menu-item-container',
      { disabled },
      { 'category-title': isCategoryTitle },
      { selected: selectedItem && value === selectedItem.value },
    ]"
    @click="handleClick"
  >
    <div class="item-wrapper">
      <div
        v-if="iconName || imageSrc || isUserImage"
        class="image-wrapper"
      >
        <bc-icon
          v-if="iconName"
          :icon="iconName"
          :size="iconSize"
          :color="selectedItem && value === selectedItem.value ? 'theme' : undefined"
          class="image-icon"
        />
        <bc-user-image
          v-if="isUserImage"
          :image-src="userImageSrc"
          :size="iconSize"
          :is-dark="isDark"
        />
        <bc-asset-coin
          v-if="imageSrc"
          :image-src="imageSrc"
          :width="iconSize"
        />
      </div>

      <div class="label-wrapper flex flex-col">
        <div class="flex items-center gap-2">
          <span class="text font-bold">{{ label }}</span>
          <span
            v-if="subText"
            class="sub-text"
          >{{ subText }}</span>
        </div>
        <span
          v-if="desc"
          class="sub-text"
        >{{ desc }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { useInject } from '../../../composables/useInject'
import { DROPDOWN_PROVIDE } from '../../../constant/provide.constant'
import BcAssetCoin from '../../asset/BcAssetCoin.vue'
import BcIcon from '../../icon/BcIcon.vue'
import BcUserImage from '../../image/BcUserImage.vue'
import type { DropdownProvide } from '../composable/useDropdownProvide'
import type { IBcDropdownMenuItem } from '../dropdown.type'

const props = withDefaults(defineProps<IBcDropdownMenuItem>(), {
  padding: '8px',
  hoverColor: 'rgba(var(--bc-dark), var(--o01))',
  imageWidth: 'auto',
  iconSize: '16px',
  minHeight: 'auto',
  maxHeight: 'none',
  borderRadius: '4px',
  fontSize: '14px',
  isDepth: false,
  disabled: false,
  isDark: false,
})

const padding = computed(() => props.padding)
const imageWidth = computed(() => props.imageWidth)
const hoverColor = computed(() => props.hoverColor)
const minHeight = computed(() => props.minHeight)
const maxHeight = computed(() => props.maxHeight)
const borderRadius = computed(() => props.borderRadius)
const fontSize = computed(() => props.fontSize)
const depthMargin = computed(() => (props.isDepth ? '16px' : ''))
const isUserImage = computed(() => props.isUsingUserImage || props.userImageSrc)
const minWidth = computed(()=> props.minWidth)

const { value: selectedVal, selectedItem } = useInject<DropdownProvide>(DROPDOWN_PROVIDE)
const handleClick = () => {
  if (props.disabled) return
  if (selectedVal)
    selectedVal.value = props.value
}
</script>

<style lang="scss" scoped>
.bc-dropdown-menu-item-container {
  display: flex;
  align-items: center;
  width: 100%;
  padding: v-bind(padding);
  box-sizing: border-box;
  min-height: v-bind(minHeight);
  max-height: v-bind(maxHeight);
  min-width: v-bind(minWidth);
  cursor: default;
  transition: 0.3s;

  @media all and (max-width: 840px) {
    border-radius: v-bind(borderRadius);
  }

  &.selected {
    background-color: rgba(var(--bc-theme), var(--o01));

    .item-wrapper {
      .text {
        color: rgba(var(--bc-theme), var(--o1));
      }
    }
  }

  &.category-title {
    .item-wrapper {
      .text {
        font-size: 12px;
        font-weight: bold;
        line-height: 1.5;
        color: rgba(var(--bc-dark), var(--o04));
      }
    }
  }

  &.disabled {
    .item-wrapper {
      opacity: 0.2;

      .text,
      .image-icon {
        color: rgba(var(--bc-dark), var(--o1));
        font-weight: 700;
        font-size: 14px;
      }
    }
  }

  &:hover:not(.disabled, .selected, .category-title) {
    cursor: pointer;
    background-color: v-bind(hoverColor);
  }

  .item-wrapper {
    display: flex;
    align-items: center;
    margin-left: v-bind(depthMargin);
    column-gap: 8px;

    .image-wrapper {
      display: flex;
      align-items: center;
      column-gap: 8px;

      width: v-bind(imageWidth);

      .image-icon {
        color: var(--bc-txtPrimary);
      }

      .image {
        width: 100%;
      }
    }

    .sub-text {
      font-size: 12px;
      color: rgba(var(--bc-dark), var(--o04));
    }

    .text {
      font-size: v-bind(fontSize);
      font-weight: bold;
      color: rgba(var(--bc-dark), var(--o1));
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}
</style>
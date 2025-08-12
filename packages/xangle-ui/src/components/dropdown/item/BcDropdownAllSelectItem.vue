<template>
  <div
    :class="[
      'bc-dropdown-menu-item-container',
      { disabled },
      { selected }
    ]"
    @click="handleClick"
  >
    <div class="item-wrapper">
      <span class="text"> {{ label }} </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { useInject } from '../../../composables/useInject'
import { DROPDOWN_PROVIDE } from '../../../constant/provide.constant'
import type { DropdownProvide } from '../composable/useDropdownProvide'

interface Props {
    padding: string
    hoverColor: string
    minHeight: string
    maxHeight: string
    borderRadius: string
    fontSize: string
    label?: string
    value?: string
    minWidth?: string
    disabled: boolean
}
const props = withDefaults(defineProps<Props>(), {
  padding: '8px',
  minWidth: 'auto',
  hoverColor: 'rgba(var(--bc-dark), var(--o01))',
  minHeight: 'auto',
  maxHeight: 'none',
  borderRadius: '4px',
  fontSize: '14px',
  label: 'All',
  disabled: false
})


const padding = computed(() => props.padding)
const hoverColor = computed(() => props.hoverColor)
const minHeight = computed(() => props.minHeight)
const maxHeight = computed(() => props.maxHeight)
const borderRadius = computed(() => props.borderRadius)
const fontSize = computed(() => props.fontSize)
const minWidth = computed(()=> props.minWidth)

const { value: selectedVal, selectedItem } = useInject<DropdownProvide>(DROPDOWN_PROVIDE)
const handleClick = () => {
  selectedVal.value = ''
}
const selected = computed(()=>{
  return selectedItem.value.label === ''
})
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
  gap: 8px;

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

    }
  }

  &:hover:not(.disabled, .category-title) {
    cursor: pointer;
    background-color: v-bind(hoverColor);
  }

  .item-wrapper {
    display: flex;
    align-items: center;
    column-gap: 8px;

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
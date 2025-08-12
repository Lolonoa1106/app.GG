<template>
  <div
    class="bc-dropdown-wrapper-container"
    ref="dropdownWrapperEl"
  >
    <template v-if="isUseMobileBottomSheet && isMn">
      <div @click="handleActivatorClick">
        <slot
          :is-show="_isShow"
          name="activator"
        />
      </div>
      <bc-bottom-sheet
        v-model:is-show="_isShow"
        class="bottom-sheet-wrapper"
        @on-overlay-click="handleOutsideClick"
      >
        <div class="bottom-sheet-inner">
          <bc-bottom-sheet-header />
          <div class="bottom-sheet-inner-title-wrapper">
            <p class="title">
              {{ bottomSheetTitle }}
            </p>
            <div
              v-if="useBottomSheetXButton"
              class="x-button-wrapper"
              @click="handleOutsideClick"
            >
              <BcIcon
                icon="bc-x"
                size="18px"
              />
            </div>
          </div>
          <div class="bottom-sheet-inner-content-wrapper">
            <slot />
          </div>
        </div>
      </bc-bottom-sheet>
    </template>

    <bc-tooltip-wrapper
      v-else
      v-model:is-show="_isShow"
      :is-use-mobile-bottom-sheet="isUseMobileBottomSheet"
      :left-margin="leftMargin"
      :tooltip-position="tooltipPosition"
      :top-margin="topMargin"
      :trigger-type="triggerType"
      :width="width"
      :z-index="zIndex"
      :disabled="disabled"
      :target="target"
      :lock-outside-click="lockOutsideClick"
    >
      <template #activator>
        <slot
          :is-show="isShow"
          name="activator"
        />
      </template>
      <bc-shadow-card
        :card-width="parsedCardWidth"
        :shadow-color="cardShadowColor"
        :card-max-height="dropdownMaxHeight"
      >
        <slot />
      </bc-shadow-card>
    </bc-tooltip-wrapper>
  </div>
</template>

<script lang="ts" setup>
import { useVModel } from '@vueuse/core'
import { computed, ref } from 'vue'

import { IBcDropdownWrapperProps } from '../../components/dropdown/dropdown.type'
import { useBrowserResize } from '../../composables/useBrowserResize'
import { parseDomSizeValue } from '../../utils/string.utils'
import BcShadowCard from '../card/BcShadowCard.vue'
import BcIcon from '../icon/BcIcon.vue'
import BcTooltipWrapper from '../Tooltip/BcTooltipWrapper.vue'
import BcBottomSheet from '../transition/BcBottomSheet.vue'
import BcBottomSheetHeader from '../transition/BcBottomSheetHeader.vue'

const { isMn } = useBrowserResize()
const props = withDefaults(defineProps<IBcDropdownWrapperProps>(), {
  triggerType: 'click',
})
defineEmits([ 'update:isShow' ])
const bottomSheetHeight = computed(() => props.bottomSheetHeight || 'initial')
const dropdownWrapperEl = ref<HTMLDivElement | null>(null)

const dropdownMaxHeight = computed(()=>{
  if (!dropdownWrapperEl.value) return '200px'
  const { top, height } = dropdownWrapperEl.value.getBoundingClientRect()
  const viewportHeight = window.innerHeight

  if (top > viewportHeight * 0.8) {
    return undefined
  }
  const distanceFromElementToBottom = viewportHeight - (top + height) - 16
  return `${distanceFromElementToBottom}px`
})

const parsedCardWidth = computed(() =>{
  if (props.cardWidth && props.cardWidth !== '100%') return parseDomSizeValue(props.cardWidth)
  if (!dropdownWrapperEl.value) return '100%'
  const { width } = dropdownWrapperEl.value.getBoundingClientRect()
  
  return `${width + 8}px` // scrollbar width만큼 더해야 가로 스크롤바가 생기지 않음
})

const _isShow = useVModel(props, 'isShow')

const handleActivatorClick = () => {
  _isShow.value = !_isShow.value
}

const handleOutsideClick = () => {
  _isShow.value = false
}

const dropdownWrapperWidth = computed(() => props.width)



</script>

<style lang="scss" scoped>
.bc-dropdown-wrapper-container {
  width: v-bind(dropdownWrapperWidth);

  .bottom-sheet-inner {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    max-height: calc(100vh - 256px);
    background-color: rgba(var(--bc-white), var(--o08));
    backdrop-filter: blur(32px);
    box-shadow: 0px -32px 64px rgba(var(--bc-theme), var(--o02));
    border-radius: 16px 16px 0 0;
    padding: 8px;

    .bottom-sheet-inner-title-wrapper {
      width: 100%;
      position: relative;

      display: flex;
      justify-content: center;
      align-items: center;

      .title {
        font-size: 16px;
        font-weight: bold;
        color: var(--bc-txtPrimary);
        padding: 16px;
      }

      .x-button-wrapper {
        padding: 8px;
        box-sizing: border-box;
        border-radius: 8px;

        position: absolute;
        right: 8px;
        cursor: pointer;

        &:hover {
          background-color: rgba(var(--bc-dark), var(--o01));
        }
      }
    }

    .bottom-sheet-inner-content-wrapper {
      width: 100%;
      height: v-bind(bottomSheetHeight);
      overflow-y: auto;

      &::-webkit-scrollbar {
        width: 4px;
      }

      &::-webkit-scrollbar-thumb {
        background: rgba(var(--bc-gray), var(--o04));
        border-radius: 4px;
      }
    }
  }
}
</style>
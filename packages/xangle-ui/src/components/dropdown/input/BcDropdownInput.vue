<template>
  <BcInput
    :class="['bc-dropdown-input-container', {'font-bold': !!selectedLabel}]"
    :model-value="selectedLabel"
    :placeholder="loading ? '' : placeholder"
    :left-icon="inputIcon"
    :ellipsis="isEllipsis"
    :disabled="disabled"
    :is-prefix="!!selectedItem?.imageSrc || !!icon"
    :is-suffix="true"
    :state="state"
    dropdown
  >
    <template
      v-if="selectedItem?.imageSrc"
      #prefix
    >
      <img
        :src="selectedItem.imageSrc"
        alt="icon"
        class="image h-5 w-5 rounded-full object-cover"
        @error="handleImgError"
      >
    </template>
    <template #suffix>
      <BcLottie
        v-if="loading"
        :width="width"
        :path="loadingLottiePath"
      />
      <BcIcon
        v-else
        :class="['expend-icon min-w-[24px]', isShow ? 'expend' : 'contract']"
        color="dark"
        icon="caret-down"
      />
    </template>
  </BcInput>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { useInject } from '../../../composables/useInject'
import { DROPDOWN_PROVIDE } from '../../../constant/provide.constant'
import BcIcon from '../../icon/BcIcon.vue'
import BcInput from '../../Input/BcInput.vue'
import BcLottie from '../../lottie/BcLottie.vue'
import type { DropdownProvide } from '../composable/useDropdownProvide'

export interface IBcDropdownInputProps {
  placeholder?: string
  disabled?: boolean
  isEllipsis?: boolean
  width?: string
  state?: 'success' | 'fail' | null
  loading?: boolean
  activeAllSelect?: boolean
  allSelectLabel?: string
  icon?: string
}

const props = defineProps<IBcDropdownInputProps>()
const { selectedItem, isShow } = useInject<DropdownProvide>(DROPDOWN_PROVIDE)

const inputIcon = computed(()=>{
  if (selectedItem.value.imageSrc){
    return undefined
  }
  if (selectedItem.value.iconName){
    return sanitizeIconName(selectedItem.value.iconName)
  }
  return props.icon
})

const sanitizeIconName = (iconName?: string) => iconName?.replace('bc-', '')

const selectedLabel = computed(() => {
  if (!props.activeAllSelect)
    return selectedItem.value.label || ''
  return !selectedItem.value.value ? props.allSelectLabel || '' : selectedItem.value.label || ''
})
const width = computed(()=> props.width)

function handleImgError(e: Event) {
  const imgEl = e.target as HTMLImageElement
  if (imgEl)
    imgEl.src = 'https://globalstatic.xangle.io/images/default/project-logo.png'
}

const loadingLottiePath = computed(()=>{
  return 'https://globalstatic.xangle.io/lottie/processing_thema.json'
})

</script>

<style lang="scss" scoped>
.bc-dropdown-input-container{
  width: v-bind(width);

  .expend-icon {
    transform-origin: center;
    transition: transform 0.3s ease;
  }
  .expend {
    transform: rotate(180deg);
  }

  .contract {
    transform: rotate(360deg);
  }
}

</style>

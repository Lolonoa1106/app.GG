<template>
  <div class="bc-dropdown-container flex flex-col gap-1">
    <BcLabelWrapper :label="label">
      <BcDropdownWrapper
        v-model:isShow="isShow"
        :is-use-mobile-bottom-sheet="isUseMobileBottomSheet"
        :width="width"
        v-bind="dropdownOptions"
        :tooltip-width="tooltipWidth"
        :disabled="disabled"
        :target="target"
        lock-outside-click
      >
        <template #activator>
          <slot
            name="activator"
            :is-show="isShow"
          >
            <BcDropdownInput
              :width="width"
              :is-ellipsis="!!width"
              :placeholder="placeholder"
              :state="state"
              :loading="loading"
              :disabled="disabled"
              :all-select-label="allSelectLabel"
              :active-all-select="activeAllSelect"
              :icon="icon"
            />
          </slot>
        </template>
        <OnClickOutside @trigger="handleOutsideClick">
          <div
            v-if="search"
            class="p-2"
          >
            <BcInput
              v-model="searchVal"
              left-icon="search"
              :placeholder="searchPlaceholder"
            />
          </div>
        </OnClickOutside>
        <slot
          :list="filteredList"
        >
          <!-- fallback 기본 아이템 -->
          <BcDropdownAllSelectItem
            v-if="activeAllSelect"
            :label="allSelectLabel"
            :value="''"
            :min-width="width"
          />
          <UseVirtualList
            :options="{itemHeight: 37}"
            :list="filteredList"
            height="100%"
          >
            <template #default="list">
              <BcDropdownMenuItem
                :key="list.data.value"
                :desc="list.data.desc"
                :disabled="list.data.disabled"
                :icon-name="list.data.iconName"
                :image-src="list.data.imageSrc"
                :sub-text="list.data.subText"
                :label="list.data.label"
                :value="list.data.value"
                :min-width="width"
              />
            </template>
          </UseVirtualList>
        </slot>
      </BcDropdownWrapper>
    </BcLabelWrapper>
    <ValidationMessage
      :message="message"
      :state="state"
      :message-icon="messageIcon"
    />
  </div>
</template>

<script lang="ts" setup>
import { OnClickOutside, UseVirtualList } from '@vueuse/components'
import { useVModel } from '@vueuse/core'
import { computed, ref, toRefs, watch } from 'vue'

import BcLabelWrapper from '../common/BcLabelWrapper.vue'
import BcInput from '../Input/BcInput.vue'
import ValidationMessage from '../validation-message/ValidationMessage.vue'
import BcDropdownWrapper from './BcDropdownWrapper.vue'
import { useDropdownProvide } from './composable/useDropdownProvide'
import { IBcDropdownProps } from './dropdown.type'
import BcDropdownInput from './input/BcDropdownInput.vue'
import BcDropdownAllSelectItem from './item/BcDropdownAllSelectItem.vue'
import BcDropdownMenuItem from './item/BcDropdownMenuItem.vue'


const emit = defineEmits([ 'getSelectedItem', 'update:modelValue', 'change' ])

const props = withDefaults(defineProps<IBcDropdownProps>(), {
  isUseMobileBottomSheet: false,
  messageIcon: 'warning',
  state: null,
  activeAllSelect: false,
  allSelectLabel: 'All',
})


const _value = useVModel(props, 'modelValue')
const { list: _list } = toRefs(props)
const searchVal = ref('')

const filteredList = computed(() => {
  const searchLower = searchVal.value.toLowerCase()

  if (searchVal.value === '') return _list.value

  return _list.value.filter(item => {
    const labelMatch = item.label.toLowerCase().includes(searchLower)
    const subTextMatch = item.subText?.toLowerCase().includes(searchLower) || false
    const descMatch = item.desc?.toLowerCase().includes(searchLower) || false
    
    return labelMatch || subTextMatch || descMatch
  })
})

const { isShow, selectedItem } = useDropdownProvide({
  list: _list,
  value: _value,
})

const handleOutsideClick = () =>{
  isShow.value = false
  // tooltipWrapper의 activator click과 겹쳐서 부득이하게 사용했습니다. 추 후 드롭다운 리팩토링 시 제거할 예정입니다.
  setTimeout(()=>{
    isShow.value = false
  }, 50)
}

watch(_value, () => {
  emit('getSelectedItem', selectedItem.value)
  emit('change', selectedItem.value)
})



</script>

<style lang="scss" scoped></style>
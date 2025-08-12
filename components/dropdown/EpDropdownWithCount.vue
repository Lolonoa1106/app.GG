<script setup lang="ts">
import { onClickOutside, useVModel } from '@vueuse/core'

import EpIcon from '~/components/icon/EpIcon.vue'
import type { IDropdownWithCount } from '~/types/dropdown.type'

interface IProps {
  optionList: Array<IDropdownWithCount>;
  modelValue: string;
  maxShowCount?: string | number;
  selectWidth?: string;
}

const props = defineProps<IProps>()

const emits = defineEmits([ 'update:modelValue' ])

const selectModel = useVModel(props, 'modelValue')
const dropdownRef = ref<HTMLSelectElement | null>(null)

const showDropdownMenu = ref<boolean>(false)

const setShowDropdownMenu = (value = !showDropdownMenu.value) => {
  showDropdownMenu.value = value
}

const maxHeight = computed(() => {
  if (!props.maxShowCount) {
    return 'auto'
  }
  return `${parseInt(props.maxShowCount as string) * 37}px` // 37px === list item height
})

const clickOption = (value: string) => {
  emits('update:modelValue', value)
  setShowDropdownMenu(false)
}

onClickOutside(dropdownRef, () => {
  setShowDropdownMenu(false)
})
</script>

<template>
  <div
    class="dropdown-container"
    :class="{ active: showDropdownMenu }"
    @mousedown.prevent="setShowDropdownMenu"
  >
    <select
      class="select"
      v-model="selectModel"
    >
      <option
        v-for="option in optionList"
        :key="option.value"
        :value="option.value"
        class="hidden"
      >
        {{ option.label }}

        ({{ option.count }})
      </option>
    </select>
    <EpIcon
      :name="showDropdownMenu ? 'arrow_drop_up' : 'arrow_drop_down'"
      :size="24"
      class="shrink-0"
    />
    <div class="dropdown-menu-container">
      <div
        v-if="showDropdownMenu"
        class="dropdown-menu"
        ref="dropdownRef"
      >
        <ul>
          <li
            v-for="option in optionList"
            :key="option.value"
            @click="clickOption(option.value)"
            class="option"
            :class="{ selected: selectModel === option.value }"
          >
            {{ option.label }}
            ({{ option.count }})
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.dropdown-container {
  z-index: 1000;
  @apply flex items-center bg-default/5 text-default font-bold relative cursor-pointer border border-transparent
  backdrop-blur-lg justify-between rounded-primary transition-all duration-300;

  &.active {
    @apply border-primary bg-primary/10 text-primary;
  }

  .select {
    @apply bg-transparent p-2 outline-none cursor-pointer max-w-full;
    -webkit-appearance: none;
    -moz-appearance: none;
    width: calc(100% - 24px); /* 100% - icon size */
  }

  .dropdown-menu-container {
    @apply absolute left-0 bg-white w-fit min-w-full overflow-hidden text-default rounded-primary shadow-primary/20
    shadow-[0_16px_32px_0];
    top: calc(100% + 8px);
  }

  .dropdown-menu {
    @apply flex flex-col w-fit min-w-full overflow-y-auto;
    max-height: v-bind(maxHeight);

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      @apply rounded-primary;
      background: rgba(var(--bc-gray), var(--o04));
    }

    .option {
      @apply cursor-pointer p-2;
      transition: all 0.3s ease;

      &:hover {
        @apply bg-default/10;
      }

      &.selected {
        @apply text-primary bg-primary/10;
      }
    }
  }
}
</style>
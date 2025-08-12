<template>
  <div
    class="flex w-full items-center gap-1 p-4"
    :class="
      !props.token ? 'bg-gray/10 rounded-2xl justify-end cursor-pointer hover:bg-gray/20 zerog-transition'
      : props.isFocus ? 'border-radius-gradient-16 justify-between' : 'bg-gray/10 rounded-2xl justify-between zerog-transition'"
    @click="divClickHandler"
    ref="inputContainer"
  >
    <p
      v-if="props.isLoading"
      class="animate-pulse text-2xl font-normal text-dark/40 mobile:text-base"
    >
      Progress ...
    </p>
    <input
      v-else
      class="input-container"
      :class="[props.isFocus ? '' : 'bg-transparent', props.isOverBalance ? 'text-red' : '']"
      :value="props.modelValue"
      placeholder="0"
      type="number"
      @input="inputHandler"
      @focus="focusHandler"
      @blur="isInputFocus = false"
    >
    <!--      @keydown="keydownHandler"-->
    <SwapTokenSelectActivator
      :props-model="props.token"
      @click.stop="openSelector"
    />
  </div>
</template>
<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core'
import { computed } from 'vue'

import SwapTokenSelectActivator from '~/components/@pages/swap/SwapTokenSelectActivator.vue'
import SwapTokenSelector from '~/components/@pages/swap/SwapTokenSelector.vue'
import { useGlobalDialog } from '~/composables/useGlobalDialog'
import type { CSwapTokenModel } from '~/types/model/swap/swap-token.model'

type IProps = {
  modelValue: string
  isLoading: boolean
  token: CSwapTokenModel | undefined
  isFocus: boolean
  isOverBalance?: boolean
}
const props = defineProps<IProps>()
const emits = defineEmits([ 'selectToken', 'update:modelValue', 'focus' ])

const { dialog } = useGlobalDialog()

const inputContainer = ref<HTMLDivElement>()
const isInputFocus = ref(false)

// const displayInput = computed(()=> {
//   if (isInputFocus.value) return props.modelValue
//   return roundToSixDecimals(props.modelValue)
// })

const inputHandler = useDebounceFn((e: Event) => {
  const value = (e.target as HTMLInputElement).value
  emits('update:modelValue', value)
}, 500)

// const keydownHandler = (e: KeyboardEvent) => {
//   const inputValue = (e.target as HTMLInputElement).value
//   // 소수점 6자리까지만 허용
//   if (inputValue.includes('.')) {
//     const [ integerPart, decimalPart ] = inputValue.split('.')
//     if (decimalPart.length >= 6 && (e.key >= '0' && e.key <= '9')) {
//       e.preventDefault()
//     }
//   }
// }

const focusHandler = () => {
  isInputFocus.value = true
  emits('focus')
}

const divClickHandler = () => {
  if (props.token) return
  openSelector()
}

const openSelector = () => {
  dialog({
    component: SwapTokenSelector,
    componentProps: undefined
  }).onDialogConfirm((value) => {
    emits('selectToken', value)
  })
}
</script>
<style scoped lang="scss">
.input-container {
  @apply z-[1] min-w-0 grow text-2xl font-bold mobile:text-base;
  background: none;

  &::placeholder {
    @apply text-dark/20 font-normal;
  }

  &:focus {
    outline: none;
  }

  /* Chrome, Safari, Edge, Opera */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox  */
  [type='number'] {
    -moz-appearance: textfield;
  }
}
</style>
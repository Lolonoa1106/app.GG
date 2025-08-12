<template>
  <div
    class="swap-token-selector-container-pc"
    ref="container"
  >
    <div class="flex items-center justify-between">
      <p class="text-2xl font-bold mobile:text-base">
        Select a Token
      </p>
      <BcButton
        icon="x"
        type="glass"
        color="dark"
        @click="onDialogClose"
      />
    </div>
    <XInput
      v-model="searchWord"
      placeholder="name, symbol or address"
    />
    <div class="flex min-h-0 grow flex-col gap-1 overflow-y-auto">
      <SwapTokenSelectorItem
        v-for="token in filteredList"
        :key="token.address"
        :props-model="token"
        @click="handleTokenClick(token)"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import { ref } from 'vue'
import { BcButton, XInput } from 'xangle-ui'

import { swapService } from '~/api/service/swap.service'
import SwapTokenSelectorItem from '~/components/@pages/swap/SwapTokenSelectorItem.vue'
import type { CSwapTokenModel } from '~/types/model/swap/swap-token.model'

const { onDialogConfirm, onDialogClose } = useGlobalDialog()
const { data: tokenList } = swapService.useGetTokenList()

const searchWord = ref('')
const container = ref<HTMLDivElement>()

const filteredList = computed(()=> {
  if (!tokenList.value) return []
  const lowerCase = searchWord.value.toLowerCase()
  return tokenList.value.filter(token => {
    return token.name.toLowerCase().includes(lowerCase) || token.symbol.toLowerCase().includes(lowerCase) || token.address.toLowerCase().includes(lowerCase)
  })
})

const handleTokenClick = (token: CSwapTokenModel) => {
  onDialogConfirm(token)
}

onClickOutside(container, () => onDialogClose())
</script>
<style scoped lang="scss">
.swap-token-selector-container-pc {
  @apply flex size-full max-h-[640px] max-w-[420px] flex-col gap-4 rounded-8e bg-white p-8;
  box-shadow: 0px 16px 32px 0px rgba(177, 78, 255, 0.20);
  backdrop-filter: blur(16px);
  
  @media (max-width: 1280px) {
    @apply max-h-[70%] mt-auto rounded-b-none p-4 pb-0;
    box-shadow: 0px -16px 32px 0px rgba(177, 78, 255, 0.20);
    backdrop-filter: blur(16px);
    animation: slide-up 0.3s ease-out forwards;
  }
}

:deep(.x-input-container) {
  @apply text-base;

  .input {
    @apply text-base;
  }
}
</style>
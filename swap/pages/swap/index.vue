<template>
  <FaucetSwap>
    <div class="swap-container">
      <NuxtImg
        class="swap-image"
        :src="getGlobalStaticImagesPath('swap-image.png')"
      />
      <div class="swap-wrapper">
        <div class="relative flex w-full items-center justify-center">
          <NuxtImg
            :src="getGlobalStaticImagesPath('only-logo.png')"
            width="64"
          />
          <SwapSlippageSelectorWrapper
            v-model="slippage"
          />
        </div>
        <div class="flex w-full flex-col items-center gap-2 p-8 mobile:p-0">
          <div class="flex w-full flex-col gap-2">
            <p class="text-xs font-bold">
              Sell
            </p>
            <SwapInputContainer
              :model-value="inputAmount"
              :is-loading="isLoadingSimulatedInputAmount"
              :token="tokenIn"
              :is-focus="lastFocus === 'input'"
              :is-over-balance="isOverBalance"
              @update:model-value="inputHandler($event, 'input')"
              @select-token="changeToken('input', $event)"
              @focus="lastFocus = 'input'"
            />
          </div>
          <div
            v-if="tokenIn && tokenBalance"
            class="flex w-full items-center gap-4"
          >
            <div class="min-w-0 grow text-xs">
              <p class="text-dark/40">
                Your Balance
              </p>
              <p class="font-bold">
                {{ tokenBalance?.getRoundedFormattedValue() }}
              </p>
            </div> 
            <EpBadge
              class="shrink-0 !p-2"
              :class="isMaxBtnDisable ? 'cursor-not-allowed' : 'cursor-pointer'"
              :bg-color="isMaxBtnDisable ? 'gray' : 'xangle-banner'"
              :text-color="isMaxBtnDisable ? 'gray' : 'white'"
              :bg-opacity="isMaxBtnDisable ? 10 : 100"
              label="MAX"
              @click="maxHandler"
            />
          </div>
          <div
            class="rounded-full bg-skyblue-gradient p-4 leading-[0] duration-300 hover:scale-105 hover:cursor-pointer mobile:p-2"
            @click="swapInputOutput"
          >
            <EpIcon
              class="text-white"
              name="swap_vert"
              size="24"
            />
          </div>
          <div class="flex w-full flex-col gap-8">
            <div class="flex w-full flex-col gap-2">
              <p class="text-xs font-bold">
                Buy
              </p>
              <SwapInputContainer
                :model-value="outputAmount"
                :is-loading="isLoadingSimulatedOutputAmount"
                :token="tokenOut"
                :is-focus="lastFocus === 'output'"
                @update:model-value="inputHandler($event, 'output')"
                @select-token="changeToken('output', $event)"
                @focus="lastFocus = 'output'"
              />
              <SwapButton
                v-if="isConnected"
                :is-enable="isSwapEnable"
                :is-swap-loading="isSwapLoading"
                :btn-label="swapBtnLabel"
                @swap="handleSwap"
              />
              <WalletConnectBtn
                v-else
                class="w-full !rounded-2xl !p-4 !text-base"
                label="Connect Wallet"
              />
              <!--                v-if="swapBtnLabel.includes('Insufficient')"-->
              <NuxtLink
                v-if="isOverBalance"
                class="need-faucet-btn"
                :to="`${routes.getFaucetPage()}?token=${tokenIn?.symbol}`"
              >                
                <p class="font-bold text-primary">
                  {{ `Do you need ${tokenIn?.symbol} faucet?` }}
                </p>
              </NuxtLink>
            </div>
            <SwapSimulateResult
              v-if="!isSimulateLoading"
              :slippage="slippage"
              :input-amount="inputAmount"
              :output-amount="outputAmount"
              :token-in="tokenIn"
              :simulate-result="simulateResult"
              :price-impact="priceImpact"
            />
          </div>
          <div class="flex w-full items-center justify-center gap-2 pt-4">
            <p class="text-xs text-dark/40">
              Powered By
            </p>
            <NuxtImg
              :src="getGlobalStaticImagesPath('logo-zero-dex.png')"
              width="56"
            />
          </div>
        </div>
      </div>
    </div>
    <!-- <DisabledInMobile v-if="isMobile" /> -->
    <!-- <MaintenanceAlert /> -->
  </FaucetSwap>
</template>
<script setup lang="ts">

import { getChainId, getTransaction } from '@wagmi/core'
import { parseUnits } from 'viem'
import { computed, ref, watch } from 'vue'

import { swapService } from '~/api/service/swap.service'
import SwapButton from '~/components/@pages/swap/SwapButton.vue'
import SwapInputContainer from '~/components/@pages/swap/SwapInputContainer.vue'
import SwapSimulateResult from '~/components/@pages/swap/SwapSimulateResult.vue'
import SwapSlippageSelectorWrapper from '~/components/@pages/swap/SwapSlippageSelectorWrapper.vue'
import EpBadge from '~/components/badge/EpBadge.vue'
import WalletConnectBtn from '~/components/button/WalletConnectBtn.vue'
import EpIcon from '~/components/icon/EpIcon.vue'
import DisabledInMobile from '~/components/modal/DisabledInMobile.vue'
import MaintenanceAlert from '~/components/modal/MaintenanceAlert.vue'
import ToastRequestAlert from '~/components/toast/ToastRequestAlert.vue'
import ToastSwapFail from '~/components/toast/ToastSwapFail.vue'
import { useVueToast } from '~/composables/useVueToast'
import { useWalletConnect } from '~/composables/useWalletConnect'
import {
  DEFAULT_SLIPPAGE,
} from '~/constants/0g.constant'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import FaucetSwap from '~/layouts/faucetSwap.vue'
import { routes } from '~/routes'
import { useContractTransactionStore } from '~/stores/useContractTransactionStore'
import type { CSwapSimulateModel } from '~/types/model/swap/swap-simulate.model'
import { CSwapTokenModel } from '~/types/model/swap/swap-token.model'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'
import { roundToSixDecimals } from '~/utils/number'

const { address, isConnected } = useWalletConnect()
const { pushTransaction } = useContractTransactionStore()
const { toast } = useVueToast()
const { dialog } = useGlobalDialog()

// api 결과값과 사용자 입력값이 있기때문에 나누었음
const inputAmount = ref('')
const outputAmount = ref('')
const lastInput = ref<'input' | 'output'>('input')
const lastFocus = ref<'input' | 'output'>('input')

const tokenIn = ref<CSwapTokenModel>()
const tokenOut = ref<CSwapTokenModel>()
const slippage = ref(DEFAULT_SLIPPAGE)
const simulateResult = ref<CSwapSimulateModel>()
const isSwapLoading = ref(false)

const { data: tokenList } = swapService.useGetTokenList()
const { data: tokenBalance, refetch } = swapService.useGetBalance(address, tokenIn)
const { data: simulatedOutputAmount, isLoading: isLoadingSimulatedOutputAmount } = swapService.useGetOutputAmountBySwapSimulate(tokenIn, tokenOut, inputAmount, lastInput)
const { data: simulatedInputAmount, isLoading: isLoadingSimulatedInputAmount } = swapService.useGetInputAmountBySwapSimulate(tokenIn, tokenOut, outputAmount, lastInput)
const { data: poolPrice } = swapService.useGetPoolPrice(tokenIn, tokenOut, simulateResult)

const isMobile = computed(()=> {
  if (process.client) {
    return navigator.userAgent.toLowerCase().includes('mobile')
  }
  return false
})
const isMaxBtnDisable = computed(()=> {
  if (!tokenBalance.value || tokenBalance.value.formatted === '0') return true
  return Number(inputAmount.value) >= Number(tokenBalance.value.formatted)
})
const isOverBalance = computed(()=> {
  if (!tokenBalance.value || tokenBalance.value.formatted === '0') return true
  return Number(inputAmount.value) > Number(tokenBalance.value.formatted)
})
const isSimulateLoading = computed(()=> isLoadingSimulatedOutputAmount.value || isLoadingSimulatedInputAmount.value)
const priceImpact = computed(()=> {
  if (!poolPrice.value || poolPrice.value === 0 || !simulateResult.value) return '-'
  // return `${roundToSixDecimals(((poolPrice.value - simulateResult.value.getPoolAfterPrice()) / poolPrice.value) * 100)}%`
  return `${roundToSixDecimals(((simulateResult.value.sqrtPriceX96After - poolPrice.value) / poolPrice.value) * 100)}%`
})
const calculateAmountOutMinimum = computed(()=> {
  if (!simulateResult.value) return 0
  return Number(simulateResult.value.getFormattedAmount()) * (1 - Number(slippage.value) / 100)
})
const isSwapEnable = computed(()=> {
  if (isSimulateLoading.value) return false
  else if (!simulateResult.value) return false
  else if (!tokenIn.value || !tokenOut.value) return false
  else if (Number(inputAmount.value) > Number(tokenBalance.value?.formatted)) return false
  return true
})
const swapBtnLabel = computed(()=> {
  if (!tokenIn.value || !tokenOut.value) return 'Select a token'
  else if (isOverBalance.value) return `Insufficient ${tokenIn.value.symbol}`
  else if (isSimulateLoading.value) return 'Swap'
  // else if ((tokenIn.value.symbol === 'BTC' && tokenOut.value.symbol === 'ETH') || (tokenIn.value.symbol === 'ETH' && tokenOut.value.symbol === 'BTC')) return 'BTC ⇄ ETH swaps will be available in the future. Please convert to USDT first before proceeding.'
  else return 'Swap'
})

const initInputOutputAmount = () => {
  inputAmount.value = ''
  outputAmount.value = ''
}

const maxHandler = () => {
  if (!tokenBalance.value) return
  inputAmount.value = tokenBalance.value.formatted
}

const inputHandler = (value: string, type: ('input' | 'output')) => {
  lastInput.value = type
  if (type === 'input') {
    inputAmount.value = value
  } else {
    outputAmount.value = value
  }
}

const changeToken = (type: ('input' | 'output'), value: CSwapTokenModel) => {
  if (type === 'input') {
    if (JSON.stringify(tokenOut.value) === JSON.stringify(value)) {
      tokenOut.value = tokenIn.value
      initInputOutputAmount()
    }
    tokenIn.value = value as CSwapTokenModel
  } else {
    if (JSON.stringify(tokenIn.value) === JSON.stringify(value)) {
      tokenIn.value = tokenOut.value
      initInputOutputAmount()
    }
    tokenOut.value = value as CSwapTokenModel
  }
}

const swapInputOutput = () => {
  const temp = tokenIn.value
  tokenIn.value = tokenOut.value
  tokenOut.value = temp

  if (lastInput.value === 'input') {
    lastInput.value = 'output'
    outputAmount.value = inputAmount.value
    inputAmount.value = ''
  } else {
    lastInput.value = 'input'
    inputAmount.value = outputAmount.value
    outputAmount.value = ''
  }
}

const handleSwap = async () => {
  try {
    if (!simulateResult.value || !tokenIn.value || !tokenOut.value) return
    isSwapLoading.value = true

    await swapService.useApproveToken(address.value, tokenIn.value, inputAmount.value)
    swapService.useSwapToken({
      tokenIn: tokenIn.value.address,
      tokenOut: tokenOut.value.address,
      fee: simulateResult.value.feeTier,
      recipient: address.value,
      deadline: Math.floor(Date.now() / 1000) + 60 * 10,
      amountIn: parseUnits(String(inputAmount.value), tokenIn.value.decimals),
      amountOutMinimum: parseUnits(String(calculateAmountOutMinimum.value), simulateResult.value.tokenModel.decimals),
      sqrtPriceLimitX96: 0,
    }).then((swapHash: string) => {
      toast?.({
        component: ToastRequestAlert,
        props: {
          type: 'Swap',
          hash: swapHash
        }
      })
      pushTransaction({
        type: 'swap',
        hash: swapHash,
        walletAddress: address.value,
        args: {
          inputAmount: inputAmount.value,
          inputSymbol: tokenIn.value.symbol,
          outputAmount: simulateResult.value.getFormattedAmount(),
          outputSymbol: tokenOut.value.symbol,
        },
        chainId: getChainId(wagmiAdapter.wagmiConfig),
        toDo: refetch
      })
      isSwapLoading.value = false
      initInputOutputAmount()
    }).catch((e) => {
      isSwapLoading.value = false
      toast?.(ToastSwapFail)
    })
  } catch (e) {
    isSwapLoading.value = false
  }
}

watch(()=>tokenList.value, ()=> {
  if (tokenList.value && !tokenIn.value && !tokenOut.value) {
    tokenIn.value = tokenList.value[0]
  }
}, { immediate: true, deep: true })
watch(()=>simulatedInputAmount.value, async () => {
  simulateResult.value = simulatedInputAmount.value
  if (simulatedInputAmount.value) {
    inputAmount.value = simulatedInputAmount.value.getFormattedAmount()
  } else {
    inputAmount.value = ''
  }
}, { deep: true })
watch(()=>simulatedOutputAmount.value, async () => {
  simulateResult.value = simulatedOutputAmount.value
  if (simulatedOutputAmount.value) {
    outputAmount.value = simulatedOutputAmount.value.getFormattedAmount()
  } else {
    outputAmount.value = ''
  }
}, { deep: true })

useMeta({ title: 'Swap' })
</script>
<style scoped lang="scss">
.swap-container {
  @apply w-full h-full flex justify-center flex-col items-center min-h-[calc(100vh-66px-68px)];

  .swap-wrapper {
    @apply flex w-full max-w-[512px] flex-col gap-4 rounded-8e bg-white/80 p-8 mobile:gap-2 mobile:p-4;
    box-shadow: 0 16px 32px 0 rgba(177, 78, 255, 0.10);
    backdrop-filter: blur(16px);
  }

  .swap-image {
    @apply max-w-[480px] w-full;
    margin-top: clamp(-10vw, 0%, -2rem);
    margin-bottom: clamp(-26vw, 0%, -8rem);
    aspect-ratio: 480 / 317;
  }
}

.need-faucet-btn {
  // @apply flex w-full items-center justify-center rounded-8e px-4 py-2 z-[1] relative;
  @apply flex w-full items-center justify-center pt-2 hover:underline hover:decoration-primary z-[1] relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 32px;
    background: radial-gradient(247.61% 128.74% at 0% 100%, rgba(177, 78, 255, 0.20) 6.06%, rgba(63, 178, 255, 0.20) 55.67%, rgba(107, 229, 255, 0.20) 98.78%);
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }

  // &:hover::before {
  //   opacity: 1;
  // }
}
</style>
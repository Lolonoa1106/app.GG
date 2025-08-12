import { getTransactionReceipt } from '@wagmi/core'
import { defineStore } from 'pinia'
import { ref } from 'vue'

import { swapService } from '~/api/service/swap.service'
import ToastFaucetFail from '~/components/toast/ToastFaucetFail.vue'
import ToastFaucetSuccess from '~/components/toast/ToastFaucetSuccess.vue'
import ToastSwapFail from '~/components/toast/ToastSwapFail.vue'
import ToastSwapSuccess from '~/components/toast/ToastSwapSuccess.vue'
import { useVueToast } from '~/composables/useVueToast'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import { piniaStores } from '~/stores/pinia.store'
import type { IAddressType } from '~/types/address.type'

export type IContractTransaction = {
  type: 'swap' | 'bridge' | 'faucet' | 'mint'
  hash: IAddressType
  walletAddress?: IAddressType
  args?: {
    inputAmount?: string
    inputSymbol?: string
    outputAmount?: string
    outputSymbol?: string
  }
  chainId?: number
  timer?: NodeJS.Timeout | null
  tryCount?: number
  toDo?: () => Promise<any>
}

export type IIntervalCheckReceipt = {
  toDo: () => Promise<'success' | 'reverted'>
  timer: NodeJS.Timeout | null
  params?: Record<string, any>
}

const MAX_TRY_COUNT = 40

export const useContractTransactionStore = defineStore(
  piniaStores.contractTransaction,
  () => {
    const transactionList = ref<IContractTransaction[]>([])
    const { toast } = useVueToast()

    const pushTransaction = (param: IContractTransaction) => {
      param.tryCount = 1
      param.timer = null

      const checkReceipt = async (): Promise<void> => {
        if (!param.tryCount) return
        try {
          const receipt = await getTransactionReceipt(wagmiAdapter.wagmiConfig, {
            chainId: param.chainId,
            hash: param.hash,
          })
          if (param.timer) {
            clearTimeout(param.timer)
            param.timer = null
          }
          removeTransaction(param.hash, receipt.status)
        } catch (error) {
          param.tryCount++
          if (param.tryCount <= MAX_TRY_COUNT) {
            param.timer = setTimeout(checkReceipt, 5000) // 5초 후 재시도
          } else {
            if (param.timer) {
              clearTimeout(param.timer)
              param.timer = null
            }
          }
        }
      }
      checkReceipt()
      transactionList.value.push(param)
    }

    const removeTransaction = (hash: string, result: 'success' | 'reverted') => {
      const ct = transactionList.value.find((tx) => tx.hash === hash)
      if (!ct) return
      if (result === 'success') {
        swapService.postSwapHistory(ct)
        toast?.({
          component: ct.type === 'swap' ? ToastSwapSuccess : ToastFaucetSuccess,
          props: {
            propsModel: {
              ...ct.args,
              hash: ct.hash,
            }
          }
        })
      } else {
        toast?.(ct.type === 'swap' ? ToastSwapFail : {
          component: ToastFaucetFail,
        })
      }
      ct.timer = setTimeout(async ()=> {
        await ct.toDo?.()
        if (ct.timer) {
          clearTimeout(ct.timer)
        }
        ct.timer = null
        transactionList.value = transactionList.value.filter((tx) => tx.hash !== hash)
      }, 3000)
    }

    const checkMintingReceipt = async (param: IIntervalCheckReceipt) => {
      // const checkReceipt = async (): Promise<void> => {
      //   try {
      //     param.toDo
      //
      //
      //     removeTransaction(param.hash, receipt.status)
      //   } catch (error) {
      //     param.timer = setInterval(checkReceipt, 3000) // 3초 후 재시도
      //   }
      // }
      // checkReceipt()
      // transactionList.value.push(param)
    }

    const removeMintingTransaction = (hash: string, result: 'success' | 'reverted') => {
    //
    }

    return {
      pushTransaction,
      removeTransaction,
      checkMintingReceipt,
    }
  },
)

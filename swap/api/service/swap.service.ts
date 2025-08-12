import { useQuery } from '@tanstack/vue-query'
import {
  getBalance,
  readContract,
  simulateContract,
  writeContract,
} from '@wagmi/core'
import { SimulateContractReturnType } from '@wagmi/core/src/actions/simulateContract'
import axios from 'axios'
import { formatUnits, parseUnits } from 'viem'
import { computed, type Ref, watch } from 'vue'

import {
  FEE_TIER_LIST,
} from '~/constants/0g.constant'
import { PID } from '~/constants/default.constants'
import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'
import {
  SWAP_PRICE_IMPACT_QUERY_KEY,
  TOKEN_BALANCE_QUERY_KEY,
  UNISWAP_TOKEN_LIST_QUERY_KEY,
} from '~/constants/query-keys/swap-query-keys.constant'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import { CTokenBalanceModel } from '~/types/model/swap/balance.model'
import { CSwapSimulateModel } from '~/types/model/swap/swap-simulate.model'
import {
  CSwapTokenModel,
  type IZeroGTokenJson,
} from '~/types/model/swap/swap-token.model'
import type { ISwapParams } from '~/types/swap.type'
import { getGlobalStaticJsonPath } from '~/utils/global-static.utils'

import { ZG_ERC_20_ABI } from '../../abi/zero-g/zg-erc-20'
import { ZG_FACTORY_ABI } from '../../abi/zero-g/zg-factory'
import { ZG_QUOTER_ROUTER_ABI } from '../../abi/zero-g/zg-quoter-router'
import { ZG_SWAP_POOL_ABI } from '../../abi/zero-g/zg-swap-pool'
import { ZG_SWAP_ROUTER_ABI } from '../../abi/zero-g/zg-swap-router'
import { ZG_QUOTER_ROUTER_ADDRESS, ZG_SWAP_FACTORY_ADDRESS, ZG_SWAP_ROUTER_ADDRESS } from '../../constants/config.constant'
import type { IAddressType } from '../../types/address.type'
import { sqrtPriceX96ToPrice } from '../../utils/number'
import { explorerPlusApi } from '../client'
import type { SwapHistoryRequestBody } from '../repository'

export const swapService = {
  useGetTokenList: () => {
    const queryKey = UNISWAP_TOKEN_LIST_QUERY_KEY
    const queryFn = async (): Promise<CSwapTokenModel[]> => {
      const res = await axios.get<IZeroGTokenJson>(
        getGlobalStaticJsonPath('token-list-v3.json')
      )
      return res.data.filter(token => token.name !== 'WA0GI').map((token) => {
        return new CSwapTokenModel({
          name: token.name,
          symbol: token.name,
          logoURI: token.logo,
          chainId: ZG_TESTNET_NETWORK.id,
          address: token.address,
          decimals: 18,
          extensions: {
            bridgeInfo: {},
          },
        })
      })
    }
    return useQuery({ queryKey, queryFn })
  },
  useGetBalance: (
    walletAddress: Ref<string | undefined>,
    token: Ref<CSwapTokenModel | undefined>
  ) => {
    const enabled = computed(() => !!walletAddress.value && !!token.value)
    const queryKey = [ ...TOKEN_BALANCE_QUERY_KEY, walletAddress, token ]
    const queryFn = async (): Promise<CTokenBalanceModel> => {
      const res = await getBalance(wagmiAdapter.wagmiConfig, {
        address: walletAddress.value,
        token: token.value?.address,
      })
      return new CTokenBalanceModel(res)
    }
    return useQuery({
      queryKey,
      queryFn,
      refetchOnMount: true,
      enabled,
    })
  },
  useGetOutputAmountBySwapSimulate: (
    tokenIn: Ref<CSwapTokenModel | undefined>,
    tokenOut: Ref<CSwapTokenModel | undefined>,
    amountIn: Ref<string>,
    lastInput: Ref<'input' | 'output'>
  ) => {
    const isLoading = ref(false)
    const data = ref<CSwapSimulateModel | undefined>()

    watch(
      () => [ tokenIn.value, tokenOut.value, amountIn.value ],
      async () => {
        if (
          tokenIn.value &&
          tokenOut.value &&
          Number(amountIn.value) > 0 &&
          lastInput.value === 'input'
        ) {
          isLoading.value = true

          const apiCalls = FEE_TIER_LIST.map((feeTier) => {
            return async () => {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              const res: SimulateContractReturnType<any> =
                await simulateContract(wagmiAdapter.wagmiConfig, {
                  address: ZG_QUOTER_ROUTER_ADDRESS,
                  abi: ZG_QUOTER_ROUTER_ABI.abi,
                  functionName: 'quoteExactInputSingle',
                  args: [
                    tokenIn.value?.address,
                    tokenOut.value?.address,
                    feeTier,
                    parseUnits(
                      amountIn.value,
                      tokenIn.value?.decimals ?? 18
                    ),
                    0,
                  ],
                })
              return res
            }
          })

          try {
            const results = await Promise.allSettled(
              apiCalls.map((call) => call())
            )
            const simulateModelList = results
              .filter((result) => result.status === 'fulfilled')
              .map(
                (result) => new CSwapSimulateModel(result.value, tokenOut.value)
              )
            data.value = CSwapSimulateModel.getBestSimulateModel(simulateModelList)
            if (data.value) {
              data.value.sqrtPriceX96After = Number(data.value.getFormattedAmount()) / Number(amountIn.value)
            }
            isLoading.value = false
          } catch (e) {
            console.error(e)
            data.value = undefined
            isLoading.value = false
          }
        }
      },
      { immediate: true, deep: true }
    )

    return {
      isLoading,
      data,
    }
  },
  useGetInputAmountBySwapSimulate: (
    tokenIn: Ref<CSwapTokenModel | undefined>,
    tokenOut: Ref<CSwapTokenModel | undefined>,
    amountOut: Ref<string>,
    lastInput: Ref<'input' | 'output'>
  ) => {
    const isLoading = ref(false)
    const data = ref<CSwapSimulateModel | undefined>()

    watch(
      () => [ tokenIn.value, tokenOut.value, amountOut.value ],
      async () => {
        if (
          tokenIn.value &&
          tokenOut.value &&
          Number(amountOut.value) > 0 &&
          lastInput.value === 'output'
        ) {
          isLoading.value = true

          const apiCalls = FEE_TIER_LIST.map((feeTier) => {
            return async () => {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              const res: SimulateContractReturnType<any> =
                await simulateContract(wagmiAdapter.wagmiConfig, {
                  address: ZG_QUOTER_ROUTER_ADDRESS,
                  abi: ZG_QUOTER_ROUTER_ABI.abi,
                  functionName: 'quoteExactOutputSingle',
                  args: [
                    tokenIn.value?.address,
                    tokenOut.value?.address,
                    feeTier,
                    parseUnits(
                      amountOut.value,
                      tokenOut.value?.decimals ?? 18
                    ),
                    0,
                  ],
                })
              return res
            }
          })

          try {
            const results = await Promise.allSettled(
              apiCalls.map((call) => call())
            )
            const simulateModelList = results
              .filter((result) => result.status === 'fulfilled')
              .map(
                (result) => new CSwapSimulateModel(result.value, tokenOut.value)
              )
            data.value = CSwapSimulateModel.getBestSimulateModel(simulateModelList)
            if (data.value) {
              data.value.sqrtPriceX96After = Number(data.value.getFormattedAmount()) / Number(amountOut.value)
            }
            isLoading.value = false
          } catch (e) {
            console.error(e)
            data.value = undefined
            isLoading.value = false
          }
        }
      },
      { immediate: true, deep: true }
    )

    return {
      isLoading,
      data,
    }
  },
  useGetPoolPrice: (
    tokenIn: Ref<CSwapTokenModel | undefined>,
    tokenOut: Ref<CSwapTokenModel | undefined>,
    simulateResult: Ref<CSwapSimulateModel | undefined>
  ) => {
    const enabled = computed(
      () => !!tokenIn.value && !!tokenOut.value && !!simulateResult.value
    )
    const feeTier = computed(() => simulateResult.value?.feeTier)
    const queryKey = [
      ...SWAP_PRICE_IMPACT_QUERY_KEY,
      tokenIn,
      tokenOut,
      feeTier,
    ]

    const queryFn = async () => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const poolAddress = await readContract(wagmiAdapter.wagmiConfig, {
        address: ZG_SWAP_FACTORY_ADDRESS,
        abi: ZG_FACTORY_ABI.abi,
        functionName: 'getPool',
        args: [ tokenIn.value?.address, tokenOut.value?.address, feeTier.value ],
      })

      if (poolAddress === '0x0000000000000000000000000000000000000000') {
        return 0
      }

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const poolInfo: unknown[] = await readContract(wagmiAdapter.wagmiConfig, {
        address: poolAddress,
        abi: ZG_SWAP_POOL_ABI.abi,
        functionName: 'slot0',
      })

      if (!poolInfo || !poolInfo.length) {
        return 0
      }

      const sqrtPriceX96 = BigInt(poolInfo[0].toString())
      return sqrtPriceX96ToPrice(sqrtPriceX96, tokenIn.value?.decimals ?? 18, tokenOut.value?.decimals ?? 18)
    }
    return useQuery({
      queryKey,
      queryFn,
      enabled,
    })
  },
  useApproveToken: async (walletAddress: IAddressType, tokenInfo: CSwapTokenModel, tokenAmount: string) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const allowance: bigint = await readContract(wagmiAdapter.wagmiConfig, {
      address: tokenInfo.address,
      abi: ZG_ERC_20_ABI,
      functionName: 'allowance',
      args: [ walletAddress, ZG_SWAP_ROUTER_ADDRESS ],
    })
    if (Number(tokenAmount) > Number(formatUnits(allowance, tokenInfo.decimals))) {
      const approveHash = await writeContract(wagmiAdapter.wagmiConfig, {
        address: tokenInfo.address,
        abi: ZG_ERC_20_ABI,
        functionName: 'approve',
        args: [
          ZG_SWAP_ROUTER_ADDRESS,
          parseUnits(String(tokenAmount), tokenInfo.decimals ?? 18),
        ],
      })
      return approveHash
    }
    return true
  },
  useSwapToken: async (param: ISwapParams) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const swapHash = await writeContract(wagmiAdapter.wagmiConfig, {
      address: ZG_SWAP_ROUTER_ADDRESS,
      abi: ZG_SWAP_ROUTER_ABI.abi,
      functionName: 'exactInputSingle',
      args: [ param ],
    })
    return swapHash
  },
  postSwapHistory: (param: IContractTransaction) => {
    const requestBody: SwapHistoryRequestBody = {
      pid: PID,
      wallet_address: param.walletAddress,
      trx_hash: param.hash,
      from_symbol: param.args?.inputSymbol,
      from_amount: param.args?.inputAmount,
      to_symbol: param.args?.outputSymbol,
      to_amount: param.args?.outputAmount,
    }
    explorerPlusApi.swapController.addSwapHistory({ requestBody })
      .catch((e) => {
        console.error('addSwapHistory failed', e)
      })
  }
}

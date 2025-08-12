import { SimulateContractReturnType } from '@wagmi/core/src/actions/simulateContract'
import { formatUnits } from 'viem'

import { FEE_TIER } from '~/constants/0g.constant'
import { CSwapTokenModel } from '~/types/model/swap/swap-token.model'

export class CSwapSimulateModel {
  requestObj: Record<string, any>
  feeTier: number
  amount: bigint
  sqrtPriceX96After: number
  initializedTicksCrossed: number
  gasEstimate: bigint
  tokenModel: CSwapTokenModel

  constructor(param: SimulateContractReturnType<any>, token: CSwapTokenModel) {
    this.requestObj = param.request
    // this.feeTier = param.request.args[0].fee
    this.feeTier = param.request.args[2]
    // this.amount = BigInt(param.result[0] ?? 0)
    this.amount = BigInt(param.result ?? 0)
    // this.sqrtPriceX96After = BigInt(param.result[1] ?? 0)
    this.sqrtPriceX96After = 0
    // this.initializedTicksCrossed = param.result[2] ?? 0
    this.initializedTicksCrossed = 0
    // this.gasEstimate = BigInt(param.result[3] ?? 0)
    this.gasEstimate = 0n
    this.tokenModel = token
  }
  getFormattedAmount() {
    return formatUnits(this.amount, this.tokenModel.decimals)
  }
  // getPoolAfterPrice() {
  //   return (Number(this.sqrtPriceX96After) ** 2) / 2 ** (96 * 2)
  //   // return Number(formatUnits(this.sqrtPriceX96After, this.tokenModel.decimals))
  // }
  getFormattedGasEstimate() {
    return formatUnits(this.gasEstimate, this.tokenModel.decimals)
  }

  static getBestSimulateModel(simulateModelList: CSwapSimulateModel[]) {
    return simulateModelList.reduce((best, current) => {
      if (!best) return current
      if (current.amount > best.amount) return current
      if (current.amount === best.amount && current.gasEstimate < best.gasEstimate) return current
      return best
    }, undefined as CSwapSimulateModel | undefined)
  }
}
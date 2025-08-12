import { GetBalanceReturnType } from '@wagmi/core/src/actions/getBalance'

import { hubCurrencyFormatter } from '~/utils/currency-formatter.utils'
import { roundToSixDecimals } from '~/utils/number'

export class CTokenBalanceModel {
  value: bigint
  symbol: string
  decimals: number
  formatted: string

  constructor(param: GetBalanceReturnType) {
    this.value = param.value
    this.symbol = param.symbol === 'USD' ? 'USDC' : param.symbol
    this.decimals = param.decimals
    this.formatted = param.formatted
  }

  getFormattedValue(): string {
    return hubCurrencyFormatter({
      number: this.formatted,
      unit: this.symbol,
      decimalPoint: this.decimals,
      contraction: false,
      showDecimalZero: false,
    })
  }
  getRoundedFormattedValue(): string {
    return hubCurrencyFormatter({
      number: roundToSixDecimals(this.formatted),
      unit: this.symbol,
      decimalPoint: this.decimals,
      contraction: false,
      showDecimalZero: false,
    })
  }
}
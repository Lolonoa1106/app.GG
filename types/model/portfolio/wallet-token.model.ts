import type { GetBalanceReturnType } from '@wagmi/core/src/actions/getBalance'
import { UseBalanceReturnType } from '@wagmi/vue/src/composables/useBalance'
import { currencyFormatter } from 'xangle-charts'

import type { PortfolioListInfo, PortfolioListItemInfo } from '~/api/repository'
import { hubCurrencyFormatter } from '~/utils/currency-formatter.utils'

export type IWalletTokenModel = {
  logoUrl: string
  name: string
  symbol: string
  price: string // 가격
  amount: string // 수량
  balance: string // 가치
  formattedRatio: () => string // 포트폴리오 비율
  formattedPrice: () => string
  formattedAmount: () => string
  formattedBalance: () => string
}

export const toWalletTokenModel = (param: PortfolioListItemInfo, totalBalance: string): IWalletTokenModel => {
  const res:IWalletTokenModel = {
    logoUrl: param.LG === '-' ? getGlobalStaticImagesPath('0g-asset-default-logo.png') : param.LG,
    name: param.NM,
    symbol: param.SB,
    price: param.P,
    amount: param.AMT,
    balance: param.BLC,
    formattedRatio: () => {
      return res.balance === '-' ? '-' : hubCurrencyFormatter({
        number: String(Number(res.balance) / Number(totalBalance) * 100),
        decimalPoint: 2,
        unit: '%',
        contraction: false,
        showZero: false,
        showDecimalZero: true,
      })
    },
    formattedPrice: () => {
      return res.price === '-' ? '-' : hubCurrencyFormatter({
        number: res.price,
        decimalPoint: 10,
        unit: 'USD',
        contraction: false,
        showZero: false,
        showDecimalZero: true,
      })
    },
    formattedAmount: () => {
      return res.amount === '-' ? '-' : hubCurrencyFormatter({
        number: res.amount,
        decimalPoint: 2,
        unit: '',
        contraction: false,
        showZero: false,
        showDecimalZero: true,
      })
    },
    formattedBalance: () => {
      return res.price === '-' ? '-' : hubCurrencyFormatter({
        number: res.price,
        decimalPoint: 2,
        unit: 'USD',
        contraction: false,
        showZero: false,
        showDecimalZero: true,
      })
    }
  }
  return res
}

export type IPortfolioModel = {
  totalBalance: string
  totalCount: number
  formattedTotalBalance: () => string
  tokenList: IWalletTokenModel[]
}

export const toPortfolioModel = (param: PortfolioListInfo): IPortfolioModel => {
  const res: IPortfolioModel = {
    totalBalance: param.TBLC,
    totalCount: Number(param.TCNT),
    formattedTotalBalance: () => {
      return res.totalBalance === '-' ? '-' :
        hubCurrencyFormatter({
          number: res.totalBalance,
          decimalPoint: 2,
          unit: 'USD',
          contraction: false,
          showZero: false,
          showDecimalZero: false,
        })
    },
    tokenList: param.PTFLILIST.map((token) => toWalletTokenModel(token, param.TBLC))
  }
  return res
}
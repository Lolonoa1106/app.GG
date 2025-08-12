import type { ITab } from '~/types/tab.type'
import { ValueOf } from '~/types/value-of'

export const ANALYTICS_TAB_LIST: ITab[] = [
  {
    label: 'Overview',
    value: 'overview',
    isActive: true,
  },
  {
    label: 'Token',
    value: 'token',
    isActive: false,
  },
  {
    label: 'Network',
    value: 'network',
    isActive: false,
  },
  {
    label: 'Account/Wallet',
    value: 'account-wallet',
    isActive: false,
  },
  {
    label: 'Transaction/Gas',
    value: 'transaction-gas',
    isActive: false,
  },
  {
    label: 'Revenue',
    value: 'revenue',
    isActive: false,
  },
  {
    label: 'Valuation',
    value: 'valuation',
    isActive: false,
  },
]

export const ANALYTIC_CHART_DATA_GROUP_LIST = [
  {
    label: 'Daily',
    value: 'DAILY',
  },
  {
    label: 'Weekly',
    value: 'WEEKLY',
  },
  {
    label: 'Monthly',
    value: 'MONTHLY',
  },
]
export const ANALYTIC_TABLE_DATA_GROUP_LIST = [
  {
    label: '1D',
    value: 'DAILY',
  },
  {
    label: '7D',
    value: 'WEEKLY',
  },
]

export const ANALYTIC_CHART_YAXIS_TYPE_LIST = [
  {
    label: 'Linear',
    value: 'linear',
  },
  {
    label: 'Log',
    value: 'logarithmic',
  },
]

export const ANALYTICS_VALUATION_API: string[] = [
  '/analytics/valuation/psr',
  '/analytics/valuation/marketcap-per-tvl',
  '/analytics/valuation/rot',
]
export const ANALYTICS_ACCOUNT_WALLET_API: string[] = [
  '/analytics/user/active-addresses',
  '/analytics/user/new-addresses',
  '/analytics/user/unique-addresses',
]
export const ANALYTICS_TRANSACTION_GAS_API: string[] = [
  '/analytics/transaction-gas/transaction-fees',
  '/analytics/transaction-gas/gas-used',
  '/analytics/transaction-gas/average-gas-price',
  '/analytics/transaction-gas/top-gas-spenders',
]
export const ANALYTICS_TOKEN_API: string[] = [
  '/analytics/token/price',
  '/analytics/token/marketcap',
  '/analytics/token/trading-volume',
  '/analytics/token/transfer',
  '/analytics/token/circulating-supply',
  '/analytics/token/burned',
]
export const ANALYTICS_REVENUE_API: string[] = [
  '/analytics/revenue/fee-revenue',
]
export const ANALYTICS_NETWORK_API: string[] = [
  '/analytics/network/tvl',
  '/analytics/network/transaction',
  '/analytics/network/avg-trx-address',
  '/analytics/network/tps',
  '/analytics/network/burned',
  '/analytics/network/top-burners',
  '/analytics/network/block-interval',
  '/analytics/network/block-creation',
]
export const ANALYTICS_GENERAL_API: string[] = [
  '/analytics/overview/active-addresses',
  '/analytics/overview/transaction',
  '/analytics/overview/tvl',
  '/analytics/overview/price',
]
export const UNIT_TYPE = {
  PERCENT: 'percent',
} as const
export type UNIT_TYPE = ValueOf<typeof UNIT_TYPE>
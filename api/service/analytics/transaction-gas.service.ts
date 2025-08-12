import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ANALYTICS_TRANSACTION_GAS_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi, getTableHelperByApi } from '~/utils/chart-parser'

export const useAnalyticsTransactionGasService = {
  '/analytics/transaction-gas/transaction-fees': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TRANSACTION_GAS_QUERY_KEYS.TRANSACTION_FEES, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTransactionGasTransactionFees({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/transaction-gas/transaction-fees'))
      }
    })
  },
  '/analytics/transaction-gas/gas-used': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TRANSACTION_GAS_QUERY_KEYS.GAS_USED, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTransactionGasGasUsed({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/transaction-gas/gas-used'))
      }
    })
  },
  '/analytics/transaction-gas/average-gas-price': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TRANSACTION_GAS_QUERY_KEYS.AVERAGE_GAS_PRICE, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTransactionGasAverageGasPrice({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/transaction-gas/average-gas-price'))
      }
    })
  },
  '/analytics/transaction-gas/top-gas-spenders': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TRANSACTION_GAS_QUERY_KEYS.TOP_GAS_SPENDERS, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTransactionGasTopGasSpenders({ period: period.value })
        return new CAnalyticsModel(res, true, getTableHelperByApi('/analytics/transaction-gas/top-gas-spenders'))
      }
    })
  },
}
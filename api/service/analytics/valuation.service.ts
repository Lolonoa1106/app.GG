import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ANALYTICS_VALUATION_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi } from '~/utils/chart-parser'

export const useAnalyticsValuationService = {
  '/analytics/valuation/marketcap-per-transaction': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_VALUATION_QUERY_KEYS.MARKETCAP_PER_TRANSACTION, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getValuationMarketCapPerTransaction({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/valuation/marketcap-per-transaction'))
      }
    })
  },
  '/analytics/valuation/marketcap-per-tvl': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_VALUATION_QUERY_KEYS.MARKETCAP_PER_TVL, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getValuationMarketCapPerTvl({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/valuation/marketcap-per-tvl'))
      }
    })
  },
  '/analytics/valuation/rot': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_VALUATION_QUERY_KEYS.ROT, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getValuationRot({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/valuation/rot'))
      }
    })
  },
  '/analytics/valuation/psr': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_VALUATION_QUERY_KEYS.PSR, period ],
      queryFn: async () => {
      const res = await explorerPlusApi.analyticsController.getValuationPsr({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/valuation/psr'))
      }
    })
  },
}
import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { type ChartListInfo } from '~/api/repository'
import {
  ANALYTICS_OVERVIEW_QUERY_KEYS,
} from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi } from '~/utils/chart-parser'

export const useAnalyticsOverviewService = {
  '/analytics/overview/active-addresses': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_OVERVIEW_QUERY_KEYS.ACTIVE_ADDRESSES, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getUserActiveAddresses({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/overview/active-addresses'))
      }
    })
  },
  '/analytics/overview/transaction': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_OVERVIEW_QUERY_KEYS.TRANSACTION, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getNetworkTransaction({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/overview/transaction'))
      }
    })
  },
  '/analytics/overview/tvl': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_OVERVIEW_QUERY_KEYS.TVL, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getNetworkTvl({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/overview/tvl'))
      }
    })
  },
  '/analytics/overview/price': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_OVERVIEW_QUERY_KEYS.PRICE, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenPrice1({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/overview/price'))
      }
    })
  },
  '/analytics/key-market-indicator': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_OVERVIEW_QUERY_KEYS.KEY_MARKET_INDICATOR, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getKeyMarketIndicator()
        return new CAnalyticsModel({
          NM: 'Key Market Indicator',
          DESC: '',
          SR: '',
          RETLIST: [],
          MTCLIST: res
        } as ChartListInfo,
        false,
        getSeriesHelperByApi('/analytics/key-market-indicator'),
        true,
        )
      }
    })
  },
}
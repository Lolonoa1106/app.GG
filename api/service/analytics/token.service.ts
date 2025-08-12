import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ANALYTICS_TOKEN_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi } from '~/utils/chart-parser'

export const useAnalyticsTokenService = {
  '/analytics/token/price': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TOKEN_QUERY_KEYS.PRICE, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenPrice1({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/token/price'))
      }
    })
  },
  '/analytics/token/marketcap': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TOKEN_QUERY_KEYS.MARKETCAP, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenMarketCap({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/token/marketcap'))
      }
    })
  },
  '/analytics/token/trading-volume': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TOKEN_QUERY_KEYS.TRADING_VOLUME, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenTradingVolume({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/token/trading-volume'))
      }
    })
  },
  '/analytics/token/transfer': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TOKEN_QUERY_KEYS.TRANSFER, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenNumberOfTransfer({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/token/transfer'))
      }
    })
  },
  '/analytics/token/circulating-supply': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TOKEN_QUERY_KEYS.CIRCULATING_SUPPLY, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenCirculatingSupply({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/token/circulating-supply'))
      }
    })
  },
  '/analytics/token/burned': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_TOKEN_QUERY_KEYS.BURNED, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTokenBurned({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/token/burned'))
      }
    })
  },
}
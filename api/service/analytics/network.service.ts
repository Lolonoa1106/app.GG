import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ANALYTICS_NETWORK_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi, getTableHelperByApi } from '~/utils/chart-parser'

export const useAnalyticsNetworkService = {
  '/analytics/network/tvl': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.TVL, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getNetworkTvl({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/tvl'))
      }
    })
  },
  '/analytics/network/transaction': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.TRANSACTION, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getNetworkTransaction({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/transaction'))
      }
    })
  },
  '/analytics/network/avg-trx-address': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.AVG_TRX_ADDRESS, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getAverageTransactionPerAddress({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/avg-trx-address'))
      }
    })
  },
  '/analytics/network/tps': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.TPS, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getTransactionPerSec({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/tps'))
      }
    })
  },
  '/analytics/network/burned': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.BURNED, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getNetworkBurned({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/burned'))
      }
    })
  },
  '/analytics/network/top-burners': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.TOP_BURNERS, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getNetworkTopBurners({ period: period.value })
        return new CAnalyticsModel(res, true, getTableHelperByApi('/analytics/network/top-burners'))
      }
    })
  },
  '/analytics/network/block-interval': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.BLOCK_INTERVAL, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getBlockInterval({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/block-interval'))
      }
    })
  },
  '/analytics/network/block-creation': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_NETWORK_QUERY_KEYS.BLOCK_CREATION, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getBlockCreation({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/network/block-creation'))
      }
    })
  },
}

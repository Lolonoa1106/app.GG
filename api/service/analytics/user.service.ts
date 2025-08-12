import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ANALYTICS_USER_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi } from '~/utils/chart-parser'

export const useAnalyticsUserService = {
  '/analytics/user/active-addresses': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_USER_QUERY_KEYS.ACTIVE_ADDRESSES, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getUserActiveAddresses({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/user/active-addresses'))
      }
    })
  },
  '/analytics/user/new-addresses': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_USER_QUERY_KEYS.NEW_ADDRESSES, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getUserNewAddresses({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/user/new-addresses'))
      }
    })
  },
  '/analytics/user/unique-addresses': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey: [ ...ANALYTICS_USER_QUERY_KEYS.UNIQUE_ADDRESSES, period ],
      queryFn: async () => {
        const res = await explorerPlusApi.analyticsController.getUserUniqueAddresses({ period: period.value })
        return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/user/unique-addresses'))
      }
    })
  },
}
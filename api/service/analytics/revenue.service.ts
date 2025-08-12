import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ANALYTICS_REVENUE_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsModel } from '~/types/model/analytics/analytics-chart.model'
import { chartPeriodType } from '~/types/period.type'
import { getSeriesHelperByApi } from '~/utils/chart-parser'
export const useAnalyticsRevenueService = {
  '/analytics/revenue/fee-revenue': (period: Ref<chartPeriodType> = ref(chartPeriodType.DAILY)) => {
    return useQuery({
      queryKey:[ ...ANALYTICS_REVENUE_QUERY_KEYS.FEE_REVENUE, period ],
      queryFn: async () => {
        return explorerPlusApi.analyticsController.getRevenueFeeRevenue({ period: period.value }).then((res) => {
          return new CAnalyticsModel(res, false, getSeriesHelperByApi('/analytics/revenue/fee-revenue'))
        })
      }
    })
  },
}
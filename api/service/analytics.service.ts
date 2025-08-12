import { useQuery } from '@tanstack/vue-query'

import { explorerPlusApi } from '~/api/client'
import { useAnalyticsNetworkService } from '~/api/service/analytics/network.service'
import { useAnalyticsOverviewService } from '~/api/service/analytics/overview.service'
import { useAnalyticsRevenueService } from '~/api/service/analytics/revenue.service'
import { useAnalyticsTokenService } from '~/api/service/analytics/token.service'
import { useAnalyticsTransactionGasService } from '~/api/service/analytics/transaction-gas.service'
import { useAnalyticsUserService } from '~/api/service/analytics/user.service'
import { useAnalyticsValuationService } from '~/api/service/analytics/valuation.service'
import { ANALYTICS_QUERY_KEYS } from '~/constants/query-keys/analytics.constant'
import { CAnalyticsGeneralModel } from '~/types/model/analytics/analytics-general.model'
import { setComma } from '~/utils/number'

export const useAnalyticsGeneral = (types: string) => {
  return useQuery({
    queryKey:[ ...ANALYTICS_QUERY_KEYS.GENERAL ],
    queryFn: async () => {
      return explorerPlusApi.analyticsController.getAnalyticsGeneral({
        types
      }).then(res=>{
        return new CAnalyticsGeneralModel(res)
      })
    }
  })
}

export const useAnalyticsService = {
  ...useAnalyticsOverviewService,
  ...useAnalyticsNetworkService,
  ...useAnalyticsRevenueService,
  ...useAnalyticsTokenService,
  ...useAnalyticsTransactionGasService,
  ...useAnalyticsUserService,
  ...useAnalyticsValuationService,
}
export type AnalyticsApiKey = keyof typeof useAnalyticsService
import { useQuery } from '@tanstack/vue-query'
import type { ComputedRef, Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { PORTFOLIO_QUERY_KEY } from '~/constants/query-keys/portfolio.constant'
import { type IPortfolioModel, toPortfolioModel } from '~/types/model/portfolio/wallet-token.model'
import type { IPagination } from '~/types/pagination.type'

export const portfolioService = {
  useGetBalances: (address: Ref<string|undefined>, pagination: Ref<IPagination>) => {
    const enabled = computed(()=> !!address.value)
    const queryKey = [ ...PORTFOLIO_QUERY_KEY, address, pagination ]
    const queryFn = async (): Promise<IPortfolioModel> => {
      const res = await explorerPlusApi.portfolioController.getPortfolio({
        address: address.value,
        page: pagination.value.page,
        size: pagination.value.size,
      })
      return toPortfolioModel(res)
    }
    return useQuery({
      queryKey,
      queryFn,
      enabled,
    })
  }
}
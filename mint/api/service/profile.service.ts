import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { PID } from '~/constants/default.constants'
import { PROFILE_QUERY_KEYS } from '~/constants/query-keys/profile.constant'
import { ProfileProjectDetailModel } from '~/types/model/profile/project-detail.model'
import { SidebarTokenMenuModel } from '~/types/model/profile/token.list.model'
import { TokenDetailModel } from '~/types/model/profile/token.model'
import { CTokenPriceModel } from '~/types/model/profile/token-price.model'
import { tokenChartPeriodType } from '~/types/period.type'

export const useProjectTokenDetail = (tokenId: string) => {
  return useQuery({
    queryKey: [ ...PROFILE_QUERY_KEYS.TOKEN, tokenId ],
    queryFn: async (): Promise<TokenDetailModel> => {
      const res = await explorerPlusApi.profileController.getProjectTokenDetail({ tokenId })
      return new TokenDetailModel(res)
    }
  })
}

export const useTokenPrice = (tokenId: string, period: Ref<tokenChartPeriodType>) => {
  return useQuery({
    queryKey: [ ...PROFILE_QUERY_KEYS.TOKEN_PRICE, tokenId, period ],
    queryFn: async (): Promise<CTokenPriceModel> => {
      const res = await explorerPlusApi.profileController.getTokenPrice({
        tokenId,
        period: period.value
      })
      return new CTokenPriceModel(res)
    }
  })
}

export const useProjectTokenList = () => {
  return useQuery({
    queryKey: [ ...PROFILE_QUERY_KEYS.TOKEN_LIST ],
    queryFn: async () => {
      const res = await explorerPlusApi.profileController.getProjectTokenList({
        pid: PID
      })
      return res.map(token => new SidebarTokenMenuModel(token))
    }
  })
}

export const useProjectDetail = () => {
  return useQuery({
    queryKey: [ ...PROFILE_QUERY_KEYS.PROJECT ],
    queryFn: async (): Promise<ProfileProjectDetailModel> => {
      const res = await explorerPlusApi.profileController.getProjectDetail({
        pid: PID
      })
      return new ProfileProjectDetailModel(res)
    }
  })
}
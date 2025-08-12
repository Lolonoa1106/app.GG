import { useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { PID } from '~/constants/default.constants'
import { GENERAL_QUERY_KEYS } from '~/constants/query-keys/general.constant'
import { BannerModel } from '~/types/model/general/banner.model'
import { SearchModel } from '~/types/model/general/search.model'
import { SocialModel } from '~/types/model/general/social.model'
import { HomeBannerModel } from '~/types/model/home/banner.model'
import { CHomeExplorer } from '~/types/model/home/home-explorer.model'
import { searchFilterType } from '~/types/search-filter.type'

export const useGeneralSocialInfo = (types: string[]) => {
  return useQuery({
    queryKey: [ ...GENERAL_QUERY_KEYS.SOCIAL ],
    queryFn: async () => {
      const res = await explorerPlusApi.generalController.getGeneralSocialInfo({
        types: types.join(','),
      })
      return res.flagGeneralSocialInfo?.OBJ.slice(0, 4).map(social => 
        new SocialModel(social.CH, social.SOCTP, social.LNK))
    }
  })
}

export const useSearchHandler = (term: Ref<string>, filterBy: searchFilterType = searchFilterType.ALL, isEnable: Ref<boolean>) => {
  return useQuery({
    queryKey: [ ...GENERAL_QUERY_KEYS.SEARCH, term, filterBy ],
    queryFn: async () => {
      const res = await explorerPlusApi.generalController.getSearchHandler({
        term: term.value,
        filterBy,
      })
      return new SearchModel(res)
    },
    enabled: isEnable
  })
}

export const useBannerInfo = () => {
  return useQuery({
    queryKey: [ ...GENERAL_QUERY_KEYS.BANNER ],
    queryFn: async () => {
      const res = await explorerPlusApi.generalController.getBannerInfo({
        pid: PID
      })
      return res.map(banner => new BannerModel(banner))
    }
  })
}

export const useGeneralExplorer = () => {
  return useQuery({
    queryKey: [ ...GENERAL_QUERY_KEYS.EXPLORER ],
    queryFn: async () => {
      const res = await explorerPlusApi.generalController.getExplorerHomeInfo({
        pid: PID
      })
      return new CHomeExplorer(res, 'Transfer')
    }
  })
}

export const useGetHomeBannerList = () => {
  return useQuery({
    queryKey: [ ...GENERAL_QUERY_KEYS.HOME_BANNER ],
    queryFn: async () => {
      const res = await explorerPlusApi.generalController.getHomeBannerList({
        pid: PID
      })
      return res.map(banner => new HomeBannerModel(banner))
    }
  })
}
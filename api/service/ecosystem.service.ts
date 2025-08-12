import { useInfiniteQuery, useQuery } from '@tanstack/vue-query'
import { type Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { ProjectSortInfo } from '~/api/repository'
import { PID } from '~/constants/default.constants'
import { ECOSYSTEM_QUERY_KEYS } from '~/constants/query-keys/ecosystem.constant'
import type { categoryType } from '~/types/category.type'
import type { IDefiRequestParam } from '~/types/defi.type'
import { DefiChartModel, DefiListModel } from '~/types/model/defi.model'
import { EcosystemCategoryModel } from '~/types/model/ecosystem/category-list.model'
import { EcosystemGeneralModel } from '~/types/model/ecosystem/ecosystem-general.model'
import { EcosystemProjectSummaryModel } from '~/types/model/ecosystem/project-detail.model'
import { EcosystemSearchListModel } from '~/types/model/ecosystem/search.model'
import { EcosystemSortModel } from '~/types/model/ecosystem/sort-list.model'
import type { IPagination } from '~/types/pagination.type'
import sort = ProjectSortInfo.sort;

export const useEcosystemProjectSearch = (
  term: Ref<string>,
  category: Ref<categoryType>,
  sort: Ref<sort>,
  pagination: Ref<IPagination>,
  isEnable?: Ref<boolean>
) => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.SEARCH, term, category, sort, pagination ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getEcosystemProjectSearch({
        term: term.value,
        category: category.value,
        sort: sort.value,
        page: pagination.value.page,
        size: pagination.value.size,
      })
      return new EcosystemSearchListModel(res)
    },
    enabled: isEnable
  })
}

export const useEcosystemProjectDetail = async (id: string) => {
  return await useAsyncData([ ...ECOSYSTEM_QUERY_KEYS.DETAIL, id ].join(''), () => explorerPlusApi.ecosystemController.getEcosystemProjectDetail({ id }))
}

export const useEcosystemProjectSortList = () => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.SORT_LIST ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getEcosystemProjectSortList()
      return res.map(sort => new EcosystemSortModel(sort))
    }
  })
}

// export const useEcosystemProjectCategoryList = () => {
//   return useQuery([ ...ECOSYSTEM_QUERY_KEYS.CATEGORY_LIST ], async () => {
//     return explorerPlusApi.ecosystemController.getEcosystemProjectCategoryList({
//       pid: PID
//     }).then(res => {
//       return [ new EcosystemCategoryModel('All', 'ALL'), ...res.map(category => new EcosystemCategoryModel(category.CATG, category.CD)) ]
//     })
//   })
// }

export const useEcosystemProjectCategoryListWithCount = () => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.CATEGORY_LIST_WITH_COUNT ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getEcosystemProjectCategoryListWithCount({
        pid: PID
      })
      return [ ...res.map(category => new EcosystemCategoryModel(category.CATG, category.CD, category.CNT)) ]
    }
  })
}

export const useEcosystemGeneral = (types: string[]) => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.GENERAL ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getEcosystemGeneral({
        types: types.join(',')
      })
      return new EcosystemGeneralModel(res)
    }
  })
}

export const useGetEcosystemFeaturedDetail = async (projectId: string, featuredId: string) => {
  return useAsyncData([ ...ECOSYSTEM_QUERY_KEYS.FEATURED, projectId, featuredId ].join(''), async () => {
    return explorerPlusApi.ecosystemController.getEcosystemFeatured({
      id: projectId,
      featuredId
    })
  })
}

export const useGetDefiDashboardList = (param: Ref<IDefiRequestParam>) => {
  const getDefiDashboardList = async ({ pageParam = param.value.page }) => {
    const res = await explorerPlusApi.ecosystemController.getProtocolList({
      search: param.value.search || null,
      category: param.value.category || null,
      field: param.value.field,
      direction: param.value.direction,
      page: pageParam,
      size: param.value.size,
    })
    return new DefiListModel(res, (pageParam - 1) * param.value.size)
  }
  return useInfiniteQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.DEFI_DASHBOARD_LIST, param ],
    queryFn: getDefiDashboardList,
    getNextPageParam: (lastPage: DefiListModel, allPages: Array<DefiListModel>) => {
      return allPages.length * param.value.size < lastPage.totalCount ? allPages.length + 1 : undefined
    },
    initialPageParam: param.value.page
  })
}

export const useGetDefiCategoryList = () => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.DEFI_CATEGORY_LIST ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getProtocolCategoryList()
      return [ {
        label: 'All',
        value: ''
      } ].concat(res.CTGRLIST.map(category => new EcosystemCategoryModel(category, category)))
    }
  })
}

export const useGetDefiChartList = () => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.DEFI_CHART ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getTvlChartList()
      return new DefiChartModel(res)
    }
  })
}

export const useEcosystemGetTopFeatured = (projectId: string) => {
  return useQuery({
    queryKey: [ ...ECOSYSTEM_QUERY_KEYS.TOP_FEATURED, projectId ],
    queryFn: async () => {
      const res = await explorerPlusApi.ecosystemController.getTrendingProjectList({
        pid: projectId,
        page: 0,
        size: 3,
      })
      return res.PTRDLIST.map(project => new EcosystemProjectSummaryModel({
        projectId: project.PID,
        name: project.NM,
        categoryList: project.CATGLIST,
        logoUrl: project.LGURL,
        description: project.TI,
        officialLink: project.OFFLK
      }))
    }
  })
}
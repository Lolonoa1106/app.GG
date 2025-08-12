import { useQuery } from '@tanstack/vue-query'
import { Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { PID } from '~/constants/default.constants'
import { CONTENT_QUERY_KEYS } from '~/constants/query-keys/content.constant'
import { contentType, orderByType } from '~/types/content.type'
import { ContentListModel } from '~/types/model/content/list.model'
import { ContentSummaryDetailModel } from '~/types/model/content/summary.model'
import type { IPagination } from '~/types/pagination.type'

export const useResearchDetail = async (docId: string) => {
  return useAsyncData(
    [ ...CONTENT_QUERY_KEYS.RESEARCH, docId ].join(''),
    async () => {
      return explorerPlusApi.contentController.getResearchDetail({ docId })
    }
  )
}

export const useNoticeDetail = async (docId: string) => {
  return useAsyncData([ ...CONTENT_QUERY_KEYS.NOTICE, docId ].join(''), async () => {
    return explorerPlusApi.contentController.getNoticeDetail({ docId })
  })
}

export const useYoutubeDetail = async (docId: string) => {
  return useAsyncData([ ...CONTENT_QUERY_KEYS.YOUTUBE, docId ].join(''), async () => {
    return explorerPlusApi.contentController.getYoutubeDetail({ docId })
  })
}

export const useContentList = (contentType: Ref<contentType>, orderBy: Ref<orderByType>, pagination: Ref<IPagination>, isEnable?: Ref<boolean>) => {
  return useQuery({
    queryKey: [ ...CONTENT_QUERY_KEYS.LIST, contentType, pagination, orderBy ],
    queryFn: async (): Promise<ContentListModel> => {
      const res = await explorerPlusApi.contentController.getContentList({
        contentType: contentType.value,
        orderBy: orderBy.value,
        page: pagination.value.page,
        size: pagination.value.size,
      })
      return new ContentListModel(res)
    },
    enabled: isEnable
  })
}

export const useRecommendYoutubeList = (size: number, isEnable?: Ref<boolean>) => {
  return useQuery({
    queryKey: [ ...CONTENT_QUERY_KEYS.RECOMMEND_YOUTUBE_LIST, size ],
    queryFn: async () => {
      const res = await explorerPlusApi.contentController.getYoutubeRecommendList({
        pid: PID,
        size
      })
      return new ContentListModel(res)
    },
    enabled: isEnable
  })
}


export const usePinnedYoutubeList = (pagination: Ref<IPagination>, orderBy: Ref<orderByType>) => {
  return useQuery({
    queryKey: [ ...CONTENT_QUERY_KEYS.PINNED_YOUTUBE_LIST, pagination, orderBy ],
    queryFn: async () => {
      const res = await explorerPlusApi.contentController.getFeaturedYoutubeList({
        pid: PID,
        page: 1,
        size: pagination.value.size,
      })
      return new ContentListModel(res)
    }
  })
}

export const useContentHome = () => {
  return useQuery({
    queryKey: [ ...CONTENT_QUERY_KEYS.HOME_LIST ],
    queryFn: async (): Promise<Array<ContentSummaryDetailModel>> => {
      const res = await explorerPlusApi.contentController.getContentHome({
        pid: PID
      })
      return res.map(content => new ContentSummaryDetailModel(content))
    }
  })
}

export const useEventList = (orderBy: Ref<orderByType>, pagination: Ref<IPagination>, isEnable?: Ref<boolean>) => {
  return useQuery({
    queryKey: [ ...CONTENT_QUERY_KEYS.EVENT_LIST, pagination, orderBy, isEnable ],
    queryFn: async (): Promise<ContentListModel> => {
      const res = await explorerPlusApi.contentController.getEventList({
        orderBy: orderBy.value,
        page: pagination.value.page,
        size: pagination.value.size,
      })
      return new ContentListModel(res)
    },
    enabled: isEnable
  })
}

export const useIntelligenceDetail = async (id: string) => {
  return useAsyncData([ ...CONTENT_QUERY_KEYS.INTELLIGENCE, id ].join(''), async () => {
    return explorerPlusApi.contentController.getIntelligenceDetail({ id })
  })
}

export const useDisclosureDetail = async (id: string, isEnable?: Ref<boolean>) => {
  return useAsyncData([ ...CONTENT_QUERY_KEYS.DISCLOSURE, id ].join(''), async () => {
    return explorerPlusApi.contentController.getDisclosureDetail({ id })
  }, {
    immediate: isEnable?.value
  })
}

export const useComingEventList = (pagination: Ref<IPagination>, isEnable?: Ref<boolean>) => {
  return useQuery({
    queryKey: [ ...CONTENT_QUERY_KEYS.COMING_EVENT_LIST, pagination ],
    queryFn: async () => {
      const res = await explorerPlusApi.contentController.getComingEventList({
        page: pagination.value.page,
        size: pagination.value.size,
      })
      return new ContentListModel(res)
    },
    enabled: isEnable?.value
  })
}

export const useBlogDetail = async (docId: string) => {
  return useAsyncData([ ...CONTENT_QUERY_KEYS.BLOG, docId ].join(''), async () => {
    return explorerPlusApi.contentController.getBlogDetail({ docId })
  })
}
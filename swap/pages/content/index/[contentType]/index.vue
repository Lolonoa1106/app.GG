<script setup lang="ts">
import { useContentList, useEventList } from '~/api/service/content.service'
import ContentListItem from '~/components/@pages/content/home/ContentListItem.vue'
import EpPagination from '~/components/pagination/EpPagination.vue'
import EpTab from '~/components/tab/EpTab.vue'
import { useMedia } from '~/composables/useMedia'
import { useMeta } from '~/composables/useMeta'
import { contentType, orderByType } from '~/types/content.type'
import { ContentSummaryDetailModel, EventSummaryDetailModel } from '~/types/model/content/summary.model'

const route = useRoute()
const contentTypeParam = route.params.contentType as string

const currentContentType = ref<contentType>(contentTypeParam.toUpperCase() as contentType)
const currentOrderBy = ref<orderByType>(orderByType.LATEST)

const setOrderBy = (value: orderByType) => {
  currentOrderBy.value = value
}

const isEvent = computed(() => {
  return currentContentType.value === contentType.EVENT
})

const isContent = computed(() => {
  return currentContentType.value !== contentType.EVENT
})

const { pagination } = usePagination({
  page: 1,
  size: 10,
})

const router = useRouter()

watch(currentOrderBy, () => {
  router.push({
    query: {},
  })
})

const {
  data: contentList,
  isFetching: isContentFetching
} = useContentList(currentContentType, currentOrderBy, pagination, isContent)
const { data: eventList, isFetching: isEventFetching } = useEventList(currentOrderBy, pagination, isEvent)

const filteredTab = computed(() => {
  const tabList = [] as Array<orderByType>
  if ([ contentType.BLOG, contentType.NOTICE ].includes(currentContentType.value)) {
    tabList.push(orderByType.VIEWS)
  }
  return tabList
})

const orderList = computed(() => {
  return Object.values(orderByType).filter(order => !filteredTab.value.includes(order)).map(order => {
    return {
      label: capitalizeFirstLetter(order),
      value: order,
      isActive: order === currentOrderBy.value,
      get iconName() {
        return this.isActive ? 'south' : 'north'
      },
    }
  })
})

const dataList = computed(() => {
  return isEvent.value ? eventList.value : contentList.value
})

const { isMobile } = useMedia()

useMeta({ title: `Content - ${capitalizeFirstLetter(contentTypeParam)}` })
</script>

<template>
  <EpTab
    :tab-list="orderList"
    @click-tab="setOrderBy"
    text-opacity="40"
    bold
  />
  <Divider class="my-4" />
  <LoadingWithSlot
    :is-loading="isEvent ? isEventFetching : isContentFetching"
    height="800px"
  >
    <ul>
      <li
        v-for="content in dataList?.contentSummaryList as Array<ContentSummaryDetailModel> | Array<EventSummaryDetailModel>"
        :key="content.contentId"
      >
        <ContentListItem
          :content="content"
          :image-width="isMobile ? 82 : 284"
          :image-height="isMobile ? 82 : 160"
          reverse
          :padding="16"
          :tag="(content as ContentSummaryDetailModel | EventSummaryDetailModel).category || null"
        />
      </li>
    </ul>
  </LoadingWithSlot>
  <Divider class="my-4" />
  <EpPagination
    v-model="pagination"
    :total-count="dataList?.totalCount || 0"
    :max-page-size="isMobile ? 5 : 10"
    class="mb-4"
    :hide-arrow="isMobile"
  />
</template>

<style scoped lang="scss">

</style>
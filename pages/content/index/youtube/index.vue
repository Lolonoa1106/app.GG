<template>
  <LoadingWithSlot
    :is-loading="isFetching"
    height="600"
  >
    <div class="flex flex-col gap-y-8">
      <div
        class="flex flex-col gap-y-2 rounded-primary bg-white p-4 mobile:px-0"
      >
        <p class="flex items-center gap-x-1 font-bold text-primary mobile:pl-4">
          <EpIcon
            name="push_pin"
            size="12"
          />
          Pinned Content
        </p>
        <ul class="grid grid-cols-4 gap-2 mobile:hidden">
          <li
            v-for="content in pinnedYoutubeList?.contentSummaryList"
            :key="content.contentId"
          >
            <VideoListItem :content="content" />
          </li>
        </ul>
        <Carousel
          class="relative hidden w-full overflow-hidden mobile:block mobile:w-[calc(100dvw-2rem)]"
          ref="pinnedCarousel"
          :items-to-show="1"
          wrap-around
          mouse-drag
          touch-drag
        >
          <Slide
            v-for="content in pinnedYoutubeList?.contentSummaryList"
            :key="content.contentId"
            class="px-4"
          >
            <VideoListItem :content="content" />
          </Slide>
          <template #addons>
            <CarouselPagination />
          </template>
        </Carousel>
      </div>
      <ul class="grid grid-cols-4 gap-4 mobile:grid-cols-1">
        <li
          v-for="content in data.contentSummaryList"
          :key="content.contentId"
        >
          <VideoListItem :content="content" />
        </li>
      </ul>
    </div>
  </LoadingWithSlot>
  <EpPagination
    v-model="pagination"
    :total-count="data?.totalCount || 0"
    :max-page-size="isMobile ? 5 : 10"
    class="mb-4"
    :hide-arrow="isMobile"
  />
</template>

<script setup lang="ts">
import {
  Carousel,
  Pagination as CarouselPagination,
  Slide,
} from 'vue3-carousel'

import { useContentList, usePinnedYoutubeList } from '~/api/service/content.service'
import VideoListItem from '~/components/@pages/content/youtube/VideoListItem.vue'
import EpIcon from '~/components/icon/EpIcon.vue'
import EpPagination from '~/components/pagination/EpPagination.vue'
import { useMedia } from '~/composables/useMedia'
import { useMeta } from '~/composables/useMeta'
import { usePagination } from '~/composables/usePagination'
import { contentType, orderByType } from '~/types/content.type'

const { isMobile } = useMedia()
const { pagination } = usePagination({
  page: 1,
  size: 16,
})
const { pagination: pinnedYoutubePagination } = usePagination({
  page: 1,
  size: 4,
})
const currentContentType = ref<contentType>(contentType.YOUTUBE)
const currentOrderBy = ref<orderByType>(orderByType.LATEST)

const { data, isFetching } = useContentList(
  currentContentType,
  currentOrderBy,
  pagination,
  ref(true)
)

const { data: pinnedYoutubeList } = usePinnedYoutubeList(pinnedYoutubePagination, currentOrderBy)
const pinnedCarousel = ref<HTMLElement | null>(null)

useMeta({ title: 'Content - Youtube' })
</script>

<style scoped lang="scss">
:deep(.carousel__pagination) {
  @apply flex gap-x-1 justify-center items-center;
}

:deep(.carousel__pagination-button) {
  @apply w-1 h-1 rounded-full bg-default/10 p-0;
  &::after {
    @apply hidden;
  }
}

:deep(.carousel__pagination-button--active) {
  @apply w-2 h-2 bg-primary;
}
</style>
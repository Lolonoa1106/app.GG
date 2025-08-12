<script setup lang="ts">
import { useContentList, useEventList } from '~/api/service/content.service'
import ContentSummaryTab from '~/components/@pages/content/home/ContentSummaryTab.vue'
import SummaryCard from '~/components/@pages/content/home/SummaryCard.vue'
import SummaryLine from '~/components/@pages/content/home/SummaryLine.vue'
import VideoListItem from '~/components/@pages/content/youtube/VideoListItem.vue'
import ZgButton from '~/components/button/ZgButton.vue'
import EpIcon from '~/components/icon/EpIcon.vue'
import { useMedia } from '~/composables/useMedia'
import { routes } from '~/routes'
import { contentType, orderByType } from '~/types/content.type'
import { ContentSummaryDetailModel } from '~/types/model/content/summary.model'

const currentContentType = ref<contentType>(contentType.YOUTUBE)

const isEvent = computed(() => {
  return currentContentType.value === contentType.EVENT
})

const isYoutube = computed(() => {
  return currentContentType.value === contentType.YOUTUBE
})

const isContent = computed(() => {
  return !isEvent.value && !isYoutube.value
})

const pagination = computed(() => {
  return {
    page: 1,
    size: isYoutube.value ? 4 : 7,
  }
})

const orderBy = ref(orderByType.LATEST)

const { data: contentList, isLoading: isContentLoading } = useContentList(
  currentContentType,
  orderBy,
  pagination,
  isContent
)
const { data: youtubeList, isLoading: isYoutubeLoading } = useContentList(
  currentContentType,
  orderBy,
  pagination,
  isYoutube
)
const { data: eventList, isLoading: isEventLoading } = useEventList(
  orderBy,
  pagination,
  isEvent
)

const summaryList = computed(() => {
  if (isEvent.value) {
    return eventList.value?.contentSummaryList || []
  }
  if (isYoutube.value) {
    return youtubeList.value?.contentSummaryList || []
  }
  return contentList.value?.contentSummaryList || []
})

const { isMobile } = useMedia()
</script>

<template>
  <div class="flex flex-col gap-y-4">
    <div>
      <span class="text-3xl font-bold">Latest Contents</span>
      <ContentSummaryTab v-model="currentContentType" />
    </div>
    <LoadingWithSlot
      :is-loading="
        isContent
          ? isContentLoading
          : isYoutube
            ? isYoutubeLoading
            : isEventLoading
      "
      height="202"
    >
      <ul
        v-if="isYoutube"
        class="grid grid-cols-4 gap-2 mobile:grid-cols-2"
      >
        <li
          v-for="content in summaryList"
          :key="content.contentId"
        >
          <VideoListItem :content="content" />
        </li>
      </ul>
      <div
        v-else
        class="content-summary"
      >
        <ul class="flex flex-col gap-y-2">
          <li
            v-for="content in summaryList.slice(0, 2) as Array<ContentSummaryDetailModel>"
            :key="content.contentId"
          >
            <SummaryCard
              :content="content"
              :show-content-type="false"
              :image-width="isMobile ? 82 : 124"
              :image-height="81"
            />
          </li>
        </ul>
        <div>
          <ul class="flex flex-col gap-y-1">
            <li
              v-for="(content, index) in summaryList.slice(2)"
              :key="index"
            >
              <SummaryLine :content="content" />
            </li>
          </ul>
        </div>
      </div>
    </LoadingWithSlot>
    <NuxtLink
      class="flex items-center justify-center gap-x-2 p-4 text-sm font-bold text-primary"
      :to="routes.getContentPage(currentContentType.toLowerCase())"
    >
      <ZgButton label="Learn More">
        <template #suffix>
          <EpIcon
            name="arrow_forward"
            size="16"
          />
        </template>
      </ZgButton>
    </NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.content-summary {
  @apply my-8 grid grid-cols-2 gap-4;

  @include mobile {
    @apply grid-cols-1;
  }
}
</style>
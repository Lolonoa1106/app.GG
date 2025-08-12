<script setup lang="ts">
import type {
  BlogDetailInfo,
  EventDisclosureDetailInfo,
  EventIntelligenceDetailInfo,
  NoticeDetailInfo,
  ResearchDetailInfo,
  YoutubeDetailInfo,
} from '~/api/repository'
import {
  useBlogDetail,
  useDisclosureDetail,
  useIntelligenceDetail,
  useNoticeDetail,
  useRecommendYoutubeList,
  useResearchDetail,
  useYoutubeDetail,
} from '~/api/service/content.service'
import DetailTitle from '~/components/@pages/content/detail/DetailTitle.vue'
import DisclosureContent from '~/components/@pages/content/detail/DisclosureContent.vue'
import IntelligenceContent from '~/components/@pages/content/detail/IntelligenceContent.vue'
import LinkFileList from '~/components/@pages/content/detail/LinkFileList.vue'
import VideoListItem from '~/components/@pages/content/youtube/VideoListItem.vue'
import DetailHeader from '~/components/detail-header/DetailHeader.vue'
import { useMeta } from '~/composables/useMeta'
import { routes } from '~/routes'
import { contentDetailType } from '~/types/content.type'
import {
  BlogDetailModel,
  EventDisclosureDetailModel,
  EventIntelligenceDetailModel,
  NoticeDetailModel,
  ResearchDetailModel,
  YoutubeDetailModel,
} from '~/types/model/content/detail.model'

const route = useRoute()

const contentTypeParam = route.params.contentType
  .toString()
  .toUpperCase() as contentDetailType
const contentId = route.params.contentId as string

const useContentDetail = {
  [contentDetailType.RESEARCH]: useResearchDetail,
  [contentDetailType.NOTICE]: useNoticeDetail,
  [contentDetailType.BLOG]: useBlogDetail,
  [contentDetailType.DISCLOSURE]: useDisclosureDetail,
  [contentDetailType.INTELLIGENCE]: useIntelligenceDetail,
  [contentDetailType.YOUTUBE]: useYoutubeDetail,
}

const { data, pending } = await useContentDetail[contentTypeParam](contentId)

const contentDetailModel = computed(() => {
  if (!data.value) return null
  switch (contentTypeParam.toUpperCase()) {
    case contentDetailType.RESEARCH:
      return new ResearchDetailModel(data.value as ResearchDetailInfo)
    case contentDetailType.NOTICE:
      return new NoticeDetailModel(data.value as NoticeDetailInfo)
    case contentDetailType.BLOG:
      return new BlogDetailModel(data.value as BlogDetailInfo)
    case contentDetailType.YOUTUBE:
      return new YoutubeDetailModel(data.value as YoutubeDetailInfo)
    case contentDetailType.DISCLOSURE:
      return new EventDisclosureDetailModel(
        data.value as EventDisclosureDetailInfo
      )
    case contentDetailType.INTELLIGENCE:
      return new EventIntelligenceDetailModel(
        data.value as EventIntelligenceDetailInfo
      )
    default:
      return data.value
  }
})

const isDisclosure = computed(() => {
  return contentTypeParam.toUpperCase() === contentDetailType.DISCLOSURE
})

const isIntelligence = computed(() => {
  return contentTypeParam.toUpperCase() === contentDetailType.INTELLIGENCE
})

const isYoutube = computed(() => {
  return contentTypeParam.toUpperCase() === contentDetailType.YOUTUBE
})

const { data: recommendYoutubeList, isLoading: recommendYoutubeLoading } =
  useRecommendYoutubeList(4, isYoutube)

useMeta({
  title: contentDetailModel.value?.title,
  description: '',
  ogImage: contentDetailModel.value?.thumbnail
})
</script>

<template>
  <div class="relative">
    <DetailHeader
      :to="routes.getContentPage()"
      label="Contents"
    />
    <Divider class="my-4" />
    <LoadingWithSlot
      :is-loading="pending"
      height="800px"
    >
      <template v-if="contentDetailModel">
        <DetailTitle
          :type="contentDetailModel.contentType"
          :title="contentDetailModel.title"
          :timestamp="contentDetailModel.timestamp"
          :category="contentDetailModel.category"
          :profile-list="contentDetailModel.profileList"
          :progress="contentDetailModel.progress"
        />
        <Divider class="my-4" />

        <div class="p-4">
          <!--    disclosure    -->
          <DisclosureContent
            v-if="isDisclosure"
            :data="contentDetailModel"
          />

          <!--   intelligence   -->
          <IntelligenceContent
            v-else-if="isIntelligence"
            :data="contentDetailModel"
          />

          <!--     youtube     -->
          <div
            v-else-if="isYoutube"
            class="flex flex-col gap-y-8"
          >
            <div class="p-4">
              <iframe
                class="aspect-video h-full w-full rounded-primary border-none"
                :src="`https://www.youtube.com/embed/${(contentDetailModel as YoutubeDetailModel).videoId}`"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              />
            </div>
            <div class="flex flex-col gap-y-4">
              <span class="text-base font-bold">Recommend Youtube</span>
              <LoadingWithSlot
                height="250"
                :is-loading="recommendYoutubeLoading"
              >
                <ul class="grid grid-cols-4 gap-x-2">
                  <li
                    v-for="content in recommendYoutubeList?.contentSummaryList"
                    :key="content.contentId"
                  >
                    <VideoListItem :content="content" />
                  </li>
                </ul>
              </LoadingWithSlot>
            </div>
          </div>

          <!--   research, blog, notice   -->
          <div
            v-else
            v-html="contentDetailModel.content"
            class="content-container"
          />

          <LinkFileList
            v-if="isDisclosure"
            :link-list="(contentDetailModel as EventDisclosureDetailModel).associatedLinkList || []"
            :file-list="contentDetailModel.fileList || []"
          />
        </div>
      </template>
    </LoadingWithSlot>
  </div>
</template>

<style scoped lang="scss">
.content-container {
  @apply flex flex-col gap-y-4 mb-4;

  :deep(*) {
    @apply text-xl text-default/80 leading-[36px] #{!important};
  }

  :deep(figure) {
    @apply w-full;
  }

  :deep(a) {
    &,
    & * {
      @apply text-primary #{!important};
    }
  }

  :deep(h1),
  :deep(h2),
  :deep(h3) {
    &,
    & * {
      @apply font-bold text-[1.75rem]/[2.25rem] mt-4 text-default;
    }
  }

  :deep(:not(figcaption) > strong) {
    @apply font-bold text-default;
  }
}
</style>
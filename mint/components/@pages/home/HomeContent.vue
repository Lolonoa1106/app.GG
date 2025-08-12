<template>
  <div class="flex w-full flex-col gap-2">
    <div
      class="flex w-full flex-col items-stretch gap-4 px-4"
      ref="homeContentRef"
    >
      <div class="flex flex-col items-stretch gap-2">
        <TitleLink
          :to="routes.getContentPage()"
          label="Contents"
        />
        <ul class="flex gap-x-2">
          <li
            v-for="tab in tabList.filter(
              (item) => item.value !== contentType.YOUTUBE
            )"
            :key="tab.value"
          >
            <EpChip
              :label="tab.label"
              @click="changeTabState"
              :value="tab.value"
              :active="tab.isActive"
            />
          </li>
        </ul>
      </div>
    </div>

    <LoadingWithSlot
      :is-loading="(isLoading && isFetching) || (eventLoading && eventFetching)"
      height="184"
    >
      <div class="relative w-full mobile:w-screen">
        <EpIconButton
          v-if="buttonVisibleList[0]"
          class="slide-carousel-button left-[-16px] mobile:hidden"
          icon-name="keyboard_arrow_left"
          background-color="absoluteWhite"
          type="line"
          :icon-size="20"
          mobile-hidden
          @click="swiperApi?.slidePrev()"
        />
        <Swiper
          :class="['swiper-container w-full mobile:!px-4', swiperMaskClass]"
          slides-per-view="auto"
          :space-between="8"
          pagination
          @swiper="swiperReady"
          @reach-beginning="
            () => {
              swiperMaskClass = 'mask-right';
              updateButtonVisibility();
            }
          "
          @from-edge="
            () => {
              swiperMaskClass = 'mask-both';
              updateButtonVisibility();
            }
          "
          @reach-end="
            () => {
              swiperMaskClass = 'mask-left';
              updateButtonVisibility();
            }
          "
        >
          <SwiperSlide
            class="w-fit"
            v-for="item in contentList"
            :key="item.contentId"
          >
            <HomeContentCard
              :content="item.title"
              :img-src="item.thumbnail"
              :published-date="item.publishedDate"
              @click="goTo(item.contentId, item.contentType)"
            />
          </SwiperSlide>
        </Swiper>
        <EpIconButton
          v-if="buttonVisibleList[1]"
          class="slide-carousel-button right-[-16px] mobile:hidden"
          icon-name="keyboard_arrow_right"
          background-color="absoluteWhite"
          type="line"
          :icon-size="20"
          @click="swiperApi?.slideNext()"
        />
      </div>
    </LoadingWithSlot>
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount } from '#imports'
import { useContentList, useEventList } from '~/api/service/content.service'
import HomeContentCard from '~/components/@pages/home/HomeContentCard.vue'
import EpIconButton from '~/components/button/EpIconButton.vue'
import EpChip from '~/components/chip/EpChip.vue'
import TitleLink from '~/components/link/TitleLink.vue'
import LoadingWithSlot from '~/components/loading/LoadingWithSlot.vue'
import { HOME_CONTENT_BTN_LIST } from '~/constants/home.constant'
import { routes } from '~/routes'
import { contentType, orderByType } from '~/types/content.type'
import type { IPagination } from '~/types/pagination.type'

const router = useRouter()

const pagination = ref<IPagination>({
  page: 1,
  size: 8,
})
const orderBy = ref(orderByType.LATEST)

const tabList = ref(HOME_CONTENT_BTN_LIST)
const cType = ref<contentType>(contentType.EVENT)
const swiperApi = ref<Swiper>()
const swiperMaskClass = ref('mask-right')
const buttonVisibleList = ref([ false, true ])

const isContent = computed(() => cType.value !== contentType.EVENT)
const isEvent = computed(() => cType.value === contentType.EVENT)

const { data, isLoading, isFetching } = useContentList(
  cType,
  orderBy,
  pagination,
  isContent
)
const {
  data: eventList,
  isLoading: eventLoading,
  isFetching: eventFetching,
} = useEventList(orderBy, pagination, isEvent)

const homeContentRef = ref<HTMLElement | null>(null)
const carouselRef = ref<HTMLElement | null>(null)

const contentList = computed(() => {
  if (isEvent.value) {
    return eventList.value?.contentSummaryList
  }
  return data.value?.contentSummaryList
})

const changeTabState = (param: contentType) => {
  cType.value = param
  tabList.value.forEach((item) => {
    item.isActive = item.value === param
  })
  if (carouselRef.value) {
    carouselRef.value.slideTo(0)
  }
  buttonVisibleList.value = [ false, true ]
}

const updateButtonVisibility = () => {
  if (swiperApi.value) {
    const swiperInstance = swiperApi.value
    const totalSlideWidth = swiperInstance.slides.reduce((total, slide) => {
      return total + slide.offsetWidth
    }, 0)
    const canSwipe = totalSlideWidth > swiperInstance.width
    buttonVisibleList.value = [
      canSwipe && !swiperInstance.isBeginning,
      canSwipe && !swiperInstance.isEnd,
    ]
  }
}

const goTo = (contentId: string, contentType: string) => {
  router.push(routes.getContentDetailPage(contentId, contentType))
}

const swiperReady = (param: Swiper) => {
  swiperApi.value = param
}

onBeforeMount(() => {
  tabList.value.forEach((item) => {
    if (item.isActive) {
      cType.value = item.value as contentType
    }
  })
})
</script>

<style scoped lang="scss">
:deep(.swiper-slide) {
  width: fit-content !important;
  min-width: 160px;
}
.slide-carousel-button {
  @apply pointer-events-auto bg-white hover:bg-white z-10 absolute top-1/3;
}

.swiper-container {
  @include desktop {
    &.mask-left {
      mask-image: linear-gradient(to right, transparent 0%, black 64px);
    }
    &.mask-right {
      mask-image: linear-gradient(
        to right,
        black calc(100% - 64px),
        transparent 100%
      );
    }
    &.mask-both {
      mask-image: linear-gradient(to right, transparent 0%, black 64px),
        linear-gradient(to right, black calc(100% - 64px), transparent 100%);
      mask-composite: intersect; /* 겹치는 부분을 처리 */
      -webkit-mask-composite: intersect; /* Webkit 브라우저 지원 */
    }
  }
}
</style>
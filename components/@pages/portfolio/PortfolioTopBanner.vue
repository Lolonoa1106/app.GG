<template>
  <div
    class="relative w-full"
    @mouseover="setCarouselButtonHover(true)"
    @mouseleave="setCarouselButtonHover(false)"
  >
    <LoadingWithSlot
      :is-loading="isLoading"
      :height="isMobile ? 160 : 128"
    >
      <div
        v-if="isAutoCarousel"
        class="carousel-button-container left"
      >
        <EpIconButton
          class="carousel-button"
          icon-name="keyboard_arrow_left"
          :icon-size="20"
          type="line"
          @click="goPrevSlide"
        />
      </div>
      <Carousel
        class="relative w-full overflow-hidden rounded-8e"
        ref="bannerCarousel"
        :items-to-show="1"
        wrap-around
        pause-autoplay-on-hover
        :autoplay="(isAutoCarousel && !isCarouselHover) ? 5000 : 0"
        :mouse-drag="isAutoCarousel"
        :touch-drag="isAutoCarousel"
      >
        <Slide
          v-for="(featured, index) in data"
          :key="index"
        >
          <PortfolioTopBannerItem :item="featured" />
        </Slide>
      </Carousel>
      <div
        v-if="isAutoCarousel"
        class="carousel-button-container right"
      >
        <EpIconButton
          class="carousel-button"
          icon-name="keyboard_arrow_right"
          :icon-size="20"
          type="line"
          @click="goNextSlide"
        />
      </div>
    </LoadingWithSlot>
  </div>
</template>

<script setup lang="ts">
import { Carousel, Slide } from 'vue3-carousel'

import { useGetHomeBannerList } from '~/api/service/general.service'
import HomeBannerItem from '~/components/@pages/home/HomeBannerItem.vue'
import PortfolioTopBannerItem from '~/components/@pages/portfolio/PortfolioTopBannerItem.vue'
import EpIconButton from '~/components/button/EpIconButton.vue'
import { useMedia } from '~/composables/useMedia'

const { data, isLoading } = useGetHomeBannerList()
const { isMobile } = useMedia()

const bannerCarousel = ref(null)

const isAutoCarousel = computed(() => {
  if (!data.value) {
    return false
  }
  return data.value?.length > 1
})

const goPrevSlide = () => {
  if (!bannerCarousel.value) {
    return
  }
  bannerCarousel.value.prev()
}

const goNextSlide = () => {
  if (!bannerCarousel.value) {
    return
  }
  bannerCarousel.value.next()
}

const isCarouselHover = ref(false)

const setCarouselButtonHover = (value: boolean) => {
  isCarouselHover.value = value
}
</script>

<style scoped lang="scss">
.carousel-button-container {
  @apply absolute top-0 w-48 h-full flex items-center px-8 mobile:px-4 z-40 pointer-events-none;

  @include mobile {
    @apply from-transparent w-24;
  }

  &.left {
    @apply left-0 bg-gradient-to-r justify-start;
  }

  &.right {
    @apply right-0 bg-gradient-to-l justify-end;
  }

  .carousel-button {
    @apply pointer-events-auto rounded-8e bg-white/20 border-[1px] border-white/40 hover:bg-white/40;
    backdrop-filter: blur(16px);
  }
}

:deep(.material-icons) {
  @apply text-white;
}
</style>
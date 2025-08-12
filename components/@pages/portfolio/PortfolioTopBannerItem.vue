<template>
  <NuxtLink
    :to="item.relatedLink"
    class="banner-item"
    :target="isInternalLink ? '_self' : '_blank'"
  >
    <div
      class="text-container"
      v-html="item.title"
    />
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { HomeBannerModel } from '~/types/model/home/banner.model'

interface IProps {
  item: HomeBannerModel
}

const props = defineProps<IProps>()

const desktopThumbnail = computed(() => {
  return `url(${props.item.desktopThumbnail})`
})

const mobileThumbnail = computed(() => {
  return `url(${props.item.mobileThumbnail})`
})

const isInternalLink = computed(() => {
  return props.item.relatedLink.includes('hub.0g.ai')
})
</script>

<style scoped lang="scss">
.banner-item {
  @apply relative overflow-hidden w-full text-left h-[128px] mobile:h-[168px];
  background: {
    position: center;
    image: v-bind(desktopThumbnail);
    repeat: no-repeat;
    size: cover;
  }

  @include mobile {
    @apply h-40;
    background: {
      image: v-bind(mobileThumbnail);
    }
  }

  // TODO: 텍스트 정렬(왼쪽, 가운데 등등)도 인터널에서 설정? 가운데면 걱정 없긴 한데 왼쪽이나 오른쪽은 양 옆 최소 기준이 있는지?
  .text-container {
    @apply absolute top-1/2 flex gap-2 -translate-y-1/2 flex-col font-bold leading-normal text-white;
    left: min(320px, 7%);
    width: calc(100% - min(320px, 15%));

    :deep(p:first-child) {
      @apply w-fit px-4 py-2 rounded-8e bg-white/10 border-[1px] border-white/20;
      backdrop-filter: blur(16px);
    }

    :deep(h2) {
      @apply mb-8 mt-2 text-[40px] w-[750px] #{!important};
    }

    :deep(h3) {
      @include mobile {
        @apply text-[10px];
      }
    }

    @include mobile {
      @apply left-1/2 -translate-x-1/2 items-center text-center break-words;
      width: min(70%, 350px);

      :deep(h2) {
        @apply max-w-full mb-2 mt-1 text-lg #{!important};
      }
    }
  }
}
</style>
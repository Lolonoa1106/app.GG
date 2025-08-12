<script setup lang="ts">
import EpBadge from '~/components/badge/EpBadge.vue'
import { useMedia } from '~/composables/useMedia'
import { routes } from '~/routes'
import { contentType } from '~/types/content.type'
import {
  ContentSummaryDetailModel,
  EventSummaryDetailModel,
} from '~/types/model/content/summary.model'

interface IProps {
  content: ContentSummaryDetailModel | EventSummaryDetailModel;
  imageWidth?: number | string;
  imageHeight?: number | string;
  tag?: string;
}

const props = defineProps<IProps>()

const imgWidth = computed(() => {
  if (!props.imageWidth) {
    return 'auto'
  }
  return `${props.imageWidth}px`
})

const imgHeight = computed(() => {
  if (!props.imageHeight) {
    return 'auto'
  }
  return `${props.imageHeight}px`
})

const getContentType = computed(() => {
  if (props.content.contentType.toUpperCase() === contentType.EVENT) {
    return (props.content as ContentSummaryDetailModel).eventType
  }
  return props.content.contentType
})

const { isDesktop } = useMedia()
</script>

<template>
  <NuxtLink
    :to="routes.getContentDetailPage(content.contentId, getContentType)"
    class="summary-container"
  >
    <div class="flex w-full flex-col justify-center gap-4">
      <EpBadge
        v-if="tag && isDesktop"
        :padding-x="4"
        :label="tag"
        :padding-y="0"
        text-color="white"
        :text-size="12"
        bold
      />
      <p class="title">
        {{ content.title }}
      </p>
      <time class="published-date">{{ content.publishedDate }}</time>
    </div>
    <div class="thumbnail-container">
      <NuxtImg
        :src="content.thumbnail"
        :alt="content.title"
        class="thumbnail"
      />
    </div>
  </NuxtLink>
</template>

<style scoped lang="scss">
.summary-container {
  @apply flex gap-4 transition-all duration-300 ease-[ease] p-4 rounded-primary qhd:p-8;

  .title {
    @apply font-bold overflow-hidden w-full text-xl;
    transition: all 0.3s ease;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;

    @include mobile {
      @apply text-base;
    }
  }

  .thumbnail-container {
    @apply shrink-0;
    width: v-bind(imgWidth);
    height: v-bind(imgHeight);

    .thumbnail {
      @apply w-full h-full object-cover rounded-primary aspect-[426/238] mobile:aspect-square;
    }
  }

  &:hover {
    @apply bg-primary/10;

    .title {
      @apply text-primary;
    }
  }

  .published-date {
    @apply text-xs text-default;
  }
}
</style>
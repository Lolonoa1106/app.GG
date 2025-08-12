<script setup lang="ts">
import EpBadge from '~/components/badge/EpBadge.vue'
import { routes } from '~/routes'
import { contentType } from '~/types/content.type'
import {
  ContentSummaryDetailModel,
  EventSummaryDetailModel,
} from '~/types/model/content/summary.model'

interface IProps {
  content: ContentSummaryDetailModel | EventSummaryDetailModel;
  main?: boolean;
  titleEllipsisLine?: number | string;
  imageWidth?: number | string;
  imageHeight?: number | string;
  tag?: string;
}

const props = withDefaults(defineProps<IProps>(), {
  main: false,
  titleEllipsisLine: 2,
})

const titleEllipsisCount = computed(() => {
  return props.titleEllipsisLine
})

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
</script>

<template>
  <NuxtLink
    :to="routes.getContentDetailPage(content.contentId, getContentType)"
    class="summary-container"
    :class="{ 'flex-col': main }"
  >
    <div :class="['thumbnail-container', { 'w-1/2': !main }]">
      <NuxtImg
        :src="content.thumbnail"
        :alt="content.title"
        class="thumbnail"
      />
    </div>
    <div class="flex w-full flex-col gap-4">
      <div
        v-if="tag"
        class="flex items-center justify-between"
      >
        <NuxtLink :to="routes.getContentPage(tag)">
          <EpBadge
            :padding-x="4"
            :label="tag"
            :padding-y="0"
            text-color="primary"
            :text-size="12"
            :bg-opacity="20"
            bold
          />
        </NuxtLink>
        <time
          v-if="main"
          class="published-date"
        >{{ content.publishedDate }}
        </time>
      </div>
      <p
        :class="[
          'title',
          main ? 'text-xl qhd:text-4xl' : ' text-base qhd:text-xl',
        ]"
      >
        {{ content.title }}
      </p>
      <time
        v-if="!main"
        class="published-date mt-auto"
      >{{ content.publishedDate }}
      </time>
    </div>
  </NuxtLink>
</template>

<style scoped lang="scss">
.summary-container {
  @apply flex gap-4 transition-all duration-300 ease-[ease] rounded-primary qhd:p-4 p-2;

  .title {
    @apply font-bold overflow-hidden w-full;
    transition: all 0.3s ease;
    display: -webkit-box;
    -webkit-line-clamp: v-bind(titleEllipsisCount);
    -webkit-box-orient: vertical;
  }

  .thumbnail-container {
    @apply shrink-0;

    .thumbnail {
      @apply w-full h-full object-cover rounded-primary;
      //aspect-ratio: 3/2;
      aspect-ratio: 426/238;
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
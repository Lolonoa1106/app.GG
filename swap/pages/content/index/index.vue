<script setup lang="ts">
import { useContentHome } from '~/api/service/content.service'
import ContentBuildCard from '~/components/@pages/content/home/ContentBuildCard.vue'
import ContentSummary from '~/components/@pages/content/home/ContentSummary.vue'
import SummaryCard from '~/components/@pages/content/home/SummaryCard.vue'
import LoadingWithSlot from '~/components/loading/LoadingWithSlot.vue'
import { useMeta } from '~/composables/useMeta'

const { data, isLoading, isFetching } = useContentHome()

useMeta({ title: 'Contents' })
</script>

<template>
  <ClientOnly>
    <div class="flex flex-col gap-y-24 mobile:gap-y-8">
      <LoadingWithSlot
        :is-loading="isLoading || isFetching"
        height="516"
      >
        <div
          v-if="data"
          class="main-summary"
        >
          <div class="w-1/2 mobile:w-full">
            <SummaryCard
              :content="data[0]"
              :tag="data[0].contentType"
              main
            />
          </div>
          <div class="flex w-1/2 flex-col gap-y-2 mobile:w-full">
            <SummaryCard
              v-for="content in data.slice(1)"
              :key="content.contentId"
              :content="content"
              title-ellipsis-line="2"
              :tag="content.contentType"
            />
          </div>
        </div>
      </LoadingWithSlot>
      <ContentBuildCard />
      <ContentSummary class="p-4" />
    </div>
  </ClientOnly>
</template>

<style scoped lang="scss">
.main-summary {
  @apply flex gap-16 mobile:gap-8 mobile:flex-col;
}
</style>
<template>
  <div class="flex flex-col gap-4">
    <div class="flex w-full flex-col items-stretch gap-4 px-4">
      <div class="flex flex-col items-stretch gap-2">
        <TitleLink
          :to="routes.getEcosystemPage()"
          :label="`${CHAIN} Ecosystem`"
        />
      </div>
    </div>
    <HomeGradientCardList />
    <LoadingWithSlot
      :is-loading="isLoading"
      height="184"
    >
      <ul class="ecosystem-list">
        <li
          v-for="project in data?.projectSummaryList"
          :key="project.projectId"
        >
          <ProjectCard
            :project="project"
            :vertical="isDesktop"
          />
        </li>
      </ul>
    </LoadingWithSlot>
  </div>
</template>

<script setup lang="ts">
import { ProjectSortInfo } from '~/api/repository'
import { useEcosystemProjectSearch } from '~/api/service/ecosystem.service'
import HomeGradientCardList from '~/components/@pages/home/HomeGradientCardList.vue'
import ProjectCard from '~/components/card/ProjectCard.vue'
import TitleLink from '~/components/link/TitleLink.vue'
import { useMedia } from '~/composables/useMedia'
import { usePagination } from '~/composables/usePagination'
import { CHAIN } from '~/constants/default.constants'
import { routes } from '~/routes'
import type { categoryType } from '~/types/category.type'
import sort = ProjectSortInfo.sort;

const termRef = ref<string>('')
const categoryRef = ref<categoryType>('ALL')
const sortRef = ref<sort>(sort.RECENT)
const { pagination } = usePagination({
  page: 1,
  size: 8,
})

const { data, isLoading } = useEcosystemProjectSearch(
  termRef,
  categoryRef,
  sortRef,
  pagination
)

const { isDesktop } = useMedia()
</script>

<style scoped lang="scss">
.ecosystem-list {
  @apply grid h-fit w-full grid-cols-4 justify-between gap-4;

  @include mobile {
    @apply grid-cols-1;
  }

  .vertical-border-wrapper {
    @apply py-2 border-default/10 relative;

    @include mobile {
      @apply border-b;
    }

    &:first-child {
      &::after {
        @apply absolute top-full left-0 bg-default/10;
        width: 400%;
        height: 1px;
        content: "";

        @include mobile {
          @apply hidden;
        }
      }

      .horizontal-border-wrapper {
        @apply border-l-0;
      }
    }

    .horizontal-border-wrapper {
      @apply px-2 border-l border-default/10 h-full;
    }
  }
}
</style>
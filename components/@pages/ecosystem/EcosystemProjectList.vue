<script setup lang="ts">
import { ProjectSortInfo } from '~/api/repository'
import {
  // useEcosystemProjectCategoryList,
  useEcosystemProjectCategoryListWithCount,
  useEcosystemProjectSearch,
  useEcosystemProjectSortList,
} from '~/api/service/ecosystem.service'
import ProjectCard from '~/components/card/ProjectCard.vue'
import EpDropdown from '~/components/dropdown/EpDropdown.vue'
import EpPagination from '~/components/pagination/EpPagination.vue'
import SearchBar from '~/components/search/SearchBar.vue'
import { useMedia } from '~/composables/useMedia'
import { useTranslator } from '~/composables/useTranslator'
import type { categoryType } from '~/types/category.type'
import sort = ProjectSortInfo.sort;
import EcosystemTopFeaturedMobile from '~/components/@pages/ecosystem/EcosystemTopFeaturedMobile.vue'
import EpDropdownWithCount from '~/components/dropdown/EpDropdownWithCount.vue'

const { data: categoryList } = useEcosystemProjectCategoryListWithCount()
const { data: sortList } = useEcosystemProjectSortList()

const route = useRoute()
const router = useRouter()

const { isMobile } = useMedia()
const { translate } = useTranslator()

const currentCategory = (route.query.category as categoryType) ?? 'ALL'
const currentSort = (route.query.sort as sort) ?? sort.RECENT

const inputModel = ref<string>('')
const categoryModel = ref<categoryType>(currentCategory)
const sortModel = ref<sort>(currentSort)
const { pagination } = usePagination(
  {
    page: 1,
    size: 24,
  },
  true
)

const { data, isLoading } = useEcosystemProjectSearch(
  inputModel,
  categoryModel,
  sortModel,
  pagination
)

const projectCount = computed(() => data.value?.formattedTotalCount || '0')

const abbrCategoryList = computed(() => {
  if (!categoryList.value) {
    return []
  }
  return categoryList.value.map((category) => {
    return {
      ...category,
      label: translate(`ecosystem.category.${category.value?.toLowerCase()}`),
      value: category.value,
      count: category.count,
    }
  })
})

onBeforeRouteLeave((to) => {
  to.query = {}
})

watch([ categoryModel, sortModel ], () => {
  pagination.value.page = 1
  router.replace({
    query: {
      ...route.query,
      category: categoryModel.value,
      sort: sortModel.value,
    },
  })
})

watch(
  () => inputModel.value,
  () => {
    pagination.value.page = 1
  }
)
</script>

<template>
  <div class="category-search-container">
    <div class="flex gap-x-2">
      <EpDropdownWithCount
        v-model="categoryModel"
        :option-list="abbrCategoryList || []"
        max-show-count="5"
        class="dropdown"
      />
      <EpDropdown
        v-model="sortModel"
        :option-list="sortList || []"
        class="dropdown"
      />
    </div>
    <SearchBar
      placeholder="Search by Project name"
      v-model="inputModel"
      class="project-search-bar"
    />
  </div>
  <Divider class="my-4" />
  <EcosystemTopFeaturedMobile />
  <Divider class="my-4" />
  <LoadingWithSlot
    :is-loading="isLoading"
    height="700"
  >
    <p class="mb-4 ml-4 text-xs font-bold">
      Search Result <span class="text-primary">{{ projectCount }}</span>
    </p>
    <p
      v-if="!isLoading && !parseInt(projectCount)"
      class="flex h-40 items-center justify-center text-xs"
    >
      No Search Result Found
    </p>
    <ul
      v-else
      class="project-list"
    >
      <li
        v-for="project in data?.projectSummaryList"
        :key="project.projectId"
      >
        <ProjectCard
          :project="project"
          v-model="categoryModel"
        />
      </li>
    </ul>
    <EpPagination
      v-if="data?.totalCount"
      v-model="pagination"
      :total-count="data?.totalCount || 0"
      :max-page-size="isMobile ? 5 : 10"
      class="mt-8"
      :hide-arrow="isMobile"
    />
  </LoadingWithSlot>
</template>

<style scoped lang="scss">
.project-list {
  @apply grid h-full min-h-full grid-cols-4 justify-between gap-4;

  @include mobile {
    @apply flex flex-col;
  }

  .vertical-border-wrapper {
    @apply py-2 border-default/10 relative;

    @include mobile {
      @apply border-b;
    }

    &:nth-child(4n-3) {
      &::after {
        @apply absolute top-full left-0 bg-default/10;
        width: 400%;
        height: 1px;
        content: "";

        @include mobile {
          @apply hidden;
        }
      }
    }

    .horizontal-border-wrapper {
      @apply px-2 border-r border-default/10 h-full;
    }

    &:nth-child(4n) {
      .horizontal-border-wrapper {
        @apply border-r-0;
      }
    }
  }
}

.category-search-container {
  @apply flex gap-x-4 px-2 justify-between;

  @include mobile {
    @apply gap-y-2 flex-col-reverse;
  }

  .dropdown {
    @include mobile {
      @apply w-full;
    }
  }

  .project-search-bar {
    @apply relative w-1/2;
    transition-property: border, background-color;
    transition-duration: 0.3s;
    transition-timing-function: ease;

    @include mobile {
      @apply w-full;
    }
  }
}
</style>
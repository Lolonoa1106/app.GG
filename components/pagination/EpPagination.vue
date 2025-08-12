<script setup lang="ts">
import { useRoute } from 'vue-router'

import EpIcon from '~/components/icon/EpIcon.vue'
import EpTab from '~/components/tab/EpTab.vue'
import type { IPagination } from '~/types/pagination.type'

interface IProps {
  modelValue: IPagination;
  totalCount: number;
  maxPageSize: number;
  hideArrow?: boolean;
  activeBtnBgColor?: string;
}

const props = withDefaults(defineProps<IProps>(), {
  hideArrow: false,
})

const pagination = useVModel(props, 'modelValue')
const route = useRoute()

const lastPage = computed(() => {
  return Math.ceil(props.totalCount / pagination.value.size)
})

const getPageRange = () => {
  const halfCount = Math.ceil(props.maxPageSize / 2) - 1
  const startNum = ref(Math.max(1, pagination.value.page - halfCount))
  const endNum = ref(
    Math.min(lastPage.value, startNum.value + props.maxPageSize - 1)
  )

  if (pagination.value.page <= Math.floor(props.maxPageSize / 2)) {
    startNum.value = 1
    endNum.value = Math.min(props.maxPageSize, lastPage.value)
  } else if (pagination.value.page > lastPage.value - halfCount) {
    startNum.value = Math.max(1, lastPage.value - props.maxPageSize + 1)
    endNum.value = lastPage.value
  }

  return { start: startNum.value - 1, end: endNum.value }
}

const pageList = computed(() => {
  const { start, end } = getPageRange()
  return Array(lastPage.value)
    .fill(0)
    .map((_, i) => {
      return {
        label: (i + 1).toString(),
        value: i + 1,
        isActive: i + 1 === pagination.value.page,
      }
    })
    .slice(start, end)
})

const isFirstPage = computed(() => {
  return pagination.value.page === 1
})

const isLastPage = computed(() => {
  return pagination.value.page === lastPage.value
})

const setPage = (page: number) => {
  pagination.value.page = page
}

const goPrevPage = () => {
  pagination.value.page = Math.max(pagination.value.page - 1, 1)
}

const goNextPage = () => {
  pagination.value.page = Math.min(pagination.value.page + 1, lastPage.value)
}

const goFirstPage = () => {
  pagination.value.page = 1
}

const goLastPage = () => {
  pagination.value.page = lastPage.value
}

watch(
  pagination,
  () => {
    if (!route.path.includes('portfolio')) {
      window.scroll({
        top: 0,
        behavior: 'smooth',
      })
    }
  },
  {
    deep: true,
  }
)
</script>

<template>
  <div class="flex items-center justify-center gap-x-1">
    <button
      class="pagination-button"
      :disabled="isFirstPage"
      @click="goFirstPage"
    >
      <EpIcon
        name="keyboard_double_arrow_left"
        :size="20"
      />
    </button>
    <button
      v-show="!hideArrow"
      class="pagination-button"
      :disabled="isFirstPage"
      @click="goPrevPage"
    >
      <EpIcon
        name="chevron_left"
        :size="20"
      />
    </button>
    <EpTab
      :tab-list="pageList"
      :fix-width="36"
      :active-bg-color="props.activeBtnBgColor"
      class="mx-1"
      bold
      @click-tab="setPage"
    />
    <button
      v-show="!hideArrow"
      class="pagination-button"
      :disabled="isLastPage"
      @click="goNextPage"
    >
      <EpIcon
        name="chevron_right"
        :size="20"
      />
    </button>
    <button
      class="pagination-button"
      :disabled="isLastPage"
      @click="goLastPage"
    >
      <EpIcon
        name="keyboard_double_arrow_right"
        :size="20"
      />
    </button>
  </div>
</template>

<style scoped lang="scss">
.pagination-button {
  @apply p-2 flex justify-center items-center rounded-primary;
  transition: all 0.3s ease;

  &:disabled {
    @apply opacity-20;
  }

  &:not(:disabled):hover {
    @apply bg-default/10;
  }
}
</style>
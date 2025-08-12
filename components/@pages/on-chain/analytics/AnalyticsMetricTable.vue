<template>
  <Vue3EasyDataTable
    :headers="props.headers"
    :items="props.items"
    :rows-per-page="50"
    class="metric-table"
    header-item-class-name="metric-table-header-item"
    body-item-class-name="metric-table-body-item"
    hide-footer
  >
    <template #item-VALUE="item">
      <p class="text-default/60">
        {{
          currencyFormatter({
            number: item.VALUE,
            unit: getUnitByDataName(item.DATANM),
            decimalPoint: 2,
            showDecimalZero: false,
          })
        }}
      </p>
    </template>
    <template #item-WEEK="item">
      <PercentTag :value="item.WEEK" />
    </template>
    <template #item-MONTH="item">
      <PercentTag :value="item.MONTH" />
    </template>
    <template #item-HALF="item">
      <PercentTag :value="item.HALF" />
    </template>
    <template #item-YEAR="item">
      <PercentTag :value="item.YEAR" />
    </template>
    <template #item-YTD="item">
      <PercentTag :value="item.YTD" />
    </template>
  </Vue3EasyDataTable>
</template>

<script setup lang="ts">
import Vue3EasyDataTable, {
  type Header,
  type Item,
} from 'vue3-easy-data-table'
import { currencyFormatter } from 'xangle-charts'

import PercentTag from '~/components/tag/PercentTag.vue'
import { UNIT } from '~/constants/default.constants'

interface IProps {
  headers: Header[];
  items: Item[];
  isIndicator: boolean;
}

const props = defineProps<IProps>()

const getUnitByDataName = (dataName: string) => {
  switch (dataName) {
    case 'price':
    case 'Price':
    case 'Market Cap':
    case 'Trading Volume':
    case 'TVL':
    case 'Number of Contract Calls':
      return '$'
    case 'Tokenholders Inc/Dec':
      return '%'
    case 'Circulating Supply':
    case 'Burned':
    case 'Transaction Fees':
    case 'Mean Gas Price':
    case 'Median Gas Price':
      return UNIT
    case 'Block Time':
      return 'Sec.'
    default:
      return ''
  }
}

const border = computed(() => {
  if (props.isIndicator) {
    return '1px solid rgba(255, 255, 255, 0.05)'
  }
})

const background = computed(() => {
  if (props.isIndicator) {
    return 'blur(32px)'
  }
})
</script>

<style scoped lang="scss">
.metric-table {
  @apply bg-dark/5 rounded-2xl relative;
  :deep(.vue3-easy-data-table__main) {
    &::-webkit-scrollbar {
      background: none;
      width: 0;
      height: 0;
    }

    &::-webkit-scrollbar-thumb {
      background: none;
      border-radius: 0;
    }

    @include mobile {
      overflow-x: auto;
    }
  }

  :deep(table) {
    .vue3-easy-data-table__header::after {
      @apply border-b border-dark/5 absolute;
      content: "";
      width: calc(100% - 16px);
      left: 8px;
      right: 8px;
    }
    .metric-table-header-item {
      &:first-child {
        border-right: v-bind(border);
        backdrop-filter: v-bind(background);
      }
    }

    .metric-table-body-item {
      &:first-child {
        border-right: v-bind(border);
        backdrop-filter: v-bind(background);
      }
    }
  }
}
</style>
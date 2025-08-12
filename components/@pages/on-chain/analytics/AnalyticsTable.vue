<template>
  <Vue3EasyDataTable
    :class="{ dark: true }"
    :headers="props.headers"
    :items="props.items"
    :rows-per-page="10"
    class="metric-table"
    header-item-class-name="metric-table-header-item"
    body-item-class-name="metric-table-body-item"
    hide-footer
  >
    <template #header-VAL="header">
      <p class="text-right">
        {{ header.text }}
      </p>
    </template>
    <template #item-VAL="item">
      <p class="text-right">
        {{
          currencyFormatter({
            number: item.VAL,
            unit: props.tableHelper.unit,
            decimalPoint: 2,
            showDecimalZero: false,
          })
        }}
      </p>
    </template>
  </Vue3EasyDataTable>
</template>
<script setup lang="ts">
import Vue3EasyDataTable, {
  type Header,
  type Item,
} from 'vue3-easy-data-table'
import {currencyFormatter} from 'xangle-charts'

import type {ITableHelper} from '~/types/chart-helper.type'

export type IProps = {
  headers: Header[];
  items: Item[];
  tableHelper: ITableHelper;
};
const props = defineProps<IProps>()
</script>

<style scoped lang="scss">

</style>
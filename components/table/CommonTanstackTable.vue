<template>
  <div class="table-container">
    <table
      class="table"
      :class="{ 'table-vertical': vertical }"
    >
      <thead :class="{'sticky-header': stickyHeader}">
        <tr
          v-for="headerGroup in table.getHeaderGroups()"
          :key="headerGroup.id"
        >
          <th
            v-for="header in headerGroup.headers as Array<ICTTableHeader<T>>"
            :key="header.id"
          >
            <div
              :class="getCellClass('head', header.column.columnDef.meta)"
            >
              <slot
                :name="`header-${header.id}`"
                :header="header"
              >
                <BcButton
                  v-if="header.column.columnDef.enableSorting"
                  type="glass"
                  color="dark"
                  @click="setSorting(header.column.columnDef.accessorKey)"
                >
                  <div class="flex items-center font-bold">
                    <p>{{ header.column.columnDef.header }}</p>
                    <BcIcon
                      :icon="getArrowIcon(header.column.columnDef.accessorKey)"
                      :color="getArrowColor(header.column.columnDef.accessorKey)"
                    />
                  </div>
                </BcButton>
                <p v-else>
                  {{ header.column.columnDef.header }}
                </p>
              </slot>
            </div>
          </th>
        </tr>
      </thead>
      <tbody
        v-if="isLoading"
        class="loading-container"
      >
        <slot name="body-loading">
          <tr
            v-for="headerGroup in table.getHeaderGroups()"
            :key="headerGroup.id"
          >
            <td
              :colspan="headerGroup.headers.length"
            >
              <div class="spinner-container">
                <Spinner
                  width="64px"
                  height="64px"
                />
              </div>
            </td>
          </tr>
        </slot>
      </tbody>
      <tbody
        v-else-if="props.rows?.length > 0"
      >
        <tr
          v-for="row in table.getRowModel().rows"
          :key="row.id"
          :class="{ 'row-expand-root': row.getIsExpanded(), 'sub-row': row.depth, 'row-hover-effect': props.rowHoverEffect, 'hover:cursor-pointer': props.rowHoverCursorPointer }"
          @click="handleRowClick(row)"
        >
          <td
            v-for="cell in row.getVisibleCells()"
            :key="cell.id"
          >
            <div
              :class="getCellClass('body', cell.column.columnDef.meta)"
            >
              <slot
                :name="slotNameMaker(cell)"
                :row="row"
              >
                <FlexRender :render="cell.getValue()" />
              </slot>
            </div>
          </td>
        </tr>
      </tbody>
      <!--      <tbody-->
      <!--        v-else-->
      <!--      >-->
      <!--        <tr-->
      <!--          v-for="headerGroup in table.getHeaderGroups()"-->
      <!--          :key="headerGroup.id"-->
      <!--        >-->
      <!--          <td-->
      <!--            :colspan="headerGroup.headers.length"-->
      <!--          >-->
      <!--            <div class="flex w-full items-center justify-center">-->
      <!--              <p>{{ $t('조회된 검색 결과가 없습니다.') }}</p>-->
      <!--            </div>-->
      <!--          </td>-->
      <!--        </tr>-->
      <!--      </tbody>-->
    </table>
  </div>
</template>

<script setup lang="ts" generic="T">
import {
  Cell,
  type ColumnMeta,
  FlexRender,
  getCoreRowModel,
  getExpandedRowModel, Row, RowData,
  type TableOptionsWithReactiveData,
  useVueTable,  type VisibilityState } from '@tanstack/vue-table'
import { useVModel } from '@vueuse/core'
import { computed } from 'vue'
import { BcButton, BcIcon } from 'xangle-ui'

import Spinner from '~/components/loading/Spinner.vue'
import { ICTTableColumnDef, ICTTableHeader, ICTTableMeta, SORT_DIRECTION_TYPE } from '~/types/common-tanstack-table.type'

interface IProps {
  isLoading: boolean
  columns: Array<ICTTableColumnDef<T>>
  rows: Array<T>
  expandable?: boolean
  stickyHeader?: boolean
  subRowsName?: string // 하위 리스트의 필드 이름
  sortField?: string
  sortDirection?: SORT_DIRECTION_TYPE
  vertical?: boolean
  rowHoverEffect?: boolean
  rowHoverCursorPointer?: boolean
}

const props = defineProps<IProps>()
const emits = defineEmits([ 'update:sortField', 'update:sortDirection', 'rowClick' ])

const vmSortField = useVModel(props, 'sortField', emits)
const vmSortDirection = useVModel(props, 'sortDirection', emits)

const initialColumnVisibility = props.columns.reduce((acc, cur) => {
  if (cur.accessorKey) {
    acc[cur.accessorKey] = cur.meta?.toggle?.initialVisible ?? true
  }
  return acc
}, {} as VisibilityState)

const tableOption: TableOptionsWithReactiveData<T> = computed(() => {
  return {
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: props.expandable && getExpandedRowModel(),
    enableExpanding: props.expandable,
    manualSorting: true,
    columns: props.columns,
    data: props.rows ?? [],
    getSubRows(originalRow: unknown) {
      return originalRow[props.subRowsName]
    },
    initialState: {
      columnVisibility: initialColumnVisibility,
    },
  }
})

const table = useVueTable<T>(tableOption)

// 기본 head, body 의 셀 정렬은 center
const getCellClass = (type: 'head' | 'body', columnMeta?: ColumnMeta<T, unknown> & ICTTableMeta) => {
  const classList: string[] = []

  if (type === 'head') {
    classList.push('header-cell', 'flex', 'w-full', 'items-center')
    classList.push(`justify-${columnMeta?.headAlign === 'left' ? 'start' : columnMeta?.headAlign === 'right' ? 'end' : 'center'}`)
  }
  if (type === 'body') {
    classList.push('body-cell', 'flex', 'w-full', 'items-center')
    classList.push(`justify-${columnMeta?.bodyAlign === 'left' ? 'start' : columnMeta?.bodyAlign === 'right' ? 'end' : 'center'}`)
  }
  if (columnMeta?.hoverable) {
    classList.push('hoverable')
  }
  return classList
}

const getArrowIcon = (field: string) => {
  if (field !== vmSortField.value) {
    return 'caret-up'
  }
  return vmSortDirection.value === SORT_DIRECTION_TYPE.ASC ? 'caret-up' : 'caret-down'
}

const getArrowColor = (field: string) => {
  if (field !== vmSortField.value) {
    return 'gray'
  }
  return 'dark'
}

const setSorting = (field: string) => {
  if (!field) {
    return
  }
  if (field === vmSortField.value) {
    vmSortDirection.value = vmSortDirection.value === SORT_DIRECTION_TYPE.ASC ? SORT_DIRECTION_TYPE.DESC :
      SORT_DIRECTION_TYPE.ASC
    return
  }
  vmSortField.value = field
  vmSortDirection.value = SORT_DIRECTION_TYPE.DESC
}

const slotNameMaker = (cell: Cell<RowData, T>) => {
  if ('accessorKey' in cell.column.columnDef) {
    return `item-${cell.column.columnDef.accessorKey}`
  } else {
    const result = cell.id.split('_')
    result.shift() // 맨 앞 부분 제거
    return `item-${result.join('_')}`
  }
}

const handleRowClick = (row: Row<T>) => {
  emits('rowClick', row)
}
</script>

<style scoped lang="scss">
.table-container {
  @apply w-full relative flex flex-col gap-4;

  .table {
    @apply w-full border-separate border-spacing-0 relative;

    thead {
      th {
        @apply font-normal text-xs text-gray p-2;
      }

      &.sticky-header {
        @apply sticky top-16 z-10 mobile:top-12;
        //@include background-blur(16px);
      }
    }

    tbody {
      td {
        @apply text-sm p-2;
      }

      .row-hover-effect {
        @apply hover:bg-dark/10;

        td:first-child {
          @apply rounded-l-lg;
        }
        td:last-child {
          @apply rounded-r-lg;
        }
      }
      
      &.loading-container {
        .spinner-container {
          @apply flex w-full items-center justify-center desktop:min-h-[500px] py-12;
        }
      }
    }
  }
}
</style>
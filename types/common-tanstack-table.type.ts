import type { ColumnDef, Header } from '@tanstack/vue-table'
import { IBcDropdownItem } from 'xangle-ui'

import { ValueOf } from '~/types/value-of'

/** @description
 * 텍스트 정렬 (열에 전체 적용)
 */
type ICTTableTextAlign = 'left' | 'center' | 'right'

/** @description
 * @param initialVisible: 컬럼의 초기 보임 여부
 * @param targetId: 토글할 컬럼의 accessorKey
 */
interface ICTTableToggleColumnInfo {
  initialVisible: boolean
  targetId: string
}

/** @description
 * 테이블의 메타 정보
 */
export interface ICTTableMeta {
  toggle?: ICTTableToggleColumnInfo
  headAlign?: ICTTableTextAlign
  bodyAlign?: ICTTableTextAlign
  tooltip?: string
  hoverable?: boolean
}

// ColumnDef의 meta 타입 추론 위함
export type ICTTableColumnDef<T> = ColumnDef<T> & {
  accessorKey: string
  meta?: ICTTableMeta
}


// Header에서 columnDef.meta 접근 시 meta 타입 추론 위함
export type ICTTableHeader<T> = Header<T, unknown> & {
  column: {
    columnDef: ICTTableColumnDef<T>
  }
}

export const SORT_DIRECTION_TYPE = {
  ASC: 'ASC',
  DESC: 'DESC',
} as const
export type SORT_DIRECTION_TYPE = ValueOf<typeof SORT_DIRECTION_TYPE>

export type ICTTableSetRow<T = unknown> = {
  modelValue: T
  rowList?: IBcDropdownItem<T>[]
}
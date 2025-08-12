import type { ColumnDef } from '@tanstack/vue-table'

import { ICTTableColumnDef } from '~/types/common-tanstack-table.type'
import type { DefiModel } from '~/types/model/defi.model'
import type { IWalletTokenModel } from '~/types/model/portfolio/wallet-token.model'
import type { ITab } from '~/types/tab.type'

export const PORTFOLIO_TAB_LIST: ITab[] = [
  {
    label: 'Tokens',
    value: 'token',
    isActive: false,
  },
  {
    label: 'NFTs',
    value: 'nft',
    isActive: false,
    // disabled: true,
  },
]

export const PORTFOLIO_TOKEN_TABLE_COLUMN: Array<
  ICTTableColumnDef<IWalletTokenModel>
> = [
  {
    accessorKey: 'name',
    header: 'Token',
    // enableSorting: true,
    meta: {
      headAlign: 'left',
      bodyAlign: 'left',
    },
  },
  {
    accessorKey: 'ratio',
    header: 'Portfolio %',
    meta: {
      headAlign: 'center',
      bodyAlign: 'center',
    },
  },
  {
    accessorKey: 'formattedBalance', // 의미상 balance인데, 요구사항이 value임에 따라 이렇게 사용함
    header: 'Value',
    // enableSorting: true,
    meta: {
      headAlign: 'right',
      bodyAlign: 'right',
    },
  },
  {
    accessorKey: 'formattedAmount', // 의미상 amount, 요구사항이 Balance임에 따라 이렇게 사용함
    header: 'Balance',
    // enableSorting: true,
    meta: {
      headAlign: 'right',
      bodyAlign: 'right',
    },
  },
  // {
  //   accessorKey: 'formattedPrice',
  //   header: 'Price(24h Change)',
  //   meta: {
  //     headAlign: 'center',
  //     bodyAlign: 'right'
  //   }
  // },
]

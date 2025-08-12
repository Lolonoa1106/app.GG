<template>  
  <div class="relative w-full">
    <div
      class="absolute top-0 -ml-4 h-px w-[calc(100%+2rem)] bg-skyblue-gradient mobile:ml-0 mobile:w-full"
    />
    <!-- <div class="flex min-h-[500px] w-full flex-col items-center justify-center gap-4 p-8 mobile:gap-0">
      <NuxtImg
        :src="getGlobalStaticImagesPath('upgrade-process.png')"
        class="h-[210px] w-[210px]"
      />
      <div class="flex flex-col items-center gap-4">
        <p class="w-full text-center text-[32px] font-bold leading-none">
          Hub Upgrade in Progress
        </p>
        <p class="w-full text-center text-sm font-normal">
          Hub is currently undergoing an upgrade to the Galileo Testnet. Please wait until the upgrade is complete.
        </p>
      </div>
    </div> -->
    <div
      class="absolute top-8 -ml-4 h-px w-[calc(100%+2rem)] bg-dark/10 mobile:ml-0 mobile:w-full"
    />
    <CommonTanstackTable
      :columns="columnList"
      :rows="props.rowList"
      :is-loading="props.isLoading"
    >
      <template #item-name="{ row }">
        <BcAssetTicker
          :image-src="row.original.logoUrl"
          :label="row.original.name"
          :desc="row.original.symbol"
        />
      </template>
      <template #item-ratio="{ row }">
        <div class="flex w-full flex-col items-center">
          <p class="text-xs">
            {{ row.original.formattedRatio() }}
          </p>
          <PortfolioPecentBar :percent="row.original.formattedRatio()" />
        </div>
      </template>
    </CommonTanstackTable>
  </div>
</template>
<script setup lang="ts">
import { BcAssetTicker } from 'xangle-ui'

import PortfolioPecentBar from '~/components/@pages/portfolio/PortfolioPecentBar.vue'
import CommonTanstackTable from '~/components/table/CommonTanstackTable.vue'
import { useMedia } from '~/composables/useMedia'
import { PORTFOLIO_TOKEN_TABLE_COLUMN } from '~/constants/portfolio.constant'
import { type IWalletTokenModel } from '~/types/model/portfolio/wallet-token.model'

type IProps = {
  isLoading: boolean;
  rowList: IWalletTokenModel[];
};
const props = defineProps<IProps>()

const { isMobile } = useMedia()

const columnList = computed(() => {
  return isMobile.value
    ? PORTFOLIO_TOKEN_TABLE_COLUMN.filter(
      (ele) => ele.accessorKey !== 'formattedBalance'
    )
    : PORTFOLIO_TOKEN_TABLE_COLUMN
})
</script>
<style scoped lang="scss">
:deep(.table-container) {
  .table {
    thead {
      th {
        @apply font-bold text-xs text-dark p-2;
      }
    }

    tbody {
      td {
        @apply text-sm font-bold p-2;
      }
    }
  }
}
</style>

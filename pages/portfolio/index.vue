<template>
  <Common>
    <div class="flex flex-col gap-[64px] mobile:gap-8 mobile:px-0">
      <PortfolioTopBanner />
      <div class="flex flex-col gap-8 mobile:gap-4">
        <div class="flex flex-col gap-8 ">
          <PortfolioTotalBalance :total-balance="data?.formattedTotalBalance()" />
        </div>
        <div class="flex size-full flex-col gap-8 mobile:gap-4">
          <!--        <NetworkBtn />-->
          <PortfolioConnectWalletCard v-if="!isConnected" />
          <template v-else>
            <div
              class="border-radius-gradient-32 relative flex size-full flex-col rounded-8e bg-white p-4 mobile:p-0 desktop:min-h-[716px] desktop:gap-4"
            >
              <div class="flex flex-col gap-2 mobile:p-4">
                <EpTab
                  class="!gap-2 !p-0"
                  :tab-list="tabList"
                  active-bg-color="skyblue-gradient"
                  active-text-color="white"
                  text-color="skyblue"
                  border-color="skyblue"
                  border
                  bold
                  ref="tabRef"
                  @click-tab="changeTabState($event, true)"
                />
                <div class="z-10 flex gap-[2px]">
                  <NetworkBadge
                    :is-active="route.path.includes('token')"
                    :chain-id="ZG_TESTNET_NETWORK.id"
                  />
                  <NetworkBadge
                    v-if="route.path.includes('nft')"
                    :is-active="route.path.includes('nft')"
                    :chain-id="mainnet.id"
                  />
                </div>
              </div>            
              <NuxtPage
                :row-list="data?.tokenList"
                :is-loading="isLoading"
                @update-total-count="updateTotalCount"
              />
            </div>
            <EpPagination
              v-model="pagination"
              :total-count="totalCount"
              :max-page-size="isMobile ? 5 : 10"
              :hide-arrow="isMobile"
              active-btn-bg-color="skyblue"
            />
          </template>
        </div>
      </div>
    </div>
  </Common>
  <!-- <MaintenanceAlert /> -->
</template>
<script setup lang="ts">
import { mainnet } from '@reown/appkit/networks'

import { portfolioService } from '~/api/service/portfolio.service'
import PortfolioConnectWalletCard from '~/components/@pages/portfolio/PortfolioConnectWalletCard.vue'
import PortfolioTopBanner from '~/components/@pages/portfolio/PortfolioTopBanner.vue'
import PortfolioTotalBalance from '~/components/@pages/portfolio/PortfolioTotalBalance.vue'
import NetworkBadge from '~/components/badge/NetworkBadge.vue'
import MaintenanceAlert from '~/components/modal/MaintenanceAlert.vue'
import EpPagination from '~/components/pagination/EpPagination.vue'
import EpTab from '~/components/tab/EpTab.vue'
import { useMedia } from '~/composables/useMedia'
import { useMeta } from '~/composables/useMeta'
import { usePagination } from '~/composables/usePagination'
import { useWalletConnect } from '~/composables/useWalletConnect'
import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'
import { PORTFOLIO_TAB_LIST } from '~/constants/portfolio.constant'
import Common from '~/layouts/common.vue'

const route = useRoute()
const router = useRouter()

const { isMobile } = useMedia()
const { address, isConnected } = useWalletConnect()
const { pagination } = usePagination({
  page: 1,
  size: 10,
})

const { data, isLoading } = portfolioService.useGetBalances(
  address,
  pagination
)

const tabList = ref(PORTFOLIO_TAB_LIST)
const totalCount = ref(0)

const changeTabState = async (param: string, replace = false) => {
  router.push({ path: `/portfolio/${param}`, replace: replace })
}

const updateTotalCount = (count: number) => {
  totalCount.value = count
}

// token 페이지인 경우 백엔드 데이터의 totalCount 사용
watch(
  [ () => data.value, () => route.path ],
  ([ newValue, path ]) => {
    if (path.includes('/token') && newValue) {
      totalCount.value = newValue.totalCount
    }
  },
  { immediate: true }
)
watch(
  () => route.path,
  () => {
    const path = route.path.split('/')
    if (path.length > 0) {
      if (path.at(-1) === 'portfolio') {
        tabList.value[0].isActive = true
        changeTabState('token', true)
      } else {
        tabList.value.forEach((item) => {
          item.isActive = item.value === path.at(-1)
        })
      }
    }
  },
  { immediate: true }
)

useMeta({ title: 'Hub' })
</script>
<style scoped lang="scss">
.portfolio-container {
  @apply flex items-center w-full rounded-8e bg-cover justify-between overflow-hidden min-h-[160px];
  background: url("https://globalstatic.xangle.io/explorer-plus/0g/0g-blue-banner.png");
}

.wallet-img-wrapper {
  position: relative;
  display: inline-block;

  .wallet-img {
    position: relative;
    z-index: 2;
  }

  .wallet-img-effect {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 320px;
    height: 320px;
    border-radius: 320px;
    background: #b14eff;
    opacity: 0.2;
    filter: blur(64px);
    z-index: 1;
  }
}
</style>

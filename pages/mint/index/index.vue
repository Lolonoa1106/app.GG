<template>
  <div class="flex size-full flex-col items-center gap-32 py-4 mobile:gap-24">
    <div
      class="flex w-full max-w-[960px] flex-col items-center gap-8 mobile:gap-4"
    >
      <div
        class="mint-background-img flex aspect-[6/1] w-full flex-col justify-between rounded-8e bg-primary p-6 leading-none text-white mobile:rounded-2xl"
      />
      <div class="flex w-3/5 flex-col items-center gap-8 mobile:w-full mobile:gap-4">
        <MintPhaseBadges :phase="phaseStateByTime" />
        <div
          v-if="phaseStateByTime !== MINT_PHASE.COUNT_DOWN"
          class="flex w-full flex-col gap-2 mobile:w-full"
        >
          <div class="percent-container">
            <div
              class="percent"
              :style="{ width: `${mintingPercent}%` }"
            >
              {{ mintingPercent }}%
            </div>
          </div>
          <div class="flex items-center justify-between gap-2  px-2">
            <p class="text-xs text-dark/40">
              Sales Progress
            </p>
            <p class="text-sm font-bold">
              {{ totalSupply ?? 0 }} <span class="text-sm font-normal"> / {{ mintConfig?.maxSupply ?? 0 }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="mint-container">
      <div class="gravity-logo" />
      <div
        class="relative flex size-full flex-col items-center gap-8 overflow-hidden rounded-8e p-8 pt-[64px] mobile:p-4 mobile:pt-[40px]"
      >
        <div class="circle left-circle" />
        <div class="circle right-circle" />
        <div class="flex flex-col gap-2"> 
          <p class="text-2xl font-bold text-black">
            One Gravity
          </p>
          <div
            v-if="phaseStateByTime !== MINT_PHASE.COUNT_DOWN"
            class="flex items-center justify-center gap-2"
          >
            <NuxtLink
              class="w-8"
              :to="OPEN_SEA_COLLECTION_URL"
              target="_blank"
            >
              <NuxtImg
                class="marketplace-link rounded-full"
                :src="getGlobalStaticImagesPath('opensea-logo.png')"
                alt="opensea"
              />
            </NuxtLink>
            <NuxtLink
              class="w-8"
              :to="BLUR_COLLECTION_URL"
              target="_blank"
            >
              <NuxtImg
                class="marketplace-link rounded-full"
                :src="getGlobalStaticImagesPath('blur-logo.png')"
                alt="blur"
              />
            </NuxtLink>
          </div>
        </div>
        <div class="flex w-full flex-col gap-[64px] p-8 mobile:p-0">
          <div
            v-if="isLoading"
            class="loading-container"
          >
            <Spinner
              width="32px"
              height="32px"
            />
          </div>
          <MintSoldOut v-else-if="totalSupply === mintConfig?.maxSupply" />
          <MintCountdown
            v-else-if="phaseStateByUser === MINT_PHASE.COUNT_DOWN"
            :enter-time="enterTime"
            :mint-config="mintConfig"
            :is-g-t-d-white-listed="isGTDWhiteListed"
            :is-f-c-f-s-white-listed="isFCFSWhiteListed"
          />
          <MintProcessing
            v-else-if="userMintState?.isProcessing"
            :user-mint-state="userMintState"
          />
          <MintPhaseOne v-else-if="phaseStateByUser === MINT_PHASE.PRIVATE_1" />
          <MintPhaseTwo v-else-if="phaseStateByUser === MINT_PHASE.PRIVATE_2" />
          <MintPhaseThree v-else-if="phaseStateByUser === MINT_PHASE.PUBLIC" />
          <div class="flex w-full flex-col gap-4">
            <MintAccordian
              v-for="(content, index) in phaseOneAccordianContents"
              :key="index"
              :title="content.title"
              :description="content.description"
            />
            <!-- <div class="w-full pt-4">
              <div class="border-radius-gradient-16 px-4 py-2">
                <div class="disclaimer-wrapper">
                  <p class="disclaimer-title">
                    Disclaimer
                  </p>
                </div>
                <p class="text-xs">
                  One Gravity is an NFT made for the 0G Ecosystem. Minting this NFT does not guarantee any financial gain.
                </p>
              </div>
            </div> -->
            <div class="social-link-wrapper w-full pt-4">
              <NuxtLink
                class="hover-effect flex w-full items-center justify-center gap-2 rounded-8e px-4 py-2 duration-300 hover:bg-primary/20"
                target="_blank"
                to="https://x.com/OneGravityNFT"
              >
                <BcIcon
                  icon="social/twitter"
                  size="18"
                  color="skyblue"
                />
                <p class="text-sm font-bold text-primary">
                  OneGravityNFT
                </p>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { switchChain } from '@wagmi/core'
import { DateTime } from 'luxon'
import { onBeforeMount, onBeforeUnmount, ref } from 'vue'
import { BcIcon } from 'xangle-ui'

import { mintService } from '~/api/service/mint.service'
import MintAccordian from '~/components/@pages/mint/MintAccordian.vue'
import MintCountdown from '~/components/@pages/mint/MintCountdown.vue'
import MintPhaseBadges from '~/components/@pages/mint/MintPhaseBadges.vue'
import MintPhaseOne from '~/components/@pages/mint/MintPhaseOne.vue'
import MintPhaseThree from '~/components/@pages/mint/MintPhaseThree.vue'
import MintPhaseTwo from '~/components/@pages/mint/MintPhaseTwo.vue'
import MintProcessing from '~/components/@pages/mint/MintProcessing.vue'
import MintSoldOut from '~/components/@pages/mint/MintSoldOut.vue'
import Spinner from '~/components/loading/Spinner.vue'
import { useTimerWorker } from '~/composables/useTimerWorker'
import { MINT_PHASE, phaseOneAccordianContents } from '~/constants/@pages/mint/mint.constant'
import {
  BLUR_COLLECTION_URL, OPEN_SEA_COLLECTION_URL,
} from '~/constants/config.constant'
import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

const { address, chainId  } = useWalletConnect()
const { data: mintConfig, isLoading } = mintService.getConfig()
const { data: totalSupply } = mintService.getTotalSupply()
const { data: userMintState } = mintService.getUserMintingState(address)
const { startWorker, terminateWorker } = useTimerWorker('interval')
const { data: isGTDWhiteListed } = mintService.checkAddressInGTDWhiteList(address)
const { data: isFCFSWhiteListed } = mintService.checkAddressInFCFSWhiteList(address)

const enterTime = ref(DateTime.now())

const phaseStateByTime = computed(()=> {
  if (!mintConfig.value) return MINT_PHASE.COUNT_DOWN
  if (enterTime.value < mintConfig.value.gtdStartTimeModel.localeTime) return MINT_PHASE.COUNT_DOWN
  else if (enterTime.value >= mintConfig.value.gtdStartTimeModel.localeTime && enterTime.value < mintConfig.value.fcfsStartTimeModel.localeTime) return MINT_PHASE.PRIVATE_1
  else if (enterTime.value >= mintConfig.value.fcfsStartTimeModel.localeTime && enterTime.value < mintConfig.value.publicStartTimeModel.localeTime) return MINT_PHASE.PRIVATE_2
  else if (enterTime.value >= mintConfig.value.publicStartTimeModel.localeTime) return MINT_PHASE.PUBLIC
  return MINT_PHASE.COUNT_DOWN
})

const phaseStateByUser = computed(()=> {
  if (!mintConfig.value) return MINT_PHASE.COUNT_DOWN
  if (enterTime.value < mintConfig.value.gtdStartTimeModel.localeTime) return MINT_PHASE.COUNT_DOWN
  else if (enterTime.value >= mintConfig.value.gtdStartTimeModel.localeTime && enterTime.value < mintConfig.value.fcfsStartTimeModel.localeTime && isGTDWhiteListed.value) return MINT_PHASE.PRIVATE_1
  else if (enterTime.value >= mintConfig.value.fcfsStartTimeModel.localeTime && enterTime.value < mintConfig.value.publicStartTimeModel.localeTime && isFCFSWhiteListed.value) return MINT_PHASE.PRIVATE_2
  else if (enterTime.value >= mintConfig.value.publicStartTimeModel.localeTime) return MINT_PHASE.PUBLIC
  return MINT_PHASE.COUNT_DOWN
})

const mintingPercent = computed(()=> {
  if (mintConfig.value === undefined || totalSupply.value === undefined) return 0
  return (totalSupply.value / mintConfig.value.maxSupply * 100).toFixed()
})

// watch(()=>mintConfig.value, ()=> {
//   console.log('main mintConfig', mintConfig.value)
// }, { deep: true, immediate: true })
// watch(()=>userMintState.value, ()=> {
//   console.log('main userMintState', userMintState.value)
// }, { deep: true, immediate: true })
onBeforeMount(async ()=> {
  startWorker(()=>{
    enterTime.value = enterTime.value.plus({ seconds: 1 })
  }, 1000)
})
onBeforeUnmount(async ()=> {
  if (chainId.value !== ZG_TESTNET_NETWORK.id) {
    await switchChain(wagmiAdapter.wagmiConfig, {
      chainId: ZG_TESTNET_NETWORK.id
    })
  }
  terminateWorker()
})
</script>
<style scoped lang="scss">
.mint-background-img {
  @apply bg-cover bg-center ;  
  background-repeat: no-repeat;
  background-image: url(https://globalstatic.xangle.io/hub/0g/one-gravity-banner.png);  

  @media screen and (max-width: 768px) {
    @apply aspect-[17/4.98];    
    background-image: url(https://globalstatic.xangle.io/hub/0g/one-gravity-banner-mobile.png);
    background-size: contain;       
  }
}

.gravity-card {
  position: relative;
  overflow: hidden;
}

.text-gradient {
  background: radial-gradient(
    247.61% 128.74% at 0% 100%,
    #b14eff 6.06%,
    #3fb2ff 55.67%,
    #6be5ff 98.78%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.mint-container {
  @apply relative w-full max-w-[512px] rounded-8e bg-white;
  box-shadow: 0 16px 32px 0 rgba(177, 78, 255, 0.10);
  backdrop-filter: blur(16px);
}

.gravity-logo {
  @apply aspect-square size-[96px] rounded-full absolute top-[-48px] left-[calc(50%-48px)] z-[1] mobile:size-[64px] mobile:top-[-32px] mobile:left-[calc(50%-32px)];

  background-image: url(https://globalstatic.xangle.io/hub/0g/one-gravity-logo.png);
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
}

.circle {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.1);
}
.left-circle {
  @apply bg-[#F95399];
  top: -170px;
  left: -170px;
  filter: blur(128px);
}
.right-circle {
  @apply bg-primary/40;
  top: -170px;
  right: -170px;
  filter: blur(128px);
}

.disclaimer-wrapper {
  @apply flex items-center px-2 absolute top-[-8px] bg-white z-[1] left-[calc(50%-39px)];

  .disclaimer-title {
    @apply text-xs font-bold;

    background: radial-gradient(247.61% 128.74% at 0% 100%, #B14EFF 6.06%, #3FB2FF 55.67%, #6BE5FF 98.78%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}
:deep(.social-link-wrapper>a>svg) {
  fill: #3fb2ff !important;
}
:deep(.bc-accordion-container.expand .title-wrapper>.expand-icon) {
  fill: #3fb2ff !important;
}

.percent-container {
  @apply w-full rounded-full overflow-hidden border-radius-radial-gradient-16;
  border: 1px solid rgba(255, 255, 255, 0.20);
  background: transparent;
  backdrop-filter: blur(32px);

  .percent {
    @apply rounded-full text-right p-1 text-xs font-bold leading-none text-white;
    background: radial-gradient(247.61% 128.74% at 0% 100%, #B14EFF 6.06%, #3FB2FF 55.67%, #6BE5FF 98.78%);
  }
}

.marketplace-link {
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  &:hover {
    box-shadow: 0px 8px 16px 0px rgba(177, 78, 255, 0.20);
    transform: translateY(-0.25rem);
  }
}

.loading-container {
  @apply flex w-full items-center justify-center;
  height: 160px !important;
}
</style>

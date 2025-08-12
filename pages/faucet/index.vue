<template>
  <FaucetSwap>
    <div class="faucet-container">
      <NuxtImg
        class="faucet-image"
        :src="getGlobalStaticImagesPath('faucet-background.png')"
      />
      <div class="faucet-wrapper">
        <NuxtImg
          :src="getGlobalStaticImagesPath('only-logo.png')"
          width="64"
        />
        <div class="flex w-full flex-col items-center gap-8 px-8 mobile:gap-4 mobile:p-0">
          <div class="flex w-full items-center gap-1">
            <div
              class="border-radius-gradient-32 flex min-w-0 grow items-center gap-x-1 rounded-full px-4 py-3 mobile:w-full"
              :class="{
                'bg-fail/5 text-fail': isAddressError,
                'pointer-events-none': isLoading,
              }"
            >
              <ClientOnly>
                <input
                  class="z-[1] w-full bg-transparent text-sm font-bold placeholder:font-normal placeholder:text-default/40 read-only:opacity-20 read-only:outline-0 focus:outline-0"
                  v-model="reqParam.address"
                  placeholder="0xe7cb9963a4f5...."
                  :readonly="isLoading"
                >
                <EpIcon
                  class="z-[1] ml-auto cursor-pointer"
                  v-if="!isLoading && reqParam.address"
                  name="clear"
                  size="16"
                  @click="reqParam.address = ''"
                />
              </ClientOnly>
            </div>
            <BcDropdown
              v-if="tokenList"
              v-model="reqParam.token"
              :list="tokenList"
              width="120px"
            />
          </div>
          <div class="flex w-full flex-col items-center gap-4 mobile:gap-4 mobile:pt-4">
            <template v-if="reqParam.token?.name === OG_TOKEN_INFO.name && !isTwitterLogin">
              <TwitterLoginBtn />
            </template>
            <template v-else>
              <VueHcaptcha
                class="max-w-full overflow-hidden"
                :sitekey="sitekey"
                @error="handleCaptchaError"
                @verify="handleCaptchaVerify"
              />
              <ZgButton
                class="request-btn"
                :is-loading="isLoading"
                :disabled="buttonDisabled"
                :label="`Request ${reqParam.token?.name}`"
                label-align="center"
                @click="requestFaucet"
              />
            </template>
            <div
              class="flex w-full flex-col items-center justify-center gap-2 rounded-4e bg-gray/10 p-4 text-center text-xs"
              :class="{'bg-fail/5 text-fail': isAddressError}"
            >
              <p v-html="showHowMuchLabel" />
              <NuxtLink
                v-if="ellipsisTransactionHash"
                class="flex items-center gap-2 rounded-lg border border-solid border-gray/40 p-2"
                target="_blank"
                :to="
                  explorerRoutes.getTransactionDetailPage(
                    resultTransactionHash
                  )
                "
              >
                View Transaction({{ ellipsisTransactionHash }})
                <BcIcon
                  icon="external-link"
                  size="20"
                />
              </NuxtLink>
            </div>
            <ClientOnly>
              <div class="flex w-full items-center justify-between gap-2 mobile:flex-col-reverse ">
                <ConnectTestnetButton
                  class="w-1/2"
                  label="Add 0G Testnet to MetaMask"
                />
                <AddCustomTokenBtn class="w-1/2" />
              </div>
            </ClientOnly>
          </div>
          <!-- <NuxtLink
            class="border-radius-gradient-32 flex w-full items-center justify-center gap-2 px-4 py-2 before:pointer-events-none"
            to="https://faucet.0g.ai/"
            target="_blank"
          >
            <p class="text-gradient text-sm font-bold">
              0G Faucet here
            </p>
            <GradientExternalIcon />
          </NuxtLink> -->
        </div>
        <div class="mobile: flex w-full items-center justify-between gap-x-4 mobile:flex-col mobile:justify-center">
          <p class="text-sm text-dark/40">
            Do you need more?
          </p>
          <EpButton
            label="Ask in the Community"
            @click="goDiscordPage"
          >
            <template #prefix>
              <EpIcon
                name="discord"
                size="18"
              />
            </template>
            <template #suffix>
              <EpIcon name="launch" />
            </template>
          </EpButton>
        </div>
      </div>
    </div>
    <DisabledInMobile v-if="isMobile" />
  </FaucetSwap>
  <!-- <ModalMaintenanceAlert /> -->
</template>

<script setup lang="ts">
import VueHcaptcha from '@hcaptcha/vue3-hcaptcha'
import axios from 'axios'
import { DateTime } from 'luxon'
import { BcDropdown, BcIcon, type IBcDropdownItem } from 'xangle-ui'

import { ModalMaintenanceAlert } from '#components'
import { faucetService } from '~/api/service/faucet.service'
import GradientExternalIcon from '~/components/@pages/faucet/GradientExternalIcon.vue'
import AddCustomTokenBtn from '~/components/button/AddCustomTokenBtn.vue'
import ConnectTestnetButton from '~/components/button/ConnectTestnetButton.vue'
import EpButton from '~/components/button/EpButton.vue'
import TwitterLoginBtn from '~/components/button/TwitterLoginBtn.vue'
import ZgButton from '~/components/button/ZgButton.vue'
import EpIcon from '~/components/icon/EpIcon.vue'
import DisabledInMobile from '~/components/modal/DisabledInMobile.vue'
import ToastFaucetFail from '~/components/toast/ToastFaucetFail.vue'
import ToastFaucetSuccess from '~/components/toast/ToastFaucetSuccess.vue'
import ToastRequestAlert from '~/components/toast/ToastRequestAlert.vue'
import { useMeta } from '~/composables/useMeta'
import { useTwitterAuth } from '~/composables/useTwitterAuth'
import { OG_TOKEN_INFO } from '~/constants/0g.constant'
import Faucet from '~/layouts/faucet.vue'
import FaucetSwap from '~/layouts/faucetSwap.vue'
import { explorerRoutes } from '~/routes'
import { useContractTransactionStore } from '~/stores/useContractTransactionStore'
import type { IFaucetParam } from '~/types/faucet.type'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'
import { getRouteQuery } from '~/utils/route.util'

const addressRegex = /^0x[a-fA-F0-9]{40}$/

const { address } = useWalletConnect()
const { pushTransaction } = useContractTransactionStore()
const { toast } = useVueToast()
const { data: tokenList } = faucetService.useGetFaucetTokenList()
const router = useRouter()
const route = useRoute()

// Twitter 인증 상태 관리
const { state: twitterAuthState, handleTwitterCallback } = useTwitterAuth()

// oauth_token이 있으면 Twitter 로그인 상태로 판단
const isTwitterLogin = computed(()=> {
  return !!getRouteQuery('oauth_token') ||
         twitterAuthState.isAuthenticated
})
// Twitter 자격 요건 상태 관리
const isTwitterQualifications = ref(false)

const reqParam = ref<IFaucetParam>({
  address: '',
  hcaptchaToken: '',
  token: undefined,
})
const isLoading = ref(false)
const isAddressError = ref(false)
const resultTransactionHash = ref('')

const sitekey = computed(() => import.meta.env.VITE_APP_HCAPTCHA_SITEKEY)

const buttonDisabled = computed(() => {
  const addressEmpty = reqParam.value.address.length === 0
  const captchaEmpty = reqParam.value.hcaptchaToken.length === 0
  const isOGToken = reqParam.value.token?.name === OG_TOKEN_INFO.name
  const twitterNotQualified = isOGToken && !isTwitterQualifications.value
  
  const disabled = addressEmpty || captchaEmpty || twitterNotQualified

  return disabled
})

const showHowMuchLabel = computed(()=> {
  if (isAddressError.value) {
    return 'Please enter a valid wallet address to receive the transaction.'
  }
  switch (reqParam.value.token?.name) {
    case OG_TOKEN_INFO.name: {
      if (isTwitterLogin.value) {
        if (isTwitterQualifications.value) {
          return 'You can earn 0G Token on the testnet every 24 hrs.'
        }
        return 'Only for accounts 30+ days old with 10+ followers'
      }
      return 'Log in with X to request OG Faucet.<br />(Only for accounts 30+ days old with 10+ followers)'
    }
    case 'USDT': {
      return `You can earn ${getFaucetAmount(reqParam.value.token.name)} USDT on the testnet every 24 hrs.`
    }
    case 'BTC': {
      return `You can earn ${getFaucetAmount(reqParam.value.token.name)} BTC on the testnet every 24 hrs.`
    }
    case 'ETH': {
      return `You can earn ${getFaucetAmount(reqParam.value.token.name)} ETH on the testnet every 24 hrs.`
    }
    default: {
      return 'Log in with X to request OG Faucet. (Only for accounts 30+ days old with 10+ followers)'
    }
  }
})

const isMobile = computed(()=> {
  if (process.client) {
    return navigator.userAgent.toLowerCase().includes('mobile')
  }
  return false
})
const ellipsisTransactionHash = computed(() => {
  if (!resultTransactionHash.value) return ''
  return `${resultTransactionHash.value.slice(0, 6)}...${resultTransactionHash.value.slice(-4)}`
})

const resetState = () => {
  isLoading.value = false
  isAddressError.value = false
  resultTransactionHash.value = ''
}

const getFaucetAmount = (token: string) => {
  switch (token) {
    case 'USDT': {
      return '10,000'
    }
    case 'BTC': {
      return '0.1'
    }
    case 'ETH': {
      return '10'
    }
    default: {
      return ''
    }
  }
}

const goDiscordPage = () => {
  window.open('https://discord.com/invite/0glabs', '_blank')
}

const requestFaucet = async () => {
  if (!addressRegex.test(reqParam.value.address)) {
    isAddressError.value = true
    return
  }
  resetState()

  try {
    isLoading.value = true
    resultTransactionHash.value = await faucetService.useGetFaucet(reqParam.value)
    if (reqParam.value.token?.name === OG_TOKEN_INFO.name) {
      toast?.({
        component: ToastFaucetSuccess,
        props: {
          propsModel: {
            outputAmount: 0,
            outputSymbol: OG_TOKEN_INFO.symbol,
            hash: resultTransactionHash.value
          },
        }
      })
    } else {
      toast?.({
        component: ToastRequestAlert,
        props: {
          type: 'Faucet',
          hash: resultTransactionHash.value
        }
      })
      pushTransaction({
        type: 'faucet',
        hash: resultTransactionHash.value,
        args: {
          outputAmount: getFaucetAmount(reqParam.value.token?.name),
          outputSymbol: reqParam.value.token?.symbol,
        }
      })
    }
    isLoading.value = false
  } catch (e: any) {
    console.log(e)
    isLoading.value = false
    toast?.({
      component: ToastFaucetFail,
      props: {
        message: reqParam.value.token?.name === OG_TOKEN_INFO.name ? e?.response?.data?.message : undefined
      }
    })
  }
}

const handleCaptchaError = (err: any) => {
  console.log('err :', err)
}

const handleCaptchaVerify = (token: string) => {
  reqParam.value.hcaptchaToken = token
}

watch(()=>reqParam.value, ()=> {
  resetState()
}, { deep: true })
watch(()=>address.value, ()=> {
  if (!address.value) return
  reqParam.value.address = address.value
}, { immediate: true })
watch(()=>tokenList.value, ()=> {
  if (!tokenList.value) return
  reqParam.value.token = tokenList.value.find((item) => item.value.name === getRouteQuery('token'))?.value || tokenList.value[0].value
}, { immediate: true })

// Twitter 인증 처리
onMounted(async () => {
  
  // URL 파라미터에서 Twitter 콜백 처리
  const success = await handleTwitterCallback()
  // handleTwitterCallback이 true이면 자격 요건 통과
  if (success) {
    isTwitterQualifications.value = true
  }
})

useMeta({ title: 'Faucet' })
</script>

<style scoped lang="scss">
.faucet-container {
  @apply w-full h-full flex justify-center flex-col items-center min-h-[calc(100vh-66px-68px)];

  .faucet-wrapper {
    @apply flex w-full max-w-[512px] flex-col gap-8 rounded-8e bg-white/80 p-8 mobile:gap-2 mobile:p-4 items-center;
    box-shadow: 0 16px 32px 0 rgba(177, 78, 255, 0.10);
    backdrop-filter: blur(16px);
  }

  .faucet-image {
    @apply max-w-[200px] min-w-[96px] w-1/3;
    margin-top: clamp(1rem, 0%, 0rem);
    margin-bottom: clamp(-16vw, 0%, -6rem);
    aspect-ratio: 200/320;
  }

  .request-btn {
    @apply w-full font-bold;
    background: linear-gradient(90deg, #FF3AB3 0%, #FF8379 50%, #FCBDCE 100%);
  }
}
:deep(.bc-dropdown-container) {
  .label-container {
    @apply rounded-full;
  }
  .x-input-container {
    @apply h-[44px] bg-none border-radius-gradient-32 rounded-full p-3;
  }
}
.text-gradient {
  @apply whitespace-nowrap;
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
</style>
<template>
  <div class="flex w-full flex-col items-center gap-4">
    <p class="text-gradient text-base font-bold opacity-80">
      {{ title }} will be opened after
    </p>
    <div
      class="flex w-full max-w-[340px] items-center justify-between gap-2 rounded-[64px] bg-skyblue-radius-gradient px-12 py-6"
    >
      <template
        v-if="timeRemain"
      >
        <div
          class="flex w-[30%] flex-col items-center gap-2 font-bold leading-none"
        >
          <p class="text-[32px] text-white">
            {{ formatter(timeRemain.hours) }}
          </p>
          <p class="text-xs text-white/80">
            HOURS
          </p>
        </div>
        <p class="text-[32px] text-white/30">
          :
        </p>
        <div
          class="flex w-[30%] flex-col items-center gap-2 font-bold leading-none"
        >
          <p class="text-[32px] text-white">
            {{ formatter(timeRemain.minutes) }}
          </p>
          <p class="text-xs text-white/80">
            MINS
          </p>
        </div>
        <p class="text-[32px] text-white/30">
          :
        </p>
        <div
          class="flex w-[30%] flex-col items-center gap-2 font-bold leading-none"
        >
          <p class="text-[32px] text-white">
            {{ formatter(timeRemain.seconds?.toFixed(0)) }}
          </p>
          <p class="text-xs text-white/80">
            SECS
          </p>
        </div>
      </template>
    </div>
    <p class="text-gradient pt-[46px] text-[32px] font-bold">
      Check whitelist
    </p>
    <p class="text-center text-base">
      Enter your wallet address to see if you're on the whitelist. Click 'Check' to verify your status instantly!
    </p>
    <div
      class="border-radius-gradient-16 flex w-full items-center justify-between gap-1 p-4"
      ref="inputContainer"
    >
      <input
        class="z-10 size-full bg-transparent text-base font-bold focus:outline-none"
        v-model="walletAddress"
        placeholder="0xe7cb9963a4f5...."
        type="text"
      >
    </div>
    <ZgButton
      class="w-full !p-4 text-base font-bold"
      bg-color="skyblue-radius-gradient"
      label="Check"
      label-align="center"
      @click="checkWhitelist"
    />
  </div>
</template>
<script setup lang="ts">

import { DateTime, } from 'luxon'
import { computed } from 'vue'

import { mintService } from '~/api/service/mint.service'
import MintWhiteListResult from '~/components/@pages/mint/MintWhiteListResult.vue'
import ZgButton from '~/components/button/ZgButton.vue'
import { useGlobalDialog } from '~/composables/useGlobalDialog'
import { useWalletConnect } from '~/composables/useWalletConnect'
import type { MINT_PHASE } from '~/constants/@pages/mint/mint.constant'
import type { CMintConfigModel } from '~/types/model/mint/mint-config.model'

export type IProps = {
  enterTime: DateTime
  mintConfig?: CMintConfigModel
  isGTDWhiteListed?: boolean
  isFCFSWhiteListed?: boolean
}
const props = defineProps<IProps>()

const { address } = useWalletConnect()
const { dialog } = useGlobalDialog()

const title = ref('Private 1')
const walletAddress = ref('')

const timeRemain = computed(()=> {
  if (!props.mintConfig) return
  if (props.enterTime < props.mintConfig.gtdStartTimeModel.localeTime) {
    title.value = 'Private 1'
    return props.mintConfig.gtdStartTimeModel.localeTime?.diff(props.enterTime, [ 'hours', 'minutes', 'seconds' ]).toObject()
  } else if (props.enterTime >= props.mintConfig.gtdStartTimeModel.localeTime && props.enterTime < props.mintConfig.fcfsStartTimeModel.localeTime) {
    title.value = 'Private 2'
    return props.mintConfig?.fcfsStartTimeModel.localeTime?.diff(props.enterTime, [ 'hours', 'minutes', 'seconds' ]).toObject()
  } else if (props.enterTime >= props.mintConfig.fcfsStartTimeModel.localeTime && props.enterTime < props.mintConfig.publicStartTimeModel.localeTime) {
    title.value = 'Public'
    return props.mintConfig?.publicStartTimeModel.localeTime?.diff(props.enterTime, [ 'hours', 'minutes', 'seconds' ]).toObject()
  }
})

const formatter = (value?: number | string) => {
  return String(value).padStart(2, '0')
}

const checkWhitelist = () => {
  dialog({
    component: MintWhiteListResult,
    componentProps: {
      address: walletAddress.value,
    }
  })
}

watch(() => address.value, ()=> {
  if (!address.value) return
  walletAddress.value = address.value
}, { immediate: true })
</script>
<style scoped lang="scss">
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
  line-height: 1.4;
  display: inline-block;
}

</style>

<template>
  <div class="whitelist-container">
    <div class="relative flex w-full items-center justify-center leading-none">
      <p class="mobile:test-base text-2xl font-bold">
        Whitelist Checker
      </p>
      <EpIconButton
        class="absolute right-0 font-bold hover:bg-dark/10"
        icon-name="close"
        icon-size="24"
        @click="onDialogClose"
      />
    </div>
    <div
      v-if="!isLoading"
      class="flex w-full flex-col items-center gap-8 leading-none"
    >
      <NuxtImg
        class="check-icon"
        :class="[isGTD || isFCFS ? 'success-bg' : 'fail-bg']"
        :src="getGlobalStaticImagesPath(isGTD || isFCFS ? 'icon-check.png' : 'icon-bang.png')"
        width="96"
        height="96"
      />
      <p
        v-if="isGTD || isFCFS"
        class="skyblue-text-gradient text-[32px] font-bold "
      >
        Congratulations!
      </p>
      <p
        v-else
        class="red-text-gradient text-[32px] font-bold "
      >
        Join public sale!
      </p>
      <div class="flex w-full flex-col items-center gap-4 leading-none">
        <div
          class="address-container"
          :class="[isGTD || isFCFS ? 'success-bg' : 'fail-bg']"
        >
          <p class=" text-xs font-bold text-dark/40">
            {{ desc ?? 'Not on a whitelist' }}
          </p>
          <p
            class=" text-sm font-bold"
            :class="[isGTD || isFCFS ? 'skyblue-text-gradient' : 'red-text-gradient']"
          >
            {{ props.address }}
          </p>
        </div>
        <p
          v-if="isGTD || isFCFS"
          class="text-sm"
        >
          Great news! Your wallet is whitelisted, and you’re officially eligible to participate in {{ desc }}. 🎯 Get ready to seize this exclusive opportunity—stay tuned for the next steps!
        </p>
        <p
          v-else
          class="text-sm"
        >
          Unfortunately, your wallet is not whitelisted for Private 1 & 2. But don’t worry—you still have a chance! 🚀 The Public Round is coming soon, so stay tuned and don’t miss out!
        </p>
      </div>
      <ZgButton
        class="flex w-full !rounded-4e !p-4 !font-bold"
        :bg-color="isGTD || isFCFS ? 'skyblue-radius-gradient' : 'secondary-gradient'"
        label="Confirm"
        label-align="center"
        @click="onDialogClose"
      />
    </div>
    <div
      v-else
      class="flex size-full grow items-center justify-center"
    >
      <Spinner
        width="64px"
        height="64px"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'

import { mintService } from '~/api/service/mint.service'
import EpIconButton from '~/components/button/EpIconButton.vue'
import ZgButton from '~/components/button/ZgButton.vue'
import Spinner from '~/components/loading/Spinner.vue'
import { useGlobalDialog } from '~/composables/useGlobalDialog'
import type { IAddressType } from '~/types/address.type'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

export type IProps = {
  address: IAddressType
}
const props = defineProps<IProps>()

// const vmAddress = useVModel<IAddressType>(props, 'address')
const vmAddress = useVModel(props, 'address')
const { data: isGTD, isLoading: gtdIsLoading } = mintService.checkAddressInGTDWhiteList(vmAddress)
const { data: isFCFS, isLoading: fcfsIsLoading } = mintService.checkAddressInFCFSWhiteList(vmAddress)
const { onDialogClose } = useGlobalDialog()

const isLoading = computed(() => gtdIsLoading.value || fcfsIsLoading.value)
const desc = computed(()=> {
  if (isGTD.value && isFCFS.value) {
    return 'Private 1 & 2'
  } else if (isGTD.value) {
    return 'Private 1'
  } else if (isFCFS.value) {
    return 'Private 2'
  } else {
    return undefined
  }
})
</script>
<style scoped lang="scss">
.whitelist-container {
  @apply max-w-[480px] p-8 gap-16 flex flex-col bg-white rounded-8e items-center desktop:min-h-[576px] overflow-y-auto max-h-[90svh];
  width: calc(100% - 32px);
  box-shadow: 0px 16px 32px 0px rgba(177, 78, 255, 0.20);
  backdrop-filter: blur(16px);
  
  /* 스크롤바 숨기기 */
  -ms-overflow-style: none;  /* IE 및 Edge */
  scrollbar-width: none;  /* Firefox */
  &::-webkit-scrollbar {
    display: none;  /* Chrome, Safari, Opera */
  }
}

.skyblue-text-gradient {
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

.red-text-gradient {
  background: linear-gradient(90deg, #FF3AB3 0%, #FF8379 50%, #FCBDCE 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.check-icon {
  @apply rounded-full;

  &.success-bg {
    box-shadow: 0px 32px 64px 0px rgba(63, 178, 255, 0.40);
  }

  &.fail-bg {
    box-shadow: 0px 32px 64px 0px rgba(255, 58, 179, 0.40);
  }
}

.address-container {
  @apply rounded-8e px-4 py-6 flex flex-col gap-4 items-center justify-center w-full leading-none;

  &.success-bg {
    background: radial-gradient(247.61% 128.74% at 0% 100%, rgba(177, 78, 255, 0.10) 6.06%, rgba(63, 178, 255, 0.10) 55.67%, rgba(107, 229, 255, 0.10) 98.78%);
  }
  &.fail-bg {
    background: radial-gradient(247.61% 128.74% at 0% 100%, rgba(255, 58, 179, 0.10) 6.06%, rgba(255, 131, 121, 0.10) 55.67%, rgba(252, 189, 206, 0.10) 98.78%);
  }
}

p {
  @apply w-full text-center break-words;
}
</style>
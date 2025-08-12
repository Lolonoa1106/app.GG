<template>
  <MintConnectWallet
    v-if="!isConnected"
  />
  <template
    v-if="data"
  >
    <div
      v-if="isWhiteListed && data.amount !== 0"
      class="flex flex-col items-center gap-8"
    >
      <div class="sale-price-container leading-none">
        <p class="text-xs font-bold text-dark/40">
          Sale Price
        </p>
        <p class="text-gradient text-[32px] font-bold">
          Free
        </p>
      </div>
      <div class="flex w-full flex-col items-center gap-4">
        <p class="text-gradient text-[32px] font-bold leading-normal">
          Congratulations!
        </p>
        <p class="text-center text-base">
          You have qualified to participate in the One Gravity NFT drop.
          Click the button below to mint your NFT.
        </p>
      </div>
      <ZgButton
        :is-loading="disabledBtn"
        class="flex w-full !rounded-4e !p-4 !font-bold"
        bg-color="skyblue-radius-gradient"
        label="Mint New NFT"
        label-align="center"
        @click="startMinting"
      />
    </div>
    <MintNotOnWhitelist
      v-else-if="!isWhiteListed"
      stage-name="Private 2"
    />
    <MintAlreadyGot
      v-else-if="isWhiteListed && data.amount === 0"
    />
  </template>
</template>
<script setup lang="ts">
import { mintService } from '~/api/service/mint.service'
import MintAlreadyGot from '~/components/@pages/mint/MintAlreadyGot.vue'
import MintConnectWallet from '~/components/@pages/mint/MintConnectWallet.vue'
import MintNotOnWhitelist from '~/components/@pages/mint/MintNotOnWhitelist.vue'
import ZgButton from '~/components/button/ZgButton.vue'
import { useWalletConnect } from '~/composables/useWalletConnect'
import {
  PURCHASABLE_TYPE,
} from '~/constants/@pages/mint/mint.constant'
import { MINTING_CHAIN, ONE_GRAVITY_CONTRACT_ADDRESS } from '~/constants/config.constant'
import { PID } from '~/constants/default.constants'
import { MINT_NFT_MINTING_STATE_QUERY_KEY } from '~/constants/query-keys/mint-query-keys.constant'


const { address, isConnected } = useWalletConnect()
const { data } = mintService.getNFTPurchasable(address)
const { data: isWhiteListed } = mintService.checkAddressInGTDWhiteList(address)
const { mutate: addMintingState } = mintService.postUserMintingState(address)

const disabledBtn = ref(false)

const startMinting = async () => {
  try {
    disabledBtn.value = true
    const txHash = await mintService.getNFTPurchase()
    // console.log('phase1 txHash', txHash)
    addMintingState({
      projectId: PID,
      collectionAddress: ONE_GRAVITY_CONTRACT_ADDRESS,
      address: address.value,
      trxHash: txHash,
      mintSubmitType: PURCHASABLE_TYPE.GTD,
      mintProcessType: 'PROCESS',
      price: data.value?.price,
    })
  } catch (e) {
    disabledBtn.value = false
  }
}
</script>
<style scoped lang="scss">
.sale-price-container {
  @apply flex flex-col items-center justify-center rounded-8e w-full pt-4 px-8 pb-6 gap-4;
  background: radial-gradient(247.61% 128.74% at 0% 100%, rgba(177, 78, 255, 0.10) 6.06%, rgba(63, 178, 255, 0.10) 55.67%, rgba(107, 229, 255, 0.10) 98.78%);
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
</style>

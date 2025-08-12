<template>
  <div
    class="flex w-fit items-center gap-1 rounded-full bg-white p-1 pr-2 duration-300"
    :class="isActive ? 'opacity-100' : 'opacity-20'"
  >
    <NuxtImg
      :src="
        getGlobalStaticImagesPath(
          NETWORK_NAME_MAP[props.chainId]?.logo || '0g-round-logo.png'
        )
      "
      width="16"
      height="16"
    />
    <p class="text-xs font-bold">
      {{ NETWORK_NAME_MAP[props.chainId]?.name || "-" }}
    </p>
  </div>
</template>
<script setup lang="ts">
import { arbitrumSepolia } from '@reown/appkit/networks'

import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'

type IProps = {
  chainId: number;
  isActive: boolean;
};
const props = defineProps<IProps>()

const NETWORK_NAME_MAP: Record<number, any> = {
  1: {
    name: 'Ethereum',
    logo: 'ethereum-logo.svg',
  },
  [ZG_TESTNET_NETWORK.id]: {
    name: '0G Testnet Galileo',
    logo: '0g-round-logo.png',
  },
  421614: {
    name: arbitrumSepolia.name,
    logo: 'arbitrum-sepolia-logo.png',
  },
}
</script>
<style scoped lang="scss"></style>

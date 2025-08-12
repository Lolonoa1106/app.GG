<template>
  <div
    class="add-custom-token-btn-container"
    @click="addTokens"
  >
    <Spinner
      v-if="isLoading"
      width="24px"
      height="24px"
    />
    <template v-else>
      <EpIcon
        class="gradient-icon"
        name="generating_tokens"
        size="24"
      />
      <p class="btn-label">
        Add Tokens
      </p>
    </template>
  </div>
</template>
<script setup lang="ts">
import { faucetService } from '~/api/service/faucet.service'
import { swapService } from '~/api/service/swap.service'
import EpIcon from '~/components/icon/EpIcon.vue'
import Spinner from '~/components/loading/Spinner.vue'

let timer: NodeJS.Timeout | null = null

const { data } = swapService.useGetTokenList()

const isLoading = ref(false)

const addTokens = () => {
  if (!data.value || isLoading.value) return
  isLoading.value = true
  data.value.forEach((token) => {
    faucetService.useAddTokenToWallet(token)
  })
  timer = setTimeout(() => {
    isLoading.value = false
    timer = null
  }, 1500)
}

</script>
<style scoped lang="scss">
.add-custom-token-btn-container {
  @apply w-full rounded-full px-6 py-3 flex items-center justify-center gap-2 z-[1] cursor-pointer mobile:px-4 mobile:py-2;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(255, 58, 179, 0.2) 0%, rgba(255, 131, 121, 0.2) 50%, rgba(252, 189, 206, 0.2) 100%);
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }

  &:hover::before {
    opacity: 1;
  }

  .btn-label {
    @apply text-sm font-bold;
    background: linear-gradient(90deg, #FF3AB3 0%, #FF8379 50%, #FCBDCE 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

:deep(.material-icons) {
  //fill: currentColor;
  //color: linear-gradient(90deg, rgba(255, 58, 179, 1), rgba(255, 131, 121, 1), rgba(252, 189, 206, 1)); /* 그라디언트 적용 */
  //background: linear-gradient(90deg, rgba(255, 58, 179, 1), rgba(255, 131, 121, 1), rgba(252, 189, 206, 1)); /* 그라디언트 적용 */
}

.gradient-icon {
  background: linear-gradient(90deg, #FF3AB3, #FF8379, #FCBDCE);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
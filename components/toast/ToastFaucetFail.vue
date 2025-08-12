<template>
  <div class="flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-red bg-white p-4 text-sm">
    <div class="flex w-full flex-col gap-2">
      <div class="flex items-center justify-between">
        <p class="flex items-center gap-1 font-bold text-red">
          <BcIcon
            icon="check-circle"
            color="red"
          />
          <span>Faucet Failed</span>
        </p>
        <BcButton
          type="glass"
          color="dark"
          icon="x"
        />
      </div>
      <p class="text-dark">
        {{ props.message ?? 'Transaction failed. check gas fees or every 24 hours of receiving' }}
      </p>
    </div>
    <!--    <BcButton-->
    <!--      class="w-full font-bold"-->
    <!--      type="line"-->
    <!--      color="dark"-->
    <!--      right-icon="refresh"-->
    <!--      @click="handleClick"-->
    <!--    >-->
    <!--      Retry-->
    <!--    </BcButton>-->
  </div>
</template>
<script setup lang="ts">
import { BcButton, BcIcon } from 'xangle-ui'

type IProps = {
  message?: string
}
const props = defineProps<IProps>()

const router = useRouter()
const handleClick = () => {
  router.push('/faucet')
}
</script>
<style scoped lang="scss">
:deep(.button-wrapper) {
  @apply w-full justify-center;
}
</style>
<template>
  <div class="flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-red bg-white p-4 text-sm">
    <div class="flex w-full flex-col gap-2">
      <div class="flex items-center justify-between">
        <p class="flex items-center gap-1 font-bold text-red">
          <BcIcon
            icon="check-circle"
            color="red"
          />
          <span>Swap Failed</span>
        </p>
        <BcButton
          type="glass"
          color="dark"
          icon="x"
        />
      </div>
      <p class="text-dark">
        Transaction failed. Check gas Fees and try again.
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

const router = useRouter()
const handleClick = () => {
  router.push('/swap')
}
</script>
<style scoped lang="scss">
:deep(.button-wrapper) {
  @apply w-full justify-center;
}
</style>
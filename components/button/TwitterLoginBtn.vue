<template>
  <ZgButton
    class="w-full !bg-default font-bold text-white"
    :label="state.isLoading ? 'Loading...' : 'Login to Request'"
    label-align="center"
    :disabled="state.isLoading"
    @click="login"
  >
    <template #prefix>
      <BcIcon
        icon="social/twitter"
        color="white"
      />
    </template>
  </ZgButton>
</template>
<script setup lang="ts">
import BcIcon from 'xangle-ui/src/components/icon/BcIcon.vue'

import ZgButton from './ZgButton.vue'

const { startTwitterLogin, state } = useTwitterAuth()

const login = async () => {
  await startTwitterLogin()
}
</script>
<style lang="scss" scoped>
</style>
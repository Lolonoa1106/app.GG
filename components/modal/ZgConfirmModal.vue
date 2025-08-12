<template>
  <div class="flex w-[30rem] max-w-full flex-col rounded-8e bg-absoluteWhite">
    <p class="px-8 pb-4 pt-8 text-center font-bold">
      {{ props.message }}
    </p>
    <div class="flex justify-between gap-x-2 px-8 py-4">
      <ZgButton
        v-if="props.showCancelButton"
        @click="onDialogCancel"
        class="w-full"
        bg-color="primary"
        label-align="center"
        label="Cancel"
      />
      <ZgButton
        @click="onDialogConfirm"
        class="w-full"
        bg-color="primary"
        label-align="center"
        :label="props.confirmButtonText || 'Confirm'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ZgButton from '~/components/button/ZgButton.vue'
import { useGlobalDialog } from '~/composables/useGlobalDialog'
import { IConfirmModalProps } from '~/types/modal.type'

const props = withDefaults(defineProps<IConfirmModalProps>(), {
  showCancelButton: false,
})

const { onDialogConfirm, onDialogCancel } = useGlobalDialog()
</script>

<style scoped lang="scss">

</style>
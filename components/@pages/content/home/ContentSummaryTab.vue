<script setup lang="ts">
import EpTab from '~/components/tab/EpTab.vue'
import { HOME_CONTENT_BTN_LIST } from '~/constants/home.constant'
import { contentType } from '~/types/content.type'

interface IProps {
  modelValue: contentType;
}

const props = defineProps<IProps>()

const emits = defineEmits([ 'update:modelValue' ])

const currentContentType = useVModel(props, 'modelValue')

const activeTabList = computed(() => {
  return HOME_CONTENT_BTN_LIST.map((tab) => {
    return {
      ...tab,
      isActive: tab.value === currentContentType.value,
    }
  })
})

const changeContentType = (type: contentType) => {
  emits('update:modelValue', type)
}
</script>

<template>
  <EpTab
    :tab-list="activeTabList"
    @click-tab="changeContentType"
    bold
    class="px-0"
  />
</template>

<style scoped lang="scss"></style>
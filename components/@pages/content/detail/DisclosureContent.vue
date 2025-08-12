<script setup lang="ts">
import { useDisclosureDetail } from '~/api/service/content.service'
import { DISCLOSURE_COMPONENTS } from '~/constants/disclosure-components.constants'
import { EventDisclosureDetailModel } from '~/types/model/content/detail.model'

interface IProps {
  data: EventDisclosureDetailModel
}

const props = defineProps<IProps>()

const isMulti = computed(() => {
  return [ 'amendment', 'response' ].includes(props.data.type)
})

const originalDisclosureId = computed(() => {
  return props.data.content.original_disclosure_id
})

const isEnable = computed(() => {
  return isMulti && !!originalDisclosureId.value
})

const { data: originalDisclosureData } = useDisclosureDetail(originalDisclosureId.value, isEnable)
</script>

<template>
  <div class="disclosure-container">
    <component
      :is="DISCLOSURE_COMPONENTS[data.componentName]"
      :data="data.content"
    />
    <template v-if="isMulti && originalDisclosureData">
      <Divider class="my-4" />
      <component
        :is="DISCLOSURE_COMPONENTS[originalDisclosureData.componentName]"
        :data="originalDisclosureData.content"
      />
    </template>
  </div>
</template>

<style scoped lang="scss">
@import "assets/css/disclosure";
</style>
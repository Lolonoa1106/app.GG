<template>
  <!-- resumed service -->
  <div class="item-title">
    1. {{ translate('content.disclosure.resumed_service') }}
  </div>
  <div class="item-content">
    {{ data.resumed_service }}
  </div>

  <!-- applicable dates -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate || endDate"
  >
    {{ startDate }}<span v-if="data.end_date"> ~ {{ endDate }}</span>
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- reason for resumption -->
  <div class="item-title">
    3. {{ translate('content.disclosure.reason_for_resumption') }}
  </div>
  <div
    class="item-content"
    v-html="data.reason"
  />

  <!-- countermeasures -->
  <div class="item-title">
    4. {{ translate('content.disclosure.countermeasures') }}
  </div>
  <div
    class="item-content"
    v-html="data.countermeasures"
  />

  <!-- other information -->
  <div class="item-title">
    5. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />

  <!-- suspension disclosure -->
  <div class="item-title">
    6. {{ translate('content.disclosure.suspension_disclosure_url') }}
  </div>
  <div class="item-content">
    {{ data.suspension_disclosure }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  if (!props.data.start_date) {
    return ''
  }
  return formatAbbrDate(props.data.start_date)
})

const endDate = computed(() => {
  if (!props.data.end_date) {
    return ''
  }
  return formatAbbrDate(props.data.end_date)
})
</script>

<style scoped lang="scss">

</style>

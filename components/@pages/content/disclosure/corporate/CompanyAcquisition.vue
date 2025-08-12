<template>
  <!-- acquired company -->
  <div class="item-title">
    1. {{ translate('content.disclosure.acquired_company') }}
  </div>

  <!-- company name -->
  <div class="item-content">
    <b>{{ translate('common.company_name') }}: </b>{{ companyName }}
  </div>

  <!-- jurisdiction -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.jurisdiction') }}: </b><span v-if="data.jurisdiction">{{
      translate(`content.disclosure.country.${data.jurisdiction}`) || '-'
    }}</span>
  </div>

  <!-- details -->
  <div class="item-content">
    {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />

  <!-- applicable dates -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate || endDate"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ startDate }}<span v-if="endDate"> ~ {{ endDate }}</span>
  </div>

  <!-- details of the deal -->
  <div class="item-title">
    3. {{ translate('content.disclosure.details_deal') }}
  </div>
  <!-- token name -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.acquired_shares_count') }}: </b>{{ acquiredSharesCount }}
  </div>
  <!-- swap amount -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.acquired_shares_percentage') }}: </b>{{
      data.acquired_shares_percentage || '-'
    }}
  </div>
  <!-- supporting exchange -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.acquired_shares_value') }}: </b>{{ acquiredSharesValue }}
  </div>

  <!-- acquisition purpose -->
  <div class="item-title">
    4. {{ translate('content.disclosure.acquisition_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.acquisition_purpose"
  />

  <!-- external due diligence -->
  <div class="item-title">
    5. {{ translate('content.disclosure.due_diligence') }}
  </div>
  <!-- auditing firm -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.dd_auditing_firm') }}: </b>{{
      data.due_diligence_auditing_firm || '-'
    }}
  </div>
  <!-- auditing dates -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.dd_auditing_dates') }}: </b><span
      v-if="dueDiligenceStartDate"
    >{{
      dueDiligenceStartDate
    }}
      ~
      {{ dueDiligenceEndDate }}</span><span v-else>{{ '-' }}</span>
  </div>

  <!-- other information -->
  <div class="item-title">
    6. {{ translate('content.disclosure.other_important_issues') }}
  </div>
  <div
    class="item-content"
    v-html="data.other_important_issues"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { capitalizeFirstLetter } from '~/utils/string'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const companyName = computed(() => {
  return capitalizeFirstLetter(props.data.company)
})

const startDate = computed(() => {
  if (props.data.start_date) {
    return ''
  }
  return props.data.start_date
})

const endDate = computed(() => {
  if (props.data.end_date) {
    return ''
  }
  return props.data.end_date
})

const acquiredSharesCount = computed(() => {
  return setComma(props.data.acquired_shares_count)
})

const acquiredSharesValue = computed(() => {
  return setComma(props.data.acquired_shares_value)
})

const dueDiligenceStartDate = computed(() => {
  if (props.data.due_diligence_start_date) {
    return ''
  }
  return props.data.due_diligence_start_date
})

const dueDiligenceEndDate = computed(() => {
  if (props.data.due_diligence_end_date) {
    return ''
  }
  return props.data.due_diligence_end_date
})
</script>

<style scoped lang="scss">

</style>

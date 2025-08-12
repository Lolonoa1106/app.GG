<template>
  <!-- applicable date -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- announcement type -->
  <div class="item-title">
    2. {{ translate('content.disclosure.announcement_type') }}
  </div>
  <div class="item-content">
    {{ announcementType }}
  </div>

  <!-- purpose of token burn -->
  <div class="item-title">
    3. {{ translate('content.disclosure.burn_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />

  <!-- details -->
  <div class="item-title">
    4. {{ translate('content.disclosure.details') }}
  </div>
  <!-- token name -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.token') }}: </b>{{ data.token_name }}
  </div>
  <!-- burn amount -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.burn_amount') }}: </b>{{ burnAmount }}
  </div>
  <!-- value in usd -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.value_in_usd') }}: </b>{{ burnAmountUsd }}
  </div>

  <!-- other information -->
  <div class="item-title">
    5. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { setComma } from '~/utils/number'
import { capitalizeFirstLetterWithDelimiter } from '~/utils/string'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})

const announcementType = computed(() => {
  return props.data.announcement_type ? capitalizeFirstLetterWithDelimiter(props.data.announcement_type, '_') : translate('content.disclosure.no_data')
})

const burnAmount = computed(() => {
  return setComma(props.data.burn_amount)
})

const burnAmountUsd = computed(() => {
  return setComma(setFixed(props.data.burn_amount_usd, 2))
})
</script>

<style scoped lang="scss">

</style>

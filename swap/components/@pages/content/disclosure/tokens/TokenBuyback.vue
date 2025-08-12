<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate || endDate"
  >
    {{ startDate }}<span v-if="endDate"> ~ {{ endDate }}</span>
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- announcement type -->
  <div class="item-title">
    2. {{ translate('content.disclosure.announcement_type') }}
  </div>
  <div class="item-content">
    {{ announcementType }}
  </div>

  <!-- purpose of token buyback -->
  <div class="item-title">
    3. {{ translate('content.disclosure.buyback_purpose') }}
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
  <!-- buyback amount -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.buyback_amount') }}: </b>{{ buybackAmount }}
  </div>
  <!-- value in usd -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.value_in_usd') }}: </b>{{ buybackAmountUsd }}
  </div>
  <!-- buyback method -->
  <div class="item-content">
    {{ translate('content.disclosure.buyback_method') }}
  </div>
  <div
    class="item-content"
    v-html="data.buyback_method"
  />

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
import { formatAbbrDate } from '~/utils/date'
import { setComma } from '~/utils/number'
import { capitalizeFirstLetterWithDelimiter } from '~/utils/string'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  if (!props.data.date_start) {
    return ''
  }
  return formatAbbrDate(props.data.date_start)
})

const endDate = computed(() => {
  if (!props.data.date_end) {
    return ''
  }
  return formatAbbrDate(props.data.date_end)
})

const announcementType = computed(() => {
  return props.data.announcement_type ? capitalizeFirstLetterWithDelimiter(props.data.announcement_type, '_') : translate('content.disclosure.no_data')
})

const buybackAmount = computed(() => {
  return setComma(props.data.buyback_amount)
})

const buybackAmountUsd = computed(() => {
  return setComma(setFixed(props.data.buyback_amount_usd, 2))
})
</script>

<style scoped lang="scss">

</style>

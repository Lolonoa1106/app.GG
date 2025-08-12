<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate && endDate"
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

  <!-- mint type -->
  <div class="item-title">
    3. {{ translate('content.disclosure.mint_type') }}
  </div>
  <div class="item-content">
    {{ mintType }}
  </div>

  <!-- purpose of token mint -->
  <div class="item-title">
    4. {{ translate('content.disclosure.mint_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />

  <!-- details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.details') }}
  </div>
  <!-- token name -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.token') }}: </b>{{ data.token_name }}
  </div>
  <!-- mint amount -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.mint_amount') }}: </b>{{ mintAmount || '-' }}
  </div>
  <!-- value in usd -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.value_in_usd') }}: </b>{{ mintAmountUsd || '-' }}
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
import { useI18n } from '#imports'
import type { JsonNode } from '~/api/repository'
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

const mintType = computed(() => {
  return props.data.mint_type ? capitalizeFirstLetterWithDelimiter(props.data.mint_type, '_') : translate('content.disclosure.no_data')
})

const mintAmount = computed(() => {
  return setComma(props.data.mint_amount)
})

const mintAmountUsd = computed(() => {
  return setComma(setFixed(props.data.mint_amount_usd, 2))
})
</script>

<style scoped lang="scss">

</style>

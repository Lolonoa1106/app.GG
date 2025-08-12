<template>
  <!-- announcement type -->
  <div class="item-title">
    1. {{ translate('content.disclosure.announcement_type') }}
  </div>
  <div class="item-content">
    {{ announcementType }}
  </div>

  <!-- dividend term -->
  <div class="item-title">
    2. {{ translate('content.disclosure.dividend_term') }}
  </div>
  <div class="item-content">
    {{ termType }}
  </div>

  <!-- key dates -->
  <div class="item-title">
    3. {{ translate('content.disclosure.key_dates') }}
  </div>
  <!-- declaration date -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.declaration_date') }}: </b>{{ declarationDate }}
  </div>
  <!-- ex_dividend date -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.ex_dividend_date') }}: </b>{{ exDividendDate }}
  </div>
  <!-- record date -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.record_date') }}: </b>{{ recordDate }}
  </div>
  <!-- payment date -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.payment_date') }}: </b>{{ paymentDate }}
  </div>

  <!-- dividend eligibility -->
  <div class="item-title">
    4. {{ translate('content.disclosure.dividend_eligibility') }}
  </div>
  <div
    class="item-content"
    v-html="data.dividend_eligibility"
  />

  <!-- details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.details') }}
  </div>
  <!-- eligible tokens -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.eligible_tokens') }}: </b>{{ data.eligible_tokens || '-' }}
  </div>
  <!-- total dividends -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.total_dividends') }}: </b>{{ totalDividends }}
  </div>
  <!-- dividend per token -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.dividend_per_token') }}: </b>{{ dividendPerToken }}
  </div>

  <!-- payout method -->
  <div class="item-title">
    6. {{ translate('content.disclosure.payout_method') }}
  </div>
  <div
    class="item-content"
    v-html="data.payout_method"
  />

  <!-- other information -->
  <div class="item-title">
    7. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content"
    v-html="data.other_information"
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

const announcementType = computed(() => {
  return props.data.announcement_type ? capitalizeFirstLetterWithDelimiter(props.data.announcement_type, '_') : translate('content.disclosure.no_data')
})

const termType = computed(() => {
  if (!props.data.dividend_term) {
    return translate('content.disclosure.no_data')
  }
  return capitalizeFirstLetterWithDelimiter(props.data.dividend_term, '_') || translate('content.disclosure.no_data')
})

const declarationDate = computed(() => {
  return formatAbbrDate(props.data.declaration_date)
})

const exDividendDate = computed(() => {
  return formatAbbrDate(props.data.ex_dividend_date)
})

const recordDate = computed(() => {
  return formatAbbrDate(props.data.record_date)
})

const paymentDate = computed(() => {
  return formatAbbrDate(props.data.payment_date)
})

const totalDividends = computed(() => {
  return setComma(props.data.total_dividends)
})

const dividendPerToken = computed(() => {
  return setComma(props.data.dividend_per_token)
})
</script>

<style scoped lang="scss">

</style>

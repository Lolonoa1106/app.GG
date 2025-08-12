<template>
  <!-- applicable date -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- investor information -->
  <div class="item-title">
    2. {{ translate('content.disclosure.investor_information') }}
  </div>
  <!-- investor name -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.investor_name') }}: </b>{{ data.investor_name }}
  </div>
  <!-- investor info -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.investor_info') }}: </b>
  </div>
  <div
    class="item-content"
    v-html="data.investor_info"
    v-if="data.investor_info"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <!-- amount shares -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.fund_equity_amount_shares') }}: </b>
    <span v-if="data.undisclosed_amount_shares">{{
      translate('content.disclosure.undisclosed')
    }}</span>
    <span v-else>{{ amountShares }} /
      <span v-if="!data.amount_percent">-</span>
      <span v-else>{{ data.amount_percent }}%</span>
    </span>
  </div>
  <!-- amount usd -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.fund_token_amount_usd') }}: </b>
    <span v-if="data.undisclosed_amount_usd">{{
      translate('content.disclosure.undisclosed')
    }}</span>
    <span v-else>${{ amountUsd }}</span>
  </div>
  <!-- wallet address -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.fund_token_wallet_address') }}: </b>
    <span v-if="data.undisclosed_wallet_address">{{
      translate('content.disclosure.undisclosed')
    }}</span>
    <span v-else>{{ data.wallet_address }}</span>
  </div>

  <!-- other relevant information -->
  <div class="item-title">
    3. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
    v-if="data.details"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { setComma } from '~/utils/number'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})

const amountShares = computed(() => {
  return setComma(props.data.amount_shares)
})

const amountUsd = computed(() => {
  return setComma(props.data.amount_usd)
})
</script>

<style lang="scss" scoped>

</style>

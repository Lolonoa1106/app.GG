<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="!data.date_start && !data.date_end"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ startDate }}<span v-if="endDate"> ~ {{ endDate }}</span>
  </div>

  <!-- main reason for change in token ownership -->
  <div class="item-title">
    2. {{ translate('content.disclosure.ownership_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />

  <!-- details of transaction and other supplemental information -->
  <div class="item-title">
    3. {{ translate('content.disclosure.detail_transaction') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />

  <!-- summary of ownership change-->
  <div class="item-title">
    4. {{ translate('content.disclosure.summary_change') }}
  </div>
  <div class="item-content">
    <b>{{ translate('content.disclosure.token') }}: </b>{{ data.token_name }}
  </div>
  <div class="item-content">
    <b>{{ translate('content.disclosure.outbound_amount') }}: </b>{{ outboundAmount }}
  </div>
  <div
    v-for="(token, idx) in data.token_holder_details"
    :key="'token-' + idx"
  >
    <div
      class="item-content c-grey-navy fw500"
      v-if="data.token_holder_details.length > 1"
    >
      Item {{ idx + 1 }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.receiving_entity') }}: </b>{{ token.name }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.inbound_amount') }}: </b>{{ setComma(token.inbound_amount) }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.relations_with_the_project') }}: </b>{{ token.relationship }}
    </div>
    <div class="item-content">
      <b>{{ translate('common.wallet_address') }}: </b>{{ token.wallet_address }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { formatAbbrDate } from '~/utils/date'
import { setComma } from '~/utils/number'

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

const outboundAmount = computed(() => {
  return setComma(props.data.outbound_amount)
})
</script>

<style scoped lang="scss">
figure table {
  border-collapse: collapse;

  tr th {
    font-weight: bold;
    color: white;
  }

  tr td {
    @apply border border-default/40;
    //border: 1px solid $grey-e5;
    padding: 6px 10px;
    text-align: center;
    color: white;
  }
}
</style>

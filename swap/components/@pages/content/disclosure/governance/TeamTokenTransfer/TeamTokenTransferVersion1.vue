<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- transfer date -->
  <div class="item-title">
    1. {{ translate('content.disclosure.transfer_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- transfer from -->
  <div class="item-title">
    2. {{ translate('content.disclosure.transfer_from') }}
  </div>
  <div
    class="mb8"
    v-for="(transfer, idx) in data.transfer_from"
    :key="'from-' + idx"
  >
    <div
      class="item-content group-name"
      v-if="data.transfer_from.length > 1"
    >
      Transfer {{ idx + 1 }}
    </div>
    <div class="item-content">
      <b>{{ translate('common.wallet_name') }}: </b>{{ transfer.wallet_name }}
    </div>
    <div class="item-content">
      <b>{{ translate('common.wallet_address') }}: </b>{{ transfer.wallet_address }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.token_name') }}: </b>{{ transfer.token_name }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.transferred_tokens') }}: </b>{{
        setComma(transfer.transferred_token_number)
      }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.usd_equivalent') }}: </b>${{
        setComma(transfer.usd_equivalent)
      }}
    </div>
  </div>

  <!-- transfer to -->
  <div class="item-title">
    3. {{ translate('content.disclosure.transfer_to') }}
  </div>
  <div
    class="mb8"
    v-for="(transfer, idx) in data.transfer_to"
    :key="'to-' + idx"
  >
    <div
      class="item-content group-name"
      v-if="data.transfer_to.length > 1"
    >
      Transfer {{ idx + 1 }}
    </div>
    <div class="item-content">
      <b>{{ translate('common.wallet_name') }}: </b>{{ transfer.wallet_name }}
    </div>
    <div class="item-content">
      <b>{{ translate('common.wallet_address') }}: </b>{{ transfer.wallet_address }}
    </div>
    <div class="item-content">
      <b>{{ translate('content.disclosure.received_tokens') }}: </b>{{
        setComma(transfer.received_token_number)
      }}
    </div>
  </div>

  <!-- purpose of transfer -->
  <div class="item-title">
    4. {{ translate('content.disclosure.transfer_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />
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

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})
</script>

<style scoped lang="scss">
figure table {
  border-collapse: collapse;

  tr th {
    font-weight: bold;
    color: #707070;
  }

  tr td {
    border: 1px solid #e5e5e5;
    padding: 6px 10px;
    text-align: center;
    color: #707070;
  }
}
</style>

<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- transfer date -->
  <div class="item-title">
    1. {{ translate('content.disclosure.transfer_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <div class="item-title">
    2. {{ translate('content.disclosure.transfer_from') }}
  </div>
  <div class="depth">
    <div
      class="mb-2"
      v-for="(transfer, idx) in data.transfer_from"
      :key="'from-' + idx"
    >
      <div v-if="data.transfer_from.length > 1">
        Transfer {{ idx + 1 }}
      </div>
      <LabelAndValue
        :label="translate('common.wallet_name')"
        :value="transfer.wallet_name"
      />

      <LabelAndValue
        :label="translate('common.wallet_address')"
        :value="transfer.wallet_address"
      />

      <LabelAndValue
        :label="translate('content.disclosure.token_name')"
        :value="transfer.token_name"
      />

      <LabelAndValue
        :label="translate('content.disclosure.transferred_tokens')"
        :value="setComma(transfer.transferred_token_number)"
      />

      <LabelAndValue
        :label="translate('content.disclosure.usd_equivalent')"
        :value="setComma(transfer.usd_equivalent)"
      />
    </div>
  </div>

  <div class="item-title">
    3. {{ translate('content.disclosure.transfer_to') }}
  </div>
  <div class="depth">
    <div
      class="mb-2"
      v-for="(transfer, idx) in data.transfer_to"
      :key="'to-' + idx"
    >
      <div
        class="item-content group-name"
        v-if="data.transfer_to.length > 1"
      >
        Transfer {{ idx + 1 }}
      </div>

      <LabelAndValue
        :label="translate('common.wallet_name')"
        :value="transfer.wallet_name"
      />

      <LabelAndValue
        :label="translate('common.wallet_address')"
        :value="transfer.wallet_address"
      />

      <LabelAndValue
        :label="translate('content.disclosure.received_tokens')"
        :value="setComma(transfer.received_token_number)"
      />
    </div>
  </div>

  <div class="item-title">
    4. {{ translate('content.disclosure.total_transfer') }}
  </div>
  <div class="pl16">
    <LabelAndValue
      :label="translate('content.disclosure.total_transfer_amount')"
      :value="setComma(data.total_transfer_amount)"
    />
    <LabelAndValue
      :label="translate('content.disclosure.usd_equivalent')"
      :value="`$${setComma(data.total_usd_equivalent)}`"
    />
  </div>

  <!-- purpose of transfer -->
  <div class="item-title">
    5. {{ translate('content.disclosure.transfer_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import LabelAndValue from '~/components/@pages/content/disclosure/components/LabelAndValue.vue'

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

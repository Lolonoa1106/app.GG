<template>
  <!-- subject -->
  <div class="item-title">
    1. {{ translate('content.disclosure.subject') }}
  </div>
  <div
    class="item-content"
    v-html="data.subject"
  />

  <!-- applicable date -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_date') }}
  </div>
  <div class="item-content">
    <span v-if="data.to_be_determined">{{
      translate('content.disclosure.tbd')
    }}</span>
    <span v-else>{{ parsedDate }}</span>
  </div>

  <!-- details -->
  <div class="item-title">
    3. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />

  <!-- block number -->
  <div class="item-title">
    4. {{ translate('content.disclosure.block_number') }}
  </div>
  <div class="item-content">
    {{ data.block_number }}
  </div>

  <!-- transaction hash -->
  <div class="item-title">
    5. {{ translate('content.disclosure.transaction_hash') }}
  </div>
  <div class="item-content">
    {{ data.transaction_hash }}
  </div>

  <!-- protocol proposal disclosure url -->
  <div class="item-title">
    6.
    {{ translate('content.disclosure.protocol_proposal_disclosure_url') }}
  </div>
  <div class="item-content">
    {{ data.disclosure_url }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { formatAbbrDate } from '~/utils/date'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.applicable_date)
})
</script>

<style scoped lang="scss">

</style>

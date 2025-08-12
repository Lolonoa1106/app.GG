<template>
  <!-- category -->
  <div class="item-title">
    1. {{ translate('common.category') }}
  </div>
  <div class="item-content">
    {{ category }}
  </div>

  <!-- subject -->
  <div class="item-title">
    2. {{ translate('content.disclosure.subject') }}
  </div>
  <div class="item-content">
    {{ data.subject }}
  </div>

  <!-- proposal date -->
  <div class="item-title">
    3. {{ translate('content.disclosure.proposal_date') }}
  </div>
  <div class="item-content">
    {{ proposalDate }}
  </div>

  <!-- proposer -->
  <div class="item-title">
    4. {{ translate('content.disclosure.proposer') }}
  </div>
  <!-- name -->
  <div class="item-content depth">
    <b>{{ translate('common.name') }}: </b>{{ data.proposer_name }}
  </div>
  <!-- category -->
  <div class="item-content depth">
    <b>{{ translate('common.category') }}: </b>
    <span v-if="data.proposer_category !== 'others'">{{ proposerCategory }}</span>
    <span v-else>{{ data.proposer_category_others }}</span>
  </div>

  <!-- details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import { formatAbbrDate, useI18n } from '#imports'
import type { JsonNode } from '~/api/repository'
import { capitalizeFirstLetterWithDelimiter } from '~/utils/string'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const category = computed(() => {
  return props.data.category ? capitalizeFirstLetterWithDelimiter(props.data.category, '_') : translate('content.disclosure.no_data')
})

const proposalDate = computed(() => {
  return formatAbbrDate(props.data.proposal_date)
})

const proposerCategory = computed(() => {
  return props.data.proposer_category ? capitalizeFirstLetterWithDelimiter(props.data.proposer_category, '_') : translate('content.disclosure.no_data')
})
</script>

<style scoped lang="scss">

</style>

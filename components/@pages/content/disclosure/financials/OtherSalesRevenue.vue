<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- title -->
  <div class="item-title">
    1. {{ translate('common.title') }}
  </div>
  <div class="item-content">
    {{ data.title }}
  </div>

  <!-- amount usd or percent -->
  <template v-if="data.amount_usd && data.amount_percent">
    <div class="item-title">
      2. {{ translate('epp.content.disclosure.amount_value') }} (USD)
      <span class="px-1">/</span>
      {{ translate('epp.content.disclosure.amount_value') }} (%)
    </div>
    <div class="item-content">
      ${{ data.amount_usd }} <span class="px-2">/</span>
      {{ data.amount_percent }}%
    </div>
  </template>
  <template v-else-if="data.amount_usd">
    <div class="item-title">
      2. {{ translate('epp.content.disclosure.amount_value') }} (USD)
    </div>
    <div class="item-content">
      ${{ data.amount_usd }}
    </div>
  </template>
  <template v-else-if="data.amount_percent">
    <div class="item-title">
      2. {{ translate('epp.content.disclosure.amount_value') }} (%)
    </div>
    <div class="item-content">
      {{ data.amount_percent }}%
    </div>
  </template>

  <!-- date of occurrence -->
  <div class="item-title">
    3. {{ translate('content.disclosure.date_of_occurrence') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- details -->
  <div class="item-title ">
    4. {{ translate('content.disclosure.details_deal') }}
  </div>
  <div
    class="item-content auto-translation"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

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

</style>

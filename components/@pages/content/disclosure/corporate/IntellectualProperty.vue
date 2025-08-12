<template>
  <div class="content-block">
    <!-- title -->
    <div class="item-title">
      1. {{ translate('common.title') }}
    </div>
    <div
      class="item-content"
      v-html="data.title"
    />

    <!-- number -->
    <div class="item-title">
      2. {{ translate('content.disclosure.number_of_patent') }}
    </div>
    <div class="item-content">
      {{ data.number }}
    </div>

    <!-- filing date -->
    <div class="item-title">
      3. {{ translate('content.disclosure.filing_date') }}
    </div>
    <div class="item-content">
      {{ filingDate }}
    </div>

    <!-- registration date -->
    <div class="item-title">
      4. {{ translate('content.disclosure.registration_date') }}
    </div>
    <div class="item-content">
      {{ registrationDate }}
    </div>

    <!-- details -->
    <div class="item-title">
      5. {{ translate('content.disclosure.details') }}
    </div>
    <div
      class="item-content"
      v-html="data.details"
    />

    <!-- jurisdiction -->
    <div class="item-title">
      6. {{ translate('content.disclosure.jurisdiction') }}
    </div>
    <div class="item-content">
      <span v-if="data.jurisdiction">{{
        translate(`content.disclosure.country.${data.jurisdiction}`)
      }}</span>
    </div>

    <!-- patent applicant -->
    <div class="item-title">
      7. {{ translate('content.disclosure.patent_applicant') }}
    </div>
    <div class="item-content">
      {{ data.patent_applicant }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const filingDate = computed(() => {
  return formatAbbrDate(props.data.filing_date)
})

const registrationDate = computed(() => {
  return formatAbbrDate(props.data.registration_date)
})
</script>

<style scoped lang="scss">

</style>

<template>
  <div class="content-block">
    <!-- existing company -->
    <div class="item-title">
      1. {{ translate('content.disclosure.existing_company') }}
    </div>
    <!-- company name -->
    <div class="item-content">
      <b>{{ translate('common.company_name') }}: </b>{{ existedCompanyName }}
    </div>
    <!-- jurisdiction -->
    <div class="item-content">
      <b>{{ translate('content.disclosure.jurisdiction') }}: </b><span
        v-if="data.existing_company.jurisdiction"
      >{{
        translate(`content.disclosure.country.${data.existing_company.jurisdiction}`) || '-'
      }}</span>
    </div>
    <!-- business model -->
    <div class="item-content">
      {{ translate('content.disclosure.business_model') }}:
    </div>
    <div
      class="item-content"
      v-html="data.existing_company.business_model"
    />
    <!-- description -->
    <div class="item-content">
      {{ translate('content.disclosure.description') }}:
    </div>
    <div
      class="item-content"
      v-html="data.existing_company.description"
    />

    <!-- newly created company -->
    <div class="item-title">
      2. {{ translate('content.disclosure.created_company') }}
    </div>
    <!-- company name -->
    <div class="item-content">
      <b>{{ translate('common.company_name') }}: </b>{{ newCompanyName }}
    </div>
    <!-- jurisdiction -->
    <div class="item-content">
      <b>{{ translate('content.disclosure.jurisdiction') }}: </b><span v-if="data.new_company.jurisdiction">{{
        translate(`content.disclosure.country.${data.new_company.jurisdiction}`)
      }}</span>
    </div>
    <!-- business model -->
    <div class="item-content">
      {{ translate('content.disclosure.business_model') }}:
    </div>
    <div
      class="item-content"
      v-html="data.new_company.business_model"
    />
    <!-- description -->
    <div class="item-content">
      {{ translate('content.disclosure.description') }}:
    </div>
    <div
      class="item-content"
      v-html="data.new_company.description"
    />

    <!-- board resolution date (decision date) -->
    <div class="item-title">
      3. {{ translate('content.disclosure.board_resolution_date') }}
    </div>
    <div class="item-content">
      {{ parsedDate }}
    </div>

    <!-- purpose -->
    <div class="item-title">
      4. {{ translate('common.purpose') }}
    </div>
    <div
      class="item-content"
      v-html="data.purpose"
    />

    <!-- ratio-->
    <div class="item-title">
      5. {{ translate('content.disclosure.ratio') }}
    </div>
    <!-- existing company -->
    <div class="item-content">
      <b>{{ translate('content.disclosure.existing_company') }}: </b>{{ existingCompanyRatio }}
    </div>
    <!-- created company -->
    <div class="item-content">
      <b>{{ translate('content.disclosure.created_company') }}: </b>{{ newCompanyRatio }}
    </div>

    <!-- other information -->
    <div class="item-title ">
      6. {{ translate('content.disclosure.relevant_info') }}
    </div>
    <div
      class="item-content auto-translation"
      v-html="data.other_information"
    />
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { setComma, setFixed } from '~/utils/number'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const existedCompanyName = computed(() => {
  return capitalizeFirstLetter(props.data.existing_company.name)
})

const newCompanyName = computed(() => {
  return capitalizeFirstLetter(props.data.new_company.name)
})

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})

const existingCompanyRatio = computed(() => {
  return setComma(setFixed(props.data.existing_company_ratio, 2))
})

const newCompanyRatio = computed(() => {
  return setComma(setFixed(props.data.new_company_ratio, 2))
})
</script>

<style scoped lang="scss">

</style>

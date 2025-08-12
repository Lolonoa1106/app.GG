<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- title -->
  <div class="item-title">
    1. {{ translate('common.title') }}
  </div>
  <div
    class="item-content"
    v-html="data.title"
  />

  <!-- ownership_change -->
  <div class="item-title">
    2. {{ translate('content.disclosure.number_of_patent') }}
  </div>
  <!-- before -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.before') }}</b>
  </div>
  <div class="item-content">
    {{ translate('common.name') }}: {{ data.before.name || '-' }}
  </div>
  <div class="item-content">
    {{ translate('epp.content.disclosure.number_of_shares') }}: {{
      data.before.number_of_shares || '-'
    }}
  </div>
  <div class="item-content">
    {{ translate('content.disclosure.acquired_shares_percentage') }}: {{
      data.before.percentage || '-'
    }}
  </div>
  <!-- after -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.after') }}</b>
  </div>
  <div class="item-content">
    {{ translate('common.name') }}: {{ data.after.name || '-' }}
  </div>
  <div class="item-content">
    {{ translate('epp.content.disclosure.number_of_shares') }}: {{
      data.after.number_of_shares || '-'
    }}
  </div>
  <div class="item-content">
    {{ translate('content.disclosure.acquired_shares_percentage') }}: {{
      data.after.percentage || '-'
    }}
  </div>

  <!-- date -->
  <div class="item-title">
    3. {{ translate('common.date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- purpose of change -->
  <div class="item-title">
    4. {{ translate('content.disclosure.purpose_of_change') }}
  </div>
  <div class="item-content">
    {{ data.purpose }}
  </div>

  <!-- description -->
  <div class="item-title">
    5. {{ translate('content.disclosure.description') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />

  <!-- details about major shareholder after the change -->
  <div class="item-title">
    6. {{ translate('content.disclosure.details_major_shareholder') }}
  </div>
  <div class="item-content">
    <b>{{ translate('content.disclosure.basic_information') }}</b>
  </div>
  <div class="item-content">
    {{ translate('common.name') }}: {{ data.shareholder_details.name }}
  </div>
  <div class="item-content">
    {{ translate('content.disclosure.jurisdiction') }}: {{
      data.shareholder_details.number_of_shares || '-'
    }}
  </div>
  <div class="item-content">
    {{ translate('content.disclosure.major_shareholder') }}: {{
      data.shareholder_details.major_shareholder || '-'
    }}
  </div>
  <div class="item-content">
    {{ translate('content.disclosure.project_relation') }}: {{
      data.shareholder_details.project_relation || '-'
    }}
  </div>

  <!-- changes in management -->
  <div class="item-title">
    7. {{ translate('content.disclosure.change_in_management') }}
  </div>
  <!-- before -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.before') }}</b>
  </div>
  <div class="item-content">
    {{ translate('common.name') }}: {{
      data.management_before_name || '-'
    }}
  </div>
  <!-- after -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.after') }}</b>
  </div>
  <div class="item-content">
    {{ translate('common.name') }}: {{
      data.management_after_name || '-'
    }}
  </div>
  <div class="item-content">
    {{ translate('content.disclosure.short_description') }}: {{
      data.management_after_short_description || '-'
    }}
  </div>

  <!-- related posting link -->
  <div class="item-title">
    8. {{ translate('content.disclosure.posting_link') }}
  </div>
  <div class="item-content">
    {{ data.posting_link }}
  </div>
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
.bd-b1 {
  border-bottom: 1px solid;
}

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

<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <div class="content-block">
    <!-- type -->
    <div class="item-title">
      1. {{ translate('common.type') }}
    </div>
    <div class="item-content">
      <span v-if="isOtherType">{{ translate('content.disclosure.others') }}: </span>{{ issuanceType }}
    </div>

    <!-- issued/audited by -->
    <div class="item-title">
      2. {{ translate('content.disclosure.issued_by') }}
    </div>
    <div class="item-content">
      {{ data.issued_by }}
    </div>

    <!-- date of release -->
    <div class="item-title">
      3. {{ translate('content.disclosure.date_of_release') }}
    </div>
    <div class="item-content">
      {{ parsedDate }}
    </div>

    <!-- details -->
    <div class="item-title">
      4. {{ translate('content.disclosure.detailed_result') }}
    </div>
    <div
      class="item-content"
      v-html="data.details"
    />
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const isOtherType = computed(() => {
  return props.data.issuance_type === 'others'
})

const issuanceTypes = [ 'certification', 'audit_report', 'others' ]

const issuanceType = computed(() => {
  return issuanceTypes.find(type => type === (isOtherType.value ? props.data.issuance_type : props.data.issuance_type_other) || '-')
})

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})
</script>

<style scoped lang="scss">

</style>

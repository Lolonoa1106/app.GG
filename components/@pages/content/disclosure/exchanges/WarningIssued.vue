<template>
  <div class="content-block">
    <!-- relevant exchange -->
    <div class="item-title">
      1. {{ translate('content.disclosure.relevant_exchange') }}
    </div>
    <div class="item-content">
      {{ data.relevant_exchange }}
    </div>

    <!-- date -->
    <div class="item-title">
      2. {{ translate('common.date') }} ({{ translate('content.disclosure.applicable_date') }})
    </div>
    <div class="item-content">
      {{ parsedDate }}
    </div>

    <!-- details -->
    <div class="item-title">
      3. {{ translate('content.disclosure.details') }}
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

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})
</script>

<style scoped lang="scss">
.warning-table {
  border-collapse: collapse;

  tr th {
    font-weight: normal;
  }

  tr td {
    @apply border border-default/40;
    padding: 6px 10px;
    text-align: center;
  }
}
</style>

<template>
  <!-- reason for the request -->
  <div class="item-title">
    1. {{ translate('content.disclosure.reason_for_request') }}
  </div>
  <div class="item-content">
    {{ translate(`disclosure.${data.request_reason}`) }}
  </div>

  <!-- response title -->
  <div class="item-title">
    2. {{ translate('content.disclosure.respond_title') }}
  </div>
  <div class="item-content">
    {{ data.response_title }}
  </div>

  <!-- response details -->
  <div class="item-title">
    3. {{ translate('content.disclosure.response_details') }}
  </div>
  <div
    class="item-content"
    v-html="data.response_details"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

defineProps<IProps>()

const { translate } = useTranslator()
</script>

<style scoped lang="scss">
.divide-line {
  margin-top: 40px;
  @apply border-b-2 border-dotted border-default/40;
}
</style>

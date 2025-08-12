<template>
  <!-- reason for the request -->
  <div class="item-title">
    1. {{ translate('content.disclosure.reason_for_request') }}
  </div>
  <div class="item-content">
    <template v-if="data.request_reason">
      {{ translate(`disclosure.${data.request_reason}`) }}
    </template>
  </div>

  <!-- title -->
  <div class="item-title">
    2. {{ translate('common.title') }}
  </div>
  <div class="item-content">
    {{ data.title }}
  </div>

  <!--details -->
  <div class="item-title">
    3. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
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

</style>

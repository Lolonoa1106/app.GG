<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- 토큰명 변경 -->
  <div class="item-title">
    2. {{ translate('content.disclosure.token_name_change') }}
  </div>
  <div class="item-content">
    {{ `${data.token_name_origin} → ${data.token_name_change}` }}
  </div>

  <!-- 티커 변경-->
  <div class="item-title">
    3. {{ translate('content.disclosure.token_symbol_change') }}
  </div>
  <div class="item-content">
    {{ `${data.ticker_name_origin} → ${data.ticker_name_change}` }}
  </div>

  <!-- 리브랜딩 목적 -->
  <div class="item-title">
    4. {{ translate('content.disclosure.rebranding_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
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

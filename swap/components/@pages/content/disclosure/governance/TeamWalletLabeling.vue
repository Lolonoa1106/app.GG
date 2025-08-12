<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- disclosure date -->
  <div class="item-title">
    1. {{ translate('content.disclosure.disclosure_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- wallet name -->
  <div class="item-title">
    2. {{ translate('common.wallet_name') }}
  </div>
  <div
    class="item-content"
    v-html="data.wallet_name"
  />

  <!-- wallet address -->
  <div class="item-title">
    3. {{ translate('common.wallet_address') }}
  </div>
  <div class="item-content">
    {{ data.wallet_address }}
  </div>

  <!-- held token number -->
  <div class="item-title">
    4. {{ translate('content.disclosure.held_token_number') }}
  </div>
  <div class="item-content">
    {{ heldTokenNumber }}
  </div>

  <!-- lockup status -->
  <div class="item-title">
    5. {{ translate('content.disclosure.lockup_status') }}
  </div>
  <div class="item-content">
    {{ lockupStatus }}
  </div>

  <!-- release_schedules -->
  <div class="item-title">
    6. {{ translate('content.disclosure.wallet_release_schedules') }}
  </div>
  <div
    class="item-content"
    v-if="data.release_schedules.length === 0"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <template v-else>
    <div
      class="mb8"
      v-for="(schedule, idx) in data.release_schedules"
      :key="'schedule_' + idx"
    >
      <div
        class="item-content group-name"
        v-if="data.release_schedules.length > 1"
      >
        Schedule {{ idx + 1 }}
      </div>
      <div class="item-content">
        <b>{{ translate('content.disclosure.wallet_release_date') }}: </b>{{ formatAbbrDate(schedule.date) }}
      </div>
      <div class="item-content">
        <b>{{ translate('content.disclosure.wallet_release_amount') }}: </b>{{ schedule.amount }}
      </div>
    </div>
  </template>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { formatAbbrDate } from '~/utils/date'
import { setComma } from '~/utils/number'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})

const heldTokenNumber = computed(() => {
  return setComma(props.data.held_token_number)
})

const lockupStatus = computed(() => {
  return props.data.lockup_status ? capitalizeFirstLetterWithDelimiter(props.data.lockup_status, '_') : translate('content.disclosure.no_data')
})
</script>

<style scoped lang="scss">

</style>

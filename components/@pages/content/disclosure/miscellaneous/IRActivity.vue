<template>
  <!-- ir activity type -->
  <div class="item-title">
    1. {{ translate('content.disclosure.ir_activity_type') }}
  </div>
  <div
    class="item-content"
    v-if="data.activity_type === 'other'"
  >
    {{ translate('content.disclosure.other') }}: {{ data.activity_other }}
  </div>
  <div
    class="item-content"
    v-else
  >
    <span v-if="data.activity_type">{{
      translate(`content.disclosure.${data.activity_type}`)
    }}</span>
  </div>

  <!-- applicable date -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div v-if="startDate">
    <div class="item-content inline-box">
      {{ startDate }}
    </div>
  </div>
  <div v-if="endDate">
    <div class="inline-box ml-4">
      ~
    </div>
    <div class="item-content inline-box">
      {{ endDate }}
    </div>
  </div>

  <!-- events -->
  <div class="item-title">
    3. {{ translate('content.disclosure.events') }}
  </div>
  <!-- event_url -->
  <div
    class="item-content"
    v-if="data.has_online_event"
  >
    <span>{{ translate('content.disclosure.online') }}: </span>{{ data.event_url }}
  </div>
  <div
    class="item-content"
    v-if="data.has_offline_event"
  >
    <span>{{ translate('content.disclosure.offline') }}: </span>
    <div class="item-content depth fs12">
      <!-- location -->
      <div v-if="data.location">
        <span>{{ translate('content.disclosure.location') }}: </span>{{
          translate(`content.disclosure.country.${data.location}`)
        }}
      </div>
      <!-- address -->
      <div v-if="data.address">
        <span>{{ translate('common.address') }}: </span>{{ data.address }}
      </div>
    </div>
  </div>

  <!-- purpose -->
  <div class="item-title">
    4. {{ translate('common.purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
    v-if="data.purpose"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- details -->
  <div class="item-title ">
    5. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content auto-translation"
    v-html="data.details"
    v-if="data.details"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- sponsorships -->
  <div class="item-title">
    6. {{ translate('content.disclosure.sponsorships') }}
  </div>
  <div class="item-content">
    <span>{{ translate('common.name') }}: </span>{{ data.sponsorship_name }}
  </div>
  <div class="item-content">
    <span>{{ translate('content.disclosure.details') }}: </span>{{ data.sponsorship_details }}
  </div>

  <!-- other relevant information -->
  <div class="item-title">
    7. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content auto-translation"
    v-html="data.relevant_information"
    v-if="data.relevant_information"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  if (!props.data.start_date) {
    return ''
  }
  return formatAbbrDate(props.data.start_date)
})

const endDate = computed(() => {
  if (!props.data.end_date) {
    return ''
  }
  return formatAbbrDate(props.data.end_date)
})
</script>

<style lang="scss" scoped>
.inline-box {
  display: inline-block;
}

.date-container {
  display: grid;
  grid-template-columns: 12% 35% 35%;

  .date-label {
    display: flex;
    //@include setFont(12px, normal, $bk-82);
    @apply text-xs;
  }

  & > div {
    align-items: center !important;
  }
}
</style>

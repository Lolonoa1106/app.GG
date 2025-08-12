<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- title -->
  <div class="item-title">
    1. Title
  </div>
  <div
    class="item-content"
    v-html="data.title"
  />

  <!-- applicable dates -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate || endDate"
  >
    {{ startDate }}<span v-if="endDate"> ~ {{ endDate }}</span>
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- type -->
  <div class="item-title">
    3. {{ translate('common.type') }}
  </div>
  <div class="item-content">
    <span v-if="isOtherCategory">{{ translate('content.disclosure.other') }}: </span>{{
      processCategory
    }}
  </div>

  <!-- category -->
  <div class="item-title">
    4. {{ translate('content.disclosure.category') }}
  </div>
  <div class="item-content">
    {{
      data.target_industry
        ? translate(`content.disclosure.category.${data.target_industry}`)
        : ''
    }}
  </div>

  <!-- main participant -->
  <div class="item-title">
    5. {{ translate('content.disclosure.main_participant') }}
  </div>
  <div
    class="item-content"
    v-if="!mainParticipants.length"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <template v-else>
    <div
      v-for="(part, idx) in mainParticipants"
      :key="'part_' + idx"
      class="depth"
    >
      <div
        class="item-content"
        v-if="mainParticipants.length > 1"
      >
        Participant {{ idx + 1 }}
      </div>
      <div class="item-content">
        <strong>{{ translate('common.name') }}: </strong>{{ part.name }}
      </div>
      <div class="item-content">
        <strong>{{ translate('common.company_website') }}: </strong>{{ part.company_website }}
      </div>
      <div class="item-content">
        <strong>{{ translate('content.disclosure.sector') }}: </strong>{{ part.sector }}
      </div>
      <div class="item-content">
        <strong>{{ translate('content.disclosure.company_details') }}: </strong>
      </div>
      <div
        class="item-content depth"
        v-html="part.company_details"
      />
    </div>
  </template>

  <!-- list of others involved -->
  <div class="item-title">
    6. {{ translate('content.disclosure.involved_entity') }}
  </div>
  <div
    class="item-content"
    v-if="!data.involved_entities.length"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <template v-else>
    <div
      v-for="(entity, idx) in data.involved_entities"
      :key="'entity_' + idx"
    >
      <div
        v-if="data.involved_entities.length > 1"
        class="item-content c-grey-navy fw500"
      >
        Entity {{ idx + 1 }}
      </div>
      <div class="item-content">
        <strong>{{ translate('common.name') }}: </strong>{{ entity.name || '-' }}
      </div>
      <div class="item-content">
        <strong>{{ translate('common.company_website') }}: </strong>{{ entity.company_website || '-' }}
      </div>
    </div>
  </template>

  <!-- details -->
  <div class="item-title">
    7. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { capitalizeFirstLetterWithDelimiter } from '~/utils/string'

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

const isOtherCategory = computed(() => {
  return props.data.progress_category === 'other'
})

const processCategory = computed(() => {
  return capitalizeFirstLetterWithDelimiter(isOtherCategory.value ? props.data.progress_category_other : props.data.progress_category, '_')
})

const mainParticipants = computed(() => {
  return props.data.main_participants.map(participant => {
    return {
      ...participant,
      sector: participant.sector ? capitalizeFirstLetterWithDelimiter(participant.sector, '_') : '-',
    }
  })
})
</script>

<style scoped lang="scss">

</style>

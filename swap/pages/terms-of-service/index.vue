<script setup lang="ts">
import { useMeta } from '~/composables/useMeta'
import { TERM_LIST } from '~/constants/terms.constants'
import Common from '~/layouts/common.vue'

useMeta({ title: 'Terms of Service' })
</script>

<template>
  <Common>
    <div class="top-container">
      <span class="text-2xl font-bold">Terms of Service</span>
      <span class="text-sm text-default">Last updated: January 20, 2025</span>
    </div>
    <ul class="flex flex-col justify-center gap-y-8 px-4 py-8 leading-normal text-default">
      <li
        v-for="term in TERM_LIST"
        :key="term.title"
      >
        <h2 class="title">
          {{ term.title }}
        </h2>
        <ul>
          <li
            v-for="section in term.sections"
            :key="section.title"
          >
            <h3 class="sub-title mt-8">
              {{ section.title }}
            </h3>
            <template v-if="section.type === 'span'">
              <p class="description mt-2">
                {{ section.subItems[0].title }}
              </p>
            </template>
            <template v-else-if="section.type === 'ul'">
              <ul class="description mt-2">
                <li
                  v-for="term in section.subItems"
                  :key="term.title"
                  class="ml-5 list-inside list-disc indent-[-1.25rem]"
                >
                  {{ term.title }}
                  <template v-if="term.contents?.length > 0">
                    <ul class="description ml-4 mt-1">
                      <li
                        v-for="content in term.contents"
                        :key="content"
                        class="list-inside list-disc"
                      >
                        {{ content }}
                      </li>
                    </ul>
                  </template>
                </li>
              </ul>
            </template>
            <template v-else-if="section.type === 'ol'">
              <ol class="description mt-2">
                <li
                  v-for="term in section.subItems"
                  :key="term.title"
                  class="ml-5 list-inside list-decimal indent-[-1.25rem]"
                >
                  {{ term.title }}
                  <template v-if="term.contents?.length > 0">
                    <ul class="description">
                      <li
                        v-for="content in term.contents"
                        :key="content"
                        class="ml-4 list-inside list-disc"
                      >
                        {{ content }}
                      </li>
                    </ul>
                  </template>
                </li>
              </ol>
            </template>
          </li>
        </ul>
      </li>
    </ul>
  </Common>
</template>

<style scoped lang="scss">
.top-container {
  @apply rounded-primary p-8 bg-gradient-to-l from-default/[16%] to-primary/40 flex flex-col gap-y-4;
}

.title {
  @apply text-2xl font-bold leading-normal;
}

.sub-title {
  @apply font-bold leading-normal text-base;
}

.description {
  @apply text-default text-sm leading-normal;
}
</style>
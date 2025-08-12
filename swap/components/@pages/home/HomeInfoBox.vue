<template>
  <NuxtLink
    :to="props.linkTo"
    class="card-default shadow-card group flex min-w-[296px] flex-col gap-4 rounded-primary bg-white p-8 transition-transform hover:-translate-y-2 hover:shadow-lg"
    :target="props.newTab ? '_blank' : '_self'"
  >
    <EpIcon
      :size="64"
      :name="props.icon"
      color="text-primary"
    />
    <p class="text-default">
      {{ props.description }}
    </p>
    <p class="flex items-center justify-between text-xl font-bold">
      {{ props.linkTitle }}
      <EpIcon
        name="east"
        class="text-primary/0 group-hover:text-primary transition-[all_0.3s_ease]"
        :size="20"
      />
    </p>
  </NuxtLink>
</template>
<script setup lang="ts">
import EpIcon from '~/components/icon/EpIcon.vue'

export type IProps = {
  icon: string;
  description: string;
  linkTitle: string;
  linkTo: string;
  newTab?: boolean;
};
const props = defineProps<IProps>()
</script>

<style scoped lang="scss">
:deep(.svg) {
  fill: $primary-color !important;
}
.shadow-card:hover {
  box-shadow: 0 1rem 2rem rgba(177, 77, 255, 0.2);
}
</style>
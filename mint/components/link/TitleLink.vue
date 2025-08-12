<template>
  <NuxtLink
    class="group flex w-fit items-center gap-2"
    :class="{ 'justify-between': props.isBetween }"
    :to="to"
    :target="props.newTab ? '_blank' : '_self'"
  >
    <p
      class="font-bold"
      :class="props.labelSize ?? 'text-2xl'"
    >
      {{ label }}
    </p>
    <EpIcon
      class="rounded-primary p-2 text-primary transition-all duration-300 ease-[ease] group-hover:bg-primary/10"
      :name="props.useArrow ? 'east' : 'chevron_right'"
      :size="props.iconSize ?? 20"
    />
  </NuxtLink>
</template>
<script setup lang="ts">
import EpIcon from '~/components/icon/EpIcon.vue'

export type IProps = {
  to: string;
  label: string;
  newTab?: boolean;
  isBetween?: boolean;
  useArrow?: boolean;
  labelSize?: string;
  iconSize?: string;
};
const props = defineProps<IProps>()
</script>
<style scoped lang="scss"></style>
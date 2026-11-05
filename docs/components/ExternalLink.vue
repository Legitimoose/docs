<script setup lang="ts">
import { useData } from "vitepress";
const { theme: { value: config } } = useData();


const props = defineProps<{
  name: keyof typeof config.lgtm.links
  label?: string
}>()

const url = config.lgtm.links[props.name]

</script>

<template>
  <a :href="url" target="_blank" rel="noopener">
    {{ label ?? name }}
  </a>
</template>
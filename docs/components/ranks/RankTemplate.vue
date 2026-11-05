<script setup lang="ts">
  import { useData } from "vitepress";

  const { theme: { value: config } } = useData();
  const props = defineProps<{
    gradient_start: string
    gradient_end: string
  }>();
</script>

<template>
  <a class="lgtm-rank" :href=config.lgtm.links.store_ranks><slot /></a>
</template>

<style scoped>
  a {
    font-family: 'MinecraftDefault', 'Poppins';
    background-image: linear-gradient(to right, v-bind(gradient_start), v-bind(gradient_end));
    color: transparent;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;

    text-decoration: none;

    image-rendering: pixelated;
    -webkit-font-smoothing: none;

    margin: 0;
    line-height: normal;

    &:hover {
      text-decoration: underline;
    }
  }

  :global(:not(h1, h2, h3, h4) > a.lgtm-rank) {
    font-size: 1.35rem;
  }
</style>
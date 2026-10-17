<script setup lang="ts">
  const props = defineProps<{
    gradient_start: string
    gradient_end: string
  }>();
</script>

<template>
  <a class="lgtm-rank" href="https://store.legitimoose.com/category/ranks"><slot /></a>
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

    &:hover {
      text-decoration: underline;
    }
  }
</style>
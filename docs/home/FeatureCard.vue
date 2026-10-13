<script setup lang="ts">
  const props = defineProps<{
    img: string
    alt: string
  }>();
</script>

<template>
  <div class="feature-card">
    <img :src="img" :alt="alt" class="feature-img" />
    <div class="feature-text">
      <slot />
    </div>
  </div>
</template>

<style scoped>
  .feature-card {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 3rem;

    &.align-left { flex-direction: row-reverse; }
    &.align-right { flex-direction: row; }

    > * {
      flex: 1;
      min-width: 0;
    }

    .feature-img {
      height: auto;
      aspect-ratio: 16/9;
      object-fit: cover;

      border-radius: 16px;
    }
  }
</style>
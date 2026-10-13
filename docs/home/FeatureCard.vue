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

    @media (min-width: 48rem) {
      &.align-left { flex-direction: row-reverse; }
      &.align-right { flex-direction: row; }
    }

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

    .feature-text {
      display: flex;
      flex-direction: column;
      padding-left: 2rem;

      :slotted(*) {
        max-width: 500px;
      }

      :slotted(h2) {
        margin-top: 0;
        margin-bottom: 1rem;
        padding-top: 0;
        border: none;
        
        color: var(--lgtm-c-text-light);
        font-size: 2.5rem;
        font-weight: 700;

        letter-spacing: normal;
      }

      :slotted(p) {
        margin: 0;
        font-size: 1.125rem;
      }
    }

    @media (max-width: 48rem) {
      flex-direction: column;
      gap: 1rem;
      
      .feature-text {
        padding-left: 0;

        :slotted(*) {
          max-width: 100%;
        }

        :slotted(h2) {
          font-size: 2rem;
        }
      }
    }
  }
</style>
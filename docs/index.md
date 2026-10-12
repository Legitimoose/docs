---
# https://vitepress.dev/reference/default-theme-home-page
layout: page
title: "legitimoose.com"

sidebar: false
---

<script setup>
  import HeroSection from './home/HeroSection.vue'
</script>

<!-- note: dont forget mobile responsiveness - @trplnr -->

<div class="vp-doc main-container">
  <HeroSection />
</div>

<style scoped>
  .main-container {
    display: grid;
    place-items: center;
    margin-top: 2rem;
    gap: 1rem;

    color: var(--lgtm-c-text);
    
    @media (max-width: 48rem) {
      padding-inline: 1rem;
    }
  }
</style>
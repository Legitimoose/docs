---
# https://vitepress.dev/reference/default-theme-home-page
layout: page
title: "legitimoose.com"

sidebar: false
---

<script setup>
  import HeroSection from './home/HeroSection.vue'
  import FeatureSection from './home/FeatureSection.vue'

  // note: dont forget mobile responsiveness - @trplnr
</script>

<div class="vp-doc main-container">
<HeroSection />
<FeatureSection />
</div>

<style scoped>
  .main-container {
    display: grid;
    place-items: center;
    gap: 2rem;
    margin-inline: auto;

    max-width: 1200px;
    margin-top: 2rem;
    padding-inline: 2rem;

    color: var(--lgtm-c-text);
    
    @media (max-width: 48rem) {
      padding-inline: 1rem;
    }
  }
</style>
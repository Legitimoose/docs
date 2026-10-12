---
# https://vitepress.dev/reference/default-theme-home-page
layout: page
title: "legitimoose.com"

sidebar: false
---

<!-- note: dont forget mobile responsiveness - @trplnr -->

<div class="vp-doc main-container">
  <div class="hero-container">
    <p role="heading" class="hero-title" >LEGITIMOOSE.COM</p>
    <p class="hero-subtitle">
      A Minecraft server for building and sharing minigames, with a browser-based code editor.
    </p>
  </div>
</div>

<style scoped>
  .main-container {
    display: grid;
    place-items: center;
    margin-top: 2rem;
    gap: 1rem;
    
    @media (max-width: 48rem) {
      padding-inline: 1rem;
    }
  }

  .hero-container {
    display: grid;
    place-items: center;
    p { text-align: center; }
  }

  .hero-title {
    font-size: clamp(20px, 8dvw, 110px);
    margin-bottom: 0.75rem;
    line-height: 1.2;
    background-image: url("/assets/images/sky.png");
    color: transparent;
    background-size: cover;
    background-position: top;
    background-repeat: no-repeat;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-transform: uppercase;
    font-weight: 900;
  }

  .hero-subtitle {
    font-size: 1.25rem;
    color: var(--lgtm-c-text);
    margin-top: 0;
    margin-bottom: 2.5rem;
    font-weight: 500;
    line-height: normal;

    @media (max-width: 48rem) {
      font-size: 1.125rem;
    }
  }

  p.center {
    text-align: center;
  }
</style>
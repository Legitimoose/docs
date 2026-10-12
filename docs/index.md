---
# https://vitepress.dev/reference/default-theme-home-page
layout: page
title: "legitimoose.com"

sidebar: false
---

<script setup>
  import { ref } from 'vue';
  const player_count = ref(0);
  const version = ref("<version>");
</script>

<!-- note: dont forget mobile responsiveness - @trplnr -->

<div class="vp-doc main-container">
  <div class="hero-container">
    <p role="heading" class="hero-title" >LEGITIMOOSE.COM</p>
    <p class="hero-subtitle">
      A Minecraft server for building and sharing minigames, with a browser-based code editor.
    </p>
    <div class="server-status-container">
      <div class="widget-container">
        <div class="widget player-count-widget">
          <!-- fa-users icon -->
          <p class="player-count">{{ player_count }} Players</p>
        </div>
        <div class="widget server-ip-widget">
          <p class="ip-text">IP:</p>
          <p class="server-ip-text">legitimoose.com</p>
          <!-- fa-copy icon -->
        </div>
      </div>
      <p class="server-version">Minecraft Java Edition ({{version}})</p>
    </div>
  </div>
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

  .hero-container {
    display: grid;
    place-items: center;
    p { text-align: center; }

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

    .server-status-container {
      display: flex;
      flex-direction: column;
      width: 50%;

      > .widget-container {
        display: flex;
        flex-direction: row;
        gap: 10px;
      }

      > .server-version {
        font-size: 0.9rem;
        font-weight: 500;
        line-height: normal;
      }

      .player-count-widget {
        color: var(--lgtm-c-primary-light);
      }

      .server-ip-widget {
        background-color: var(--lgtm-c-primary);
        color: var(--lgtm-c-text-light);

        p.ip-text { opacity: 0.8; }
        p.server-ip-text { font-size: 1rem; font-weight: 700; }
      }
    }
  }

  .widget {
    display: flex;
    flex-direction: row;
    flex: 1;

    justify-content: center;
    align-items: center;
    gap: 10px;

    height: 48px;
    border-radius: 8px;

    background-color: var(--vp-c-bg-alt);

    p {
      line-height: normal;
      margin: 0;

      font-size: 0.9em;
      font-weight: 700;
    }
  }
</style>
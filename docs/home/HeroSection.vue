<script setup>
  import Widget from '../components/Widget.vue'
  
  import { ref } from 'vue';
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
  import { faUsers, faCheck } from '@fortawesome/free-solid-svg-icons'
  import { faCopy } from '@fortawesome/free-regular-svg-icons'

  // idk where u guys are pulling these values from - @trplnr
  const player_count = ref(0);
  const version = ref("<version>");
  const server_ip = ref("legitimoose.com");

  const serverIpWidget = {
    isCopyIcon: ref(true),
    timeoutId: null,
    handleClick: async () => {
      await navigator.clipboard.writeText(server_ip.value)

      clearTimeout(serverIpWidget.timeoutId);
      serverIpWidget.isCopyIcon.value = false;
      serverIpWidget.timeoutId = setTimeout(() =>  { serverIpWidget.isCopyIcon.value = true }, 2000)
    }
  }
</script>

<template>
  <div class="hero-container">
    <p role="heading" class="hero-title" >{{ server_ip }}</p>
    <p class="hero-subtitle">
      A Minecraft server for building and sharing minigames, with a browser-based code editor.
    </p>
    <div class="server-status-container">
      <div class="widget-container">
        <Widget class="player-count-widget">
          <FontAwesomeIcon :icon="faUsers"/>
          <p class="player-count">{{ player_count }} Players</p>
        </Widget>
        <Widget class="is-button server-ip-widget" @click="serverIpWidget.handleClick">
          <p class="ip-text">IP:</p>
          <p class="server-ip-text">{{ server_ip }}</p>
          <FontAwesomeIcon :icon="serverIpWidget.isCopyIcon.value ? faCopy : faCheck"/>
        </Widget>
      </div>
      <p class="server-version">Minecraft Java Edition ({{version}})</p>
    </div>
  </div>
</template>

<style scoped>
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
        --widget-bg: var(--lgtm-c-primary);
        --widget-bg-hover: var(--lgtm-c-primary-light);
        color: var(--lgtm-c-text-light);

        p.ip-text { opacity: 0.8; }
        p.server-ip-text { font-size: 1rem; font-weight: 700; }
      }
    }
  }
</style>
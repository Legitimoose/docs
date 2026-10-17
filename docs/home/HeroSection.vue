<script setup>
  import Widget from '#components/Widget.vue'
  import ServerIpWidget from './ServerIpWidget.vue'
  
  import { onMounted, ref } from 'vue';
  import { useData } from 'vitepress';
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
  import { faUsers } from '@fortawesome/free-solid-svg-icons'

  const { theme: { value: config } } = useData();

  const player_count = ref('?');

  onMounted(async () => {
    try {
      const res = await fetch(`https://api.mcsrvstat.us/3/${config.lgtm.server_ip}`);
      const serverData = await res.json();

      if (!res.ok || !serverData.players) return ;

      player_count.value = serverData.players.online;
    } catch {}
  })
</script>

<template>
  <div class="hero-container">
    <p role="heading" class="hero-title" >{{ config.lgtm.server_ip }}</p>
    <p class="hero-subtitle">
      A Minecraft server for building and sharing minigames, with a browser-based code editor.
    </p>
    <div class="server-status-container">
      <Widget class="player-count-widget">
        <FontAwesomeIcon :icon="faUsers"/>
        <p class="player-count">{{ player_count }} Players</p>
      </Widget>
      <ServerIpWidget />
    </div>
    <p class="server-version">Minecraft Java Edition ({{ config.lgtm.minecraft_version }})</p>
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
      flex-direction: row;
      width: 50%;
      gap: 10px;

      @media (max-width: 48rem) { 
        flex-direction: column;
        width: 100%;
      }

      .player-count-widget {
        color: var(--lgtm-c-primary-light);
      }
    }

    .server-version {
      font-size: 0.9rem;
      font-weight: 500;
      line-height: normal;
    }
  }
</style>
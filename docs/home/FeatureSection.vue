<script setup>
import FeatureCard from './FeatureCard.vue'

import lobbyImage from './images/lobby.jpg'
import worldBrowserImage from './images/world_browser.jpg'
import codeEditorImage from './images/code_editor.avif'
</script>

<template>
  <div class="feature-section">
    <FeatureCard class="align-right" :img="lobbyImage" alt="Legitimoose Lobby">
      <h2>Games Built by Players</h2>
      <p>Every world is made entirely with datapacks. Even the lobby is player-built and constantly evolving.</p>
    </FeatureCard>
    <FeatureCard class="align-left" :img="worldBrowserImage" alt="World Browser">
      <h2>Join the Community</h2>
      <p>Browse player-created worlds and play with friends. Working in the same environment with other devs makes it easier to learn, debug, and collaborate.</p>
    </FeatureCard>
    <FeatureCard class="align-right" :img="codeEditorImage" alt="Code Editor">
      <h2>Code in Your Browser</h2>
      <p>Use our fully-featured code editor right in your browser. Create datapacks and bring your ideas to life with zero setup.</p>
    </FeatureCard>
  </div>
</template>

<style scoped>
  .feature-section {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
</style>
<script setup>
  import FeatureCard from './FeatureCard.vue'
</script>

<template>
  <div class="feature-section">
    <FeatureCard class="align-right" img="https://cdn.tebex.io/store/1360632/templates/245953/assets/cddd77b1adcf4a5e7dfae71d0925d3248cfbae35.jpg?updated=2188c1a5bed589866e68e9afe3c1748cca49bf5c67ce3e0e15424a34c2d15ebb" alt="Legitimoose Lobby">
      <h2>Games Built by Players</h2>
      <p>Every world is made entirely with datapacks. Even the lobby is player-built and constantly evolving.</p>
    </FeatureCard>
    <FeatureCard class="align-left" img="https://cdn.tebex.io/store/1360632/templates/245953/assets/0c8a4ea5e404a35cf1feb0a7cc7366c4f0c0f277.jpg?updated=2188c1a5bed589866e68e9afe3c1748cca49bf5c67ce3e0e15424a34c2d15ebb" alt="World Browser">
      <h2>Join the Community</h2>
      <p>Browse player-created worlds and play with friends. Working in the same environment with other devs makes it easier to learn, debug, and collaborate.</p>
    </FeatureCard>
    <FeatureCard class="align-right" img="https://cdn.tebex.io/store/1360632/templates/245953/assets/a3bc7b055d2c74cf7cd46c40cc775520f866baa9.jpg?updated=1f6030716cabb5186e6fe33b5442e76a844d8bf2b723a2d3b1262419c6e7ea0a" alt="Code Editor">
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
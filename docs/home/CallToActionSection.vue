<script setup>
  import ServerIpWidget from "./ServerIpWidget.vue";
</script>

<template>
  <div>
    <h2>Ready to Join?</h2>
    <p>Click to copy the IP, then add us to your Minecraft server list.</p>
    <div class="widget-container">
      <ServerIpWidget />
    </div>
  </div>
</template>

<style scoped>
  div {
    text-align: center;
  }

  h2 {
    margin-top: 0;
    margin-bottom: 0.75rem;
    padding-top: 0;
    border: none;
    
    color: var(--lgtm-c-text-light);
    font-size: 2.5rem;
    font-weight: 700;

    letter-spacing: normal;

    @media (max-width: 48rem) { font-size: 1.75rem; }
  }

  p {
    font-size: 1.125rem;
    margin: 0;
    margin-bottom: 2rem;
  }

  .widget-container {
    padding-inline: 1.25rem;
  }

  :deep(.server-ip-widget), :deep(.server-ip-widget p) {
    font-size: 1.5rem !important;
  }
</style>
<script setup lang="ts">
  import Widget from "#components/Widget.vue";
  import { ref } from 'vue';
  import { useData } from 'vitepress';
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
  import { faCheck } from '@fortawesome/free-solid-svg-icons'
  import { faCopy } from '@fortawesome/free-regular-svg-icons'
  
  const { theme: { value: config } } = useData();

  const serverIpWidget = {
    isCopyIcon: ref(true),
    timeoutId: undefined as undefined | NodeJS.Timeout,
    handleClick: async () => {
      await navigator.clipboard.writeText(config.lgtm.server_ip)

      clearTimeout(serverIpWidget.timeoutId);
      serverIpWidget.isCopyIcon.value = false;
      serverIpWidget.timeoutId = setTimeout(() =>  { serverIpWidget.isCopyIcon.value = true }, 2000)
    }
  }
</script>

<template>
  <Widget class="is-button server-ip-widget" @click="serverIpWidget.handleClick">
    <p class="ip-text">IP:</p>
    <p class="server-ip-text">{{ config.lgtm.server_ip }}</p>
    <FontAwesomeIcon :icon="serverIpWidget.isCopyIcon.value ? faCopy : faCheck"/>
  </Widget>
</template>

<style scoped>
  .server-ip-widget {
    --widget-bg: var(--lgtm-c-primary);
    --widget-bg-hover: var(--lgtm-c-primary-light);
    color: var(--lgtm-c-text-light);

    p.ip-text { opacity: 0.8; }
    p.server-ip-text { font-size: 1rem; font-weight: 700; }
  }
</style>
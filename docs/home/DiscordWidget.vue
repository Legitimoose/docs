<script setup lang="ts">
  import { onMounted, ref } from "vue";
  import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
  import { faDiscord } from "@fortawesome/free-brands-svg-icons";
  import { useData } from "vitepress";
  import Widget from "#components/Widget.vue";

  const { theme: { value: config } } = useData();

  const member_count = ref<string | number>("...");
  const INVITE_CODE = config.lgtm.links.discord.split("discord.gg/")[1];

  onMounted(async () => {
    try {
      const res = await fetch(`https://discord.com/api/v9/invites/${INVITE_CODE}?with_counts=true`);
      
      if (!res.ok) return

      const guildData = await res.json();
      member_count.value = guildData["approximate_member_count"] 
    } catch {}
  })
</script>

<template>
  <div class="widget-container">
    <img src="https://cdn.tebex.io/store/1360632/templates/245953/assets/21cab9ef868e4beabb6e959f47e88efa3ba4768e.png?updated=2b949cec7dc4fdac9e692fec684a9b42a65f2441ff8f4dce857dcff9eb553470" alt="Minecraft Styled Discord Wumpus">
    <div class="info-container">
      <p class="title">Join our Discord Community</p>
      <p class="member-count">{{ member_count }} Members</p>
    </div>
    <Widget class="discord-link-widget">
      <a :href="config.lgtm.links.discord">
        <p>Join us on Discord</p>
        <FontAwesomeIcon :icon="faDiscord" class="discord-icon" />
      </a>
    </Widget>
  </div>
</template>

<style scoped>
  .widget-container {
    --discord-bg-color: #e0e3ff;
    --discord-accent-color: #5865f2;

    display: flex;
    flex-direction: row;
    @media (max-width: 48rem) { flex-direction: column; }
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    gap: 0.75rem;

    background-color: var(--discord-bg-color);
    max-width: 500px;
    width: 100%;
    padding: 1rem;
    border-radius: 8px;

    img {
      flex: 0 0 auto;
      min-width: 0;
      margin: 0;

      max-width: 96px;
      height: auto;
    }

    .info-container, .discord-link-widget { flex: 1; }

    .info-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;

      p { margin: 0; }
      p.title {
        font-weight: 700;
        color: var(--lgtm-c-text-dark);
      }
      p.member-count {
        background-color: var(--discord-accent-color);
        max-width: max-content;
        /* padding-block: 0.2rem; */
        padding-inline: 0.5rem;
        border-radius: 8px;

        color: var(--lgtm-c-text-light);
        font-size: 0.875rem;
      }
    }

    .discord-link-widget {
      --widget-bg: var(--discord-accent-color);
      --widget-bg-hover: var(--discord-accent-color);

      @media (max-width: 48rem) { width: 100%; }

      padding-block: 0.8rem;

      a {
        position: relative;
        color: var(--lgtm-c-text-light);
        text-decoration: none;
        text-align: center;

        p {
          line-height: normal;
          transition: 0.3s;
        }

        .discord-icon {
          position: absolute;
          left: 50%;
          bottom: -70%;
          translate: -50%;
          opacity: 0;

          font-size: 1.5rem;

          transition: 0.3s;
        }

        &:hover {
          p {
            translate: 0 -100%;
            opacity: 0;
          }

          .discord-icon {
            bottom: 0;
            opacity: 1;
          }
        }
      }
    }
  }
</style>
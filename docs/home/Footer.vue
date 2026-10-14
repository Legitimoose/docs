<script setup>
  import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
  import { faYoutube, faDiscord } from "@fortawesome/free-brands-svg-icons";
  import { useData } from "vitepress";

  const { theme: { value: config } } = useData();
</script>

<template>
  <footer class="footer-container">
    <img src="https://dunb17ur4ymx4.cloudfront.net/webstore/logos/9b02b5a2b3db2512b54e7638a04015b8eed9fe70.webp" alt="Legitimoose Logo and Wordmark">
    <div class="info-container">
      <p class="title">Legitimoose Server Store</p>
      <p>We <i>love</i> working on this server, but hosting is <i>expensive</i>!</p>
      <p>Every rank and world slot purchase goes directly to keeping the server online and continuing development!</p>
    </div>
    <div class="bottom-container">
      <p class="disclaimer">Not an official Minecraft product. Not approved by or associated with Mojang.</p>
      <div class="links-container">
        <a :href="config.lgtm.links.youtube">
          <FontAwesomeIcon :icon="faYoutube" class="icon" />
        </a>
        <a :href="config.lgtm.links.discord">
          <FontAwesomeIcon :icon="faDiscord" class="icon" />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
  .footer-container {
    display: grid;
    grid-template-rows: 4fr 1fr;
    grid-template-columns: 1fr 1fr;
    @media (max-width: 48rem) {
      grid-template-rows: auto;
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    background-color: var(--lgtm-c-primary-light);
    border-radius: 8px;

    img {
      width: 100%;
      height: auto;
      padding-inline: 3rem;
      align-self: center;

      @media (max-width: 48rem) {
        padding-top: 1rem;
      }
    }

    .info-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 0.3rem;

      @media (max-width: 48rem) {
        padding-inline: 2rem;
      }

      p.title {
        font-size: 1.125rem;
        font-weight: 700;
        color: var(--lgtm-c-primary-dark);
      }

      p {
        margin: 0;

        font-size: 0.875rem;
        color: var(--lgtm-c-text-dark);
        line-height: normal;

        max-width: 90%
      }
    }

    .bottom-container {
      display: flex;
      justify-content: space-between;
      align-items: center;

      @media (max-width: 48rem) {
        flex-direction: column;
        gap: 0.5rem;
      }

      grid-column: 1 / -1;
      text-align: center;

      background-color: var(--lgtm-c-primary);
      border-radius: 0px 0px 8px 8px;
      padding-block: 0.5rem;
      padding-inline: 1rem;

      .disclaimer {
        margin: 0;

        font-weight: 700;
        font-size: 0.75rem;
        text-transform: uppercase;
        color: var(--lgtm-c-primary-dark);
      }

      .links-container {
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;

        font-size: 1.25rem;

        a:active {
          color: var(--lgtm-c-text-light);
        }
        
        a { color: var(--lgtm-c-primary-dark); }
      }
    }
  }
</style>
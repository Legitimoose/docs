---
layout: page

sidebar: false
footer: true

pageClass: legitihome

linkPreviewOverrides:
  override_tags: true

head:
  - ['meta', { property: "og:title", content: "Legitimoose.com" }]
  - ['meta', { property: "og:description", content: "A Minecraft server for building and sharing minigames, with a browser-based code editor." }]
  - ['meta', { property: "og:image", content: "https://docs.legitimoose.com/assets/favicon.png" }]
  - ['meta', { property: "og:url", content: "https://docs.legitimoose.com" }]
  - ['meta', { property: "og:type", content: "article" }]
  - ['meta', { property: "theme-color", content: "#ebe30d" }]
  - ['meta', { property: "twitter:card", content: "summary_large_image" }]
  - ['link', { rel: "discord:component-embed", type: "application/json", href: "https://discord-link-previews.docs-27u.pages.dev/home/discord_embed.generated.json" }]
---

<script setup>
  import HeroSection from './home/HeroSection.vue'
  import FeatureSection from './home/FeatureSection.vue'
  import CallToActionSection from './home/CallToActionSection.vue'
  import DiscordWidget from './home/DiscordWidget.vue'
  import Footer from './home/Footer.vue'

  /*
    Note to editors:
      Just add a <div> if you just want to add some text to this page.
      Otherwise, create a Vue component in `./home/`.

      Please don't format / nest the code since markdown will mess
      with it. Thanks.

    - @trplnr
  */
</script>

<div class="vp-doc main-container">
<HeroSection />
<FeatureSection />
<CallToActionSection />

<div style="padding-inline: 10%">

The Legitimoose server is a Minecraft server where anyone can **make and share minigames made with datapacks!**

You can log in, create a personal world, and use a fully configured code editor from your browser. You can also browse other people's worlds and see what the community is making!

</div>

<DiscordWidget />

<Footer />

</div>

<style scoped>
  .main-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
    margin-inline: auto;

    box-sizing: border-box;
    max-width: 1200px;
    margin-top: 3rem;
    padding-inline: 2rem;

    color: var(--lgtm-c-text);
    
    @media (max-width: 48rem) {
      padding-inline: 1rem;
    }
  }
</style>

<style>
  /* left aligned hamburger */
  .legitihome .VPNav {
    .VPNavBar {
      @media (max-width: 48rem) {
        .content-body { justify-content: flex-start; }
      }

      .VPNavBarHamburger .container {
        .top { transform: translateX(0); }
        .middle { transform: translateX(-0.5rem); }
        .bottom { transform: translateX(-0.25rem); }
      }

      .VPNavBarHamburger:hover .container {
        .top { transform: translateX(-0.25rem); }
        .middle { transform: translateX(0); }
        .bottom { transform: translateX(-0.5rem); }
      }

      .VPNavBarHamburger.active:hover .container span { transform: translateX(0); }

      .wrapper .container {
        width: 100%;
      }
    }
  }
</style>
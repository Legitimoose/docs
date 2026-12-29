//noinspection ALL
import { defineConfig, HeadConfig } from 'vitepress'
import { parseHTML } from 'linkedom'
import { LegitimooseThemeConfig } from './theme/index.js'
import mcfunctionTmLanguage from './theme/mcfunction.tmLanguage.json' with { type: "json" };
import NavBar from './navbar.js'
import Sidebar from './sidebar.js'

/*
  References:
    https://vitepress.dev/reference/site-config
    https://vitepress.dev/reference/default-theme-config
*/

export default defineConfig<LegitimooseThemeConfig>({
  title: "Legitimoose.com",
  description: "A Minecraft server for building and sharing minigames, with a browser-based code editor.",
  appearance: "force-dark",

  srcExclude: ["**/README.md"],

  sitemap: {
    hostname: "https://docs.legitimoose.com"
  },

  themeConfig: {
    lgtm: {
      server_ip: "legitimoose.com",
      minecraft_version: "26.3",
      links: {
        discord: "https://discord.gg/n7z4sVG",
        youtube: "https://youtube.com/@legitimoose",
        store_ranks: "https://store.legitimoose.com/category/ranks",
        minimessage: "https://docs.papermc.io/adventure/minimessage/format/",
      }
    },

    siteTitle: "Legitimoose.com",
    nav: NavBar, // see ./navbar.ts
    sidebar: Sidebar, // see ./sidebar.ts

    outline: {
      level: 'deep'
    },

    search: { 
      provider: "local",
      options: { detailedView: true }
    },

    editLink: { 
      pattern: "https://github.com/Legitimoose/docs/edit/main/docs/:path",
      text: "Edit this page on GitHub"
    },

    socialLinks: [{ icon: "github", link: "https://github.com/Legitimoose/docs" }],

    footer: { copyright: "© 2026 Legitimoose Server. All Rights Reserved." }
  },

  head: [
    ['link', { rel: 'icon', href: '/assets/favicon.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap' }]
  ],

  markdown: {
    languages: [
      // @ts-ignore
      {
        ...mcfunctionTmLanguage,
        name: 'mcfunction',
        aliases: ['bolt']
      }
    ]
  },

  cleanUrls: true,
  // ignoreDeadLinks: [
  //   "/TODO"
  // ],

  transformHead({ assets, content, page, pageData, siteConfig }) {
    const tags: HeadConfig[] = []

    // Preload fonts
    const mcDefaultFont = assets.find(file => /MinecraftDefault(-[\w]+)?\.ttf/.test(file))
    if (mcDefaultFont) {
      tags.push(['link', { rel: 'preload', href: mcDefaultFont, as: 'font', type: 'font/ttf', crossorigin: '' }])
    }
    
    // Build discord link preview script tag
    // Build open graph tags for fallback and other sites
    const path = page.slice(0, -(".md".length))

    // Don't build discord previews and og tags for home page
    if (path == "index") {
      return tags
    }

    const pageUrl = new URL(path, siteConfig.sitemap?.hostname).href
    const { document } = parseHTML(content)
    const title = pageData.title
    const isCodeTitle = document.querySelector(".VPContent h1 > code") !== null
    const firstParagraph = document.querySelector(".VPContent p")?.textContent
    const firstImage: HTMLImageElement | null = document.querySelector(".VPContent img")

    // accent color picked randomly from legitimoose logo colors lol - @trplnr
    const ACCENT_COLORS = [0x29779b, 0x6cbd2b, 0x82501b, 0xebe30d]
    const pickedAccentColor = ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)]

    const sectionComponent = {
      type: 9,
      components: [] as Record<string, any>[],
      accessory: {
        type: 11,
        media: { url: new URL("assets/favicon.png", siteConfig.sitemap?.hostname).href },
        description: "Legitimoose Logo",
        size: 3
      }
    }

    const renderedTitle = isCodeTitle ? `\`${title}\`` : title
    sectionComponent.components.push({ type: 10, content: `# [${renderedTitle}](${pageUrl})` })

    if (firstParagraph) {
      // discord embed
      if (path == "404") {
        sectionComponent.components.push({ type: 10, content: "This page doesn't exist." })
      } else {
        sectionComponent.components.push({ type: 10, content: firstParagraph })
      }

      // og
      tags.push(['meta', { property: "og:description", content: firstParagraph }])
    }

    if (firstImage !== null) {
      const imgUrl = new URL(firstImage.src, siteConfig.sitemap?.hostname).href;
      const altText = firstImage.alt ? "Page thumbnail" : firstImage.alt

      // discord embed
      sectionComponent.accessory.media.url = imgUrl
      sectionComponent.accessory.description = altText
      sectionComponent.accessory.size = 0

      // og
      tags.push(['meta', { property: "og:image", content: imgUrl }])
    }

    const discordPayload = {
      component: {
        type: 17,
        accent_color: pickedAccentColor,
        components: [sectionComponent, {
          type: 14
        }, {
          type: 9,
          components: [{
            type: 10, content: `-# Legitimoose.com Documentation`
          }],
          accessory: {
            type: 2,
            style: 5,
            label: "Visit page",
            url: pageUrl
          }
        }] as Record<string, any>[]
      }
    }

    tags.push(
      [
        'script',
        { id: "discord:component-embed", type: "application/json" },
        JSON.stringify(discordPayload)
      ],
      ['meta', { property: "og:title", content: title }],
      ['meta', { property: "og:url", content: pageUrl }],
      ['meta', { property: "og:type", content: "article" }],
      ['meta', { property: "theme-color", content: `#${pickedAccentColor.toString(16)}` }],
      ['meta', { property: "twitter:card", content: "summary_large_image" }],
    )

    return tags
  }
})

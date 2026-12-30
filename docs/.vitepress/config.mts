//noinspection ALL
import { defineConfig, HeadConfig } from 'vitepress'
import { parseHTML } from 'linkedom'
import { ButtonBuilder, ContainerBuilder, SectionBuilder, SeparatorBuilder, TextDisplayBuilder, ThumbnailBuilder } from '@discordjs/builders'
import { ButtonStyle, ThumbnailSize } from 'discord-api-types/v10'
import { LegitimooseThemeConfig, LinkPreviewFrontmatterOverrides } from './theme/index.js'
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
    const overrides: LinkPreviewFrontmatterOverrides = pageData.frontmatter?.linkPreviewOverrides ?? {}
    // Stop building tags if the page overrides it.
    if (overrides.override_tags) {
      return tags
    }

    const { document } = parseHTML(content)
    const path = page.slice(0, -(".md".length))
    const pageUrl = new URL(path, siteConfig.sitemap?.hostname).href

    const title = overrides.title || pageData.title
    const isCodeTitle = overrides.title === undefined && document.querySelector(".VPContent h1 > code") !== null

    const firstParagraph = overrides.description ?? document.querySelector(".VPContent p")?.textContent

    const firstImage: HTMLImageElement | null = document.querySelector(".VPContent img")
    const thumbnailURL = 
      overrides.thumbnail?.url ||
      firstImage?.src ||
      "assets/favicon.png"
      
    const thumbnailAlt = 
      overrides.thumbnail?.alt ||
      (firstImage && (firstImage.alt || "Page thumbnail")) ||
      "Legitimoose Logo"

    const thumbnailSize = overrides.thumbnail || firstImage ? ThumbnailSize.LargeResponsive : ThumbnailSize.Medium

    // accent color picked randomly from legitimoose logo colors lol - @trplnr
    const ACCENT_COLORS = [0x29779b, 0x6cbd2b, 0x82501b, 0xebe30d]
    const pickedAccentColor = ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)]

    // Main embed
    const containerComponent = new ContainerBuilder()
      .setAccentColor(pickedAccentColor)

    const FOOTER_COMPONENT = new SectionBuilder()
      .addTextDisplayComponents(new TextDisplayBuilder({ content: "-# Legitimoose.com Documentation" }))
      .setButtonAccessory(
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel('Visit page')
          .setURL(pageUrl)
      )

    const pageContentsComponent = new SectionBuilder()
      .setThumbnailAccessory(
        new ThumbnailBuilder()
          .setURL(new URL(thumbnailURL, siteConfig.sitemap?.hostname).href)
          .setDescription(thumbnailAlt)
          .setSize(thumbnailSize)
      )

    const renderedTitle = isCodeTitle ? `\`${title}\`` : title
    pageContentsComponent.addTextDisplayComponents(new TextDisplayBuilder({ 
      content: `# [${renderedTitle}](${pageUrl})` 
    }))

    if (firstParagraph) {
      if (path == "404") {
        pageContentsComponent.addTextDisplayComponents(new TextDisplayBuilder({ 
          content: `This page doesn't exist.` 
        }))
        tags.push(['meta', { property: "og:description", content: "This page doesn't exist." }])
        return
      }

      pageContentsComponent.addTextDisplayComponents(new TextDisplayBuilder({ 
        content: firstParagraph
      }))
      tags.push(['meta', { property: "og:description", content: firstParagraph }])
    }

    containerComponent.addSectionComponents(pageContentsComponent)
    containerComponent.addSeparatorComponents(new SeparatorBuilder())
    containerComponent.addSectionComponents(FOOTER_COMPONENT)

    tags.push(
      [
        'script',
        { id: "discord:component-embed", type: "application/json" },
        JSON.stringify({
          component: containerComponent.toJSON()
        })
      ],
      ['meta', { property: "og:title", content: title }],
      ['meta', { property: "og:url", content: pageUrl }],
      ['meta', { property: "og:type", content: "article" }],
      ['meta', { property: "og:image", content: thumbnailURL }],
      ['meta', { property: "theme-color", content: `#${pickedAccentColor.toString(16)}` }],
      ['meta', { property: "twitter:card", content: "summary_large_image" }],
    )

    return tags
  }
})
import { defineConfig } from 'vitepress'
import { LegitimooseThemeConfig } from './theme/index.js'

/*
  References:
    https://vitepress.dev/reference/site-config
    https://vitepress.dev/reference/default-theme-config
*/

export default defineConfig<LegitimooseThemeConfig>({
  title: "Legitimoose Server",
  description: "A Minecraft server for building and sharing minigames, with a browser-based code editor.",
  appearance: "force-dark",

  srcExclude: ["**/README.md"],

  themeConfig: {
    lgtm: {
      server_ip: "legitimoose.com",
      minecraft_version: "26.3",
      links: {
        discord: "https://discord.gg/n7z4sVG",
        youtube: "https://youtube.com/@legitimoose"
      }
    },

    siteTitle: "legitimoose.com",
    nav: [
      { text: 'Home', link: '/' },
      { text: 'FAQ', link: '/faq' },
      { text: 'Commands', link: '/docs/commands' },
      { text: 'Rules', link: '/rules' },
    ],
    sidebar: [
      {
        text: 'Documentation',
        items: [{ text: 'Commands', link: '/docs/commands' }]
      }, 
      {
        text: 'Meta',
        items: [
          { text: 'Frequently Asked Questions', link: '/faq' },
          { text: 'Rules', link: '/rules' },
        ]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Legitimoose/docs' }],

    search: { 
      provider: "local",
      options: {
        detailedView: true
      }
    },

    footer: { copyright: "© 2026 Legitimoose Server. All Rights Reserved." }
  },
  head: [
    ['link', { rel: 'icon', href: '/assets/favicon.png' }]
  ],
  transformHead({ assets }) {
    const poppinsFont = assets.find(file => /Poppins(-[\w]+)?\.ttf/.test(file))
    if (poppinsFont) {
      return [['link', {
          rel: 'preload',
          href: poppinsFont,
          as: 'font',
          type: 'font/ttf',
          crossorigin: ''
        }
      ]]
    }
  }
})

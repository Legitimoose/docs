import { defineConfig } from 'vitepress'
import { LegitimooseThemeConfig } from './theme'

// https://vitepress.dev/reference/site-config
export default defineConfig<LegitimooseThemeConfig>({
  title: "legitimoose.com",
  description: "A Legit VitePress Site",
  appearance: "force-dark",

  srcExclude: ["**/README.md"],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config

    lgtm: {
      server_ip: "legitimoose.com",
      minecraft_version: "26.3",
      links: {
        discord: "https://discord.gg/n7z4sVG",
        youtube: "https://youtube.com/@legitimoose"
      }
    },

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
    footer: { copyright: "© 2025 Legitimoose Server. All Rights Reserved." }
  },
  transformHead({ assets }) {
    const poppinsFont = assets.find(file => /Poppins(-[\w]+)?\.ttf/.test(file))
    if (poppinsFont) {
      return [
        [
          'link',
          {
            rel: 'preload',
            href: poppinsFont,
            as: 'font',
            type: 'font/ttf',
            crossorigin: ''
          }
        ]
      ]
    }
  }
})

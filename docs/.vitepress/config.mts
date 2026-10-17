import { defineConfig } from 'vitepress'
//noinspection ALL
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
      { text: 'Ranks', link: 'https://store.legitimoose.com/category/ranks', target: "_self" },
      { text: 'World Slots', link: 'https://store.legitimoose.com/category/2545298', target: "_self" },
      { text: 'FAQ', link: '/faq' },
      { text: 'Rules', link: '/rules' },
      { text: 'Docs', link: '/docs/about', activeMatch: '/docs/.*' },
    ],
    sidebar: [
      { text: 'Rules', link: '/rules' },
      { text: 'Frequently Asked Questions', link: '/faq' },
      { text: 'About this documentation', link: '/docs/about' },
      {
        text: 'Navigating the server',
        items: [

        ]
      },
      {
        text: 'Managing your world',
        items: [

        ]
      },
      {
        text: 'Making your world',
        items: [

        ]
      },

    ],

    search: { 
      provider: "local",
      options: {
        detailedView: true
      }
    },

    footer: { copyright: "© 2026 Legitimoose Server. All Rights Reserved." }
  },
  head: [
    ['link', { rel: 'icon', href: '/assets/favicon.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap' }]
  ],
  cleanUrls: true,
  ignoreDeadLinks: [
      "/docs/TODO"
  ],
})

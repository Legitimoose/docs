import { defineConfig } from 'vitepress'
//noinspection ALL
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

  transformHead({ assets }) {
    const mcDefaultFont = assets.find(file => /MinecraftDefault(-[\w]+)?\.ttf/.test(file))
    if (mcDefaultFont) {
      return [
        [
          'link',
          {
            rel: 'preload',
            href: mcDefaultFont,
            as: 'font',
            type: 'font/ttf',
            crossorigin: ''
          }
        ]
      ]
    }
  }
})

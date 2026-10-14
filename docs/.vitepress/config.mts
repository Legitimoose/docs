import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "legitimoose.com",
  description: "A Legit VitePress Site",
  appearance: "force-dark",

  srcExclude: ["**/README.md"],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config

    nav: [
      { text: 'Home', link: '/' },
      { text: 'FAQ', link: '/faq' },
      { text: 'Commands', link: '/docs/commands' },
      { text: 'Rules', link: '/rules' },
    ],

    sidebar: [
      {
        text: 'Documentation',
        items: [
          { text: 'Commands', link: '/docs/commands' },
        ]
      },
      {
        text: 'Meta',
        items: [
          { text: 'Frequently Asked Questions', link: '/faq' },
          { text: 'Rules', link: '/rules' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Legitimoose/docs' }
    ],

    footer: {
      copyright: "© 2025 Legitimoose Server. All Rights Reserved."
    }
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

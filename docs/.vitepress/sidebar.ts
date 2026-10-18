import { DefaultTheme } from "vitepress";

export const Sidebar: DefaultTheme.Sidebar = [
  { text: 'Rules', link: '/rules' },
  { text: 'Frequently Asked Questions', link: '/faq' },
  { text: 'About this documentation', link: '/docs/about' },
  {
    text: 'Navigating the server',
    base: '/docs/',
    link: 'navigating_the_server/',
    items: [
      { text: '/lobby', link: '/commands/lobby' },
    ]
  },
  {
    text: 'Managing your world',
    base: '/docs/',
    link: 'managing_your_world/',
    items: [

    ]
  },
  {
    text: 'Making your world',
    base: '/docs/',
    link: 'making_your_world/',
    items: [
      {
        text: "Datapack Features",
        items: [

          { text: '/playerlist', link: '/commands/playerlist' },
          { text: '/inventory <AM />', link: '/commands/inventory' },
        ]
      },

    ]
  },
]

export default Sidebar
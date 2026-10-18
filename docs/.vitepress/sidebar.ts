import { DefaultTheme } from "vitepress";

export const Sidebar: DefaultTheme.Sidebar = [
  { text: 'Rules', link: '/rules' },
  { text: 'Frequently Asked Questions', link: '/faq' },
  { text: 'About this documentation', link: '/about' },
  {
    text: 'Navigating the server',
    link: '/navigating_the_server',
    items: [
      { text: '/lobby', link: '/commands/lobby' },
    ]
  },
  {
    text: 'Managing your world',
    link: '/managing_your_world',
    items: [

    ]
  },
  {
    text: 'Making your world',
    link: '/making_your_world',
    items: [
      {
        text: "Datapack Features",
        items: [

          { text: '/inventory', link: '/commands/inventory' },
          { text: '/playerlist', link: '/commands/playerlist' },
        ]
      },

    ]
  },
]

export default Sidebar
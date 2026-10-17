import { DefaultTheme } from "vitepress";

export const Sidebar: DefaultTheme.Sidebar = [
  { text: 'Rules', link: '/rules' },
  { text: 'Frequently Asked Questions', link: '/faq' },
  { text: 'About this documentation', link: '/docs/about' },
  {
    text: 'Navigating the server',
    link: '/docs/navigating_the_server/',
    items: [
    ]
  },
  {
    text: 'Managing your world',
    link: '/docs/managing_your_world/',
    items: [

    ]
  },
  {
    text: 'Making your world',
    link: '/docs/making_your_world/',
    items: [

    ]
  },
  {
    text: 'Commands',
    base: '/docs/commands/',
    items: [
      { text: '/playerlist', link: 'playerlist' }
    ]
  },
]

export default Sidebar
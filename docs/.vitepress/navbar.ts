import { DefaultTheme } from "vitepress";

export const NavBar: DefaultTheme.NavItem[] = [
  { text: 'Home', link: '/' },
  { text: 'Ranks', link: 'https://store.legitimoose.com/category/ranks', target: "_self" },
  { text: 'World Slots', link: 'https://store.legitimoose.com/category/2545298', target: "_self" },
  { text: 'FAQ', link: '/faq' },
  { text: 'Rules', link: '/rules' },
  { text: 'Docs', link: '/about', activeMatch: '^(?!/$|/rules|/faq)' },
]

export default NavBar
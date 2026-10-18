import { DefaultTheme } from "vitepress";

export const Sidebar: DefaultTheme.Sidebar = {
  '/': [
    { text: 'Rules', link: '/rules' },
    { text: 'Frequently Asked Questions', link: '/faq' },
    { text: 'Changelogs', link: '/TODO' },
    { text: 'About this documentation', link: '/about' },
    {
      text: 'Navigating the server',
      link: '/navigating_the_server',
      items: [
          //TODO: This needs some work/reordering
        { text: '/lobby', link: '/commands/lobby' },
        { text: 'Quick play', link: '/TODO' },
        { text: 'World Browser', link: '/TODO' },
        { text: '/listall', link: '/TODO' },
        { text: '/world', link: '/TODO' }, //idk about that
        { text: '/worldinfo', link: '/TODO' }, //idk about that
        { text: '/visit', link: '/TODO' },
        { text: '/find', link: '/TODO' },
        { text: '/shout', link: '/TODO' },
        { text: 'Chat Minimessage', link: '/TODO' },
        { text: 'Reporting', link: '/TODO' },
        { text: '/vote', link: '/TODO' },
      ]
    },
    {
      // This section will become a lot more relevant in the future
      text: 'Managing your world',
      link: '/managing_your_world',
      items: [
        { text: 'Creating a world', link: '/TODO' },
        { text: 'World Settings', link: '/TODO' }, // includes /whitelist
        { text: 'Backups', link: '/TODO' },
        { text: 'World Ranks', link: '/TODO' },
        { text: 'Stopping your instance', link: '/TODO' },
      ]
    },
    {
      text: 'Making your world',
      link: '/making_your_world',
      items: [
        { text: 'Datapack Access', collapsed: false, items: [
            { text: 'Web VSCode', link: '/TODO' },
            { text: 'Local Sync (SFTP)', link: '/TODO' },
        ]},

        { text: 'Building Tools', collapsed: false, items: [
            { text: 'Axiom', link: '/TODO' },
            { text: 'World Edit', link: '/TODO' },
        ]},

        { text: '/resourcepack', link: '/TODO' },
        {
          text: "Datapack Features",
          collapsed: false,
          items: [

            { text: 'Extended Vanilla Behavior', link: '/TODO' },
            { text: '/http', link: '/TODO' },
            { text: '/inventory', link: '/commands/inventory' },
            { text: '/playerlist', link: '/commands/playerlist' },
            { text: '/visibility', link: '/TODO' },
          ]
        },

      ]
    },
  ],
  '/commands/': [
    {
      text: 'Commands',
      base: '/commands/',
      items: [
        {
          text: 'Server Navigation',
          items: [
            { text: '/lobby', link: '/lobby' },
            { text: '/menu', link: '/menu' },
            { text: '/play', link: '/play' },
            { text: '/browse', link: '/browse' },
            { text: '/create', link: '/create' },
            { text: '/world', link: '/world' },
            { text: '/visit', link: '/visit' },
            { text: '/find', link: '/find' },
            { text: '/cancel', link: '/cancel' },
          ]
        },
        {
          text: 'Datapack Features',
          items: [
            { text: '/inventory', link: '/inventory' },
            { text: '/http', link: '/http' },
            { text: '/visibility', link: '/visibility' },
          ]
        },
        {
          text: 'World Management',
          items: [
            { text: '/edit', link: '/edit' },
            { text: '/playerlist', link: '/playerlist' },
            { text: '/stopinstance', link: '/stopinstance' },
            { text: '/restartinstance', link: '/restartinstance' },
          ]
        }
      ]
    }
  ]
}

export default Sidebar
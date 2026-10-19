import { DefaultTheme } from "vitepress";

export const Sidebar: DefaultTheme.Sidebar = {
  '/': [
    { text: 'Rules', link: '/rules' },
    { text: 'Frequently Asked Questions', link: '/faq' },
    { text: 'Changelogs', link: '/TODO' },
    { text: 'About this documentation', link: '/about' },
    {
      text: 'Navigating the server',
      base: '/navigating_the_server/',
      link: '/',
      items: [
          //TODO: This needs some work/reordering
        { text: 'World Navigation', link: '/world_navigation' },
        { text: 'Quick Play', link: '/quick_play' },
        { text: 'World Browser', link: '/world_browser' },
        { text: 'Communication', link: '/communication' },
        { text: 'Voting', link: '/voting' },
        { text: 'Reporting', link: '/reporting' },
      ]
    },
    {
      // This section will become a lot more relevant in the future
      text: 'Managing your world',
      link: '/managing_your_world',
      base: '/managing_your_world/',
      items: [
        { text: 'Creating a world', link: '/..TODO' },
        { text: 'World Settings', link: '/world_settings' }, // includes /whitelist
        { text: 'Backups', link: '../TODO' },
        { text: 'World Ranks', link: '../TODO' },
        { text: 'Stopping your instance', link: '../TODO' },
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

            { text: 'Automatic tags', link: '/TODO' },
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
          text: 'General & Navigation',
          collapsed: false,
          items: [
            { text: '/lobby', link: '/lobby' },
            { text: '/nav', link: '/nav' },
            { text: '/play', link: '/play' },
            { text: '/browse', link: '/browse' },
            { text: '/create', link: '/create' },
            { text: '/world', link: '/world' },
            { text: '/visit', link: '/visit' },
            { text: '/find', link: '/find' },
            { text: '/cancel', link: '/cancel' },
            { text: '/vote', link: '/vote' },
            { text: '/tips', link: '/tips' },
          ]
        },
        {
          text: 'Datapack Features',
          collapsed: false,
          items: [
            { text: '/http', link: '/http' },
            { text: '/inventory', link: '/inventory' },
            { text: '/playerlist', link: '/playerlist' },
            { text: '/visibility', link: '/visibility' },
          ]
        },
        {
          text: 'World Management',
          collapsed: false,
          items: [
            { text: '/edit', link: '/edit' },
            { text: '/worldsettings', link: '/worldsettings' },
            { text: '/whitelist', link: '/whitelist' },
            { text: '/stopinstance', link: '/stopinstance' },
            { text: '/restartinstance', link: '/restartinstance' },
            { text: '/admin', link: '../TODO' },
            { text: '/dev', link: '../TODO' },
            { text: '/coowner', link: '../TODO' },
            { text: '/editor', link: '../TODO' },
            { text: '/worldinfo', link: '../TODO' },
            {
              text: 'World Moderation',
              collapsed: false,
              items: [
                { text: '/kickplayer', link: '../TODO' },
                { text: '/banplayer', link: '../TODO' }
              ]
            }
          ]
        },
        {
          text: 'Jam Related',
          collapsed: false,
          items: [
            { text: '/jam', link: '../TODO' },
            { text: '/upgradeworld', link: '../TODO' }
          ]
        },
        {
          text: 'Other',
          collapsed: false,
          items: [
            { text: '/shout', link: '../TODO' },
            { text: '/toggleshouts', link: '../TODO' },
            { text: '/toggleminimallobby', link: '../TODO' },
            { text: '/report', link: '../TODO' },
            { text: '/fly', link: '../TODO' },
            { text: '/changelog', link: '../TODO' },
            { text: '/discord', link: '../TODO' },
            { text: '/store', link: '../TODO' },
            { text: '/rules', link: '../TODO' },
            { text: '/help', link: '../TODO' },
          ]
        }
      ]
    }
  ]
}

export default Sidebar
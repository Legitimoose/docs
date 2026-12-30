import { DefaultTheme } from "vitepress";

export const Sidebar = {
  '/': [
    { text: 'Rules', link: '/rules' },
    { text: 'Frequently Asked Questions', link: '/faq' },
    // { text: 'Changelogs', link: '/TODO' }, //Could be done after initial public release
    { text: 'About this documentation', link: '/about' },
    {
      text: 'Navigating the server',
      base: '/navigation/',
      collapsed: false,
      items: [
        {
          text: 'World Navigation',
          link: '/world_navigation',
          items: [
            { text: 'Quick Play', link: '/quick_play' },
            { text: 'World Browser', link: '/world_browser' },
          ]
        },
        { text: 'Lobby', link: '/lobby' },
        { text: 'Communication', link: '/communication' },
        { text: 'Voting', link: '/voting' },
        { text: 'Reporting', link: '/reporting' },
      ]
    },
    {
      // This section will become a lot more relevant in the future
      text: 'Managing your world',
      base: '/management/',
      collapsed: false,
      items: [
        { text: 'Creating a World', link: '/create_world' },
        { text: 'World Settings', link: '/world_settings' }, // includes /whitelist
        { text: 'Safemode and Backups', link: '/backups' },
        { text: 'Roles and Permissions', link: '/roles_and_permissions' },
        { text: 'World Moderation', link: '/world_moderation' },
      ]
    },
    {
      text: 'Making your world',
      collapsed: false,
      items: [
        { text: 'Datapack Access', collapsed: false, items: [
            { text: 'Web VSCode', link: '/development/web-editor' },
            { text: 'Local Sync (SFTP)', link: '/development/sftp' },
        ]},

        { text: 'Building Tools', link: '/development/building', collapsed: false, items: [
            { text: 'Axiom', link: '/development/building#axiom' },
            { text: 'WorldEdit', link: '/development/building#worldedit' },
        ]},

        { text: '/resourcepack', link: '/commands/resourcepack' },
        {
          text: "Datapack Features",
          collapsed: false,
          items: [
            { text: 'Automatic Tags', link: '/development/automatic_tags' },
            { text: 'Extended Vanilla Behavior', link: '/development/extended_vanilla_behavior' },
            { text: '/http', link: '/commands/http' },
            { text: '/inventory', link: '/commands/inventory' },
            { text: '/playerlist', link: '/commands/playerlist' },
            { text: '/visibility', link: '/commands/visibility' },
            { text: '/stopinstance', link: '/commands/stopinstance' },
            { text: '/edit', link: '/commands/edit' },
          ]
        },
      ]
    },
    


    {
      text: 'Commands',
      base: '/commands/',
      collapsed: true,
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
            { text: '/favorites', link: '/favorites' },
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
            { text: '/resourcepack', link: '/resourcepack' },
            { text: '/sftp', link: '/sftp' },
            { text: '/whitelist', link: '/whitelist' },
            { text: '/stopinstance', link: '/stopinstance' },
            { text: '/restartinstance', link: '/restartinstance' },
            { text: '/safemode', link: '/safemode' },
            { text: '/admin', link: '/admin' },
            { text: '/dev', link: '/dev' },
            { text: '/coowner', link: '/coowner' },
            { text: '/code', link: '/code' },
            { text: '/worldinfo', link: '/worldinfo' },
            { text: '/tps', link: '/tps' },
            { text: '/ram', link: '/ram' },
            {
              text: 'World Moderation',
              collapsed: false,
              items: [
                { text: '/kickplayer', link: '/kickplayer' },
                { text: '/banplayer', link: '/banplayer' }
              ]
            }
          ]
        },
        {
          text: 'Jam Related',
          collapsed: false,
          items: [
            { text: '/jam', link: '/jam' },
            { text: '/rate', link: '/rate' },
            { text: '/upgradeworld', link: '/upgradeworld' }
          ]
        },
        {
          text: 'Communication',
          collapsed: false,
          items: [
            { text: '/shout', link: '/shout' },
            { text: '/toggleshouts', link: '/toggleshouts' },
            { text: '/message', link: '/message' },
            { text: '/reply', link: '/reply' },
            { text: '/block', link: '/block' },
            { text: '/unblock', link: '/unblock' },
          ]
        },
        {
          text: 'Other',
          collapsed: false,
          items: [
            { text: '/messagesettings', link: '/messagesettings' },
            { text: '/toggleminimallobby', link: '/toggleminimallobby' },
            { text: '/reportbug', link: '/reportbug' },
            { text: '/reportplayer', link: '/reportplayer' },
            { text: '/reportworld', link: '/reportworld' },
            { text: '/fly', link: '/fly' },
            { text: '/spawn', link: '/spawn' },
            { text: '/changelog', link: '/changelog' },
            { text: '/discord', link: '/discord' },
            { text: '/store', link: '/store' },
            { text: '/rules', link: '/rules' },
          ]
        }
      ]
    }
  ],
  '/contributing/': [{
    text: 'Contributing',
    base: '/contributing/',
    link: '/',
    items: [
      { text: 'General Editing',   link: '/general_editing' },
      { text: 'Custom Components',   link: '/custom_components' },
      { text: 'Link Previews',   link: '/link_previews' },
      { 
        text: 'Command Pages', 
        link: '/command_pages/',
        items: [{ text: 'Command Page Template', link: '/command_pages/template' }]
      }
    ]
  }]
} satisfies DefaultTheme.Sidebar

export default Sidebar
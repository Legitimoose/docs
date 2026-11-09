# Web VSCode Editor

Every world comes with a web-based VSCode editor that can be used to edit your datapack files directly from your browser. It also includes a few extensions geared towards Datapack editing.

![VSCode editor](/home/images/code_editor.jpg)

## Accessing the editor

When a world is running, you can use [`/code`](/commands/code.md) to open the web-based VSCode editor.

Code editor access requires dev or higher. See [Roles and Permissions](/managing_your_world/roles_and_permissions.md).

:::tip
Whilst the default URL points to the default datapack's folder, you can also access the world's datapack**s** folder by removing the ending '/datapack' part of the url. This allows you to easily add additional datapacks without having to do some funny merging business.
:::

## Included Extensions

The web editor comes with all default vscode extensions, with the addition of:
- [Spyglass](https://marketplace.visualstudio.com/items?itemName=SPGoding.datapack-language-server), a Minecraft Datapack Language Server that provides syntax highlighting, autocompletion, and more for your datapack files. It already comes pre-configured with autocompletion of the custom Legitimoose.com commands.
- [syntax-mcfunction](https://marketplace.visualstudio.com/items?itemName=MinecraftCommands.syntax-mcfunction), a Minecraft function syntax highlighter that provides syntax highlighting for `.mcfunction` files.
- [Datapack Icons](https://marketplace.visualstudio.com/items?itemName=SuperAnt.mc-dp-icons), a Minecraft Datapack icon pack that provides icons for your datapack files. Already configured to be used by default.

We also highly recommend you use the built-in [git](https://code.visualstudio.com/docs/sourcecontrol/overview) extension, which allows you to add version control to your projects.

## Current Limitations

- The code editor only gives access to the world's `datapacks/` directory. You therefore cannot access other files, like region files, or data storage files through the editor.
- Collaboration on the same file can sometimes be a little bit frustrating. When working with multiple devs, we recommend you to work on different files. You can also use version control (git) to work on your own machines.
- You cannot install your own extensions, even if approved on the vscode marketplace.
- You cannot/are not allowed to run code remotely with the editor. You can only edit files, and then run them in-game.
- Depending on the world owner's rank, there may be limitations on the total disk size of the datapack. <ExternalLink name="store_ranks" label="See more"/>
- The code editor is only available when the world is running. If the world is stopped, you will not be able to connect to the editor.

Depending on your usecase, you may find some of those limitations to be a little less annoying with our [SFTP system](/development/sftp.md). (Although that system also comes with its own set of limitations)

Please know that we are actively thinking and working on possible solutions for these limitations, and we will update this page when we have more information.

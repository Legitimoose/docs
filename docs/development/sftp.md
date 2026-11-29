# SFTP

Every running world comes with its own SFTP server, for free! This allows users to use their own third-party tools to access the datapack files, instead of manually having to go through VSCode.

:::tip
This can be incredibly useful if you want to, for example:
- Edit your project locally (using an SFTP sync extension in your editor).
- Deploying datapack artifacts made by pre-processors (Like [Beet](https://github.com/mcbeet/beet), [Sandstone](https://sandstone.dev/), etc.)
- Using other editors, like [Scythe](https://scythe-editor.com/)!
- Mounting the SFTP server as a network drive, and using your own tools to edit the files. (Highly depends on the OS. [FUSE](https://www.kernel.org/doc/html/next/filesystems/fuse.html), [rclone](https://rclone.org/sftp/), etc.)
:::

:::warning
Beware of the [limitations](#current-limitations)!
:::

## Accessing Your SFTP Server

Accessing your SFTP server (password) requires dev or higher. See [Roles and Permissions](/management/roles_and_permissions.md).

You can access your SFTP server using [`/sftp`](/commands/sftp.md). From there, you can get a quick little SFTP "json" file, which can be used with [the recommended VSCode SFTP sync extension](#recommended-setup), which has the credentials pre-entered.

:::info
You can also use the username and password infos from [`/sftp`](/commands/sftp.md) with your own tool.

- Host: <Copyable>sftp.legitimoose.com</Copyable>
- Port: <Copyable>8022</Copyable>
- Username: `<world-uuid-without-dashes>` (Doesn't change upon world restarts; Can be obtained with [`/sftp`](/commands/sftp.md))
- Password: `<password>` (Changes every time the world is restarted; Can be obtained with [`/sftp`](/commands/sftp.md))
:::

Once connected, you will have access to the following filesystem:
```bash
root/
├─── support/ # A directory containing some support files
│    ├─── spyglass.json # A template Spyglass configuration file that links to the commands.json
│    └─── commands.json # The custom command's definitions, to be used with Spyglass
└─── datapacks/ # A directory containing the world's datapacks
     ├─── datapack/... # The default datapack
     └─── <other datapack(s)>/... # Any other datapack(s) you may have added to the world
```

> *Note: If your client supports it, the default path points to `/datapacks/datapack`*.


## Recommended Setup

This setup should allow you to access your datapack using your **local** VSCode editor.

:::warning
This setup comes with some pretty heavy limitations, described [here](#current-limitations).
::: 


### 1. Install VS Code
This guide assumes you have VS Code installed and set up for datapack development already. If you don't, now is the time to do that!

Download [VSCode](https://code.visualstudio.com/) and install the [Datapack Helper Plus](https://marketplace.visualstudio.com/items?itemName=SPGoding.datapack-language-server) (Spyglass) extension.

### 2. SFTP Extension
VS Code's native support for SFTP is not great, so for this guide we'll be using [WireFerry](https://marketplace.visualstudio.com/items?itemName=EvgeniiShapovalov.wireferry). 
*(This page will be updated once we have tried other extensions. For now, pick the one you think is best, then we can start configuring it).*

### 3. Putting It All Together
1. In VS Code, create an empty directory to download the datapack folder to.
   
2. Under the `.vscode` directory of your project, create a file called `wireferry.json`. This will contain your SFTP settings.

3. In Minecraft, run [`/sftp`](/commands/sftp.md). Click the first link in chat to copy sftp.json, and paste it into your file.
   
4. Save and close the sftp.json file.
   
5. `Ctrl+Shift+P` on Windows/Linux or `Cmd+Shift+P` on Mac open command palette.
   Type `WireFerry` and you'll now see a number of other commands. You can also access many of the commands from the project's file explorer context menus.
   
6. A good one to start with is `WireFerry: Download Project`. This will download the directory shown in the `remotePath` setting in `wireferry.json` to your open directory.

You can now edit your files, and after each save it will sync with the remote copy!
Remember, you can get the password with [`/sftp`](/commands/sftp.md) or [`/code`](/commands/code.md)! It will change each time the world starts.

## Current Limitations

- **SFTP DOES NOT WORK WELL FOR LIVE COLLABORATION.** Whilst it is a great, universal protocol, SFTP was not meant to support collaboration. Once a project is downloaded, remote changes will not be reflected in your local copy. **THIS COULD LEAD TO DATA LOSS!** This means that if you are working with other devs, you **will** have to coordinate who is working on what file, and when. We recommend only having one person at a time using the SFTP sync, and have other client connect using collaboration extensions, like [Live Share](https://learn.microsoft.com/en-us/visualstudio/liveshare/use/share-project-join-session-visual-studio-code), or, to use version control tools such as git/Github. 
- The SFTP server only gives access to the world's `datapacks/` directory. You therefore cannot access other files, like region files, or data storage files through it.
- Depending on the world owner's rank, there may be limitations on the total disk size of the datapack (<ExternalLink name="store_ranks" label="See more"/>).
- The SFTP server only runs when the world is running. If the world is stopped, you will not be able to connect to the SFTP server.


Depending on your usecase, you may find some of those limitations to be a little less annoying with our [Web VSCode Editor](/development/web-editor.md) (although that system also comes with its own set of limitations).

Please know that we are actively thinking and working on possible solutions for these limitations, and we will update this page when we have more information.

# Worlds

<script setup lang="ts">
import { useData } from "vitepress";
const { theme: { value: config } } = useData();
</script>

Ready to get on the dark side of ~~the force~~ Legitimoose.com? 

On Legitimoose.com, you can create your own world and start building really easily! On this page, you'll find a bunch of information related to worlds.

[[toc]]

## Creating a World

Creating a world is super simple.

On the "Your Worlds" page, which you can reach by using [`/create`](/commands/create.md), or with [`/visit <your-username>`](/commands/visit.md), you can click the "Create World" button to create a world. 
You will also automatically be queued to join this new world.

And that's it! From there, you can give other users permissions to your world (See [Roles and Permissions](/management/roles_and_permissions.md)), change the world name/description (See [World Settings](/management/world_settings.md)), access your world datapack (See [Web VSCode](/development/web-editor.md)), and much, much more! We're excited to see what you'll create next! 

::: info
- Worlds are **not** whitelisted by default ([See more](/management/world_settings.md)).
- Creating a world normally consumes 1 world slot ([See more](#world-slots)).
- Every world must follow the [server's rules](/rules.md) and the [Minecraft EULA](https://minecraft.net/eula).
:::

::: warning Limitations
Legitimoose.com worlds come with a few extra limitations than regular Vanilla servers. Most importantly:
- Worlds are only "online" when players are in it. They will automatically shut down after 30 seconds of inactivity.
- Only the overworld dimension gets saved upon restarts (but has a pretty generous size limit).
- All instances run the same version of the game (Managed by Legitimoose.com staff. Currently `Fabric {{config.lgtm.minecraft_version}}`).
- World spawn and difficulty do not save upon restarts (Save via data pack load instead).
- The Nether and End dimensions are disabled.
- The overworld's level generator is forced to the void preset.
- For now, there is no direct access to the `mods/`, `region/`, or `data/` folders. The server staff could help you manually export your world, if need be.

We believe that these limitations are quite fair, as they allow us to offer this service for free, and we are actively working on ways to improve the world experience. If you have any suggestions, please let us know!
:::

## Importing/Exporting World Data

Unfortunately, we do not currently support importing and exporting world data. If you have a world that you would like to import or export, please contact us and we will see what we can do.

> *(You can also test your luck with [Axiom](/development/building.md#axiom-fm-) or Litematica's .litematic to .nbt structure conversion, but again, feel free to ask the staff to see what we can do.)*

## Stopping/Restarting a World

As described above, worlds automatically stop 30s after the last player disconnects. But, this can be forced by using [`/stopinstance`](/commands/stopinstance.md) or [`/restartinstance`](/commands/restartinstance.md).

> If enabled (and available), you can also use those commands in datapacks to automatically stop/restart your worlds. This can be helpful for worlds that may want to reset their custom dimensions for gameplay reasons ([See more](/management/world_settings.md#fm2--stopedit-worlds-from-datapacks-gui)).

## Deleting a World

Since worlds consume world slots, you can delete worlds to get your world slots back. This can be done through the your world's menu, accessible in [`/world`](/commands/world.md).

This action is only possible by world owners ([See more](/management/roles_and_permissions.md)).

::: danger
**Deleting a world is permanent and cannot be undone!**
:::

## World Slots

World slots are what's required to create a world. Every player gets one for free, and more can be acquired over our <ExternalLink name="store_ranks" label="store"/>, either as a rank benefit or as a standalone purchase.


### Jam Worlds

When participating to a jam, you may participate and create a world for it **for free**. Furthermore, during the jam's development/judging periods, your world will have access to most premium features (<FM2 /> and above).

But, after the jam's development period ends, your world will become locked out from you. Therefore, if you wish to continue development on your world, you can use [`/upgradeworld`](/commands/upgradeworld.md) to unlock the world *after* the judging period. (This will consume a world slot. See the [command](/commands/upgradeworld.md) for more info.)

See our <ExternalLink name="discord" label="Discord Server"/> for information about upcoming jams.

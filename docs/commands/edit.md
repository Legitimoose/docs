---
title: /edit
---

<script setup>
  import AM from '#components/ranks/AM.vue';
  import FM2 from '#components/ranks/FM2.vue';
</script>


# `/edit`
<!-- #region main  -->
<!-- #region summary -->
Edits certain settings about the world.
<!-- #endregion summary -->

::: info
- Requires co-owner or higher to be ran (See [Roles and Permissions](/managing_your_world/roles_and_permissions.md)).
- This supports [MiniMessage formatting](https://docs.papermc.io/adventure/minimessage/format/) on the name and description (for <AM /> and above only).
- When enabled, this can be used inside datapacks/command blocks (for <FM2 /> and above only). See [World Settings](/managing_your_world/world_settings).
:::

## Syntax
```mcfunction
edit ..
  | (name|description) <value>
  | icon <item>
  | maxPlayers <maxPlayers>
  | saveScoreboardsAndPlayers <boolean>
  | version <latestVersion>
```

### Arguments
#### `name <value>`
- The name of the world.
- A [greedy phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string). Supports [MiniMessage Formatting](https://docs.papermc.io/adventure/minimessage/format/) (See above).
#### `description <value>`
- The description of the world.
- A [greedy phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string). Supports [MiniMessage Formatting](https://docs.papermc.io/adventure/minimessage/format/) (See above).
#### `icon <item>`
- The item icon of the world. Components are ignored. 
- An [item stack](https://minecraft.wiki/w/Argument_types#item_stack).
#### `maxPlayers <maxPlayers>`
- The player limit of this world.
- An [integer](https://minecraft.wiki/w/Argument_types#brigadier:integer). Must be a non-negative integer from 1 to 30.
#### `saveScoreboardsAndPlayers <boolean>`
- Whether this world saves scoreboards and player data.
- A [boolean](https://minecraft.wiki/w/Argument_types#brigadier:bool). 
#### `version <latestVersion>`
- The marked Minecraft version of this world. This sets whether the world is still marked as not up to date to the latest Minecraft version or not.
- Does not dictate the actual running Minecraft version of the world.
- A literal set as the latest Minecraft version of the server.
<!-- #endregion main  -->

## Examples

- Edit the name, description, icon, and max players of the world.
```mcfunction
edit name My cool world
edit description A two player experience.
edit icon minecraft:axolotl_bucket
edit maxPlayers 2
```

<!-- #region main  -->
<!-- #endregion main  -->
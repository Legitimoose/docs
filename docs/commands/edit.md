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
Edits certain configurations about the world.
<!-- #endregion summary -->

::: info
- This supports [MiniMessage formatting](https://docs.papermc.io/adventure/minimessage/format/) on the name and description (for <AM /> and above only).
- This can be used inside a datapack (for <FM2 /> and above only).
:::

## Syntax
```mcfunction
edit name <value>
edit description <value>
edit icon <item>
edit maxPlayers <maxPlayers>
edit saveScoreboardsAndPlayers <value>
edit version <latestVersion>
```
### Arguments
#### `name <value>`
- The name of the world.
- A [message](https://minecraft.wiki/w/Argument_types#message).
#### `description <value>` 
- The description of the world.
- A [message](https://minecraft.wiki/w/Argument_types#message).
#### `icon <item>` 
- The item icon of the world. Components are ignored. 
- An [item stack](https://minecraft.wiki/w/Argument_types#item_stack).
#### `maxPlayers <maxPlayers>` 
- The player limit of this world. Must be a non-negative integer from 1 to 30[^1].
- A [single player entity](https://minecraft.wiki/w/Argument_types#entity).
#### `version <latestVersion>`[^2]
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
[^1]: This limit can be overridden by admins.
[^2]: This argument is a literal `1.21.10` in the provided command tree by SFTP. However this always is the marked latest version of the server.
<!-- #endregion main  -->
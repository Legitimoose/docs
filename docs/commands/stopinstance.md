---
title: /stopinstance
---

<script setup>
  import FM2 from '#components/ranks/FM2.vue';
</script>


# `/stopinstance`
<!-- #region main  -->
<!-- #region summary -->
Stops a world instance owned or co-owned by a player.
<!-- #endregion summary -->

::: info
- Requires co-owner or higher to be ran (See [Roles and Permissions](/managing_your_world/roles_and_permissions.md)).
- When enabled, this can be used inside datapacks/command blocks (for <FM2 /> and above only). See [World Settings](/managing_your_world/world_settings).
:::

## Syntax
```mcfunction
stopinstance [<worldUUID>]
```
### Arguments
#### `[<worldUUID>]`
- The [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) of a world. Optional. Cannot be specified by datapacks/command blocks.
- If omitted, stops the current world the player is in, given that they own or co-own the world.
- A [UUID](https://minecraft.wiki/w/Argument_types#minecraft:uuid).
<!-- #endregion main  -->
---
title: /world
---

# `/world`
<!-- #region main -->
<!-- #region summary -->
Opens the menu of the world with the given UUID.
<!-- #endregion summary -->

![World Menu](./images/world.png)

> Depending on your access level on the world, additional options could be shown, such as [world settings](/management/world_settings.md ), [backup restoration](/management/backups.md) and [world deletion](/TODO) buttons. (See [World Ranks](/management/roles_and_permissions.md))

## Syntax
```mcfunction
world [<instanceUUID>]
```
### Arguments
#### `[<instanceUUID>]`
- A [UUID](https://minecraft.wiki/w/Argument_types#minecraft:uuid).
- Only optional when the player is already inside a world. When omitted, this will open the menu of the current world the player is in.
<!-- #endregion main -->
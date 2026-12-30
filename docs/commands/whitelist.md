---
title: /whitelist
---

# `/whitelist`
<!-- #region main -->
<!-- #region summary -->
Sets the whitelist configuration of the world.
<!-- #endregion summary -->
::: info
- Requires dev or higher to be ran (See [Roles and Permissions](/management/roles_and_permissions.md)).
- Toggling the whitelist can also be done in [World Settings](/management/world_settings.md#enforce-whitelist-gui-edit-and-whitelist ).
:::
## Syntax
```mcfunction
whitelist ..
  | help
  | list
  | on
  | off
  | (add|remove) <target>
```
### Arguments
#### `(add|remove) <target>`
- The player to add or remove from the whitelist.
- A [player](https://minecraft.wiki/w/Argument_types#minecraft:game_profile).

<!-- #endregion main -->
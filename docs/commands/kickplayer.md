---
title: /kickplayer
---

# `/kickplayer`
<!-- #region main -->
<!-- #region summary -->
Kicks one or more players from a world.
<!-- #endregion summary -->
::: info
- Requires admin or higher to be ran (See [Roles and Permissions](/managing_your_world/roles_and_permissions.md)).
- This supports [MiniMessage formatting](https://docs.papermc.io/adventure/minimessage/format/).
:::
## Syntax
```mcfunction
kickplayer <target> [<reason>]
```
### Arguments
#### `<target>`
- The player(s) to kick.
- A [player](https://minecraft.wiki/w/Argument_types#game_profile).
### `[<reason>]`
- The reason for the punishment.
- A [greedy phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string). Supports [MiniMessage Formatting](https://docs.papermc.io/adventure/minimessage/format/) (See above).
<!-- #endregion main -->
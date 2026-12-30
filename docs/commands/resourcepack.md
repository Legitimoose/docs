---
title: /resourcepack
---

# `/resourcepack` <AM />
<!-- #region main  -->
<!-- #region summary -->
Manages the resource pack of a world.
<!-- #endregion summary -->

This can be used to clear, set, or get the resource pack of a world.

::: warning
This only accepts file URLs from [MCPacks](https://mc-packs.net/) or [GitHub](https://github.com/).
:::

::: info
- Requires admin or higher to be ran (See [Roles and Permissions](/management/roles_and_permissions.md)).
- For <AM /> owned worlds and above only.
:::

### Aliases
- `/rp`

## Syntax
```mcfunction
resourcepack ..
  | (clear|get)
  | set <hash> <url>
```

### Arguments
#### `set <hash> <url>`
- Sets the resource pack of the world.
- `<hash>` - The SHA-1 hash of the resource pack file. A [quotable phrase string](https://minecraft.wiki/w/Argument_types#minecraft:quoted_string).
- `<url>` - The url of the resource pack file. A [greedy phrase string](https://minecraft.wiki/w/Argument_types#minecraft:greedy_string).
<!-- #endregion main -->
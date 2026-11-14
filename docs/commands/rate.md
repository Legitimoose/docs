---
title: /rate
---

# `/rate`
<!-- #region main  -->
<!-- #region summary -->
Rates a jam world.
<!-- #endregion summary -->

## Syntax
```mcfunction
rate [<worldUUID>]
```
### Arguments
#### `[<worldUUID>]`
- The [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) of the jam world to rate.
- Only optional when inside a world. When omitted, rates the current world the player is in.
- A [UUID](https://minecraft.wiki/w/Argument_types#minecraft:uuid).

## Behaviour
This command fails and shows an error message if: 
1. There is no active jam.
2. The current phase of the active jam is not the Judging phase.
<!-- #endregion main -->
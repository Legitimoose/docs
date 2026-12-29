---
title: /jam
---

# `/jam`
<!-- #region main -->
<!-- #region summary -->
Interacts with jam events.
<!-- #endregion summary -->
## Syntax
```mcfunction
jam ..
  | (browse|info) [<jamId>]
  | list
  | join
```
### Arguments
#### `browse [<jamId>]`
- Opens the jam world browser for the given jam ID.
- A [non-negative integer](https://minecraft.wiki/w/Argument_types#brigadier:integer). Optional.
- If omitted, opens the jam world browser for the latest jam.
#### `info [<jamId>]`
- Prints the jam info for the given jam ID to chat.
- A [non-negative integer](https://minecraft.wiki/w/Argument_types#brigadier:integer). Optional.
- If omitted, prints the jam info for the current running jam. However, if there are no jams running, it will log an unsuccessful message.
#### `list`
- Prints the jam info for all jams in chat.
#### `join`
- Allows joining/participating in the currently active jam. Only available if there is a jam currently running.
<!-- #endregion main -->
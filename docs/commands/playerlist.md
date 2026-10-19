---
title: /playerlist
---

<script setup>
  import FM from '#components/ranks/FM.vue';
</script>


# `/playerlist` <FM />
<!-- #region main  -->
<!-- #region summary -->
Sets the text of the playerlist header and/or footer per player. 
<!-- #endregion summary -->
::: info
- Requires admin or higher to be ran (See [Roles and Permissions](/managing_your_world/roles_and_permissions.md)).
- This supports [MiniMessage formatting](https://docs.papermc.io/adventure/minimessage/format/).
- This can be used inside datapacks/command blocks.
- For <FM /> owned worlds and above only.
- The outcome of this command does not save upon player disconnection.
:::

## Syntax
```mcfunction
playerlist <players> (header|footer) ..
  | set <value>
  | clear
```
### Arguments
#### `<players>` 
- The players who will see the updated playerlist text.
- A [multiple players selector](https://minecraft.wiki/w/Argument_types#entity).
#### `<value>` 
- The text to set.
- A [greedy phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string). Supports [MiniMessage Formatting](https://docs.papermc.io/adventure/minimessage/format/).
<!-- #endregion main  -->

## Examples

- Setting the header text of the playerlist to "Welcome to my world."
```mcfunction
playerlist @a header set Welcome to my world
```

- Do note that **this is a greedy string** meaning the text will also **include the quotation marks**.
```mcfunction
playerlist @a footer set "This will include the quotes!"
```

- Setting the header text with MiniMessage formatting.
```mcfunction
playerlist @a header set <aqua><b>Aqua bold text</b></aqua>
```

- Clearing the header text of the playerlist.
```mcfunction
playerlist @a header clear
```
---
title: /inventory
---

<script setup>
  import FM from '#components/ranks/FM.vue';
</script>


# `/inventory` <FM />
<!-- #region main  -->
<!-- #region summary -->
Makes a player open any inventory.
<!-- #endregion summary -->

This can be used to open block inventories, entity inventories, and a player's ender chest.

::: info
- This can be used inside a datapack.
- For <FM /> and above only.
:::

## Syntax
```mcfunction
inventory <targets> block <location> [<title>]
inventory <targets> entity <entity> [<title>]
inventory <targets> enderchest <targetPlayer> [<title>]
inventory <targets> close
```
### Arguments
#### `<targets>`
- The players who will be shown the inventory.
- An [entity selector](https://minecraft.wiki/w/Argument_types#entity).
#### `block <location>` 
- The position of the block whose inventory will be opened. 
- A [block position](https://minecraft.wiki/w/Argument_types#block_pos).
#### `entity <entity>` 
- The entity whose inventory will be opened. 
- A [single entity](https://minecraft.wiki/w/Argument_types#entity).
#### `enderchest <targetPlayer>` 
- The player whose ender chest will be opened. 
- A [single player entity](https://minecraft.wiki/w/Argument_types#entity).
#### `[<title>]` 
- The title shown in the inventory screen. Optional.
- A [message](https://minecraft.wiki/w/Argument_types#message). Optional.
<!-- #endregion main  -->

## Examples

- Making all players open the inventory of a Minecraft with Chest.
```mcfunction
inventory @a entity @e[type=minecraft:chest_minecart,limit=1]
```

- Setting the title of a chest when opening it.
```mcfunction
inventory @s block 0 0 0 Auction House
```

- Making a random player open another random player's ender chest.
```mcfunction
inventory @r enderchest @r
```

- Forcing a player to close their current opened inventory.
```mcfunction
inventory @p close
```
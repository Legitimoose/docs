---
title: /visibility
---

<script setup>
  import FM2 from '#components/ranks/FM2.vue';
</script>

# `/visibility` <FM2 />
<!-- #region main  -->
<!-- #region summary -->
Sets the visibility of entities for players.
<!-- #endregion summary -->

This is not the same as giving the invisiblity effect to an entity as this fully hides the entity from the selected players. Any debugging methods in the client will not be able to detect a hidden entity. 

If a player is hidden for other players, their name will not show up in the playerlist.
::: info
- This can be used inside a datapack.
- For <FM2 /> and above only.
:::

## Syntax
```mcfunction
visibility <targets> (hide|show) <entities>
```
### Arguments
#### `<targets>` 
- The players who will see the updated visibility of the entities.
- A [player entity selector](https://minecraft.wiki/w/Argument_types#entity).
#### `<entities>` 
- The entities to be shown or hidden to the players.
- An [entity selector](https://minecraft.wiki/w/Argument_types#entity).
<!-- #endregion main  -->

## Examples

- Hiding a random player for all players.
```mcfunction
visibility @a hide @r
```

- Hiding a warden for a random player.
```mcfunction
visibility @r hide @e[type=minecraft:warden,limit=1]
```

- Showing all entities for all players.
```mcfunction
visibility @a hide @e
```
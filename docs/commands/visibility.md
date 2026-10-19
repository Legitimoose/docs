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

This is not the same as giving the invisibility effect to an entity as this fully hides the entity from the selected players. (And, this also works on all entities, unlike invisibility) Any debugging methods in the client will not be able to detect a hidden entity. 

::: info
- Requires admin or higher to be ran (See [Roles and Permissions](/managing_your_world/roles_and_permissions.md)).
- This can be used inside datapacks/command blocks.
- For <FM2 /> owned worlds and above only.
- The outcome of this command does not save upon player disconnection.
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
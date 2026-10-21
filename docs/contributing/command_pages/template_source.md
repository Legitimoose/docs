---
title: /my-command
---

<script setup>
  import AM from '#components/ranks/AM.vue';
  import FM from '#components/ranks/FM.vue';
  import FM2 from '#components/ranks/FM2.vue';
  import XM from '#components/ranks/XM.vue';
</script>

<!-- If the command is locked behind a rank, show it in the title. -->
# `/my-command` <AM /> <FM /> <FM2 /> <XM />
<!-- #region main  -->
<!-- The main region includes everything from description to arguments only. -->

<!-- #region summary -->
<!-- The summary region only includes the short one line description of this command. -->
The summary of the command.
<!-- #endregion summary -->

Expanded description of the command. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
![Image if necessary](./template_image_example.png)

::: info
<!-- See /docs/contributing/command_pages Page Layout info block. -->
<!-- These are just examples on what can be put here. Change this to the actual stuff the command provides. -->
- This can be used inside datapacks/command blocks.
- This supports [MiniMessage formatting](https://docs.papermc.io/adventure/minimessage/format/) on the name and description (for <AM /> and above only).
- Requires admin or higher to be ran (See [Roles and Permissions](/managing_your_world/roles_and_permissions.md)).
- For <FM2 /> owned worlds and above only.
:::

### Aliases
- `/mc`
- `/command`

## Syntax
```mcfunction
my-command (foo|bar) ..
  | baz <name>
  | fizz [<player>]
  | boo <location> -> my-command
  | (add|remove) <entity>
```
### Arguments
#### `baz <name>`
- Description of the argument.
- A [quotable phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string). Supports [MiniMessage formatting](https://docs.papermc.io/adventure/minimessage/format/).
#### `fizz [<player>]`
- Description of the argument.
- A [multiple players selector](https://minecraft.wiki/w/Argument_types#entity). Optional
- If omitted, selects the executor of the command.
#### `boo <location>`
- Description of the argument.
- A [block position](https://minecraft.wiki/w/Argument_types#block_pos).
#### `(add|remove) <entity>`
- Description of the argument.
- A [single entity selector](https://minecraft.wiki/w/Argument_types#entity). Optional
<!-- #endregion main -->

## Behaviour
<!-- The format isn't strict, just make it easy to read. -->
<!-- These are just examples. -->

### Location Forceloading
If the location in `boo <location>` is not loaded, the server will forceload that chunk before executing this command, then unload it again.
### Throttling
This command has a 1 second rate limit that is shared across the entire instance.

## Examples
- Description of the example.
```mcfunction
my-command foo baz "Name thing"
```

- Description of the code group example:
::: code-group
```mcfunction [descriptive_file_name.mcfunction]
my-command foo boo ~ ~ ~ fizz
```

```mcfunction [descriptive_file_name2.mcfunction]
my-command bar boo ~ ~ ~ add @e[sort=random,limit=1]
```
:::

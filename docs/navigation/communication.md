# Communication

<script setup>
  import FM from '#components/ranks/FM.vue';
</script>

There are multiple ways to communicate with other players on legitimoose.com:

[[TOC]]


::: warning
- Even though vanilla chat reporting is disabled, **every** message sent on the server is subject to the [rules](/rules.md). If you see any abuse, feel free to use [the proper reporting mechanisms](/navigation/reporting.md).
- You can disable some automatic messages using [`/announcements`](/TODO).
:::

## Per-world chat

Normal Minecraft chat is per-world, meaning that you can only see messages from players in the same world as you. This is the default chat behavior.

<FM/> With Fullmoose or higher, chat messages can also contain some [MiniMessage tags](https://docs.papermc.io/adventure/minimessage/format/) (only color, gradient and styling tags.)


## Shouts

Shouts are messages that are visible to all players on the server. They are typically used for announcements or important information. They are sent using [`/shout`](/commands/shout.md)

Players have a cooldown between shouted messages, and the length of the cooldown depends on their rank. [See more](https://store.legitimoose.com/category/ranks)

Players can disable shout visibility using the [`/toggleshouts`](/commands/toggleshouts.md) command.

Shouts do not support MiniMessage.

## Direct messages

Direct messages are private messages sent between two players. They can be sent using the [`/msg`](/TODO) and [`/reply`](/TODO) commands.

Players can also block users from DMs using [`/block`](/TODO) (and [`/unblock`](/TODO)).

DMs do not support MiniMessage.

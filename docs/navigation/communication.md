# Communication

There are multiple ways to communicate with other players on Legitimoose.com:

[[TOC]]


::: warning
- Even though vanilla chat reporting is disabled, **every** message sent on the server is subject to the [rules](/rules.md). If you see any abuse, feel free to use [the proper reporting mechanisms](/navigation/reporting.md).
- You can disable some automatic messages using [`/messagesettings`](/commands/messagesettings.md).
:::

## Per-World Chat

Normal Minecraft chat is per-world, meaning that you can only see messages from players in the same world as you. This is the default chat behavior.

<FM/> With Fullmoose or higher, chat messages can also contain some <ExternalLink name="minimessage" label="MiniMessage tags"/> (only color, gradient and styling tags.)


## Shouts

Shouts are messages that are visible to all players on the server. They are typically used for announcements or important information. They are sent using [`/shout`](/commands/shout.md).

Players have a cooldown between shouted messages, and the length of the cooldown depends on their rank (<ExternalLink name="store_ranks" label="See more"/>).

Players can disable shout visibility using the [`/toggleshouts`](/commands/toggleshouts.md) command.

Shouts do not support MiniMessage.

## Direct Messages

Direct messages are private messages sent between two players. They can be sent using the [`/msg`](/commands/message.md) and [`/reply`](/commands/reply.md) commands.

Players can also block users from DMs using [`/block`](/commands/block.md) (and [`/unblock`](/commands/unblock.md)).

DMs do not support MiniMessage.

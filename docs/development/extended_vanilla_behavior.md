# Extended Vanilla Behavior <FM />

This section covers the Extended Vanilla Behavior [world setting](/management/world_settings ).

[[toc]]

::: info
- The changes described here are also applied for datapacks/command blocks.
- For <FM /> owned worlds and above only.
- These are disabled by default, and can be enabled in the [World Settings](/management/world_settings ).
:::

## `/data` Modifications on Players

A notorious limitation in vanilla is the impossibility of modifying player data with the [`/data`](https://minecraft.wiki/w/Commands/data) command. This is now possible with this setting enabled.

Here is a list of the player data that can now be modified with `/data`:
- `Air`
- `Fire`
- `Glowing`
- `Invulnerable`
- `Motion`
- `NoGravity`
- `PortalCooldown`
- `Silent`
- `TicksFrozen`

- `FallFlying`
- `Health`

- `abilities`
- `foodExhaustionLevel`
- `foodLevel`
- `foodSaturationLevel`
- `SelectedItemSlot`


::: info
- These tags were chosen for their ability to either add new behavior, never possible before with datapacks, or to provide a cleaner implementations of currently very hacky datapack workarounds.
- See the [Minecraft Wiki](https://minecraft.wiki/w/Player#Entity_data) for more info on what they are/what they do.
:::

## `/ride` with Player Mounts

This allows you to use the [`/ride`](https://minecraft.wiki/w/Commands/ride) command to mount players on other entities, and vice versa. This can allow for some fun game mechanics, previously a bit wacky to do (/tp an entity every tick and stuff).

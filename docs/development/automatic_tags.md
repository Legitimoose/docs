# Automatic tags

The Legitimoose.com server can sometimes automatically add `/tag` tags automatically to players.
Here's a list of all of them:
[[toc]]

::: warning Warning - Consider these tags as read-only
- These tags are not only automatically given by the server, but they can also be removed by the server at any time.
- Manually giving these tags to players will not give them the actual benefits of having the tag. (For example, adding `is_admin` to someone will not give them admin permissions)
::: 

## Role Tags
`is_whitelisted, is_admin, is_dev, is_coowner, is_owner`

These tags are given for players when they have the specified [world role](/managing_your_world/roles_and_permissions.md).

:::info
Players will have all tags of lower (inherited) roles.
:::

:::tip
We recommend you using these tags to automatically detect who is admin/dev from your datapacks, to possibly give them special *world staff* teams or items.
:::

## Rank Tags
`is_am, is_fm, is_fm2, is_xm`

These tags are given depending on their <ExternalLink name="store_ranks" label="Rank"/>.

:::info
Players will have all tags of lower (inherited) ranks.
:::

## Client Version tags

`xxx_client` (Where xxx would be a Minecraft version)

These tags are given depending on the player's detected Minecraft client version. For example: `26.3_client` 

:::info
- Our infrastructure might allow players on higher versions to connect to your world. This tag can be used to detect that.
- Players will only have 1x '_client' tag at one time. (There is no tag inheritance here)
- Some Minecraft versions do not necessarily make it possible to detect client version if no protocol changes were made (for example, 1.20.3 and 1.20.4). In these cases, the oldest version linked to that protocol version will be used. (So, in that example, 1.20.3 would've won)
:::

:::tip
These tags could be used, for example, if you can't make your resource-pack work on multiple versions, of if your world relies heavily on some client specific behavior.
:::
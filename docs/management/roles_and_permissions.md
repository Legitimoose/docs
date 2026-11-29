# Roles and Permissions

Every world has a hierarchy of roles that have different permissions. There can only be one world owner.

:::info
- Most world roles can be given with `/<role-name> add/remove/list <username>` (except for world owner).
- All roles higher than the default one have [Automatic Tags](/development/automatic_tags.md).
:::

[[toc]]

## Hierarchy/Permission Recap
The graph belows displays the hierarchy between all different roles. Roles inherit all permissions from lower roles.

[//]: # (Possible TODO: Find a way to make the arrows go "under" the section labels? Or maybe add a background to the section labels?)
[//]: # (
flowchart TD
    subgraph World owners/managers
    OWNER["`**Owner** <br> The world owner`"] -->|Inherits| COOWNER
    end
    COOWNER["`**Co-Owner** <br> Has most owner permissions`"] --> DEV
    subgraph World creators
    DEV["`**Dev** <br> Access to the datapack`"] --> ADMIN
    end
    ADMIN["`**Admin** <br> Access to Axiom, WE, and most commands`"] --> WHITELISTED 
    subgraph Normal users
    WHITELISTED["`**Whitelist** <br> Allowed to join the whitelisted world`"] --> USER
    USER["`**Players** <br> Fallback/default permissions`"]
    end
)
![](https://mermaid.ink/img/pako:eNptk29v2jAQxr-K5ZcoUAIhaaOpEiJMRVphWtmQtkyqiQ3x6j_Idgod5bvviJd0Y8ury-Xu9zy-i4-40JThFG-E3hclMQ4ts1wheGy13hqyK9FKG0GR3itm7JUkimwh8DWL1Xz66VuOHzudxfl7p4Perc0tWpYM7d_aHnP8HXW7t68zVTLDnX1Fk0Xd6zFMUR_8znriRHf_gt4Ri6S2zjPRjhnJreVa2YaPsumX_5ovDCNON66hyitk7LmBj4uCWYucRg68U-LIjhRPLXic3c_mF2brnAeNqeTqX9T4wLUM0GoaIKKoN19oCTOkb55Xd7Pl9MPsYTnN0IX5uTaSCFTZduB_FHvlVckdE9y6Vl3AJhk9y__QXNXH2TdFkK_X0op_fmh2cI488qMgLyDYAN8TIdYwiyvKNqQS7nLw7VRwgLeGU5xuiLAswBLqyPkdH881OQYrkuU4hdAwWh26lJinbqGFNjnO1QkAO6K-ai1x6kwFCKOrbdkCqx3shWWcwHRkmzUgzcxEV8rhNL4e1BCcHvEBp8O43xvF_VEYRmE0DKMowC-Qve7FoyQaxcNBcpNEN9EpwD9r1X4vGcT9MBwk8SCCrgRojHL4de79Nalvy-kXU9sCqQ?type=png)

## World Owner

World owners are the ones who created the world. It's therefore the player whose name will be shown in world listings, and the player who "used" a world slot. They have the highest level of access in their world, and their rank is also used to determine the world's allowed premium features.

## World Co-owners

World co-owners have most permissions of world owners. They're meant to be a way to "transfer" a world to someone else (or to have multiple owners). The only things they **cannot** do are: 
- Deleting the world,
- Changing the world's allocated RAM,
- Managing co-owners.

:::info
Co-owners can only be added/removed by world owners using [`/coowner`](/commands/coowner.md).
:::

## World Developers

World developers can do everything admins can, plus: 
- Accessing the datapack (through [`/code`](/commands/code.md) or [`/sftp`](/commands/sftp.md)),
- Managing whitelisted players (using [`/whitelist`](/commands/whitelist.md)).

:::info
Developers can be added/removed by world co-owners or higher using [`/dev`](/commands/dev.md).
:::

## World Admins

World admins can access most features, including:
- All available vanilla commands
- Command blocks
- [`/resourcepack`](/commands/resourcepack.md)
- [`/kickplayer`](/commands/kickplayer.md) and [`/banplayer`](/commands/banplayer.md)
- [`/tps`](/commands/tps.md) and [`/ram`](/commands/ram.md)
- [Axiom](/development/building.md#axiom-fm-)
- [World Edit](/development/building.md#worldedit)
- [`/edit`](/commands/edit.md), [`/stopinstance`](/commands/stopinstance.md) and [`/restartinstance`](/commands/restartinstance.md) if enabled in the [World Settings](/management/world_settings.md#fm2--stopedit-worlds-from-datapacks-gui)


:::info
Admins can be added/removed by world co-owners or higher using [`/admin`](/commands/admin.md).
:::

## Whitelisted Players

Whitelisted players have the default player permissions, but are also able to join the world when the whitelist is enabled.

:::info
Whitelisted players can be added/removed by world devs or higher using [`/whitelist`](/commands/whitelist.md).
:::

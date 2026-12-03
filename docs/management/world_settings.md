# World Settings

The World Settings can allow you to alter behavior of your world, such as whether it is whitelisted or not.

World settings are currently split in two systems: The World Settings menu, accessible with [`/worldsettings`](/commands/worldsettings.md) and the GUI, and the [`/edit`](/commands/edit.md) command.

[[toc]]

::: info
- World settings through the GUI are only accessible by co-owners or higher ([See more](/management/roles_and_permissions.md)).
- [`/edit`](/commands/edit.md) is normally only accessible by co-owners or higher, but can be enabled for admins or higher when enabled ([See more](#fm2--stopedit-worlds-from-datapacks-gui)).
::: 

[//]: # (Possible TODO: Replace 'GUI' and '/edit' with cute icons)

## World Listing
### World Name (GUI and /edit)
Change the world's name. Supports <ExternalLink name="minimessage" label="MiniMessage"/> for <AM /> owned worlds or higher.

### World Description (GUI and /edit)
Change the world's description. Supports <ExternalLink name="minimessage" label="MiniMessage"/> for <AM /> owned worlds or higher, with up to 4 lines. Maximum length depends on the world owner's rank (<ExternalLink name="store_ranks" label="See more"/>).

### World Icon (/edit)
Change the world's icon. When set to `player_head`, the icon will be set to the world owner's head.

### World Version (/edit)
Change the world's visible version to the latest.

::: info Note
This does **NOT** change the underlying Minecraft server version. This is only used to disable the 'Outdated World' warnings after updates.
:::

### Max Players (/edit)
Changes the world's max player count. Defaults to 12.


## World Access
### Enforce Whitelist (GUI, /edit, and /whitelist)
Turns your world's whitelist on/off. With whitelist on, this will only let whitelisted players or higher join your world. See [Roles and permissions](/management/roles_and_permissions.md).

:::warning
Even with the [Stop/Edit worlds from datapacks](#stopedit-worlds-from-datapacks-gui) setting disabled, devs can still toggle this through [`/whitelist`](/commands/whitelist.md).
:::

### Whitelist on Version Change (GUI and /edit)
Set whether the world should be whitelisted automatically if the [world's version](#world-version-edit) isn't set to the latest. The previous setting doesn't affect this.


## World Features/Behavior
### Save Player Data (GUI and /edit)
Sets whether player data (inventories, positions, advancements, etc.) should save upon world restarts. Defaults to `true`.

### Save Scoreboard Data (GUI and /edit)
Sets whether scoreboards, teams, data storages, gamerules (and some more) should save upon world restarts. Defaults to `true`.

### <FM2 /> Stop/Edit Worlds from Datapacks (GUI)
Sets if [`/stopinstance`](/commands/stopinstance.md), [`/restartinstance`](/commands/restartinstance.md) and [`/edit`](/commands/edit.md) should work in datapacks/command blocks. Defaults to `false`.

::: info Note
This has the indirect effect of allowing these commands for admins and devs. This setting also only works for <FM2 /> owned worlds or higher.
:::

### Creative NBT Protection (GUI)
If this setting is enabled, non-admin GMC players will have their items's components limited to the ones found in the creative inventory. This is to prevent players from using custom NBT (like with saved hotbars) to cheat in the world. Defaults to `true`.

### <FM /> Extended Vanilla Behavior (GUI)
Sets whether Extended Vanilla Behavior should be on or off. See the [dedicated page](/development/extended_vanilla_behavior.md) for more information. 

This setting only works for <FM /> owned worlds or higher.

### Extra Ram (GUI)
Sets the amount of RAM a world has. All worlds need, and come, with 1GB. It can be increased by buying a rank that comes with extra RAM, or by purchasing extra RAM through the <ExternalLink name="store_ranks" label="store"/>.

::: info Note 
Since the Fabric port, for the big majority of usecases, the base 1 GB should be plenty. This option exists for power-users who mostly want to play with custom dimensions and all.
:::
# Safemode and Backups

With datapacks, it's quite easy to make pretty terrible mistakes. But that's why we have safemode and plenty of backups!

:::info
World co-owners and higher can use safemode and access/restore backups. See [Roles and Permissions](/management/roles_and_permissions.md)
:::


## Safemode
If your world is "stuck" to a point where you're unable to join it (like let's say, an infinite loop in a datapack in #minecraft:tick), you can try to fix it by opening your world in safemode:

1. Ensure your world is shut down (using [`/stopinstance`](/commands/stopinstance.md)). You can ensure it's stopped once the command outputs "Instance stopped" messages. (Note that stuck worlds may take up to 1 minute to get fully shut down.)
2. Use [`/safemode`](/TODO) to start your world in safemode. This will start the world with all datapacks/command blocks completely disabled, allowing you to easily fix your world. This will also automatically queue you into the world.
3. Once you think you've fixed your issue, just restart your world normally! (For example, with [`/restartinstance`](/commands/restartinstance.md)). If your world is still stuck, you can try to start it in safemode again.

If this doesn't work, that means your world might be even more broken than we thought. In that case, you can try restoring a backup of your world.

## World Backups
Every world comes with automatic backups. Those are taken every time the world shuts down, and we keep the last 7 backups.

There is 4 kind of backup taken: World backups, Datapack backups, Scoreboard data backups and Player data backups. Those are all taken at the same time, and can be restored independently of each other.

## Restoring a Backup

1. Ensure your world is shut down (using [`/stopinstance`](/commands/stopinstance.md)). You can ensure it's stopped once the command outputs "Instance stopped" messages
2. Through the GUI, get to the world you want to load a backup of. (See [`/world`](/commands/world.md))
3. Click the "Load a Backup" icon to get in the backups page. (You can also directly go there with [`/backup`](/TODO))
4. Select one of the four types of backups
5. Select the actual backup you want to restore.

When experiencing data loss, we highly recommend restoring the biggest and most recent backup. If your world just got stuck, restore the last backup before it got stuck.

## And what if this all didn't work
If all of this didn't work, feel free to reach out to other members, or even server staff. We have seen a lot of scenarios and may be able to help you out. (You can reach us on our <ExternalLink name="discord" label="Discord server"/>, or even in game)
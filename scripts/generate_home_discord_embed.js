import { ActionRowBuilder, ButtonBuilder, ContainerBuilder, MediaGalleryBuilder, MediaGalleryItemBuilder, SectionBuilder, SeparatorBuilder, TextDisplayBuilder, ThumbnailBuilder } from "@discordjs/builders"
import { ButtonStyle, ThumbnailSize } from "discord-api-types/v10"
import fs from "node:fs/promises"
import path from "node:path"

/**
 * This file is for editing the Discord link preview embed.
 * 
 * Make your adjustments and run this script before pushing and building the docs.
 * Do not edit the raw JSON file by hand.
 * 
 * - trplnr
 */

const containerComponent = new ContainerBuilder()
  .setAccentColor(0xebe30d)
  .addSectionComponents(
    new SectionBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder({ content: '# Legitimoose.com' }),
        new TextDisplayBuilder({ content: 'A Minecraft server for building and sharing minigames, with a browser-based code editor.' })
      )
      .setThumbnailAccessory(
        new ThumbnailBuilder()
          .setURL("https://docs.legitimoose.com/assets/favicon.png")
          .setDescription("Legitimoose Logo")
          .setSize(ThumbnailSize.MediumResponsive)
      )
  )
  .addMediaGalleryComponents(
    new MediaGalleryBuilder()
      .addItems(
        new MediaGalleryItemBuilder()
          .setURL("https://docs.legitimoose.com/assets/images/banner_image.webp")
          .setDescription("Isometric shot of the Legitimoose.com lobby (before 2027) - by @sudomist on Discord")
      )
  )
  .addSeparatorComponents(new SeparatorBuilder())
  .addActionRowComponents(
    new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel("Home")
          .setURL("https://docs.legitimoose.com/"),
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel("Ranks")
          .setURL("https://store.legitimoose.com/category/ranks"),
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel("World Slots")
          .setURL("https://store.legitimoose.com/category/misc"),
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel("Docs")
          .setURL("https://docs.legitimoose.com/about"),
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel("FAQ")
          .setURL("https://docs.legitimoose.com/faq")
      )
  )

export const discordComponentEmbed = JSON.stringify({
  component: containerComponent.toJSON()
})

const fileName = "discord_embed.generated.json"
const outputPath = path.join(import.meta.dirname, "../docs/public/home", fileName)

await fs.writeFile(outputPath, discordComponentEmbed)
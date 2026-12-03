import { ChatInputCommandInteraction } from "discord.js"

export const getCommandName = (
  interaction: ChatInputCommandInteraction<"cached">
) =>
  `/${[
    interaction.commandName,
    interaction.options.getSubcommandGroup(false),
    interaction.options.getSubcommand(false),
  ]
    .filter(Boolean)
    .join(" ")}`

import { DiscordRestError } from "@/discord"
import {
  type ChatInputCommandInteraction,
  SlashCommandBuilder,
} from "discord.js"
import { Effect } from "effect"

export const ping = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check the bot's latency"),
  execute: Effect.fn("ping.execute")(function* (
    interaction: ChatInputCommandInteraction<"cached">
  ) {
    yield* Effect.tryPromise({
      try: () =>
        interaction.reply({
          content: `Pong! Latency is ${interaction.client.ws.ping}ms.`,
        }),
      catch: (cause) => new DiscordRestError({ cause }),
    })
  }),
}

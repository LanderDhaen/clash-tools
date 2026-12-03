import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect } from "effect"
import { DiscordService } from "./discord"
import { RESTPostAPIApplicationCommandsJSONBody } from "discord.js"
import { Command, Flag } from "effect/cli"
import { ping } from "@/commands/ping"

const commands: RESTPostAPIApplicationCommandsJSONBody[] = [ping.data.toJSON()]

const sync = Command.make(
  "sync",
  {
    isGlobal: Flag.Boolean("global").pipe(
      Flag.withAlias("g"),
      Flag.withDefault(false)
    ),
  },
  ({ isGlobal }) =>
    Effect.gen(function* () {
      const discord = yield* DiscordService

      yield* Effect.log(
        `Refreshing ${commands.length} application commands ${isGlobal ? "globally" : "in this guild"}...`
      )

      yield* isGlobal
        ? discord.registerGlobalCommands(commands)
        : discord.registerGuildCommands(commands)

      yield* Effect.log(
        `Successfully reloaded ${commands.length} application commands ${isGlobal ? "globally" : "in this guild"}.`
      )
    })
)

const program = Command.run(sync, {
  version: "1.0.0",
})

program.pipe(
  Effect.provide(BunServices.layer),
  Effect.provide(DiscordService.layer),
  BunRuntime.runMain
)

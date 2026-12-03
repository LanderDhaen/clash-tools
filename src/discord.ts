import {
  REST,
  Routes,
  type RESTPostAPIApplicationCommandsJSONBody,
} from "discord.js"
import { Context, Effect, Layer, Redacted, Schema } from "effect"
import { ConfigService } from "./config"

export class DiscordRestError extends Schema.TaggedError<
  DiscordRestError,
  { readonly brand: unique symbol }
>()("DiscordRestError", {
  cause: Schema.Unknown,
}) {}

class DiscordRestClient extends Context.Service<DiscordRestClient, REST>()(
  "DiscordRestClient"
) {
  static readonly layer = Layer.effect(
    this,
    Effect.gen(function* () {
      const { token } = yield* ConfigService

      return new REST().setToken(Redacted.value(token))
    })
  )
}

export class DiscordService extends Context.Service<DiscordService>()(
  "DiscordService",
  {
    make: Effect.gen(function* () {
      const rest = yield* DiscordRestClient
      const { clientId, guildId } = yield* ConfigService
      const execute = <A>(request: () => Promise<A>) =>
        Effect.tryPromise({
          try: request,
          catch: (cause) => new DiscordRestError({ cause }),
        })

      return {
        registerGuildCommands: (
          commands: RESTPostAPIApplicationCommandsJSONBody[]
        ) =>
          execute(() =>
            rest.put(Routes.applicationGuildCommands(clientId, guildId), {
              body: commands,
            })
          ),

        registerGlobalCommands: (
          commands: RESTPostAPIApplicationCommandsJSONBody[]
        ) =>
          execute(() =>
            rest.put(Routes.applicationCommands(clientId), {
              body: commands,
            })
          ),
      }
    }),
  }
) {
  static readonly layer = Layer.effect(this, this.make).pipe(
    Layer.provide(DiscordRestClient.layer),
    Layer.provide(ConfigService.layer)
  )
}

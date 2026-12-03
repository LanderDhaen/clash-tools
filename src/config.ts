import { Config, Context, Layer } from "effect"

export class ConfigService extends Context.Service<ConfigService>()(
  "ConfigService",
  {
    make: Config.all({
      token: Config.Redacted("DISCORD_TOKEN"),
      clientId: Config.String("CLIENT_ID"),
      guildId: Config.String("GUILD_ID"),
    }),
  }
) {
  static readonly layer = Layer.effect(this, this.make)
}

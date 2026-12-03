import { Kysely } from "kysely"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const seed = async (db: Kysely<any>) => {
  await db
    .insertInto("member")
    .values([
      {
        id: "257141846747250689",
        username: "themelonassassin",
        globalName: "TheMelonAssassin",
      },
    ])
    .execute()
}

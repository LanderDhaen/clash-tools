export interface Database {
  member: Member
}

interface Member {
  id: string
  username: string
  globalName: string | null
}

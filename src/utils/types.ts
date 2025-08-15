
export type User = {
  id: number
  name: string
  email: string
}

export type UserPreview = Pick<User, 'id' | 'name'>
export type PartialUser = Partial<User>

export const delay = (ms: number) => new Promise<void>(res => setTimeout(res, ms))

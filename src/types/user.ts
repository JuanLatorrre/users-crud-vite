export type User = {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender: 'male' | 'female' | string
  email: string
  phone: string
  image?: string
  username?: string
  birthDate?: string
  address?: {
    address?: string
    city?: string
    state?: string
  }
  company?: {
    name?: string
    title?: string
  }
}

export type UsersResponse = {
  users: User[]
  total: number
  skip: number
  limit: number
}

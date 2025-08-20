import type { User } from '../types/user'
export function courtesyEs(user: User) {
  if (user.gender === 'male') return 'Sr.'
  if (user.gender === 'female') {
    return user.age >= 30 ? 'Sra.' : 'Srta.'
  }
  return ''
}

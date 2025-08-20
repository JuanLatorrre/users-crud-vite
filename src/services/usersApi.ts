import { http } from '../lib/http'
import type { User, UsersResponse } from '../types/user'

export async function listUsers(page: number, pageSize: number, query: string) {
  const skip = (page - 1) * pageSize
  if (query.trim()) {
    // Búsqueda
    const data = await http.get<UsersResponse>(`/users/search?q=${encodeURIComponent(query)}&limit=${pageSize}&skip=${skip}`)
    return data
  } else {
    const data = await http.get<UsersResponse>(`/users?limit=${pageSize}&skip=${skip}`)
    return data
  }
}

export function getUser(id: number) {
  return http.get<User>(`/users/${id}`)
}

export function createUser(payload: Partial<User>) {
  return http.post<User>('/users/add', payload)
}

export function updateUser(id: number, payload: Partial<User>) {
  return http.put<User>(`/users/${id}`, payload)
}

export function deleteUser(id: number) {
  return http.delete<{ isDeleted: boolean; id: number }>(`/users/${id}`)
}

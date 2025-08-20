import type { User } from '../types/user'
import { load, save, signalChange } from './storage'

type Over = Record<number, Partial<User>>

function readCreated(): User[] { return load<User[]>('created', []) }
function readOverrides(): Over { return load<Over>('overrides', {}) }
function readDeleted(): number[] { return load<number[]>('deletedIds', []) }

function writeCreated(list: User[]) { save('created', list) }
function writeOverrides(map: Over) { save('overrides', map) }
function writeDeleted(list: number[]) { save('deletedIds', list) }

export function loadOverlays() {
  return {
    created: readCreated(),
    overrides: readOverrides(),
    deletedIds: readDeleted(),
  }
}

export function getOverlayForId(id: number): Partial<User> {
  const map = readOverrides()
  return map[id] ?? {}
}

export function createLocal(u: User) {
  const list = readCreated()
  list.unshift(u)
  writeCreated(list)
  signalChange()
}

export function updateLocal(id: number, patch: Partial<User>) {
  const map = readOverrides()
  map[id] = { ...(map[id] ?? {}), ...patch }
  writeOverrides(map)
  signalChange()
}
export function removeLocal(id: number) {
  const list = load<User[]>('created', [])
  const idx = list.findIndex(u => u.id === id)
  if (idx >= 0) {
    list.splice(idx, 1)
    save('created', list)
  } else {
    const del = load<number[]>('deletedIds', [])
    if (!del.includes(id)) del.push(id)
    save('deletedIds', del)
  }
  signalChange()
}

export function isLocalId(id: number): boolean {
  const list = load<User[]>('created', [])
  return list.some(u => u.id === id)
}

export function clearAllLocal() {
  writeCreated([])
  writeOverrides({})
  writeDeleted([])
  signalChange()
}

export function matchesQuery(u: User, q: string) {
  const s = q.toLowerCase().trim()
  if (!s) return true
  return (
    u.firstName?.toLowerCase().includes(s) ||
    u.lastName?.toLowerCase().includes(s) ||
    u.email?.toLowerCase().includes(s) ||
    u.phone?.toLowerCase().includes(s)
  )
}

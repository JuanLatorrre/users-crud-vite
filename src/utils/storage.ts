const PREFIX = 'users-demo'

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${PREFIX}:${key}`)
    return raw ? JSON.parse(raw) as T : fallback
  } catch {
    return fallback
  }
}

export function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`${PREFIX}:${key}`, JSON.stringify(value))
  } catch {}
}

// Evento para notificar cambios locales a cualquier hook
const EVT = 'users-local-changed'
export function signalChange() {
  window.dispatchEvent(new Event(EVT))
}
export function onLocalChange(cb: () => void) {
  window.addEventListener(EVT, cb)
  return () => window.removeEventListener(EVT, cb)
}

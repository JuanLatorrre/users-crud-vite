// Solo español
export type UiTexts = {
  appTitle: string
  nav: { list: string; create: string }
  pages: {
    users: { title: string; newBtn: string; searchPh: string }
    userForm: { createTitle: string; editTitle: string }
  }
  modal: {
    confirmDeleteTitle: string
    confirmDeleteBody: string
    confirm: string
    cancel: string
  }
  actions: { view: string; edit: string; delete: string }
}

export const texts: UiTexts = {
  appTitle: 'Módulo de usuarios finanzauto',
  nav: { list: 'Listado', create: 'Crear' },
  pages: {
    users: { title: 'Usuarios', newBtn: 'Nuevo', searchPh: 'Buscar por nombre...' },
    userForm: { createTitle: 'Crear usuario', editTitle: 'Editar usuario' },
  },
  modal: {
    confirmDeleteTitle: 'Confirmar eliminación',
    confirmDeleteBody: '¿Seguro que deseas eliminar al usuario {name}?',
    confirm: 'Sí, eliminar',
    cancel: 'Cancelar',
  },
  actions: { view: 'Ver', edit: 'Editar', delete: 'Eliminar' },
}

// helper para interpolar variables: t('Hola {name}', { name:'Ana' })
export function t(str: string, vars: Record<string, string | number> = {}) {
  return str.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''))
}

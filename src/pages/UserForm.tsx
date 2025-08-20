import { FormEvent, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { createUser, getUser, updateUser } from '../services/usersApi'
import type { User } from '../types/user'
import { createLocal, updateLocal, loadOverlays, getOverlayForId, isLocalId } from '../utils/localCrud'
import { useUiText } from '../contexts/UiTextContext'

type Props = { mode: 'create' | 'edit' }

export default function UserForm({ mode }: Props) {
  const ui = useUiText()
  const nav = useNavigate()
  const { id } = useParams()
  const [values, setValues] = useState<Partial<User>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: 18,
    gender: 'male',
    image: '', 
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (mode !== 'edit' || !id) return
    setError(null)
    const userId = Number(id)

    getUser(userId)
      .then(u => {
        const patch = getOverlayForId(userId)
        setValues({
          firstName: u.firstName,
          lastName: u.lastName,
          email: u.email,
          phone: u.phone,
          age: u.age,
          gender: u.gender,
          image: (patch.image as string) ?? u.image ?? '',
        })
      })
      .catch(() => {
        const { created, overrides } = loadOverlays()
        const local = created.find(u => u.id === userId)
        if (local) setValues({ ...local, ...(overrides[userId] ?? {}) })
        else setError('Usuario no encontrado')
      })
  }, [id, mode])

  function onChange<K extends keyof User>(key: K, value: User[K] | string | number) {
    setValues(v => ({ ...v, [key]: value }))
  }

  function isValidHttpUrl(url?: string) {
    if (!url) return false
    try {
      const u = new URL(url)
      return u.protocol === 'http:' || u.protocol === 'https:'
    } catch { return false }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      if (mode === 'create') {
        const created = await createUser(values)
        createLocal({ ...(created as User), image: (values.image as string) || (created as User).image })
        nav('/')
      } else if (mode === 'edit' && id) {
        const userId = Number(id)
        if (!isLocalId(userId)) {
          try { await updateUser(userId, values) } catch {}
        }
        updateLocal(userId, values)
        nav(`/users/${id}`)
      }
    } catch (err: any) {
      setError(err.message || 'Error guardando')
    } finally {
      setSaving(false)
    }
  }

  const previewSrc = isValidHttpUrl(values.image as string)
    ? (values.image as string)
    : 'https://via.placeholder.com/64?text=%F0%9F%91%A4'

  return (
    <div className="space-y-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-center">
          {mode === 'create' ? ui.pages.userForm.createTitle : ui.pages.userForm.editTitle}
        </h1>

        <form onSubmit={onSubmit} className="card space-y-4 mt-4">
          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center gap-3">
              <img
                src={previewSrc}
                alt="Foto de usuario"
                className="w-16 h-16 rounded-full object-cover border border-gray-200"
              />
              <Input
                label="Foto (URL)"
                type="url"
                placeholder="https://ejemplo.com/mi-foto.jpg"
                value={(values.image as string) ?? ''}
                onChange={e => onChange('image', e.target.value)}
                
              />
            </div>

            <Input label="Nombres" value={values.firstName ?? ''} onChange={e => onChange('firstName', e.target.value)} required />
            <Input label="Apellidos" value={values.lastName ?? ''} onChange={e => onChange('lastName', e.target.value)} required />
            <Input label="Correo" type="email" value={values.email ?? ''} onChange={e => onChange('email', e.target.value)} required />
            <Input label="Teléfono" value={values.phone ?? ''} onChange={e => onChange('phone', e.target.value)} />
            <Input label="Edad" type="number" value={values.age ?? 18} onChange={e => onChange('age', Number(e.target.value))} />

            <label className="block space-y-1">
              <span className="text-sm text-gray-700">Género</span>
              <select
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm shadow-sm"
                value={values.gender ?? 'male'}
                onChange={e => onChange('gender', e.target.value)}
              >
                <option value="male">male</option>
                <option value="female">female</option>
              </select>
            </label>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={saving}>{saving ? 'Guardando...' : 'Guardar'}</Button>
            <Button type="button" variant="ghost" onClick={() => nav(-1)}>Cancelar</Button>
          </div>

          <p className="text-xs text-gray-500">* Validación y mensajes de error se pueden mejorar.</p>
        </form>
      </div>
    </div>
  )
}

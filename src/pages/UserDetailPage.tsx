import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getUser } from '../services/usersApi'
import type { User } from '../types/user'
import UserCard from '../components/UserCard'
import Button from '../components/Button'
import { getOverlayForId, loadOverlays } from '../utils/localCrud'
import { onLocalChange } from '../utils/storage'

export default function UserDetailPage() {
  const { id } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => onLocalChange(() => {
    if (!id) return
    if (user) {
      const patch = getOverlayForId(Number(id))
      setUser({ ...user, ...patch })
    }
  }), [id, user])

  useEffect(() => {
    if (!id) return
    setError(null)
    getUser(Number(id))
      .then(u => {
        // Aplicar overrides locales por si fue editado
        const patch = getOverlayForId(Number(id))
        setUser({ ...u, ...patch })
      })
      .catch(() => {
        // Si no existe en server, intentar encontrarlo entre los creados localmente
        const { created } = loadOverlays()
        const local = created.find(u => u.id === Number(id))
        if (local) setUser(local)
        else setError('Usuario no encontrado')
      })
  }, [id])

  if (error) return <p className="text-red-600">{error}</p>
  if (!user) return <p className="text-sm text-gray-500">Cargando...</p>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Detalle del usuario</h1>
        <div className="flex gap-2">
          <Link to={`/users/${user.id}/edit`}><Button>Editar</Button></Link>
          <Link to="/"><Button variant="ghost">Volver</Button></Link>
        </div>
      </div>

      <div className="card">
        <UserCard user={user} />
      </div>
    </div>
  )
}

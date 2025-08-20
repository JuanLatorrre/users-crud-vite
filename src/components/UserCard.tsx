import type { User } from '../types/user'
import { courtesyEs } from '../utils/titleEs'

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 items-start">
      <img src={user.image || 'https://via.placeholder.com/120'} alt="avatar" className="w-28 h-28 object-cover rounded-2xl border" />
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">{courtesyEs(user)} {user.firstName} {user.lastName}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          <div className="card">
            <p><span className="text-gray-500">Correo:</span> {user.email}</p>
            <p><span className="text-gray-500">Teléfono:</span> {user.phone}</p>
            <p><span className="text-gray-500">Usuario:</span> {user.username ?? '—'}</p>
          </div>
          <div className="card">
            <p><span className="text-gray-500">Edad:</span> {user.age}</p>
            <p><span className="text-gray-500">Género:</span> {user.gender}</p>
            <p><span className="text-gray-500">Nacimiento:</span> {user.birthDate ?? '—'}</p>
          </div>
        </div>
        <div className="text-xs text-gray-500">* Vista de solo lectura (según requerimiento).</div>
      </div>
    </div>
  )
}

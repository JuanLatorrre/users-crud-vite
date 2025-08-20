import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useUsers } from '../hooks/useUsers'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Pagination from '../components/Pagination'
import Table from '../components/Table'
import type { User } from '../types/user'
import { Eye, Pencil, Trash2, Plus } from 'lucide-react'
import { useUiText } from '../contexts/UiTextContext'
import { t } from '../config/texts'

export default function UsersPage() {
  const ui = useUiText()
  const nav = useNavigate()
  const { users, page, setPage, pages, query, setQuery, loading, error, remove } = useUsers()
  const [selected, setSelected] = useState<User | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)

  function askDelete(u: User) {
    setSelected(u)
    setConfirmOpen(true)
  }

  async function confirmDelete() {
    if (!selected) return
    await remove(selected.id)
    setConfirmOpen(false)
    setSelected(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
        <h1 className="text-2xl font-semibold">{ui.pages.users.title}</h1>
        <div className="flex gap-2">
          <Input
            placeholder={ui.pages.users.searchPh}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button onClick={() => nav('/users/new')}>
            <Plus className="w-4 h-4" /> {ui.pages.users.newBtn}
          </Button>
        </div>
      </div>

      <div className="card">
        {loading && <p className="text-sm text-gray-500">Cargando...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}

        <Table>
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="p-3 w-14">Foto</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Correo</th>
              <th className="p-3">Teléfono</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t">
                <td className="p-3">
                  <img
                    src={u.image || 'https://via.placeholder.com/40?text=%F0%9F%91%A4'}
                    alt="avatar"
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                </td>
                <td className="p-3">{u.firstName} {u.lastName}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.phone}</td>
                <td className="p-3 flex gap-2">
                  <Button variant="ghost" onClick={() => nav(`/users/${u.id}`)}>
                    <Eye className="w-4 h-4" /> 
                  </Button>
                  <Button variant="ghost" onClick={() => nav(`/users/${u.id}/edit`)}>
                    <Pencil className="w-4 h-4" /> 
                  </Button>
                  <Button variant="danger" onClick={() => askDelete(u)}>
                    <Trash2 className="w-4 h-4" /> {ui.actions.delete}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <span className="text-xs text-gray-500 text-center md:text-left">
            Mostrando {users.length} resultados
          </span>
          <Pagination page={page} pages={pages} onChange={setPage} />
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
        confirmText={ui.modal.confirm}
        cancelText={ui.modal.cancel}
        variant="danger"
        title={ui.modal.confirmDeleteTitle}
        confirmIcon={<Trash2 className="w-4 h-4" />}
      >
        {selected ? (
          <p>{t(ui.modal.confirmDeleteBody, { name: `${selected.firstName} ${selected.lastName}` })}</p>
        ) : null}
      </Modal>
    </div>
  )
}

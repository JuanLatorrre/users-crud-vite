import { Link, Route, Routes, NavLink } from 'react-router-dom'
import UsersPage from './pages/UsersPage'
import UserDetailPage from './pages/UserDetailPage'
import UserForm from './pages/UserForm'
import { useUiText } from './contexts/UiTextContext'

export default function App() {
  const ui = useUiText()

  return (
    <div className="min-h-screen">
      <header className="bg-brand-50 border-b text-ink-50 sticky top-0 z-10">
        <div className="container py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg">{ui.appTitle}</Link>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/" end className={({isActive}) => isActive ? 'font-medium' : 'text-ink-50'}>
              {ui.nav.list}
            </NavLink>
            <NavLink to="/users/new" className={({isActive}) => isActive ? 'font-medium' : 'text-ink-50'}>
              {ui.nav.create}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container py-6">
        <Routes>
          <Route path="/" element={<UsersPage />} />
          <Route path="/users/new" element={<UserForm mode="create" />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
          <Route path="/users/:id/edit" element={<UserForm mode="edit" />} />
        </Routes>
      </main>
    </div>
  )
}

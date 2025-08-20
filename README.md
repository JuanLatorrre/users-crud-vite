# Users CRUD (Vite + React + TS + Tailwind)

Pequeña app para proceso de selección. Consume `https://dummyjson.com/users` para listar, buscar, crear, editar y eliminar usuarios.
Se intentó mantener buenas prácticas, pero dejando bordes mejorables (paginación simple, manejo de errores básico, etc.).

## Requerimiento cubierto (resumen)
- Grilla de usuarios con **buscar**, **ver**, **borrar** (con modal) y **crear/editar**.
- **Paginación** (limit/skip).
- **Detalle** en vista de solo lectura (no editable).
- **Títulos traducidos** al español (derivados del género para este API).
- **Responsive** con Tailwind.

> Nota: El API dummyjson **no** expone `title` (Mr/Ms), así que el título español se deriva desde `gender` y la edad (`Sr.`, `Sra.`, `Srta.`). Esto es intencionalmente simple para mostrar que hay espacio de mejora.

## Estructura
```
users-crud-vite/
  src/
    components/       # UI básica (Button, Input, Modal, Table, Pagination, UserCard)
    hooks/            # useUsers para lista, búsqueda, paginación y eliminar
    lib/              # http wrapper sobre fetch
    pages/            # UsersPage, UserDetailPage, UserForm
    services/         # usersApi (GET, POST, PUT, DELETE)
    types/            # Tipos de usuario y respuesta
    utils/            # courtesyEs (títulos a español)
    App.tsx, main.tsx, index.css
  tailwind.config.ts, postcss.config.js, vite.config.ts, tsconfig.json
```

## Correr local
```bash
npm install
npm run dev
```

## Endpoints usados
- Listado: `/users?limit={n}&skip={n}`
- Búsqueda: `/users/search?q={texto}&limit={n}&skip={n}`
- Ver: `/users/:id`
- Crear: `POST /users/add`
- Editar: `PUT /users/:id`
- Borrar: `DELETE /users/:id`

## Cosas por mejorar (a propósito)
- Estados de carga/error más finos por fila.
- Validación de formularios con Zod/React Hook Form.
- Tabla accesible (roles/aria), ordenamiento por columnas.
- Paginación con elipsis y selector de pageSize.
- Tests (unitarios y e2e).
```


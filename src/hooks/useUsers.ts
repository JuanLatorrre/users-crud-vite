import { useEffect, useMemo, useState } from "react";
import type { User } from "../types/user";
import { listUsers, deleteUser } from "../services/usersApi";
import { loadOverlays, matchesQuery, removeLocal } from "../utils/localCrud";
import { onLocalChange } from "../utils/storage";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  // Reaccionar a cambios locales desde otras pantallas (create/update/delete)
  useEffect(() => onLocalChange(() => setRefresh((r) => r + 1)), []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    listUsers(page, pageSize, query)
      .then((data) => {
        if (!active) return;
        const { created, overrides, deletedIds } = loadOverlays();
        const deletedSet = new Set<number>(deletedIds);

        // Usuarios del servidor, aplicando overrides y filtrando deletes
        const serverMerged = data.users
          .filter((u) => !deletedSet.has(u.id))
          .map((u) => ({ ...u, ...(overrides[u.id] ?? {}) }));

        // Creados localmente. Filtrar por query si aplica
        const baseCreated = query.trim()
          ? created.filter((u) => matchesQuery(u, query))
          : created;

        const createdFiltered = baseCreated.filter(
          (u) => !deletedSet.has(u.id)
        );
        // Combinamos: creados primero (para que se vean arriba)
        const combined = [...createdFiltered, ...serverMerged];

        setUsers(combined);
        // Total estimado: server total - eliminados + creados
        setTotal(data.total - deletedSet.size + created.length);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Error cargando usuarios");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [page, pageSize, query, refresh]);

  const pages = useMemo(() => Math.ceil(total / pageSize), [total, pageSize]);

  async function remove(id: number) {
    const { created } = loadOverlays();
    const isLocal = created.some((u) => u.id === id);

    if (!isLocal) {
      try {
        await deleteUser(id); 
      } catch {
        
      }
    }

    removeLocal(id); 
    setRefresh((r) => r + 1);
  }

  return {
    users,
    page,
    setPage,
    pageSize,
    setPageSize,
    total,
    pages,
    query,
    setQuery,
    loading,
    error,
    remove,
  };
}

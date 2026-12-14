import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(USERS_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Error al obtener usuarios (HTTP ${response.status})`);
        }

        const data = await response.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Ocurrió un error inesperado al cargar los usuarios.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <section aria-live="polite" style={{ padding: '1rem 0' }}>
        <h2>Usuarios</h2>
        <p style={{ color: '#475569' }}>Cargando usuarios desde JSONPlaceholder...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section
        role="alert"
        style={{
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          color: '#991b1b',
          padding: '1.25rem',
          borderRadius: '8px',
        }}
      >
        <h2 style={{ marginTop: 0 }}>No se pudieron cargar los usuarios</h2>
        <p style={{ marginBottom: 0 }}>{error}</p>
      </section>
    );
  }

  if (users.length === 0) {
    return (
      <section
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          padding: '1.5rem',
          borderRadius: '8px',
        }}
      >
        <h2 style={{ marginTop: 0 }}>Usuarios</h2>
        <p style={{ color: '#475569', marginBottom: 0 }}>
          No hay usuarios disponibles para mostrar en este momento.
        </p>
      </section>
    );
  }

  return (
    <section>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ margin: '0 0 0.35rem 0' }}>Directorio de Usuarios</h1>
        <p style={{ margin: 0, color: '#475569' }}>
          Selecciona un usuario para consultar sus publicaciones.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {users.map((user) => (
          <article
            key={user.id}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem' }}>{user.name}</h2>
              <p style={{ margin: '0.25rem 0', color: '#334155', fontSize: '0.95rem' }}>
                <strong>Correo:</strong> {user.email}
              </p>
              <p style={{ margin: '0.25rem 0', color: '#334155', fontSize: '0.95rem' }}>
                <strong>Empresa:</strong> {user.company?.name || 'Sin empresa'}
              </p>
            </div>

            <Link
              to={`/users/${user.id}/posts`}
              state={{ userName: user.name, userEmail: user.email }}
              style={{
                display: 'inline-block',
                textAlign: 'center',
                backgroundColor: '#1d4ed8',
                color: '#ffffff',
                padding: '0.6rem 1rem',
                borderRadius: '7px',
                textDecoration: 'none',
                fontWeight: '600',
              }}
            >
              Ver publicaciones
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: '2rem',
        borderRadius: '10px',
        border: '1px solid #e2e8f0',
      }}
    >
      <h1 style={{ marginTop: 0 }}>Panel de Consumo — JSONPlaceholder</h1>
      <p style={{ color: '#475569', lineHeight: 1.6 }}>
        Explora usuarios registrados, revisa sus publicaciones por autor o administra el listado
        general de publicaciones con operaciones CRUD y validación.
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
        <Link
          to="/users"
          style={{
            backgroundColor: '#1d4ed8',
            color: '#ffffff',
            padding: '0.7rem 1.25rem',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '600',
          }}
        >
          Ver Usuarios
        </Link>
        <Link
          to="/posts"
          style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '0.7rem 1.25rem',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '600',
          }}
        >
          Ver Publicaciones
        </Link>
      </div>
    </section>
  );
}
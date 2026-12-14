import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    padding: '0.5rem 0.9rem',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: isActive ? '700' : '500',
    backgroundColor: isActive ? '#1d4ed8' : 'transparent',
    color: isActive ? '#ffffff' : '#e2e8f0',
  });

  return (
    <header style={{ backgroundColor: '#0f172a', padding: '0.85rem 1.5rem' }}>
      <nav
        style={{
          maxWidth: '1040px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <Link
          to="/"
          style={{ color: '#ffffff', fontWeight: '700', textDecoration: 'none', fontSize: '1.1rem' }}
        >
          JSONPlaceholder Explorer
        </Link>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <NavLink to="/" end style={linkStyle}>
            Inicio
          </NavLink>
          <NavLink to="/users" style={linkStyle}>
            Usuarios
          </NavLink>
          <NavLink to="/posts" style={linkStyle}>
            Publicaciones
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
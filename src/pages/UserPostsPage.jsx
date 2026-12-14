import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';

export default function UserPostsPage() {
  const { userId } = useParams();
  const location = useLocation();

  const [posts, setPosts] = useState([]);
  const [userInfo, setUserInfo] = useState(
    location.state?.userName ? { name: location.state.userName } : null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadUserAndPosts() {
      const numericId = Number(userId);
      if (!userId || Number.isNaN(numericId) || numericId <= 0) {
        setError('El identificador de usuario en la URL no es válido.');
        setPosts([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        const postsPromise = fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${numericId}`,
          { signal: controller.signal }
        );

        const userPromise = location.state?.userName
          ? Promise.resolve(null)
          : fetch(`https://jsonplaceholder.typicode.com/users/${numericId}`, {
              signal: controller.signal,
            });

        const [postsResponse, userResponse] = await Promise.all([postsPromise, userPromise]);

        if (!postsResponse.ok) {
          throw new Error(
            `No se pudieron obtener las publicaciones del usuario (HTTP ${postsResponse.status})`
          );
        }

        const postsData = await postsResponse.json();
        const filteredPosts = Array.isArray(postsData)
          ? postsData.filter((post) => Number(post.userId) === numericId)
          : [];

        setPosts(filteredPosts);

        if (userResponse && userResponse.ok) {
          const userData = await userResponse.json();
          if (userData && userData.name) {
            setUserInfo({ name: userData.name, email: userData.email });
          }
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Ocurrió un error al cargar las publicaciones del usuario.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUserAndPosts();
    return () => controller.abort();
  }, [userId, location.state]);

  const authorLabel = userInfo?.name ? `${userInfo.name} (#${userId})` : `Usuario #${userId}`;

  return (
    <section>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <h1 style={{ margin: '0 0 0.35rem 0' }}>Publicaciones de {authorLabel}</h1>
          <p style={{ margin: 0, color: '#475569' }}>
            Vista filtrada por parámetro de ruta (<code>userId</code>).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <Link
            to="/users"
            style={{
              backgroundColor: '#e2e8f0',
              color: '#0f172a',
              padding: '0.55rem 1rem',
              borderRadius: '7px',
              textDecoration: 'none',
              fontWeight: '600',
            }}
          >
            ← Volver a Usuarios
          </Link>
          <Link
            to="/posts"
            style={{
              backgroundColor: '#1d4ed8',
              color: '#ffffff',
              padding: '0.55rem 1rem',
              borderRadius: '7px',
              textDecoration: 'none',
              fontWeight: '600',
            }}
          >
            Ver todas las publicaciones
          </Link>
        </div>
      </div>

      {loading && (
        <div aria-live="polite" style={{ padding: '1rem 0' }}>
          <p style={{ color: '#475569' }}>Cargando publicaciones del usuario...</p>
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            padding: '1.25rem',
            borderRadius: '8px',
          }}
        >
          <h2 style={{ marginTop: 0 }}>No se pudo mostrar el detalle</h2>
          <p style={{ marginBottom: 0 }}>{error}</p>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '1.75rem',
            textAlign: 'center',
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: '1.2rem' }}>No hay publicaciones disponibles</h2>
          <p style={{ color: '#475569', margin: '0 0 1.25rem 0' }}>
            Este usuario aún no cuenta con publicaciones registradas o no se encontraron resultados para
            el filtro aplicado.
          </p>
          <Link
            to="/posts"
            style={{
              display: 'inline-block',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              padding: '0.6rem 1.1rem',
              borderRadius: '7px',
              textDecoration: 'none',
              fontWeight: '600',
            }}
          >
            Ir a Publicaciones
          </Link>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {posts.map((post) => (
            <article
              key={post.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '1.25rem',
              }}
            >
              <h2 style={{ margin: '0 0 0.45rem 0', fontSize: '1.12rem' }}>
                #{post.id} — {post.title}
              </h2>
              <p style={{ margin: 0, color: '#334155', lineHeight: 1.6 }}>{post.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
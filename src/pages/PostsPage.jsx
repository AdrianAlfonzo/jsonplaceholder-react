import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostForm from '../components/PostForm';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingPost, setEditingPost] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(POSTS_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`No se pudieron cargar las publicaciones (HTTP ${response.status})`);
        }

        const data = await response.json();
        setPosts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Error inesperado al cargar publicaciones.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  function notify(type, text) {
    setStatusMessage({ type, text });
  }

  async function handleCreatePost(formData) {
    try {
      setIsSubmitting(true);
      const response = await fetch(POSTS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Error al crear la publicación (HTTP ${response.status})`);
      }

      const created = await response.json();
      const maxId = posts.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
      const newPost = {
        ...formData,
        ...created,
        id: maxId + 1,
      };

      setPosts((prev) => [newPost, ...prev]);
      notify('success', `Publicación "${newPost.title}" creada correctamente.`);
    } catch (err) {
      notify('error', err.message || 'No se pudo crear la publicación.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdatePost(formData) {
    if (!editingPost) return;

    try {
      setIsSubmitting(true);
      const isSimulatedId = Number(editingPost.id) > 100;
      const targetUrl = isSimulatedId ? `${POSTS_URL}/1` : `${POSTS_URL}/${editingPost.id}`;

      const response = await fetch(targetUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify({ id: editingPost.id, ...formData }),
      });

      if (!response.ok) {
        throw new Error(`Error al actualizar la publicación (HTTP ${response.status})`);
      }

      const updatedPost = {
        ...editingPost,
        ...formData,
        id: editingPost.id,
      };

      setPosts((prev) =>
        prev.map((item) => (item.id === editingPost.id ? updatedPost : item))
      );
      setEditingPost(null);
      notify('success', `Publicación #${updatedPost.id} actualizada con éxito.`);
    } catch (err) {
      notify('error', err.message || 'No se pudo actualizar la publicación.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeletePost(post) {
    try {
      const isSimulatedId = Number(post.id) > 100;
      const targetUrl = isSimulatedId ? `${POSTS_URL}/1` : `${POSTS_URL}/${post.id}`;

      const response = await fetch(targetUrl, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Error al eliminar la publicación (HTTP ${response.status})`);
      }

      setPosts((prev) => prev.filter((item) => item.id !== post.id));
      if (editingPost?.id === post.id) {
        setEditingPost(null);
      }
      notify('info', `Publicación #${post.id} eliminada.`);
    } catch (err) {
      notify('error', err.message || 'No se pudo eliminar la publicación.');
    }
  }

  if (loading) {
    return (
      <section aria-live="polite">
        <h2>Publicaciones</h2>
        <p style={{ color: '#475569' }}>Cargando publicaciones...</p>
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
        <h2 style={{ marginTop: 0 }}>Error al cargar publicaciones</h2>
        <p style={{ marginBottom: 0 }}>{error}</p>
      </section>
    );
  }

  const bannerStyles = {
    success: { bg: '#f0fdf4', border: '#bbf7d0', color: '#166534' },
    error: { bg: '#fef2f2', border: '#fecaca', color: '#991b1b' },
    info: { bg: '#eff6ff', border: '#bfdbfe', color: '#1e40af' },
  };

  return (
    <section>
      <div style={{ marginBottom: '1.25rem' }}>
        <h1 style={{ margin: '0 0 0.35rem 0' }}>Gestión de Publicaciones</h1>
        <p style={{ margin: 0, color: '#475569' }}>
          Crea, edita o elimina publicaciones con validación de campos obligatorios.
        </p>
      </div>

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          style={{
            backgroundColor: bannerStyles[statusMessage.type]?.bg || '#f8fafc',
            border: `1px solid ${bannerStyles[statusMessage.type]?.border || '#cbd5e1'}`,
            color: bannerStyles[statusMessage.type]?.color || '#0f172a',
            padding: '0.85rem 1rem',
            borderRadius: '8px',
            marginBottom: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <span>{statusMessage.text}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            style={{
              background: 'transparent',
              border: 'none',
              fontWeight: '700',
              cursor: 'pointer',
              color: 'inherit',
            }}
            aria-label="Cerrar aviso"
          >
            ✕
          </button>
        </div>
      )}

      <PostForm
        editingPost={editingPost}
        onSubmitPost={editingPost ? handleUpdatePost : handleCreatePost}
        onCancelEdit={() => setEditingPost(null)}
        isSubmitting={isSubmitting}
      />

      {posts.length === 0 ? (
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '1.5rem',
            textAlign: 'center',
          }}
        >
          <h3 style={{ marginTop: 0 }}>No hay publicaciones disponibles</h3>
          <p style={{ color: '#475569', marginBottom: 0 }}>
            Actualmente no hay registros para mostrar. Crea una nueva publicación desde el formulario.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {posts.map((post) => (
            <article
              key={post.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '1.2rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '1.1rem' }}>
                  #{post.id} — {post.title}
                </h3>
                <Link
                  to={`/users/${post.userId}/posts`}
                  style={{ fontSize: '0.88rem', color: '#1d4ed8', fontWeight: '600' }}
                >
                  Autor: Usuario #{post.userId} →
                </Link>
              </div>

              <p style={{ margin: '0.4rem 0 1rem 0', color: '#334155', lineHeight: 1.55 }}>
                {post.body}
              </p>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPost(post);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '6px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDeletePost(post)}
                  style={{
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '6px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
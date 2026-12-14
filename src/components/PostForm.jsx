import { useState, useEffect } from 'react';

export default function PostForm({
  editingPost,
  onSubmitPost,
  onCancelEdit,
  isSubmitting,
}) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('1');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title || '');
      setBody(editingPost.body || '');
      setUserId(String(editingPost.userId || 1));
      setErrors({});
    } else {
      setTitle('');
      setBody('');
      setUserId('1');
      setErrors({});
    }
  }, [editingPost]);

  function validateForm() {
    const nextErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'El título es obligatorio y no puede estar vacío.';
    }
    if (!body.trim()) {
      nextErrors.body = 'El contenido de la publicación es obligatorio.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    await onSubmitPost({
      title: title.trim(),
      body: body.trim(),
      userId: Number(userId) || 1,
    });

    if (!editingPost) {
      setTitle('');
      setBody('');
      setErrors({});
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        padding: '1.25rem',
        marginBottom: '1.5rem',
      }}
    >
      <h2 style={{ marginTop: 0, fontSize: '1.2rem' }}>
        {editingPost ? `Editar publicación #${editingPost.id}` : 'Crear nueva publicación'}
      </h2>

      <div style={{ marginBottom: '0.9rem' }}>
        <label
          htmlFor="post-title"
          style={{ display: 'block', fontWeight: '600', marginBottom: '0.35rem' }}
        >
          Título *
        </label>
        <input
          id="post-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
          }}
          placeholder="Escribe un título descriptivo"
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '0.6rem 0.75rem',
            borderRadius: '7px',
            border: errors.title ? '1px solid #dc2626' : '1px solid #cbd5e1',
            fontSize: '0.95rem',
          }}
        />
        {errors.title && (
          <p role="alert" style={{ color: '#dc2626', fontSize: '0.85rem', margin: '0.3rem 0 0 0' }}>
            {errors.title}
          </p>
        )}
      </div>

      <div style={{ marginBottom: '0.9rem' }}>
        <label
          htmlFor="post-body"
          style={{ display: 'block', fontWeight: '600', marginBottom: '0.35rem' }}
        >
          Contenido *
        </label>
        <textarea
          id="post-body"
          rows={4}
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            if (errors.body) setErrors((prev) => ({ ...prev, body: '' }));
          }}
          placeholder="Escribe el cuerpo de la publicación..."
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '0.6rem 0.75rem',
            borderRadius: '7px',
            border: errors.body ? '1px solid #dc2626' : '1px solid #cbd5e1',
            fontSize: '0.95rem',
            fontFamily: 'inherit',
          }}
        />
        {errors.body && (
          <p role="alert" style={{ color: '#dc2626', fontSize: '0.85rem', margin: '0.3rem 0 0 0' }}>
            {errors.body}
          </p>
        )}
      </div>

      <div style={{ marginBottom: '1rem', maxWidth: '220px' }}>
        <label
          htmlFor="post-user"
          style={{ display: 'block', fontWeight: '600', marginBottom: '0.35rem' }}
        >
          ID de Usuario (Autor)
        </label>
        <select
          id="post-user"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={{
            width: '100%',
            padding: '0.55rem 0.75rem',
            borderRadius: '7px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
            <option key={id} value={id}>
              Usuario #{id}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: '#1d4ed8',
            color: '#ffffff',
            border: 'none',
            padding: '0.65rem 1.2rem',
            borderRadius: '7px',
            fontWeight: '600',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting
            ? 'Guardando...'
            : editingPost
              ? 'Guardar cambios'
              : 'Publicar entrada'}
        </button>

        {editingPost && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={isSubmitting}
            style={{
              backgroundColor: '#e2e8f0',
              color: '#0f172a',
              border: 'none',
              padding: '0.65rem 1.1rem',
              borderRadius: '7px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}
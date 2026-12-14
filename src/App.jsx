import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import UsersPage from './pages/UsersPage';
import PostsPage from './pages/PostsPage';
import UserPostsPage from './pages/UserPostsPage';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a' }}>
        <Navbar />
        <main style={{ maxWidth: '1040px', margin: '0 auto', padding: '2rem 1.5rem' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/posts" element={<PostsPage />} />
            <Route path="/users/:userId/posts" element={<UserPostsPage />} />
            <Route
              path="*"
              element={
                <section>
                  <h2>Ruta no encontrada</h2>
                  <p>La página que buscas no existe.</p>
                  <Link to="/">Volver al inicio</Link>
                </section>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
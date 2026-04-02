import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../lib/axios';
import ToastContainer from './Toast';

export default function Layout() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (e) {
      // Continuer à déconnecter côté client même si le serveur échoue
    } finally {
      logout();
      navigate('/login');
    }
  };

  return (
    <>
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Link to="/" className="nav-brand" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em' }}>
            Ma<span style={{ color: 'var(--secondary)' }}>boutique</span>
          </Link>

          {/* Nav Links */}
          <div className="nav-links">
            <Link to="/" className="nav-link">Accueil</Link>

            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link to="/admin" className="nav-link" style={{ color: 'var(--secondary)', fontWeight: 600 }}>
                    ⚙️ Admin
                  </Link>
                )}
                <Link
                  to="/profile"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'var(--surface-alt)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-xl)',
                    padding: '0.375rem 0.875rem',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      width: '1.75rem', height: '1.75rem',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontWeight: 700, fontSize: '0.8rem',
                    }}
                  >
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                  {user?.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                  Connexion
                </Link>
                <Link to="/register" className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── Contenu principal ── */}
      <main className={isAuthPage ? '' : 'container'} style={{ margin: isAuthPage ? 0 : undefined, padding: isAuthPage ? 0 : undefined }}>
        <Outlet />
      </main>

      {/* ── Footer ── */}
      {!isAuthPage && (
        <footer
          style={{
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            padding: '3rem 0 2rem',
            marginTop: '4rem',
          }}
        >
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
              <div>
                <p style={{ fontWeight: 800, fontSize: '1.25rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                  Maboutique
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Votre marketplace nouvelle génération pour acheter et vendre en toute confiance.
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Navigation</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Link to="/" className="nav-link" style={{ fontSize: '0.875rem' }}>Accueil</Link>
                  {!isAuthenticated && <Link to="/register" className="nav-link" style={{ fontSize: '0.875rem' }}>Créer un compte</Link>}
                  {!isAuthenticated && <Link to="/login" className="nav-link" style={{ fontSize: '0.875rem' }}>Se connecter</Link>}
                  {isAuthenticated && <Link to="/profile" className="nav-link" style={{ fontSize: '0.875rem' }}>Mon profil</Link>}
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                © 2026 Maboutique. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      )}

      <ToastContainer />
    </>
  );
}

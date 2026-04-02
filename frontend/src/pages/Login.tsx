import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../lib/axios';
import { toast } from '../components/Toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [generalError, setGeneralError] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setValidationErrors({});
    setLoading(true);
    try {
      const response = await api.post('/login', { email, password });
      login(response.data.user, response.data.token);
      toast('success', `Bienvenue, ${response.data.user.name} !`);
      navigate('/');
    } catch (err: any) {
      if (err.response?.status === 422 && err.response.data.errors) {
        setValidationErrors(err.response.data.errors);
      } else {
        setGeneralError(err.response?.data?.message || 'Identifiants invalides ou problème de connexion.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: 'calc(100vh - 80px)', overflow: 'hidden' }}>
      {/* Moitié Gauche : Formulaire */}
      <div style={{
        width: '50%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'var(--surface)',
        padding: '3rem 4rem',
        overflowY: 'auto',
        borderRight: '1px solid var(--border)',
      }}>
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block', marginBottom: '2rem' }}>
            ← Maboutique
          </Link>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Bon retour !</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Connectez-vous pour accéder à votre compte.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {generalError && (
            <div style={{
              padding: '0.875rem 1rem', marginBottom: '1.5rem', fontSize: '0.875rem',
              color: 'var(--danger)', background: 'rgba(239,68,68,0.08)',
              borderRadius: 'var(--radius-md)', border: '1px solid rgba(239,68,68,0.2)',
              display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500,
            }}>
              ⚠️ {generalError}
            </div>
          )}

          <div className="input-group">
            <label className="input-label">Adresse Email</label>
            <input
              type="email"
              className={`input-field ${validationErrors.email ? 'border-danger' : ''}`}
              placeholder="votre@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={validationErrors.email ? { borderColor: 'var(--danger)', background: 'rgba(239,68,68,0.04)' } : {}}
            />
            {validationErrors.email && <span style={{ fontSize: '0.75rem', color: 'var(--danger)', display: 'block', marginTop: '0.25rem' }}>{validationErrors.email[0]}</span>}
          </div>

          <div className="input-group">
            <label className="input-label">Mot de passe</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={validationErrors.password ? { borderColor: 'var(--danger)', background: 'rgba(239,68,68,0.04)' } : {}}
            />
            {validationErrors.password && <span style={{ fontSize: '0.75rem', color: 'var(--danger)', display: 'block', marginTop: '0.25rem' }}>{validationErrors.password[0]}</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', fontWeight: 700, marginTop: '0.5rem', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? '⏳ Connexion...' : 'Se connecter →'}
          </button>
        </form>

        <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Pas encore de compte ?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            S'inscrire gratuitement
          </Link>
        </p>
      </div>

      {/* Moitié Droite : Visuel */}
      <div style={{ width: '50%', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 50%, var(--secondary) 100%)',
        }} />
        {/* Orbs */}
        <div style={{ position: 'absolute', top: '-5rem', right: '-5rem', width: '25rem', height: '25rem', background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-3rem', left: '-3rem', width: '18rem', height: '18rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '6rem', marginBottom: '1.5rem', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2))' }}>🛒</div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', marginBottom: '1rem', lineHeight: 1.2, letterSpacing: '-0.03em' }}>
            Espace Membre
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.85)', maxWidth: '350px', lineHeight: 1.6 }}>
            Retrouvez vos achats, contactez les vendeurs ou gérez votre boutique en toute simplicité.
          </p>
        </div>
      </div>
    </div>
  );
}

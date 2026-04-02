import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../lib/axios';
import { toast } from '../components/Toast';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [wantsToBeSeller, setWantsToBeSeller] = useState(false);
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
      const response = await api.post('/register', { name, email, password, wants_to_be_seller: wantsToBeSeller });
      login(response.data.user, response.data.token);
      toast('success', `Bienvenue sur Maboutique, ${response.data.user.name} !`);
      navigate('/');
    } catch (err: any) {
      if (err.response?.status === 422 && err.response.data.errors) {
        setValidationErrors(err.response.data.errors);
      } else {
        setGeneralError(err.response?.data?.message || "Erreur de serveur lors de l'inscription.");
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
        padding: '2.5rem 4rem',
        overflowY: 'auto',
        borderRight: '1px solid var(--border)',
      }}>
        <div style={{ marginBottom: '1.75rem' }}>
          <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block', marginBottom: '2rem' }}>
            ← Maboutique
          </Link>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Créer un compte</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Rejoignez des milliers d'acheteurs et vendeurs.</p>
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
            <label className="input-label">Nom d'utilisateur</label>
            <input
              type="text"
              className="input-field"
              placeholder="John Doe"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              style={validationErrors.name ? { borderColor: 'var(--danger)', background: 'rgba(239,68,68,0.04)' } : {}}
            />
            {validationErrors.name && <span style={{ fontSize: '0.75rem', color: 'var(--danger)', display: 'block', marginTop: '0.25rem' }}>{validationErrors.name[0]}</span>}
          </div>

          <div className="input-group">
            <label className="input-label">Email</label>
            <input
              type="email"
              className="input-field"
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
              placeholder="8 caractères minimum"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={validationErrors.password ? { borderColor: 'var(--danger)', background: 'rgba(239,68,68,0.04)' } : {}}
            />
            {validationErrors.password && <span style={{ fontSize: '0.75rem', color: 'var(--danger)', display: 'block', marginTop: '0.25rem' }}>{validationErrors.password[0]}</span>}
          </div>

          {/* Devenir vendeur */}
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '1rem', background: 'var(--surface-alt)',
              borderRadius: 'var(--radius-md)', border: '1px solid var(--border)',
              cursor: 'pointer', marginBottom: '1.25rem',
            }}
            onClick={() => setWantsToBeSeller(v => !v)}
          >
            <div style={{
              width: '1.5rem', height: '1.5rem',
              borderRadius: '0.375rem',
              background: wantsToBeSeller ? 'var(--primary)' : 'transparent',
              border: `2px solid ${wantsToBeSeller ? 'var(--primary)' : 'var(--border)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', flexShrink: 0,
            }}>
              {wantsToBeSeller && <span style={{ color: 'white', fontSize: '0.875rem', fontWeight: 700 }}>✓</span>}
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.1rem' }}>
                Postuler pour devenir Vendeur
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Votre demande sera étudiée par un administrateur
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', fontWeight: 700, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? '⏳ Création du compte...' : "S'inscrire gratuitement →"}
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Déjà un compte ?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Se connecter
          </Link>
        </p>
      </div>

      {/* Moitié Droite : Visuel */}
      <div style={{ width: '50%', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, #7c3aed 0%, var(--primary) 40%, var(--secondary) 100%)',
        }} />
        <div style={{ position: 'absolute', top: '-4rem', left: '-4rem', width: '20rem', height: '20rem', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-5rem', right: '-5rem', width: '25rem', height: '25rem', background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '6rem', marginBottom: '1.5rem', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2))' }}>🚀</div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', marginBottom: '1rem', lineHeight: 1.2, letterSpacing: '-0.03em' }}>
            Bienvenue sur Maboutique
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.85)', maxWidth: '350px', lineHeight: 1.6 }}>
            Rejoignez la marketplace nouvelle génération. Achetez, vendez, échangez.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
            {['✓ Gratuit', '✓ Sécurisé', '✓ Rapide'].map(f => (
              <span key={f} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.875rem', fontWeight: 600 }}>{f}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

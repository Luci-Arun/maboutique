import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null; // ProtectedRoute gère la redirection

  const initials = user?.name
    ?.split(' ')
    .map(p => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?';

  const sellerStatus = (() => {
    if (user?.is_seller_approved) return { label: 'Vendeur Vérifié ✅', color: '#10B981', bg: 'rgba(16,185,129,0.1)' };
    if (user?.wants_to_be_seller) return { label: 'En attente ⏳', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' };
    return { label: 'Acheteur 🛒', color: 'var(--text-secondary)', bg: 'var(--surface-alt)' };
  })();

  return (
    <div className="animate-fade" style={{ maxWidth: '960px', margin: '0 auto', paddingTop: '2rem' }}>
      {/* Header */}
      <div style={{
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 50%, var(--secondary) 100%)',
        padding: '2.5rem',
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Orbs */}
        <div style={{ position: 'absolute', top: '-3rem', right: '-3rem', width: '12rem', height: '12rem', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />

        {/* Avatar */}
        <div style={{
          width: '5rem', height: '5rem', borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          border: '2px solid rgba(255,255,255,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.75rem', fontWeight: 900, color: 'white',
          flexShrink: 0,
        }}>
          {initials}
        </div>

        <div style={{ zIndex: 1 }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'white', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
            {user?.name}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{user?.email}</p>
          <span style={{
            display: 'inline-block',
            padding: '0.25rem 0.875rem',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            borderRadius: '2rem',
            fontSize: '0.8rem',
            fontWeight: 600,
            backdropFilter: 'blur(8px)',
          }}>
            {user?.role === 'admin' ? '⚙️ Administrateur' : '👤 Utilisateur'}
          </span>
        </div>
      </div>

      {/* Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>

        {/* Colonne gauche — Infos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
              Statut du compte
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Rôle</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'capitalize' }}>{user?.role}</span>
              </div>
              <div style={{ height: '1px', background: 'var(--border)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Vendeur</span>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '0.25rem 0.625rem',
                  borderRadius: 'var(--radius-sm)',
                  color: sellerStatus.color,
                  background: sellerStatus.bg,
                }}>
                  {sellerStatus.label}
                </span>
              </div>
            </div>
          </div>

          {/* Lien admin si admin */}
          {user?.role === 'admin' && (
            <Link to="/admin" className="btn btn-primary" style={{ textAlign: 'center', padding: '0.75rem', fontWeight: 700 }}>
              ⚙️ Tableau de bord Admin
            </Link>
          )}
        </div>

        {/* Colonne droite — Activité */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              Mes Informations
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Nom complet', value: user?.name },
                { label: 'Adresse email', value: user?.email },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{row.label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              Mon Activité
            </h3>
            <div style={{
              textAlign: 'center', padding: '2rem',
              background: 'var(--surface-alt)', borderRadius: 'var(--radius-md)',
              border: '2px dashed var(--border)', color: 'var(--text-secondary)',
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📦</div>
              <p style={{ fontWeight: 500 }}>Vos achats et ventes apparaîtront ici.</p>
              <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Fonctionnalité bientôt disponible</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

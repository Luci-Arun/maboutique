import { useState, useEffect, useCallback } from 'react';
import api from '../lib/axios';
import { toast } from '../components/Toast';

type PendingSeller = {
  id: number;
  name: string;
  email: string;
};

type Stats = {
  total_users?: number;
  total_products?: number;
  pending_sellers?: number;
};

export default function AdminDashboard() {
  const [pendingSellers, setPendingSellers] = useState<PendingSeller[]>([]);
  const [stats, setStats] = useState<Stats>({});
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/pending-sellers');
      setPendingSellers(res.data.users ?? res.data ?? []);
      setStats(res.data.stats ?? {});
    } catch {
      toast('error', 'Impossible de charger les données admin.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleApprove = async (userId: number) => {
    setActionLoading(userId);
    try {
      await api.post(`/admin/approve-seller/${userId}`);
      toast('success', 'Vendeur approuvé avec succès !');
      setPendingSellers(prev => prev.filter(s => s.id !== userId));
    } catch {
      toast('error', "Erreur lors de l'approbation.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (userId: number) => {
    setActionLoading(userId);
    try {
      await api.post(`/admin/reject-seller/${userId}`);
      toast('info', 'Demande refusée.');
      setPendingSellers(prev => prev.filter(s => s.id !== userId));
    } catch {
      toast('error', 'Erreur lors du refus.');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '960px', margin: '0 auto', paddingTop: '2rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
          ⚙️ Tableau de bord Admin
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Gérez les demandes vendeurs et supervisez la plateforme.
        </p>
      </div>

      {/* Stats Cards */}
      {Object.keys(stats).length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Utilisateurs', value: stats.total_users ?? '—', icon: '👥', color: 'var(--primary)' },
            { label: 'Produits', value: stats.total_products ?? '—', icon: '📦', color: 'var(--secondary)' },
            { label: 'En attente', value: stats.pending_sellers ?? pendingSellers.length, icon: '⏳', color: '#f59e0b' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '3rem', height: '3rem', borderRadius: 'var(--radius-md)',
                background: `color-mix(in srgb, ${s.color} 12%, transparent)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', flexShrink: 0,
              }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tableau des demandes */}
      <div className="card" style={{ overflow: 'hidden', borderTop: '4px solid var(--primary)' }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>
            Demandes Vendeurs
            <span style={{
              marginLeft: '0.75rem',
              display: 'inline-block',
              padding: '0.15rem 0.625rem',
              background: pendingSellers.length > 0 ? 'rgba(245,158,11,0.15)' : 'var(--surface-alt)',
              color: pendingSellers.length > 0 ? '#f59e0b' : 'var(--text-secondary)',
              borderRadius: '2rem',
              fontSize: '0.75rem',
              fontWeight: 700,
            }}>
              {pendingSellers.length} en attente
            </span>
          </h2>
          <button onClick={fetchData} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.875rem' }}>
            ↻ Actualiser
          </button>
        </div>

        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem', animation: 'pulse 1s infinite' }}>⏳</div>
            Chargement...
          </div>
        ) : pendingSellers.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>✅</div>
            <p style={{ fontWeight: 600 }}>Aucune demande en attente</p>
            <p style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>Toutes les demandes ont été traitées.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--surface-alt)' }}>
                  {['Utilisateur', 'Email', 'Actions'].map(h => (
                    <th key={h} style={{
                      padding: '0.875rem 1.25rem', textAlign: h === 'Actions' ? 'right' : 'left',
                      fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)',
                      textTransform: 'uppercase', letterSpacing: '0.05em',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pendingSellers.map(seller => (
                  <tr key={seller.id} style={{ borderTop: '1px solid var(--border)', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-alt)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '2.25rem', height: '2.25rem', borderRadius: '50%',
                          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'white', fontWeight: 700, fontSize: '0.875rem',
                        }}>
                          {seller.name.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{seller.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{seller.email}</td>
                    <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => handleApprove(seller.id)}
                          disabled={actionLoading === seller.id}
                          className="btn"
                          style={{
                            fontSize: '0.8rem', padding: '0.4rem 0.875rem',
                            background: 'rgba(16,185,129,0.1)', color: '#10B981',
                            border: '1px solid rgba(16,185,129,0.3)', fontWeight: 600,
                            opacity: actionLoading === seller.id ? 0.6 : 1,
                          }}
                        >
                          ✓ Approuver
                        </button>
                        <button
                          onClick={() => handleReject(seller.id)}
                          disabled={actionLoading === seller.id}
                          className="btn"
                          style={{
                            fontSize: '0.8rem', padding: '0.4rem 0.875rem',
                            background: 'rgba(239,68,68,0.1)', color: 'var(--danger)',
                            border: '1px solid rgba(239,68,68,0.3)', fontWeight: 600,
                            opacity: actionLoading === seller.id ? 0.6 : 1,
                          }}
                        >
                          ✕ Refuser
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

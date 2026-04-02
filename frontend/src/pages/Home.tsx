import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/axios';
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard';

type Product = {
  id: number;
  title: string;
  description: string;
  price: string;
  seller: { id: number; name: string };
  likes: any[];
  comments: any[];
};

const HERO_STATS = [
  { value: '1 200+', label: 'Produits' },
  { value: '340+', label: 'Vendeurs' },
  { value: '8 900+', label: 'Acheteurs' },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error('Erreur fetch produits', err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.seller?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade">
      {/* ── Hero Section ── */}
      <section
        style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 50%, var(--secondary) 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '4rem 3rem',
          marginBottom: '3rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Orbs décoratifs */}
        <div style={{
          position: 'absolute', top: '-4rem', right: '-4rem',
          width: '18rem', height: '18rem',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: '-3rem', left: '30%',
          width: '12rem', height: '12rem',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            padding: '0.35rem 1rem',
            borderRadius: '2rem',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            marginBottom: '1.25rem',
            backdropFilter: 'blur(8px)',
          }}>
            🚀 Marketplace Nouvelle Génération
          </span>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.1,
            marginBottom: '1.25rem',
            letterSpacing: '-0.03em',
          }}>
            Achetez & Vendez<br />en toute confiance
          </h1>

          <p style={{
            fontSize: '1.125rem',
            color: 'rgba(255,255,255,0.85)',
            maxWidth: '500px',
            lineHeight: 1.6,
            marginBottom: '2rem',
          }}>
            Découvrez des milliers de produits au meilleur prix, payez en F CFA et échangez directement avec les vendeurs.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn" style={{
              background: 'white',
              color: 'var(--primary)',
              fontWeight: 700,
              padding: '0.875rem 2rem',
              fontSize: '1rem',
              boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
            }}>
              Commencer gratuitement →
            </Link>
            <a href="#catalogue" className="btn" style={{
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              fontWeight: 600,
              padding: '0.875rem 2rem',
              fontSize: '1rem',
              backdropFilter: 'blur(8px)',
            }}>
              Voir le catalogue
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '2.5rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            {HERO_STATS.map(s => (
              <div key={s.label}>
                <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'white' }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Catalogue ── */}
      <section id="catalogue">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Catalogue{!loading && <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>({filtered.length} produits)</span>}
          </h2>

          {/* Barre de recherche */}
          <div style={{ position: 'relative', width: '320px', maxWidth: '100%' }}>
            <span style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', pointerEvents: 'none' }}>🔍</span>
            <input
              type="search"
              placeholder="Rechercher un produit ou vendeur..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field"
              style={{ paddingLeft: '2.5rem', height: '2.75rem' }}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '5rem 2rem',
            border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)',
            color: 'var(--text-secondary)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <p style={{ fontSize: '1rem', fontWeight: 500 }}>
              {search ? `Aucun résultat pour « ${search} »` : 'Aucun produit disponible pour le moment.'}
            </p>
            {search && (
              <button onClick={() => setSearch('')} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                Effacer la recherche
              </button>
            )}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

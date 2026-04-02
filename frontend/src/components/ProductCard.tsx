import { Link } from 'react-router-dom';

type Product = {
  id: number;
  title: string;
  price: string;
  seller: { id: number; name: string };
  likes?: any[];
  comments?: any[];
};

// Génère une couleur de gradient unique et cohérente par produit
function productGradient(id: number): string {
  const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
  ];
  return gradients[id % gradients.length];
}

export function ProductCardSkeleton() {
  return (
    <div className="card" style={{ animation: 'pulse 1.5s ease-in-out infinite' }}>
      <div className="card-img-wrap" style={{ background: 'var(--surface-alt)' }} />
      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ height: '1.2rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', width: '70%' }} />
        <div style={{ height: '0.875rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', width: '45%' }} />
        <div style={{ height: '1.5rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', width: '55%' }} />
        <div style={{ height: '2.5rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-md)' }} />
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card">
      <div
        className="card-img-wrap"
        style={{ background: productGradient(product.id), display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>🛍️</span>
      </div>
      <div className="card-body">
        <h3 className="card-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {product.title}
        </h3>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Vendeur : <strong style={{ color: 'var(--primary)' }}>{product.seller?.name}</strong>
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span className="card-price">{Number(product.price).toLocaleString('fr-FR')} F CFA</span>
          <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span>❤️ {product.likes?.length || 0}</span>
            <span>💬 {product.comments?.length || 0}</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="btn btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
          Voir les détails
        </Link>
      </div>
    </div>
  );
}

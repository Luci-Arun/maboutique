import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from '../components/Toast';

type Comment = {
  id: number;
  content: string;
  user: { name: string };
  created_at: string;
};

type Product = {
  id: number;
  title: string;
  description: string;
  price: string;
  seller: { id: number; name: string };
  comments: Comment[];
};

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
];

export default function ProductDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [likesCount, setLikesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [commenting, setCommenting] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => { fetchProduct(); }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data.product);
      setLikesCount(res.data.likes);
    } catch {
      toast('error', 'Impossible de charger ce produit.');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast('warning', 'Vous devez être connecté pour liker un produit.');
      return;
    }
    try {
      const res = await api.post(`/products/${id}/like`);
      if (res.data.message === 'Produit liké') {
        setLikesCount(prev => prev + 1);
        setLiked(true);
        toast('success', 'Produit ajouté à vos favoris !');
      } else {
        setLikesCount(prev => prev - 1);
        setLiked(false);
        toast('info', 'Like retiré.');
      }
    } catch {
      toast('error', 'Erreur lors du like.');
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommenting(true);
    try {
      await api.post(`/products/${id}/comments`, { content: newComment });
      setNewComment('');
      toast('success', 'Commentaire publié !');
      fetchProduct();
    } catch {
      toast('error', "Erreur lors de l'ajout du commentaire.");
    } finally {
      setCommenting(false);
    }
  };

  if (loading) return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        <div style={{ background: 'var(--surface-alt)', borderRadius: 'var(--radius-xl)', height: '400px', animation: 'pulse 1.5s infinite' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[60, 40, 30, 80, 100].map((w, i) => (
            <div key={i} style={{ height: '1.5rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', width: `${w}%`, animation: 'pulse 1.5s infinite' }} />
          ))}
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😕</div>
      <h2 style={{ color: 'var(--danger)', fontWeight: 700 }}>Produit introuvable</h2>
    </div>
  );

  const gradient = gradients[(product.id || 0) % gradients.length];

  return (
    <div className="animate-fade" style={{ maxWidth: '960px', margin: '0 auto', paddingTop: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>

        {/* Image */}
        <div style={{
          borderRadius: 'var(--radius-xl)',
          background: gradient,
          minHeight: '420px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <span style={{ fontSize: '5rem', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>🛍️</span>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.05)' }} />
        </div>

        {/* Infos */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1.2, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
            {product.title}
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            Vendu par <strong style={{ color: 'var(--primary)' }}>{product.seller?.name}</strong>
          </p>

          <div style={{
            fontSize: '2.5rem',
            fontWeight: 900,
            color: 'var(--primary)',
            marginBottom: '1.5rem',
            letterSpacing: '-0.03em',
          }}>
            {Number(product.price).toLocaleString('fr-FR')} <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>F CFA</span>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '0.75rem' }}>
              Description
            </h3>
            <p style={{ lineHeight: 1.7, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{product.description}</p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
            <button className="btn btn-primary" style={{ flex: 1, padding: '0.875rem', fontSize: '1rem', fontWeight: 700 }}>
              Contacter le Vendeur
            </button>
            <button
              onClick={handleLike}
              className="btn"
              style={{
                padding: '0.875rem 1.25rem',
                background: liked ? 'rgba(239,68,68,0.1)' : 'var(--surface-alt)',
                border: `1px solid ${liked ? '#ef4444' : 'var(--border)'}`,
                color: '#ef4444',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center',
              }}
            >
              {liked ? '❤️' : '🤍'} {likesCount}
            </button>
          </div>
        </div>
      </div>

      {/* Commentaires */}
      <div className="card" style={{ marginTop: '3rem', padding: '2rem', borderTop: '4px solid var(--secondary)' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          Commentaires ({product.comments?.length || 0})
        </h3>

        {isAuthenticated ? (
          <form onSubmit={handleCommentSubmit} style={{ marginBottom: '2rem' }}>
            <textarea
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              className="input-field"
              placeholder="Que pensez-vous de ce produit ?"
              rows={4}
              required
              style={{ resize: 'vertical', marginBottom: '0.75rem' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" disabled={commenting} className="btn btn-primary" style={{ padding: '0.625rem 1.5rem' }}>
                {commenting ? '⏳ Envoi...' : '💬 Publier'}
              </button>
            </div>
          </form>
        ) : (
          <div style={{
            padding: '1rem',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            textAlign: 'center',
            color: '#92400e',
            fontSize: '0.875rem',
            fontWeight: 500,
          }}>
            ⚠️ Connectez-vous pour laisser un commentaire.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {product.comments?.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontStyle: 'italic', padding: '2rem 0' }}>
              Soyez le premier à commenter ce produit !
            </p>
          ) : product.comments?.map(comment => (
            <div key={comment.id} style={{
              padding: '1rem 1.25rem',
              background: 'var(--surface-alt)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.875rem' }}>{comment.user?.name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {new Date(comment.created_at).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

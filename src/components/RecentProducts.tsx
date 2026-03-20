import React from 'react';
import { ProductCard } from './ProductCard';
import headphoneImg from '../assets/headphone.png';
import watchImg from '../assets/smartwatch.png';
import sneakerImg from '../assets/sneaker.png';

const PRODUCTS = [
  { id: '10', name: 'Aether Pods Mono', price: 129, image: headphoneImg, category: 'Audio', rating: 4.5 },
  { id: '11', name: 'Zenith Watch S', price: 249, image: watchImg, category: 'Wearables', rating: 4.4 },
  { id: '12', name: 'Turbo Glide Pro', price: 189, image: sneakerImg, category: 'Footwear', rating: 4.6 },
  { id: '13', name: 'Eclipse Headphones', price: 219, image: headphoneImg, category: 'Audio', rating: 4.7 },
  { id: '14', name: 'Stellar Smartband', price: 89, image: watchImg, category: 'Wearables', rating: 4.3 },
  { id: '15', name: 'Infinity Jogger', price: 139, image: sneakerImg, category: 'Footwear', rating: 4.8 },
];

export const RecentProducts: React.FC = () => {
  return (
    <section className="recent-section">
      <div className="section-header">
        <h2>Recently <span className="gradient-text">Added</span></h2>
        <p>Fresh arrivals in our store</p>
      </div>
      
      <div className="product-grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <style>{`
        .recent-section {
          max-width: 1200px;
          margin: 4rem auto;
          padding: 0 1.5rem;
        }
        .section-header { margin-bottom: 2rem; }
        .section-header h2 { font-size: 2.5rem; font-weight: 800; }
        .section-header p { color: var(--text-muted); margin-top: 0.5rem; }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
          justify-items: center;
        }
      `}</style>
    </section>
  );
};

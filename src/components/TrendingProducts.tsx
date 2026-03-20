import React from 'react';
import { ProductCard } from './ProductCard';
import headphoneImg from '../assets/headphone.png';
import watchImg from '../assets/smartwatch.png';
import sneakerImg from '../assets/sneaker.png';

const PRODUCTS = [
  { id: '1', name: 'Elite Wireless Pro', price: 299, image: headphoneImg, category: 'Audio', rating: 4.9 },
  { id: '2', name: 'Aura Titan Smartwatch', price: 449, image: watchImg, category: 'Wearables', rating: 4.8 },
  { id: '3', name: 'Velocity X Sneaker', price: 159, image: sneakerImg, category: 'Footwear', rating: 4.7 },
  { id: '4', name: 'Crystal Clear Audio', price: 199, image: headphoneImg, category: 'Audio', rating: 4.6 },
  { id: '5', name: 'Modern Timepiece', price: 399, image: watchImg, category: 'Wearables', rating: 4.9 },
];

export const TrendingProducts: React.FC = () => {
  return (
    <section className="trending-section">
      <div className="section-header">
        <h2>Trending <span className="gradient-text">Now</span></h2>
        <p>Most loved products this week</p>
      </div>
      
      <div className="scroll-container">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <style>{`
        .trending-section {
          max-width: 1200px;
          margin: 4rem auto;
          padding: 0 1.5rem;
        }
        .section-header { margin-bottom: 2rem; }
        .section-header h2 { font-size: 2.5rem; font-weight: 800; }
        .section-header p { color: var(--text-muted); margin-top: 0.5rem; }
        .gradient-text {
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </section>
  );
};

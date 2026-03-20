import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <motion.div 
      className="product-card"
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button className="add-to-cart">
          <ShoppingCart size={18} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <div className="product-rating">
            <Star size={14} fill="currentColor" />
            <span>{product.rating}</span>
          </div>
        </div>
      </div>

      <style>{`
        .product-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          width: 280px;
          flex-shrink: 0;
          transition: border-color 0.3s;
        }
        .product-card:hover { border-color: var(--primary); }
        .product-image {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: white; /* Clean background for product images */
        }
        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 1rem;
          transition: transform 0.5s;
        }
        .product-card:hover img { transform: scale(1.1); }
        .add-to-cart {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          background: var(--primary);
          color: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s;
        }
        .product-card:hover .add-to-cart {
          opacity: 1;
          transform: translateY(0);
        }
        .product-info { padding: 1.5rem; }
        .product-category {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 700;
          letter-spacing: 1px;
        }
        .product-name {
          font-size: 1.1rem;
          margin: 0.5rem 0;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .product-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;
        }
        .product-price {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--secondary);
        }
        .product-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--accent);
          font-weight: 600;
        }
      `}</style>
    </motion.div>
  );
};

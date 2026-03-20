import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Elevate Your Style <br />
            With <span className="gradient-text">Globle Shopping</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover the latest trends in fashion and technology. Premium quality products delivered right to your doorstep.
          </motion.p>
          <motion.div 
            className="hero-btns"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className="primary-btn">
              Shop Now <ShoppingBag size={20} />
            </button>
            <button className="secondary-btn">
              Explore Trends <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="blob-bg"></div>
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop" alt="Featured Product" />
        </motion.div>
      </div>

      <style>{`
        .hero {
          padding: 4rem 1.5rem;
          overflow: hidden;
        }
        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4rem;
        }
        @media (max-width: 968px) {
          .hero-container {
            flex-direction: column;
            text-align: center;
          }
        }
        .hero-content h1 {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        @media (max-width: 768px) {
          .hero-content h1 { font-size: 2.5rem; }
        }
        .gradient-text {
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-content p {
          font-size: 1.25rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
          max-width: 500px;
        }
        @media (max-width: 968px) {
          .hero-content p { margin: 0 auto 2rem; }
        }
        .hero-btns {
          display: flex;
          gap: 1.5rem;
        }
        @media (max-width: 968px) {
          .hero-btns { justify-content: center; }
        }
        .primary-btn {
          background: var(--primary);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
        }
        .primary-btn:hover {
          background: var(--primary-hover);
          transform: translateY(-2px);
        }
        .secondary-btn {
          background: var(--bg-card);
          color: var(--text-main);
          border: 1px solid var(--border);
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .secondary-btn:hover {
          transform: translateY(-2px);
        }
        .hero-image {
          position: relative;
          z-index: 1;
        }
        .hero-image img {
          width: 100%;
          max-width: 500px;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        .blob-bg {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120%;
          height: 120%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          filter: blur(80px);
          opacity: 0.15;
          z-index: -1;
          border-radius: 50%;
        }
      `}</style>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, Moon, Sun, Menu, X, Search } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Auth } from './Auth';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">Globle<span className="logo-accent">Shopping</span></span>
        </div>

        <div className="nav-search">
          <Search size={18} />
          <input type="text" placeholder="Search products..." />
        </div>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="icon-btn">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="icon-btn">
            <ShoppingCart size={20} />
            <span className="badge">0</span>
          </button>
          
          {user ? (
            <div className="user-profile">
              <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || user.email}`} alt="User" onClick={logout} />
            </div>
          ) : (
            <button className="icon-btn" onClick={() => setShowAuth(true)}>
              <User size={20} />
            </button>
          )}

          <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <Auth isOpen={showAuth} onClose={() => setShowAuth(false)} />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu"
          >
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">Trending</a>
            <a href="#">Recently Added</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          background: var(--glass);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
          z-index: 1000;
          padding: 0.75rem 0;
        }
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -1px;
        }
        .logo-accent {
          color: var(--primary);
        }
        .nav-search {
          flex: 1;
          max-width: 400px;
          margin: 0 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 99px;
          padding: 0.5rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          display: none; /* Hide on small screens */
        }
        @media (min-width: 768px) {
          .nav-search { display: flex; }
        }
        .nav-search input {
          background: transparent;
          border: none;
          color: var(--text-main);
          width: 100%;
          outline: none;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .icon-btn {
          background: transparent;
          border: none;
          color: var(--text-main);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          transition: background 0.2s;
          position: relative;
        }
        .icon-btn:hover {
          background: var(--bg-card);
        }
        .user-profile {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid var(--primary);
        }
        .user-profile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .badge {
          position: absolute;
          top: 0;
          right: 0;
          background: var(--primary);
          color: white;
          font-size: 0.65rem;
          padding: 0.1rem 0.4rem;
          border-radius: 99px;
          font-weight: bold;
        }
        .menu-btn {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-main);
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .menu-btn { display: block; }
        }
        .mobile-menu {
          background: var(--bg-main);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .mobile-menu a {
          text-decoration: none;
          color: var(--text-main);
          font-weight: 500;
          font-size: 1.1rem;
        }
      `}</style>
    </nav>
  );
};

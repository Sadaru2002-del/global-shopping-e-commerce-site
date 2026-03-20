import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Chrome, Facebook, X, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Auth: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const { signInWithGoogle, signInWithFacebook } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="auth-overlay" onClick={onClose}>
      <motion.div 
        className="auth-modal" 
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
      >
        <button className="close-btn" onClick={onClose}><X size={20} /></button>
        
        <div className="auth-header">
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p>{isLogin ? 'Login to your account to continue' : 'Join Globle Shopping today'}</p>
        </div>

        <div className="auth-social">
          <button className="social-btn google" onClick={signInWithGoogle}>
            <Chrome size={20} />
            <span>Continue with Google</span>
          </button>
          <button className="social-btn facebook" onClick={signInWithFacebook}>
            <Facebook size={20} />
            <span>Continue with Facebook</span>
          </button>
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        <form className="auth-form" onSubmit={e => e.preventDefault()}>
          <div className="input-group">
            <Mail size={18} />
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <Lock size={18} />
            <input type="password" placeholder="Password" required />
          </div>
          
          <button type="submit" className="submit-btn primary-btn" style={{ width: '100%', marginTop: '1rem' }}>
            {isLogin ? 'Login' : 'Sign Up'} <ArrowRight size={20} />
          </button>
        </form>

        <p className="auth-footer">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>
      </motion.div>

      <style>{`
        .auth-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
        }
        .auth-modal {
          background: var(--bg-main);
          width: 100%;
          max-width: 400px;
          border-radius: 24px;
          padding: 2.5rem;
          position: relative;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          border: 1px solid var(--border);
        }
        .close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }
        .auth-header { text-align: center; margin-bottom: 2rem; }
        .auth-header h2 { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.5rem; }
        .auth-header p { color: var(--text-muted); font-size: 0.9rem; }
        
        .auth-social { display: flex; flex-direction: column; gap: 0.75rem; }
        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-card);
          color: var(--text-main);
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
        }
        .social-btn:hover { background: var(--bg-main); transform: translateY(-2px); }
        .social-btn.google:hover { border-color: #4285F4; }
        .social-btn.facebook:hover { border-color: #1877F2; }
        
        .divider {
          text-align: center;
          margin: 1.5rem 0;
          position: relative;
        }
        .divider::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 1px;
          background: var(--border);
          z-index: 0;
        }
        .divider span {
          background: var(--bg-main);
          padding: 0 0.75rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 700;
          position: relative;
          z-index: 1;
        }
        
        .auth-form { display: flex; flex-direction: column; gap: 1rem; }
        .input-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 0 1rem;
        }
        .input-group input {
          width: 100%;
          padding: 0.75rem 0;
          background: transparent;
          border: none;
          color: var(--text-main);
          outline: none;
        }
        .auth-footer {
          margin-top: 1.5rem;
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .auth-footer span {
          color: var(--primary);
          font-weight: 700;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

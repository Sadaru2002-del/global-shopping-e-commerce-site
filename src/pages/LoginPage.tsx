import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Facebook, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const { user, role, signInWithGoogle, signInWithFacebook } = useAuth();
  const [isLogin, setIsLogin] = React.useState(true);

  if (user) {
    if (role === 'admin') return <Navigate to="/admin" replace />;
    if (role === 'user') return <Navigate to="/" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <motion.div 
          className="login-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="login-header">
            <span className="logo-text">Globle<span className="logo-accent">Shopping</span></span>
            <h2>{isLogin ? 'Welcome Back' : 'Join Us'}</h2>
            <p>Access your premium e-commerce experience</p>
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
            
            <button type="submit" className="submit-btn primary-btn" style={{ width: '100%', marginTop: '1rem', height: '56px' }}>
              {isLogin ? 'Login' : 'Sign Up'} <ArrowRight size={20} />
            </button>
          </form>

          <div className="divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <div className="auth-social">
            <button className="social-btn google" onClick={signInWithGoogle}>
              <svg width="20" height="20" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                <path fill="none" d="M0 0h48v48H0z"/>
              </svg>
              <span>Google Marketplace</span>
            </button>
            <button className="social-btn facebook" onClick={signInWithFacebook}>
              <Facebook size={20} fill="#1877F2" color="#1877F2" />
              <span>Facebook Connect</span>
            </button>
          </div>

          <p className="auth-footer">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign Up' : 'Login'}
            </span>
          </p>
        </motion.div>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          background: var(--bg-main);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background-image: radial-gradient(circle at top right, var(--primary) 0%, transparent 20%),
                            radial-gradient(circle at bottom left, var(--secondary) 0%, transparent 20%);
        }
        .login-container { width: 100%; max-width: 450px; }
        .login-card {
          background: var(--bg-card);
          padding: 3rem;
          border-radius: 32px;
          border: 1px solid var(--border);
          box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.25);
        }
        .login-header { text-align: center; margin-bottom: 2.5rem; }
        .login-header .logo-text { font-size: 1.75rem; display: block; margin-bottom: 1.5rem; }
        .login-header h2 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; }
        .login-header p { color: var(--text-muted); }
        
        .auth-social { display: flex; flex-direction: column; gap: 1rem; }
        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 0.85rem;
          border-radius: 16px;
          border: 1px solid var(--border);
          background: var(--bg-main);
          color: var(--text-main);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .social-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.1); }
        
        .divider { text-align: center; margin: 2rem 0; position: relative; }
        .divider::before { content: ''; position: absolute; left: 0; top: 50%; width: 100%; height: 1px; background: var(--border); }
        .divider span { background: var(--bg-card); padding: 0 1rem; font-size: 0.75rem; font-weight: 800; color: var(--text-muted); position: relative; z-index: 1; text-transform: uppercase; letter-spacing: 1px; }
        
        .auth-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .input-group {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--bg-main);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 0 1.25rem;
        }
        .input-group input { width: 100%; padding: 1rem 0; background: transparent; border: none; color: var(--text-main); outline: none; }
        .auth-footer { margin-top: 2rem; text-align: center; color: var(--text-muted); }
        .auth-footer span { color: var(--primary); font-weight: 800; cursor: pointer; }
      `}</style>
    </div>
  );
};

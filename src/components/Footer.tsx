import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="logo-text">Globle<span className="logo-accent">Shopping</span></span>
          <p>Your one-stop destination for premium products and modern lifestyle accessories.</p>
          <div className="social-links">
            <Facebook size={20} />
            <Twitter size={20} />
            <Instagram size={20} />
            <Youtube size={20} />
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Category</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Cart</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <ul>
            <li><MapPin size={18} /> 123 Tech Avenue, Silicon Valley</li>
            <li><Phone size={18} /> +1(555) 000-1234</li>
            <li><Mail size={18} /> support@globle-shopping.com</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 Globle Shopping. All rights reserved.</p>
      </div>

      <style>{`
        .footer {
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          padding: 4rem 1.5rem 2rem;
          margin-top: 4rem;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
        }
        .footer-brand h2 { font-weight: 800; font-size: 1.5rem; margin-bottom: 1rem; }
        .footer-brand p { color: var(--text-muted); line-height: 1.6; max-width: 300px; }
        .social-links { display: flex; gap: 1rem; margin-top: 1.5rem; color: var(--text-muted); cursor: pointer; }
        .social-links svg:hover { color: var(--primary); transition: color 0.2s; }
        
        .footer-links h4, .footer-contact h4 { margin-bottom: 1.5rem; font-weight: 700; }
        .footer-links ul, .footer-contact ul { list-style: none; }
        .footer-links li { margin-bottom: 0.75rem; }
        .footer-links a { text-decoration: none; color: var(--text-muted); transition: color 0.2s; }
        .footer-links a:hover { color: var(--primary); }
        
        .footer-contact li { display: flex; align-items: center; gap: 0.75rem; color: var(--text-muted); margin-bottom: 1rem; }
        
        .footer-bottom {
          max-width: 1200px;
          margin: 4rem auto 0;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      `}</style>
    </footer>
  );
};

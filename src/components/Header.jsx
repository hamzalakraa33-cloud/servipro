import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Trouver un pro', href: '#' },
    { label: 'Catégories', href: '#' },
    { label: 'Comment ça marche', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full" style={{ backgroundColor: '#0D1B2A', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="/" className="text-2xl font-bold transition-colors" style={{ fontFamily: "'DM Serif Display', serif", color: '#C9A84C' }}>
            ServiPro
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex lg:items-center lg:gap-6">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.6)' }}
                onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#" className="text-sm font-medium px-4 py-2 transition-colors"
              style={{ color: 'rgba(255,255,255,0.7)' }}
              onMouseOver={(e) => e.currentTarget.style.color = 'white'}
              onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
            >
              Se connecter
            </a>
            <a href="#"
              className="text-sm font-bold px-5 py-2 rounded-lg transition-all duration-200"
              style={{ backgroundColor: '#C9A84C', color: '#0D1B2A' }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#E8C87A'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#C9A84C'}
            >
              Créer un compte
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex lg:hidden p-2 rounded-md transition-colors"
            style={{ color: 'rgba(255,255,255,0.7)' }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden px-4 py-4 flex flex-col gap-2"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#0D1B2A' }}
          >
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-sm py-2 transition-colors"
                style={{ color: 'rgba(255,255,255,0.7)' }}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-3 mt-1" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <a href="#" className="text-sm py-2 text-center rounded-lg transition-colors"
                style={{ color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                Se connecter
              </a>
              <a href="#" className="text-sm font-bold py-2 text-center rounded-lg"
                style={{ backgroundColor: '#C9A84C', color: '#0D1B2A' }}
              >
                Créer un compte
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

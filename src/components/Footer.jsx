import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0D1B2A', color: 'rgba(255,255,255,0.5)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div>
            <span className="text-xl font-bold block mb-3" style={{ fontFamily: "'DM Serif Display', serif", color: '#C9A84C' }}>
              ServiPro
            </span>
            <p className="text-sm leading-relaxed mb-5">
              La plateforme de mise en relation entre clients et prestataires de services à domicile.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#C9A84C'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {['Trouver un prestataire', 'Toutes les catégories', 'Villes disponibles'].map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Informations</h4>
            <ul className="space-y-2 text-sm">
              {['CGU', 'Politique de confidentialité', 'Mentions légales', 'Cookies'].map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={14} style={{ color: '#C9A84C' }} />
                contact@servipro.fr
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} style={{ color: '#C9A84C' }} />
                01 23 45 67 89
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p>© 2026 ServiPro. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

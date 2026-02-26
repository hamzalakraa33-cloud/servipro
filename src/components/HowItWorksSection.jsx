import React from 'react';
import { Search, Star, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <Search size={24} />,
    title: 'Décrivez votre besoin',
    desc: 'Recherchez un service et une ville, ou parcourez nos catégories pour trouver le bon professionnel.',
  },
  {
    icon: <Star size={24} />,
    title: 'Choisissez un prestataire',
    desc: 'Comparez les profils, les avis et les tarifs. Consultez les disponibilités en temps réel.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Contactez & réservez',
    desc: 'Envoyez une demande de devis directement. Le prestataire vous répond sous 1h en moyenne.',
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ fontFamily: "'DM Serif Display', serif", color: '#0D1B2A' }}>
            Comment ça marche ?
          </h2>
          <p style={{ color: '#4A4A6A' }}>Simple, rapide et efficace</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Connecting line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 w-full h-px left-[55%]"
                  style={{ backgroundColor: '#EAE4D8' }} />
              )}

              <div className="relative inline-flex mb-5">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: '#0D1B2A', color: '#C9A84C' }}>
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
                  style={{ backgroundColor: '#C9A84C', color: '#0D1B2A' }}>
                  {i + 1}
                </span>
              </div>

              <h3 className="font-bold text-lg mb-2" style={{ color: '#0D1B2A' }}>{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#4A4A6A' }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

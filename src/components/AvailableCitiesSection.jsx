import React from 'react';
import { motion } from 'framer-motion';

const cities = [
  { name: 'Paris', count: 3200 },
  { name: 'Lyon', count: 1850 },
  { name: 'Marseille', count: 1620 },
  { name: 'Bordeaux', count: 980 },
  { name: 'Toulouse', count: 1150 },
  { name: 'Lille', count: 890 },
];

const AvailableCitiesSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ fontFamily: "'DM Serif Display', serif", color: '#0D1B2A' }}>
            Disponible dans toute la France
          </h2>
          <p style={{ color: '#4A4A6A' }}>Trouvez un prestataire dans votre ville</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cities.map((city, i) => (
            <motion.button
              key={city.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="p-5 rounded-xl border text-center transition-all duration-200 group"
              style={{ backgroundColor: '#F5F0E8', borderColor: '#EAE4D8' }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#0D1B2A';
                e.currentTarget.style.borderColor = '#0D1B2A';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#F5F0E8';
                e.currentTarget.style.borderColor = '#EAE4D8';
              }}
            >
              <div className="text-2xl mb-2">📍</div>
              <div className="font-bold text-sm transition-colors group-hover:text-white" style={{ color: '#0D1B2A' }}>
                {city.name}
              </div>
              <div className="text-xs mt-1 transition-colors group-hover:text-white/50" style={{ color: '#8080A0' }}>
                {city.count.toLocaleString()} prestataires
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AvailableCitiesSection;

import React from 'react';
import { Star, MapPin, Shield, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const providers = [
  { id: 1, name: 'Marc Lefebvre', initials: 'ML', job: 'Plombier · Chauffagiste', rating: 4.9, reviews: 127, city: 'Paris 11e', price: 80, unit: 'h', verified: true, available: true, tags: ['Urgence', 'Chauffe-eau'] },
  { id: 2, name: 'Sophie Renard', initials: 'SR', job: 'Électricienne certifiée', rating: 4.8, reviews: 94, city: 'Lyon 6e', price: 75, unit: 'h', verified: true, available: true, tags: ['Tableau élec.', 'Domotique'] },
  { id: 3, name: 'Pierre Martin', initials: 'PM', job: 'Jardinier paysagiste', rating: 4.9, reviews: 68, city: 'Bordeaux', price: 45, unit: 'h', verified: true, available: false, tags: ['Taille', 'Pelouse'] },
  { id: 4, name: 'Amina Diallo', initials: 'AD', job: 'Agent d\'entretien', rating: 4.7, reviews: 203, city: 'Marseille', price: 22, unit: 'h', verified: true, available: true, tags: ['Domicile', 'Bureaux'] },
];

const TopProvidersSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'DM Serif Display', serif", color: '#0D1B2A' }}>
              Prestataires les mieux notés
            </h2>
            <p className="mt-2" style={{ color: '#4A4A6A' }}>
              Des professionnels de confiance recommandés par nos utilisateurs
            </p>
          </div>
          <a href="#" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold transition-colors"
            style={{ color: '#0D1B2A' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#C9A84C'}
            onMouseOut={(e) => e.currentTarget.style.color = '#0D1B2A'}
          >
            Voir tous <ChevronRight size={16} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {providers.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(13,27,42,0.12)' }}
              className="rounded-xl overflow-hidden cursor-pointer transition-all duration-200"
              style={{ backgroundColor: 'white', border: '1px solid #EAE4D8' }}
            >
              {/* Card top */}
              <div className="p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                    style={{ backgroundColor: '#0D1B2A', color: '#C9A84C' }}>
                    {p.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm truncate" style={{ color: '#0D1B2A' }}>{p.name}</span>
                      {p.verified && <Shield size={12} className="text-green-500 flex-shrink-0" />}
                    </div>
                    <div className="text-xs mt-0.5 truncate" style={{ color: '#4A4A6A' }}>{p.job}</div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11}
                        style={{ color: i < Math.floor(p.rating) ? '#C9A84C' : '#EAE4D8',
                          fill: i < Math.floor(p.rating) ? '#C9A84C' : '#EAE4D8' }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold" style={{ color: '#0D1B2A' }}>{p.rating}</span>
                  <span className="text-xs" style={{ color: '#8080A0' }}>({p.reviews})</span>
                </div>

                {/* City */}
                <div className="flex items-center gap-1.5 text-xs mb-4" style={{ color: '#8080A0' }}>
                  <MapPin size={11} />
                  {p.city}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-md" style={{ backgroundColor: '#F5F0E8', color: '#4A4A6A' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card bottom */}
              <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: '1px solid #EAE4D8' }}>
                <div>
                  <span className="font-bold" style={{ color: '#0D1B2A' }}>{p.price}€</span>
                  <span className="text-xs" style={{ color: '#8080A0' }}>/{p.unit}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${p.available ? 'bg-green-400' : 'bg-gray-300'}`} />
                  <span className="text-xs" style={{ color: '#8080A0' }}>
                    {p.available ? 'Disponible' : 'Indisponible'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#"
            className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-lg transition-all duration-200"
            style={{ backgroundColor: '#0D1B2A', color: '#E8C87A' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1E3050'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0D1B2A'}
          >
            Voir tous les prestataires <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TopProvidersSection;

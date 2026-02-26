import React from 'react';
import { Wrench, Zap, Leaf, Sparkles, Truck, Monitor, Hammer, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const CategoriesSection = () => {
  const categories = [
    { name: 'Plomberie', icon: Wrench, count: 842 },
    { name: 'Électricité', icon: Zap, count: 634 },
    { name: 'Jardinage', icon: Leaf, count: 521 },
    { name: 'Ménage', icon: Sparkles, count: 1240 },
    { name: 'Déménagement', icon: Truck, count: 312 },
    { name: 'Informatique', icon: Monitor, count: 428 },
    { name: 'Bricolage', icon: Hammer, count: 694 },
    { name: 'Cours', icon: BookOpen, count: 876 },
  ];

  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ fontFamily: "'DM Serif Display', serif", color: '#0D1B2A' }}>
            Nos catégories de services
          </h2>
          <p style={{ color: '#4A4A6A' }}>Trouvez rapidement le professionnel qu'il vous faut</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="group flex flex-col items-center gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer"
                style={{ backgroundColor: 'white', borderColor: '#EAE4D8' }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#0D1B2A';
                  e.currentTarget.style.borderColor = '#0D1B2A';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.borderColor = '#EAE4D8';
                }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200 group-hover:bg-white/10"
                  style={{ backgroundColor: '#F5F0E8' }}>
                  <Icon size={22} style={{ color: '#0D1B2A' }} className="group-hover:text-white transition-colors" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-semibold transition-colors group-hover:text-white" style={{ color: '#0D1B2A' }}>
                    {cat.name}
                  </div>
                  <div className="text-xs mt-0.5 transition-colors group-hover:text-white/50" style={{ color: '#8080A0' }}>
                    {cat.count} pros
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;

import React, { useState } from 'react';
import { Search, MapPin, Shield, Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const HeroSection = () => {
  const [service, setService] = useState('');
  const [city, setCity] = useState('');
  const { toast } = useToast();

  const handleSearch = (e) => {
    e.preventDefault();
    toast({
      title: "Recherche",
      description: "🚧 La fonctionnalité de recherche arrive bientôt !"
    });
  };

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: '#0D1B2A' }}>
      {/* Background pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23C9A84C' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ backgroundColor: '#C9A84C' }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-5 blur-3xl" style={{ backgroundColor: '#C9A84C' }} />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm mb-8"
            style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#E8C87A' }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            12 000+ prestataires vérifiés en France
          </motion.div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'DM Serif Display', serif" }}>
            Trouvez le professionnel{' '}
            <span style={{ color: '#C9A84C' }}>idéal</span>
            <br />près de chez vous
          </h1>

          <p className="text-lg text-white/50 max-w-xl mx-auto mb-10">
            Plombier, électricien, jardinier… Des milliers de professionnels qualifiés pour tous vos besoins à domicile.
          </p>

          {/* Search bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto mb-10"
          >
            <div className="bg-white rounded-2xl p-2 shadow-2xl flex flex-col sm:flex-row gap-2">
              <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl" style={{ backgroundColor: '#F5F0E8' }}>
                <Search size={18} className="shrink-0" style={{ color: '#8080A0' }} />
                <input
                  type="text"
                  placeholder="Quel service recherchez-vous ?"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm"
                  style={{ color: '#1A1A2E' }}
                />
              </div>
              <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl" style={{ backgroundColor: '#F5F0E8' }}>
                <MapPin size={18} className="shrink-0" style={{ color: '#8080A0' }} />
                <input
                  type="text"
                  placeholder="Ville ou code postal"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm"
                  style={{ color: '#1A1A2E' }}
                />
              </div>
              <button
                type="submit"
                className="font-bold px-8 py-3 rounded-xl transition-all duration-200 text-sm whitespace-nowrap"
                style={{ backgroundColor: '#0D1B2A', color: '#E8C87A' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1E3050'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0D1B2A'}
              >
                Rechercher
              </button>
            </div>
          </motion.form>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center justify-center gap-6 flex-wrap"
          >
            {[
              { icon: <Shield size={14} />, text: "Prestataires vérifiés" },
              { icon: <Star size={14} />, text: "Avis authentiques" },
              { icon: <Clock size={14} />, text: "Réponse sous 1h" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                <span style={{ color: '#C9A84C' }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

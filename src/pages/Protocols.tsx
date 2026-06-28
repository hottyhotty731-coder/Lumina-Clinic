import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { specialties as initialSpecialties } from '../data';
import { CellularRegenerationModel, InteractiveFaceGrid } from '../components/Specialized';

export const ProtocolsPage = () => {
  const [specialtiesList, setSpecialtiesList] = useState(initialSpecialties);

  useEffect(() => {
    const fetchSpecs = async () => {
      try {
        const res = await fetch('/api/specialties');
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) setSpecialtiesList(data);
        }
      } catch (err) {
        console.error('Failed to fetch specialties:', err);
      }
    };
    fetchSpecs();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="pt-40 pb-24 px-6 md:px-12 bg-clinic-charcoal min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-24"
        >
          <span className="editorial-tag text-clinic-gold mb-6">Medical Directory</span>
          <h1 className="text-6xl md:text-8xl font-light uppercase tracking-tighter leading-none mb-8">
            Advanced <br /> <span className="italic font-medium text-clinic-gold">Protocols.</span>
          </h1>
          <p className="max-w-2xl text-clinic-marble/60 text-lg font-light serif italic leading-relaxed">
            Our interventions are not merely treatments; they are fundamental recalibrations of the human biological trajectory. Detailed below are our core pillars of excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-24">
          {specialtiesList.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-t border-white/5 pt-24"
            >
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="text-clinic-gold">{item.icon}</div>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-clinic-gold/60">ID: {item.id}</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif italic">{item.title}</h2>
                <p className="text-clinic-marble/80 text-xl font-light leading-relaxed max-w-xl">
                  {item.extendedDescription}
                </p>
                <div className="space-y-4 pt-8">
                   <div className="flex justify-between border-b border-white/5 pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-clinic-gold/40">Investment</span>
                      <span className="text-sm font-mono tracking-wider">{item.pricing}</span>
                   </div>
                   <div className="flex justify-between border-b border-white/5 pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-clinic-gold/40">Practitioner</span>
                      <span className="text-sm">{item.practitioner}</span>
                   </div>
                   <div className="flex justify-between border-b border-white/5 pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-clinic-gold/40">Duration</span>
                      <span className="text-sm">{item.duration || 'Session Based'}</span>
                   </div>
                </div>
              </div>
              <div className="aspect-[4/5] bg-white/[0.02] border border-white/5 flex items-center justify-center overflow-hidden">
                 {item.id === '01' && <CellularRegenerationModel />}
                 {item.id === '03' && <InteractiveFaceGrid />}
                 {item.id === '02' && (
                    <div className="text-center space-y-4">
                       <motion.div 
                         animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                         transition={{ duration: 4, repeat: Infinity }}
                         className="w-32 h-32 border border-clinic-gold/20 rounded-full mx-auto"
                       />
                       <span className="text-[10px] uppercase tracking-[0.5em] text-clinic-gold/40">Regenerative Signal</span>
                    </div>
                 )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

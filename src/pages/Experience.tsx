import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MedicalReveal } from '../components/Specialized';

export const ExperiencePage = () => {
  const [siteConfig, setSiteConfig] = React.useState<any>(null);
  const { scrollY } = useScroll();

  React.useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => setSiteConfig(data))
      .catch(err => console.error('Config fetch error:', err));
  }, []);

  const y1 = useTransform(scrollY, [0, 800], [0, 150]);
  const y2 = useTransform(scrollY, [0, 800], [0, -50]);
  const y3 = useTransform(scrollY, [500, 1500], [50, -100]);

  const villasImg = siteConfig?.experienceImages?.find((img: any) => img.id === 'villas')?.url || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200";
  const suitesImg = siteConfig?.experienceImages?.find((img: any) => img.id === 'suites')?.url || "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200";
  
  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="bg-clinic-charcoal text-clinic-marble min-h-screen"
    >
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-24"
          >
            <span className="editorial-tag text-clinic-gold mb-6">The Sanctuary</span>
            <h1 className="text-6xl md:text-8xl font-light uppercase tracking-tighter leading-none mb-8 text-white">
              Absolute <br /> <span className="italic font-medium text-clinic-gold">Isolation.</span>
            </h1>
            <p className="max-w-2xl text-white/60 text-lg font-light serif italic leading-relaxed">
              Every detail of our global sanctuaries is architected to eliminate friction, ensuring your biological recalibration occupies the entirety of your focus.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
               style={{ y: y1 }}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="aspect-video bg-white/5 border border-white/10 overflow-hidden relative group"
            >
               <img src={villasImg} className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 group-hover:opacity-80 transition-all duration-1000" loading="lazy" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 bg-gradient-to-t from-clinic-charcoal via-transparent to-transparent opacity-80" />
               <div className="absolute bottom-6 left-6">
                 <h3 className="text-2xl font-serif italic text-white mb-2">Private Villas</h3>
                 <p className="text-[10px] uppercase tracking-widest text-clinic-gold">Zurich • Kyoto • Aspen</p>
               </div>
            </motion.div>
            <motion.div 
               style={{ y: y2 }}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
               className="aspect-video bg-white/5 border border-white/10 overflow-hidden relative group"
            >
               <img src={suitesImg} className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 group-hover:opacity-80 transition-all duration-1000" loading="lazy" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 bg-gradient-to-t from-clinic-charcoal via-transparent to-transparent opacity-80" />
               <div className="absolute bottom-6 left-6">
                 <h3 className="text-2xl font-serif italic text-white mb-2">Regenerative Suites</h3>
                 <p className="text-[10px] uppercase tracking-widest text-clinic-gold">Hyperbaric • Cryo • Light</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 border-t border-white/5">
             <motion.div 
                style={{ y: y3 }}
                className="max-w-7xl mx-auto flex flex-col items-center text-center"
             >
            <span className="editorial-tag text-clinic-gold mb-6">Concierge</span>
            <h2 className="text-4xl md:text-6xl font-light uppercase tracking-tighter mb-12 text-white">
                Logistical <span className="italic font-medium text-clinic-gold">Mastery.</span>
            </h2>
            <p className="max-w-xl text-white/50 font-light leading-relaxed mb-12">
                From private aviation routing to encrypted biometric synchronization across our global network, our elite concierge operates invisibly to ensure total sovereignty over your time and presence.
            </p>
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-4xl opacity-60 mt-12"
            >
                <motion.div whileHover={{ y: -5 }} className="p-8 border border-white/10 space-y-4 mouse-crosshair">
                   <div className="text-clinic-gold text-2xl font-serif italic">01</div>
                   <h4 className="text-[10px] uppercase tracking-widest">Global Transport</h4>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="p-8 border border-white/10 space-y-4 mouse-crosshair">
                   <div className="text-clinic-gold text-2xl font-serif italic">02</div>
                   <h4 className="text-[10px] uppercase tracking-widest">Digital Blackout</h4>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="p-8 border border-white/10 space-y-4 mouse-crosshair">
                   <div className="text-clinic-gold text-2xl font-serif italic">03</div>
                   <h4 className="text-[10px] uppercase tracking-widest">Culinary Synergy</h4>
                </motion.div>
            </motion.div>
         </motion.div>
      </section>
    </motion.div>
  );
};

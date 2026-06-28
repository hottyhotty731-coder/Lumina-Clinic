import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const PhilosophyPage = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="pt-40 pb-24 min-h-screen bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl"
        >
          <span className="editorial-tag text-clinic-gold mb-6">Our Ethos</span>
          <h1 className="text-6xl md:text-8xl font-light uppercase tracking-tighter leading-none mb-12 text-clinic-charcoal">
            The Architecture <br /> <span className="italic font-medium text-clinic-gold">of Time.</span>
          </h1>
        </motion.div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <motion.div style={{ y: y1 }} className="aspect-[3/4] overflow-hidden grayscale">
                <img 
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200" 
                    alt="Research Facility" 
                    className="w-full h-full object-cover"
                />
            </motion.div>
            <div className="space-y-8">
                <h2 className="text-4xl font-serif italic text-clinic-charcoal">Biological Sovereignty</h2>
                <p className="text-lg text-clinic-charcoal/60 font-light leading-relaxed">
                    At Lumina, we believe that chronological age is merely a suggestion—a metric of time lived, not a mandate of physiological degradation. Our philosophy is rooted in the pursuit of absolute biological sovereignty. We do not arrest aging; we engineer its reversal.
                </p>
                <div className="w-12 h-[1px] bg-clinic-gold" />
                <p className="text-lg text-clinic-charcoal/60 font-light leading-relaxed">
                    By merging multi-omic cellular mapping with bespoke architectural interventions, we treat the human body not as a finite vessel, but as a continuously optimizable system.
                </p>
            </div>
        </div>

        <div className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div className="space-y-8 order-2 md:order-1">
                <h2 className="text-4xl font-serif italic text-clinic-charcoal">The Ascendant Standard</h2>
                <p className="text-lg text-clinic-charcoal/60 font-light leading-relaxed">
                    Privacy, precision, and performance. Our sanctuaries operate as 'Dark Zones'—free from the intrusions of the modern world. Here, within these highly secure and meticulously designed environments, your recalibration happens invisibly.
                </p>
                <div className="w-12 h-[1px] bg-clinic-gold" />
                <p className="text-lg text-clinic-charcoal/60 font-light leading-relaxed">
                    We cater exclusively to the sovereign individual who demands to curate every aspect of their existence, including the rhythm of their own cellular clock.
                </p>
            </div>
            <motion.div style={{ y: y2 }} className="aspect-square overflow-hidden grayscale order-1 md:order-2">
                <img 
                    src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1200" 
                    alt="Molecular Structure" 
                    className="w-full h-full object-cover"
                />
            </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

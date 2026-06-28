import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Clock, 
  Sparkles,
  Zap,
  ShieldCheck,
  ChevronRight,
  ArrowUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { specialties, faqs } from '../data';
import { MedicalReveal } from '../components/Specialized';

const FAQItem = ({ question, answer }: { question: string, answer: string, key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-clinic-charcoal/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between group text-left"
      >
        <span className="text-xl md:text-2xl font-light text-clinic-charcoal group-hover:text-clinic-gold transition-colors duration-500 uppercase tracking-tighter">
          {question}
        </span>
        <div className="ml-6 flex-shrink-0">
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.5, ease: "anticipate" }}
          >
            {isOpen ? (
              <ChevronRight size={20} className="text-clinic-gold rotate-90" />
            ) : (
              <ChevronRight size={20} className="text-clinic-charcoal/20 group-hover:text-clinic-gold transition-colors duration-500" />
            )}
          </motion.div>
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pr-12">
              <p className="text-lg font-light text-clinic-charcoal/60 serif italic leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const HomePage = () => {
  const [specialtiesList, setSpecialtiesList] = useState(specialties);
  const [siteConfig, setSiteConfig] = useState<any>(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [specRes, configRes] = await Promise.all([
          fetch('/api/specialties'),
          fetch('/api/config')
        ]);
        if (specRes.ok) {
          const specData = await specRes.json();
          if (specData && specData.length > 0) setSpecialtiesList(specData);
        }
        if (configRes.ok) {
          setSiteConfig(await configRes.json());
        }
      } catch (err) {
        console.error('Failed to fetch data:', err);
      }
    };
    fetchData();
  }, []);

  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroScale = useTransform(scrollY, [0, 1000], [1, 1.15]);
  const textY = useTransform(scrollY, [0, 1000], [0, -100]);
  
  const philosophyImgY = useTransform(scrollY, [200, 1200], [100, -100]);
  const specialtiesY = useTransform(scrollY, [1000, 2000], [50, -50]);
  const locationImgY = useTransform(scrollY, [2000, 3000], [100, -100]);
  
  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="bg-clinic-charcoal"
    >
      {/* Hero Section */}
      <section className="relative h-[110vh] overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 z-0 bg-clinic-charcoal"
        >
          {siteConfig?.heroVideo ? (
            <video 
               autoPlay 
               muted 
               loop 
               playsInline
               poster={siteConfig.heroPoster || "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2000"}
               className="w-full h-full object-cover opacity-40 grayscale"
            >
               <source src={siteConfig.heroVideo} type="video/mp4" />
            </video>
          ) : (
            <img 
              src={siteConfig?.heroPoster || "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2000"} 
              alt="Lumina Sanctuary" 
              className="w-full h-full object-cover grayscale opacity-40"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-clinic-charcoal/80 via-transparent to-clinic-charcoal" />
        </motion.div>

        <motion.div 
          style={{ y: textY }}
          className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="editorial-tag text-clinic-gold mb-8"
          >
            Exclusivity Protocol
          </motion.span>
          <h1 className="text-5xl sm:text-6xl md:text-9xl font-light leading-[0.85] mb-12 tracking-tighter uppercase text-white">
            <MedicalReveal text="Sovereignty" delay={0.2} />
            <MedicalReveal text="Over Time." className="italic font-medium text-clinic-gold" delay={0.4} italic={true} />
          </h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
            className="flex flex-col md:flex-row items-center justify-center gap-12 mt-12"
          >
            <Link to="/protocols" className="group flex items-center gap-4 text-clinic-gold">
               <span className="text-[10px] uppercase tracking-[0.4em]">Explore Protocols</span>
               <div className="w-12 h-[1px] bg-clinic-gold group-hover:w-24 transition-all duration-700" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Philosophy Preview */}
      <section className="py-32 px-6 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                  <span className="editorial-tag text-clinic-gold">Our Philosophy</span>
                  <h2 className="text-5xl md:text-7xl font-light text-clinic-charcoal uppercase tracking-tighter leading-none">
                     Biological <br /> <span className="italic font-medium text-clinic-gold">Honesty.</span>
                  </h2>
                  <p className="text-xl text-clinic-charcoal/60 font-light leading-relaxed serif italic">
                     "{siteConfig?.manifesto || "We do not treat symptoms; we recalibrate existence. Lumina is where the apex of scientific possibility meets the absolute standard of human comfort."}"
                  </p>
                  <Link to="/philosophy" className="inline-block border-b border-clinic-gold pb-2 text-[10px] uppercase tracking-[0.4em] font-bold">Discover the ethos</Link>
              </div>
              <motion.div style={{ y: philosophyImgY }} className="aspect-square bg-clinic-charcoal relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover grayscale opacity-50 hover:opacity-80 transition-opacity duration-1000"
                  />
                  <div className="absolute inset-0 border-[20px] border-white" />
              </motion.div>
          </div>
      </section>

      {/* Specialties Preview */}
      <section className="py-32 bg-clinic-charcoal text-white px-6">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-24">
                <h2 className="text-6xl font-light uppercase tracking-tighter">Core <br /> <span className="italic font-medium text-clinic-gold">Pillars.</span></h2>
                <Link to="/protocols" className="text-[10px] uppercase tracking-[0.4em] mb-4 opacity-40 hover:opacity-100 transition-opacity">View All Protocols</Link>
            </div>
            
            <motion.div style={{ y: specialtiesY }} className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {specialtiesList.slice(0, 3).map((item, i) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="group cursor-pointer select-none"
                    >
                        <div className="aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 mb-8 border border-white/5">
                            <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                        </div>
                        <h3 className="text-2xl font-serif italic mb-2">{item.title}</h3>
                        <p className="text-white/40 text-sm font-light leading-relaxed mb-6">{item.description}</p>
                        <Link to="/protocols" className="text-[10px] uppercase tracking-[0.4em] text-clinic-gold opacity-0 group-hover:opacity-100 transition-all">Explore</Link>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 bg-white min-h-screen">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24">
              <div className="lg:col-span-5 relative">
                  <div className="sticky top-40">
                      <span className="editorial-tag text-clinic-gold mb-6">Clarifications</span>
                      <h2 className="text-5xl font-light text-clinic-charcoal uppercase tracking-tighter leading-none mb-8">
                          Protocol <br /> <span className="italic font-medium text-clinic-gold">Inquiries.</span>
                      </h2>
                      <p className="text-xl text-clinic-charcoal/40 font-light leading-relaxed serif italic">
                          "Transparency in our methods is as vital as the methods themselves."
                      </p>
                  </div>
              </div>
              <div className="lg:col-span-7 pt-12 lg:pt-0">
                  <div className="border-t border-clinic-charcoal/5">
                      {faqs.map((faq, i) => (
                          <FAQItem key={i} question={faq.question} answer={faq.answer} />
                      ))}
                  </div>
              </div>
          </div>
      </section>

      {/* Location Section */}
      <section className="py-32 px-6 bg-clinic-charcoal text-white border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
                <span className="editorial-tag text-clinic-gold mb-6">Global Nodes</span>
                <h2 className="text-5xl font-light uppercase tracking-tighter leading-none mb-8">
                    Secure <br /> <span className="italic font-medium text-clinic-gold">Facilities.</span>
                </h2>
                <div className="space-y-6">
                    {(siteConfig?.locations || []).map((loc: any, idx: number) => (
                      <div key={idx} className={`${idx === siteConfig.locations.length - 1 ? '' : 'border-b border-white/10 pb-6'}`}>
                        <h4 className="text-2xl font-serif italic mb-2">Lumina {loc.city}</h4>
                        <p className="text-white/40 font-light text-sm">{loc.address}</p>
                      </div>
                    ))}
                    {!siteConfig?.locations && (
                      <>
                        <div className="border-b border-white/10 pb-6">
                            <h4 className="text-2xl font-serif italic mb-2">Lumina Zurich (HQ)</h4>
                            <p className="text-white/40 font-light text-sm">Bahnhofstrasse 1, 8001 Zürich, Switzerland</p>
                        </div>
                        <div className="border-b border-white/10 pb-6">
                            <h4 className="text-2xl font-serif italic mb-2">Lumina Kyoto</h4>
                            <p className="text-white/40 font-light text-sm">Arashiyama, Ukyo Ward, Kyoto, Japan</p>
                        </div>
                         <div className="pb-6">
                            <h4 className="text-2xl font-serif italic mb-2">Lumina Aspen</h4>
                            <p className="text-white/40 font-light text-sm">Red Mountain, Aspen, Colorado, USA</p>
                        </div>
                      </>
                    )}
                </div>
            </div>
            <motion.div style={{ y: locationImgY }} className="w-full lg:w-1/2 aspect-square relative overflow-hidden border border-white/10 group">
                <img 
                   src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200"
                   className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 group-hover:opacity-80 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-clinic-charcoal/20 mix-blend-multiply" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                   <div className="w-4 h-4 bg-clinic-gold rounded-full animate-ping absolute inset-0" />
                   <div className="w-4 h-4 bg-clinic-gold rounded-full relative z-10" />
                </div>
            </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

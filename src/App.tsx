import { Routes, Route, useLocation, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { 
  Menu, 
  Instagram, 
  Linkedin,
  Twitter,
  Facebook,
  Youtube
} from 'lucide-react';
import { useState, useEffect } from 'react';
import React from 'react';

// Components
import { HomePage } from './pages/Home';
import { ProtocolsPage } from './pages/Protocols';
import { AdminPage } from './pages/Admin';
import { PhilosophyPage } from './pages/Philosophy';
import { ExperiencePage } from './pages/Experience';

const GlobalProgressBar = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 h-[2px] bg-clinic-gold z-[200] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(true);

  useEffect(() => {
    // Check if pointer is fine (mouse/trackpad)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsPointerFine(mediaQuery.matches);

    const moveCursor = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.onclick || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    
    const mouseDown = () => setIsClicking(true);
    const mouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', mouseDown);
    window.addEventListener('mouseup', mouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', mouseDown);
      window.removeEventListener('mouseup', mouseUp);
    };
  }, []);

  if (!isPointerFine) return null;

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 border border-clinic-gold rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        animate={{ 
          x: position.x - 16, 
          y: position.y - 16,
          scale: isHovering ? 2.5 : 1,
          opacity: isClicking ? 0.3 : 0.8
        }}
        transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.5 }}
      />
      <motion.div 
        className="fixed top-0 left-0 w-1 h-1 bg-clinic-gold rounded-full pointer-events-none z-[9999] hidden md:block"
        animate={{ 
          x: position.x - 2, 
          y: position.y - 2,
        }}
        transition={{ type: "spring", damping: 10, stiffness: 1000, mass: 0.1 }}
      />
    </>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Philosophy', href: '/philosophy' },
  { name: 'Experience', href: '/experience' },
  { name: 'Protocols', href: '/protocols' },
];

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    focus: 'longevity',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.status === 429) {
        alert('Active protocol transmission detected. Please wait for synchronization.');
        return;
      }
      
      if (!response.ok) throw new Error('Submission failed');
      
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', phone: '', focus: 'longevity', message: '' });
        }, 500);
      }, 2500);
    } catch (err) {
      console.error('Booking error:', err);
      alert('Application failed to transmit to secure node. Please check your network stability.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex justify-end"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.8 }}
            className="relative w-full max-w-md bg-clinic-charcoal border-l border-white/5 h-full overflow-y-auto px-8 py-16 flex flex-col"
          >
            <button className="absolute top-8 right-8 text-white/50 hover:text-white uppercase tracking-widest text-[10px]" onClick={onClose}>
              Close [X]
            </button>
            <span className="editorial-tag text-clinic-gold mb-6">Initiate Protocol</span>
            <h2 className="text-3xl font-light text-white uppercase tracking-tighter mb-12">
              Apply for <br/> <span className="italic font-serif text-clinic-gold">Evaluation.</span>
            </h2>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-full border border-clinic-gold flex items-center justify-center text-clinic-gold mb-4">
                  ✓
                </div>
                <h3 className="text-xl font-light text-white uppercase">Application Received</h3>
                <p className="text-sm text-white/50 font-light max-w-[250px]">
                  Our concierge team will review your details and contact you via secure channels shortly.
                </p>
              </motion.div>
            ) : (
              <form className="space-y-8 flex-1" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block">Designated Name <span className="text-clinic-gold">*</span></label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border-b border-white/10 p-3 text-white outline-none focus:border-clinic-gold transition-colors text-sm rounded-none" placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block">Secure Comms (Email) <span className="text-clinic-gold">*</span></label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white/5 border-b border-white/10 p-3 text-white outline-none focus:border-clinic-gold transition-colors text-sm rounded-none" placeholder="Enter secure address" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block">Private Number <span className="text-clinic-gold">*</span></label>
                  <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-white/5 border-b border-white/10 p-3 text-white outline-none focus:border-clinic-gold transition-colors text-sm rounded-none" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block">Current Focus</label>
                  <select value={formData.focus} onChange={e => setFormData({...formData, focus: e.target.value})} className="w-full bg-white/5 border-b border-white/10 p-3 text-white/60 outline-none focus:border-clinic-gold transition-colors text-sm appearance-none rounded-none">
                    <option value="longevity">Cellular Regenerative Suites</option>
                    <option value="cognitive">Neural & Cognitive Recalibration</option>
                    <option value="aesthetics">Facial Architecture</option>
                  </select>
                </div>
                 <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block">Message</label>
                  <textarea value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-white/5 border-b border-white/10 p-3 text-white outline-none focus:border-clinic-gold transition-colors text-sm min-h-[100px] resize-none rounded-none" placeholder="Provide any necessary context..."></textarea>
                </div>

                <div className="pt-8">
                  <button 
                    type="submit"
                    className="w-full py-4 border border-clinic-gold text-clinic-gold uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-clinic-gold hover:text-clinic-charcoal transition-colors duration-500"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAdmin) {
    return <AdminPage />;
  }

  return (
    <div className="min-h-screen bg-clinic-charcoal luxury-selection font-sans overflow-x-hidden">
      <ScrollToTop />
      <CustomCursor />
      <GlobalProgressBar />
      
      {/* Precision Frame Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[60] border-[1px] border-clinic-gold/10 m-6 hidden xl:block mix-blend-difference" />
      
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 py-10 md:px-12 ${
          scrolled ? 'bg-clinic-charcoal/90 backdrop-blur-md border-b border-clinic-marble/5 py-6' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span className="text-2xl md:text-3xl font-serif tracking-[0.4em] font-light uppercase text-white">Lumina</span>
          </Link>

          <div className="hidden md:flex items-center gap-12 font-sans">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  to={link.href}
                  className={`text-[11px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                    location.pathname === link.href ? 'text-clinic-gold opacity-100 font-bold' : 'text-white/70 hover:opacity-100'
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <button 
              className="text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-500 ml-4 h-10 border-b border-clinic-gold pb-1 text-white hover:text-clinic-gold"
              onClick={() => setIsContactOpen(true)}
            >
              Enquire
            </button>
          </div>

          <button className="md:hidden text-clinic-marble" onClick={() => setIsMenuOpen(true)}>
             <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-clinic-charcoal z-[100] flex flex-col justify-center px-6"
          >
            <button 
              className="absolute top-10 right-6 text-white uppercase tracking-widest text-xs"
              onClick={() => setIsMenuOpen(false)}
            >
              Close [X]
            </button>
            <div className="flex flex-col gap-6 items-start">
              {navLinks.map((link, i) => (
                <Link 
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-4xl font-light uppercase tracking-widest ${
                    location.pathname === link.href ? 'text-clinic-gold italic font-serif' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {/* Main Transitions */}
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/protocols" element={<ProtocolsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-white px-6 py-24 border-t border-clinic-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
             <div className="col-span-1 md:col-span-2">
                <span className="text-4xl font-serif tracking-[0.4em] uppercase text-clinic-charcoal">Lumina</span>
                <p className="max-w-md text-clinic-charcoal/40 text-sm italic font-light serif mt-6 leading-relaxed">
                  The absolute standard in regenerative recalibration and biological sovereignty. Established for those who refuse to be bound by time.
                </p>
             </div>
             <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-8 opacity-40">System Nodes</h4>
                <ul className="space-y-4">
                   <li><Link to="/" className="text-sm hover:text-clinic-gold transition-colors">Sanctuary</Link></li>
                   <li><Link to="/philosophy" className="text-sm hover:text-clinic-gold transition-colors">Philosophy</Link></li>
                   <li><Link to="/experience" className="text-sm hover:text-clinic-gold transition-colors">Experience</Link></li>
                   <li><Link to="/protocols" className="text-sm hover:text-clinic-gold transition-colors">Protocols</Link></li>
                   <li><Link to="/admin" className="text-[8px] uppercase tracking-widest opacity-20 hover:opacity-60 transition-opacity">Access Terminal</Link></li>
                </ul>
             </div>
             <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-8 opacity-40">Connect</h4>
                <div className="flex gap-4 mb-8">
                   <a href="https://instagram.com/luminaclinic" target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Instagram className="w-5 h-5" /></a>
                   <a href="https://linkedin.com/company/luminaclinic" target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Linkedin className="w-5 h-5" /></a>
                   <a href="https://twitter.com/luminaclinic" target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Twitter className="w-5 h-5" /></a>
                   <a href="https://facebook.com/luminaclinic" target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Facebook className="w-5 h-5" /></a>
                   <a href="https://youtube.com/luminaclinic" target="_blank" rel="noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Youtube className="w-5 h-5" /></a>
                </div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 opacity-40">Important Notice</h4>
                <p className="text-[10px] text-clinic-charcoal/40 leading-relaxed max-w-[200px]">
                   Lumina protocols are advanced elective interventions. In the event of a standard medical emergency, please contact your local authorities immediately.
                </p>
             </div>
          </div>
          <div className="pt-12 border-t border-clinic-charcoal/5 text-center">
             <span className="text-[8px] uppercase tracking-[0.4em] opacity-20">© 2026 Lumina Global — All Rights Reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

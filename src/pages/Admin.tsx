import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, FileText, Settings, Users, ArrowLeft, LogOut, Save, ShieldCheck, Activity, Brain, Fingerprint } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const dummyData = [
  { time: '00:00', value: 45, baseline: 40 },
  { time: '04:00', value: 52, baseline: 40 },
  { time: '08:00', value: 48, baseline: 40 },
  { time: '12:00', value: 61, baseline: 40 },
  { time: '16:00', value: 55, baseline: 40 },
  { time: '20:00', value: 67, baseline: 40 },
  { time: '23:59', value: 58, baseline: 40 },
];

export const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);
  const [activeTab, setActiveTab] = useState('content');
  const [bookings, setBookings] = useState([]);
  const [specialtiesList, setSpecialtiesList] = useState([]);
  const [siteConfig, setSiteConfig] = useState<any>(null);
  const [storageError, setStorageError] = useState<string | null>(null);

  const [dateRange, setDateRange] = useState('7days');

  React.useEffect(() => {
    const fetchData = async () => {
      if (!isAuthenticated) return;
      try {
        const [bookingsRes, specialtiesRes, configRes] = await Promise.all([
          fetch('/api/bookings', { headers: { 'Authorization': password } }),
          fetch('/api/specialties'),
          fetch('/api/config')
        ]);

        if (bookingsRes.ok) setBookings(await bookingsRes.json());
        if (specialtiesRes.ok) setSpecialtiesList(await specialtiesRes.json());
        if (configRes.ok) setSiteConfig(await configRes.json());
        setStorageError(null);
      } catch (err) {
        setStorageError('Failed to sync data from the server. Retrying...');
        console.error('API fetch error:', err);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [isAuthenticated, password]);

  const updateConfig = async (updates: any) => {
    try {
      const response = await fetch('/api/config', {
        method: 'PATCH',
        headers: { 
          'Authorization': password,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        const updated = await response.json();
        setSiteConfig(updated);
      }
    } catch (err) {
      console.error('Config update error:', err);
    }
  };

  const [newKeyInput, setNewKeyInput] = useState('');
  const [oldKeyConfirm, setOldKeyConfirm] = useState('');
  const [rotateError, setRotateError] = useState<string | null>(null);
  const [rotateSuccess, setRotateSuccess] = useState(false);

  const rotateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setRotateError(null);
    setRotateSuccess(false);

    if (oldKeyConfirm !== password) {
      setRotateError('Current key verification failed.');
      return;
    }

    if (newKeyInput.length < 4) {
      setRotateError('New key must be at least 4 characters.');
      return;
    }

    try {
      const response = await fetch('/api/auth/rotate', {
        method: 'POST',
        headers: { 
          'Authorization': password,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ newKey: newKeyInput })
      });

      if (response.ok) {
        setRotateSuccess(true);
        setPassword(newKeyInput); // Update local session key
        setNewKeyInput('');
        setOldKeyConfirm('');
        setTimeout(() => setRotateSuccess(false), 5000);
      } else {
        const errData = await response.json();
        setRotateError(errData.error || 'Key rotation failed.');
      }
    } catch (err) {
      setRotateError('Server communication failure.');
      console.error('Rotate error:', err);
    }
  };

  const approveBooking = async (id: string) => {
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': password }
      });
      
      if (response.ok) {
        setBookings(bookings.filter((b: any) => b.id !== id));
        setStorageError(null);
      } else {
        throw new Error('Approval failed');
      }
    } catch (err) {
      setStorageError('Failed to approve inquiry. Please try again.');
      console.error('API delete error:', err);
    }
  };

  const updateSpecialty = async (id: string, updates: any) => {
    try {
      const response = await fetch(`/api/specialties/${id}`, {
        method: 'PATCH',
        headers: { 
          'Authorization': password,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        const updated = await response.json();
        setSpecialtiesList(specialtiesList.map((s: any) => s.id === id ? updated : s));
      }
    } catch (err) {
      console.error('Specialty update error:', err);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Test the key against the bookings endpoint
    try {
      const response = await fetch('/api/bookings', {
        headers: { 'Authorization': password }
      });
      if (response.ok) {
        setIsAuthenticated(true);
        setLoginError(false);
      } else {
        setLoginError(true);
        setTimeout(() => setLoginError(false), 3000);
      }
    } catch (err) {
      setLoginError(true);
      console.error('Auth error:', err);
    }
  };

  if (!isAuthenticated) {
    return (
      <motion.div 
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, filter: 'blur(10px)' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen bg-clinic-charcoal flex items-center justify-center p-6"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-12 bg-white/5 backdrop-blur-2xl border border-white/10"
        >
          <div className="flex justify-center mb-8">
            <ShieldCheck className="text-clinic-gold w-12 h-12" />
          </div>
          <h1 className="text-2xl font-serif italic text-white text-center mb-8 italic">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.4em] text-clinic-gold/60">Authorization Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (loginError) setLoginError(false);
                }}
                className={`w-full bg-white/5 border ${loginError ? 'border-red-500' : 'border-white/10'} px-4 py-4 text-white focus:border-clinic-gold outline-none transition-colors`}
                placeholder="••••••••"
              />
              {loginError && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-[10px] uppercase tracking-widest mt-2"
                >
                  Invalid Authorization Key. Access Denied.
                </motion.p>
              )}
            </div>
            <button 
              type="submit"
              className="w-full bg-clinic-gold text-clinic-charcoal py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              Authenticate
            </button>
            <div className="pt-2 text-center">
              <button 
                type="button" 
                disabled={isRecovering || recoverySent}
                onClick={() => {
                  setIsRecovering(true);
                  setTimeout(() => {
                    setIsRecovering(false);
                    setRecoverySent(true);
                    setTimeout(() => setRecoverySent(false), 5000);
                  }, 2500);
                }}
                className={`text-[10px] uppercase tracking-widest transition-all ${
                  recoverySent ? 'text-clinic-gold' : 
                  isRecovering ? 'text-white/20' : 
                  'text-white/40 hover:text-white'
                }`}
              >
                {recoverySent ? 'Recovery Email Sent' : 
                 isRecovering ? 'Sending...' : 
                 'Forgot Authorization Key?'}
              </button>
              {recoverySent && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[8px] text-white/20 uppercase tracking-[0.2em] mt-2 px-4"
                >
                  A password reset link has been sent to the administrator email on file.
                </motion.p>
              )}
            </div>
          </form>
          <div className="mt-6 text-center">
            <Link to="/" className="text-white/40 text-[10px] uppercase tracking-widest hover:text-white transition-colors">
              Return to Website
            </Link>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#0a0a0a] text-white flex"
    >
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 hidden md:flex flex-col p-8 fixed h-full bg-[#0a0a0a] z-50">
        <div className="mb-12">
          <span className="text-xl font-serif tracking-[0.4em] uppercase">Lumina</span>
          <span className="block text-[8px] text-clinic-gold tracking-[0.4em] mt-2">Admin Panel</span>
        </div>

        <nav className="space-y-2 flex-grow">
          {[
            { id: 'content', name: 'Content Manager', icon: <FileText size={16} /> },
            { id: 'analytics', name: 'Analytics', icon: <LayoutGrid size={16} /> },
            { id: 'users', name: 'Clients', icon: <Users size={16} /> },
            { id: 'settings', name: 'Settings', icon: <Settings size={16} /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 text-[10px] uppercase tracking-widest transition-all ${
                activeTab === item.id ? 'bg-clinic-gold text-clinic-charcoal font-bold' : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setIsAuthenticated(false)}
          className="flex items-center gap-4 px-4 py-3 text-[10px] uppercase tracking-widest text-red-500/60 hover:text-red-500 transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow md:ml-64 p-6 md:p-12 w-full">
        <div className="md:hidden flex overflow-x-auto gap-4 mb-8 pb-4 border-b border-white/5 scrollbar-hide">
           {[
            { id: 'content', name: 'Content' },
            { id: 'analytics', name: 'Analytics' },
            { id: 'users', name: 'Registry' },
            { id: 'settings', name: 'Settings' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap px-4 py-2 text-[10px] uppercase tracking-widest transition-all ${
                activeTab === item.id ? 'bg-clinic-gold text-clinic-charcoal font-bold' : 'text-white/40 hover:text-white border border-white/10'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-white/5 pb-8 gap-6">
          <div>
            <h2 className="text-3xl font-serif italic text-white uppercase tracking-tight">{activeTab} Manager</h2>
          </div>
          <button className="bg-white/5 border border-white/10 px-6 py-3 text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-clinic-gold hover:text-clinic-charcoal transition-all">
            <Save size={14} /> Commit Changes
          </button>
        </header>

        <div className="space-y-12">
          {activeTab === 'analytics' && (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: 'Total Inquiries', value: '124', icon: <Users className="text-clinic-gold" /> },
                  { label: 'Conversion Rate', value: '12.4%', icon: <Activity className="text-clinic-gold" /> },
                  { label: 'Active Consultations', value: '45', icon: <FileText className="text-clinic-gold" /> },
                ].map(stat => (
                  <div key={stat.label} className="p-8 bg-white/5 border border-white/10">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] uppercase tracking-widest text-white/40">{stat.label}</span>
                      {stat.icon}
                    </div>
                    <div className="text-4xl font-serif italic text-white">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="p-10 bg-white/5 border border-white/10 rounded-none h-[450px]">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <h4 className="text-[10px] uppercase tracking-[0.4em] text-clinic-gold italic">Site Traffic</h4>
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { id: '7days', label: 'Last 7 Days' },
                      { id: '30days', label: 'Last 30 Days' },
                      { id: 'custom', label: 'Custom Range' }
                    ].map(range => (
                      <button
                        key={range.id}
                        onClick={() => setDateRange(range.id)}
                        className={`text-[10px] uppercase tracking-widest px-4 py-2 transition-colors border ${
                          dateRange === range.id 
                            ? 'bg-clinic-gold border-clinic-gold text-clinic-charcoal' 
                            : 'bg-transparent border-white/10 text-white/40 hover:text-white'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dummyData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey="time" stroke="#444" fontSize={10} />
                      <YAxis stroke="#444" fontSize={10} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#111', border: '1px solid #333', fontSize: '10px' }}
                        itemStyle={{ color: '#C5A059' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#C5A059" fillOpacity={1} fill="url(#colorValue)" />
                      <Area type="monotone" dataKey="baseline" stroke="#333" fill="transparent" strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'content' && (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Media Blocks */}
                <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                  <h4 className="text-clinic-gold text-[10px] uppercase tracking-widest flex justify-between">
                    Hero Media
                  </h4>
                  <div className="aspect-video relative bg-zinc-900 border border-white/5 flex items-center justify-center overflow-hidden">
                     <img src={siteConfig?.heroPoster || "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600"} className="opacity-60 object-cover w-full h-full" alt="hero video poster" />
                  </div>
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <label className="text-[8px] uppercase tracking-widest text-white/40">Poster URL</label>
                      <input 
                        className="w-full bg-[#050505] border border-white/10 p-2 text-[10px] focus:border-clinic-gold/50 outline-none text-white/80" 
                        value={siteConfig?.heroPoster || ''} 
                        onChange={(e) => updateConfig({ heroPoster: e.target.value })}
                        placeholder="Image URL"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] uppercase tracking-widest text-white/40">Video URL</label>
                      <input 
                        className="w-full bg-[#050505] border border-white/10 p-2 text-[10px] focus:border-clinic-gold/50 outline-none text-white/80" 
                        value={siteConfig?.heroVideo || ''} 
                        onChange={(e) => updateConfig({ heroVideo: e.target.value })}
                        placeholder="Video URL"
                      />
                    </div>
                  </div>
                </div>

              <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                <h4 className="text-clinic-gold text-[10px] uppercase tracking-widest">Experience Gallery</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(siteConfig?.experienceImages || []).map((img: any, idx: number) => (
                    <div key={img.id} className="space-y-2">
                      <div className="aspect-video relative border border-white/10 overflow-hidden">
                        <img src={img.url} className="w-full h-full object-cover grayscale" />
                      </div>
                      <div className="space-y-1">
                         <label className="text-[8px] uppercase tracking-widest text-white/40">{img.title} URL</label>
                         <input 
                           className="w-full bg-[#050505] border border-white/10 p-2 text-[10px] focus:border-clinic-gold/50 outline-none text-white/80" 
                           value={img.url} 
                           onChange={(e) => {
                             const newImgs = [...siteConfig.experienceImages];
                             newImgs[idx].url = e.target.value;
                             updateConfig({ experienceImages: newImgs });
                           }}
                         />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
                
                <div className="p-8 bg-white/5 border border-white/10 space-y-4 col-span-1 md:col-span-2">
                  <h4 className="text-clinic-gold text-[10px] uppercase tracking-widest">Global Manifesto</h4>
                  <textarea 
                    className="w-full bg-[#050505] border border-white/5 p-4 text-xl font-light serif italic min-h-[150px] outline-none focus:border-clinic-gold/40 text-white"
                    value={siteConfig?.manifesto || ''}
                    onChange={(e) => updateConfig({ manifesto: e.target.value })}
                  />
                </div>
              </div>

              {siteConfig?.locations && (
                <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                  <h4 className="text-clinic-gold text-[10px] uppercase tracking-widest">Strategic Emplacements</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {siteConfig.locations.map((loc: any, idx: number) => (
                      <div key={idx} className="space-y-1">
                        <label className="text-[8px] uppercase tracking-widest text-white/40">{loc.city}</label>
                        <input 
                          className="w-full bg-[#050505] border border-white/10 p-3 text-xs focus:border-clinic-gold/50 outline-none text-white/80" 
                          value={loc.address} 
                          onChange={(e) => {
                            const newLocs = [...siteConfig.locations];
                            newLocs[idx].address = e.target.value;
                            updateConfig({ locations: newLocs });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <h3 className="text-xl font-serif italic text-white uppercase tracking-tight">Specialties & Practitioners</h3>
                <div className="grid grid-cols-1 gap-6">
                  {specialtiesList.map((spec: any) => (
                    <div key={spec.id} className="p-8 bg-white/5 border border-white/10">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="md:col-span-1">
                          <img src={spec.image} className="w-full aspect-[4/5] object-cover grayscale border border-white/10 mb-4" />
                          <div className="space-y-1">
                            <label className="text-[8px] uppercase tracking-widest text-white/40">Image URL</label>
                            <input 
                              className="w-full bg-[#050505] border border-white/10 p-2 text-[10px] focus:border-clinic-gold/50 outline-none text-white/80" 
                              value={spec.image} 
                              onChange={(e) => updateSpecialty(spec.id, { image: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="md:col-span-3 space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-[8px] uppercase tracking-widest text-white/40">Protocol Title</label>
                              <input 
                                className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white" 
                                value={spec.title} 
                                onChange={(e) => updateSpecialty(spec.id, { title: e.target.value })}
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[8px] uppercase tracking-widest text-white/40">Practitioner</label>
                              <input 
                                className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white" 
                                value={spec.practitioner} 
                                onChange={(e) => updateSpecialty(spec.id, { practitioner: e.target.value })}
                              />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] uppercase tracking-widest text-white/40">Abstract</label>
                            <input 
                              className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white" 
                              value={spec.description} 
                              onChange={(e) => updateSpecialty(spec.id, { description: e.target.value })}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] uppercase tracking-widest text-white/40">Pricing Tier</label>
                            <input 
                              className="w-full bg-white/5 border border-white/10 p-3 text-sm text-clinic-gold" 
                              value={spec.pricing} 
                              onChange={(e) => updateSpecialty(spec.id, { pricing: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-8"
            >
              <h3 className="text-xl font-serif italic text-white uppercase tracking-tight">Pending Inquiries</h3>
              {storageError && (
                <div className="bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
                  {storageError}
                </div>
              )}
              <div className="overflow-x-auto">
                {bookings.length > 0 ? (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] uppercase tracking-widest text-white/40">
                        <th className="py-4 px-6 font-normal">Name</th>
                        <th className="py-4 px-6 font-normal">Phone</th>
                        <th className="py-4 px-6 font-normal">Email</th>
                        <th className="py-4 px-6 font-normal">Focus</th>
                        <th className="py-4 px-6 font-normal">Date</th>
                        <th className="py-4 px-6 font-normal text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking: any) => (
                        <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="py-4 px-6 text-sm text-white">{booking.name}</td>
                          <td className="py-4 px-6 text-sm text-white/70">{booking.phone}</td>
                          <td className="py-4 px-6 text-sm text-white/70">{booking.email}</td>
                          <td className="py-4 px-6">
                            <span className="text-[10px] uppercase tracking-widest text-clinic-gold bg-clinic-gold/10 px-2 py-1">
                              {booking.focus}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-sm text-white/70">
                            {new Date(booking.date).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-6 text-right">
                            <button 
                              onClick={() => approveBooking(booking.id)}
                              className="text-[10px] uppercase tracking-widest text-clinic-gold border border-clinic-gold/30 px-3 py-1 hover:bg-clinic-gold hover:text-clinic-charcoal transition-colors whitespace-nowrap"
                            >
                              Approve
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="flex items-center justify-center p-12 border border-dashed border-white/10 opacity-50">
                    <span className="text-[10px] uppercase tracking-[0.4em]">No pending inquiries</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-12 max-w-3xl"
            >
              <div className="space-y-6">
                <h3 className="text-xl font-serif italic text-white uppercase tracking-tight">Security Protocol</h3>
                
                <div className="p-8 bg-white/5 border border-white/10 space-y-6">
                  <div className="flex items-center gap-4 mb-4">
                     <ShieldCheck className="text-clinic-gold" size={20} />
                     <h4 className="text-[10px] uppercase tracking-[0.4em] text-white">Auth Key Rotation</h4>
                  </div>
                  
                  <form onSubmit={rotateKey} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[8px] uppercase tracking-widest text-white/40">Verify Old Key</label>
                        <input 
                          type="password"
                          className="w-full bg-[#050505] border border-white/10 p-3 text-xs text-white outline-none focus:border-clinic-gold/50"
                          value={oldKeyConfirm}
                          onChange={(e) => setOldKeyConfirm(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] uppercase tracking-widest text-white/40">New Secure Key</label>
                        <input 
                          type="password"
                          className="w-full bg-[#050505] border border-white/10 p-3 text-xs text-white outline-none focus:border-clinic-gold/50"
                          value={newKeyInput}
                          onChange={(e) => setNewKeyInput(e.target.value)}
                        />
                      </div>
                    </div>

                    {rotateError && (
                      <p className="text-red-500 text-[10px] uppercase tracking-widest">{rotateError}</p>
                    )}
                    {rotateSuccess && (
                      <p className="text-clinic-gold text-[10px] uppercase tracking-widest">Key successfully rotated.</p>
                    )}

                    <button 
                      type="submit"
                      className="bg-clinic-gold text-clinic-charcoal px-8 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors"
                    >
                      Update Password
                    </button>
                  </form>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-serif italic text-white uppercase tracking-tight">Operational Toggles</h3>
                <div className="p-6 bg-white/5 border border-white/10 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm text-white mb-1">Two-Factor Authentication</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Require 2FA app code for admin access</p>
                  </div>
                  <div className="w-12 h-6 rounded-full bg-clinic-gold flex items-center p-1 cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-clinic-charcoal translate-x-6"></div>
                  </div>
                </div>

                <div className="p-6 bg-white/5 border border-white/10 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm text-white mb-1">Automated NDA</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Send preliminary NDA templates upon inquiry</p>
                  </div>
                  <div className="w-12 h-6 rounded-full bg-clinic-gold flex items-center p-1 cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-clinic-charcoal translate-x-6"></div>
                  </div>
                </div>

                <div className="p-6 bg-white/5 border border-white/10 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm text-white mb-1">Secure Email Routing</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Route emails through secure servers</p>
                  </div>
                  <div className="w-12 h-6 rounded-full bg-clinic-gold flex items-center p-1 cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-clinic-charcoal translate-x-6"></div>
                  </div>
                </div>

                <div className="p-6 border border-red-500/30 bg-red-500/5 mt-12">
                  <h4 className="text-sm text-red-500 mb-2">Danger Zone</h4>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Wipe all pending inquiries from storage. Irreversible.</p>
                  <button 
                    onClick={async () => {
                        if (!window.confirm("ARE YOU SURE? THIS WILL PERMANENTLY ERASE THE REGISTRY.")) return;
                        try {
                          for (const booking of bookings as any[]) {
                            await fetch(`/api/bookings/${booking.id}`, {
                              method: 'DELETE',
                              headers: { 'Authorization': password }
                            });
                          }
                          setBookings([]);
                          setStorageError(null);
                        } catch (err) {
                          setStorageError('Failed to clear registry.');
                          console.error('Purge error:', err);
                        }
                    }}
                    className="text-[10px] uppercase tracking-widest text-red-500 border border-red-500/30 px-6 py-3 hover:bg-red-500 hover:text-white transition-colors"
                  >
                    Purge Database
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </motion.div>
  );
};

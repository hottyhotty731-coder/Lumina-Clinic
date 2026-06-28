import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'bookings.json');
const SPECIALTIES_PATH = path.join(__dirname, 'specialties.json');
const CONFIG_PATH = path.join(__dirname, 'config.json');

async function ensureDb() {
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify([]));
  }
  try {
    await fs.access(SPECIALTIES_PATH);
  } catch {
    // ... same as before but abbreviated for brevity or I'll just include the whole block
    // Initial data
    const initialSpecialties = [
      {
        id: '1',
        title: 'Longevity & Bio-Hacking',
        description: 'Precision mapping of your cellular health to extend the human horizon.',
        extendedDescription: 'Lumina\'s Longevity program delivers a comprehensive, data-driven synthesis of your biological state. Utilizing advanced epigenetic sequencing and multi-omic profiling, we identify markers of physiological regression. Our protocols integrate proprietary NAD+ molecular stabilizers and senolytic-selective clearing to effectively reset your biological clock.',
        image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800',
        pricing: '$250,000 — $1.2M Annual Protocol',
        practitioner: 'Dr. Elena Vukov',
        duration: '12 - 24 Months',
        practitionerRole: 'Director of Bio-Systems',
        practitionerBio: 'Former lead of the Longevity Institute at Max Planck, Dr. Vukov specializes in epigenetic rewiring and systemic bio-hacking.'
      },
      {
        id: '2',
        title: 'Regenerative Medicine',
        description: 'Bespoke therapies designed to rebuild and restore vital biological systems.',
        extendedDescription: 'We deploy the apex of restorative science, focusing on autologous cellular engineering and concentrated extracellular vesicles. By harnessing bioactive secretomes and exosomal messengers, we stimulate deep-tissue architectural repair, restoring systemic vitality to its ancestral peak performance.',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
        pricing: 'Inquiry Basis — Tiered per Intervention',
        practitioner: 'Prof. Marcus Chen',
        duration: '4 - 8 Weeks',
        practitionerRole: 'Chief of Regenerative Surgery',
        practitionerBio: 'A pioneer in organoid technology, Prof. Chen leads our efforts in non-invasive restorative medicine and cellular scaffolding.'
      },
      {
        id: '3',
        title: 'Aesthetic Mastery',
        description: 'The intersection of surgical precision and artistic vision.',
        extendedDescription: 'Restoring beauty requires the precision of a surgeon and the soul of a master sculptor. Our aesthetic suite employs high-definition volumetric redistribution and structural bio-lifting. We meticulously recalibrate the facial architecture to reveal a corrected, chronologically non-existent version of yourself.',
        image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?auto=format&fit=crop&q=80&w=800',
        pricing: '$85,000 — $450,000 per Suite',
        practitioner: 'Dr. Sofia Moretti',
        duration: '2 - 6 Weeks',
        practitionerRole: 'Director of Facial Architecture',
        practitionerBio: 'Trained in Florence as both a surgeon and a classical sculptor, Dr. Moretti brings an unparalleled artistic eye to restorative aesthetics.'
      }
    ];
    await fs.writeFile(SPECIALTIES_PATH, JSON.stringify(initialSpecialties, null, 2));
  }
  try {
    await fs.access(CONFIG_PATH);
  } catch {
    const initialConfig = {
      clinicName: "Lumina Clinic",
      authKey: "lumina2026",
      manifesto: "Age is a biological artifact. Lumina provides the architectural restructuring of human chronological decline, enabling our clients to achieve absolute cellular sovereignty.",
      heroVideo: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
      heroPoster: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
      experienceImages: [
        { id: 'villas', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200', title: 'Private Villas' },
        { id: 'suites', url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200', title: 'Regenerative Suites' }
      ],
      locations: [
        { city: "Zurich", address: "Bahnhofstrasse 1, 8001 Zürich, Switzerland" },
        { city: "Kyoto", address: "Arashiyama, Ukyo Ward, Kyoto, Japan" },
        { city: "Aspen", address: "Red Mountain, Aspen, Colorado, USA" }
      ]
    };
    await fs.writeFile(CONFIG_PATH, JSON.stringify(initialConfig, null, 2));
  }
}

function sanitize(str: string) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '').trim();
}

async function startServer() {
  const app = express();
  app.use(express.json());

  await ensureDb();

  // Auth Helper
  const getAuthKey = async () => {
    try {
      const data = await fs.readFile(CONFIG_PATH, 'utf-8');
      const config = JSON.parse(data);
      return config.authKey || 'lumina2026';
    } catch {
      return 'lumina2026'; // Fallback if file read fails
    }
  };

  const isAuthorized = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const providedKey = req.headers['authorization'];
    const currentKey = await getAuthKey();
    if (providedKey !== currentKey) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
  };

  // Config Endpoints
  app.get('/api/config', async (req, res) => {
    const data = await fs.readFile(CONFIG_PATH, 'utf-8');
    const config = JSON.parse(data);
    const { authKey, ...publicConfig } = config; // Don't leak the key
    res.json(publicConfig);
  });

  app.patch('/api/config', isAuthorized, async (req, res) => {
    const updates = req.body;
    if (updates.authKey) delete updates.authKey; // Use specific endpoint for key changes
    const data = await fs.readFile(CONFIG_PATH, 'utf-8');
    const config = JSON.parse(data);
    const newConfig = { ...config, ...updates };
    await fs.writeFile(CONFIG_PATH, JSON.stringify(newConfig, null, 2));
    res.json(newConfig);
  });

  app.post('/api/auth/rotate', isAuthorized, async (req, res) => {
    const { newKey } = req.body;
    if (!newKey || typeof newKey !== 'string' || newKey.length < 4) {
      return res.status(400).json({ error: 'Invalid new key. Minimum 4 characters required.' });
    }
    
    const data = await fs.readFile(CONFIG_PATH, 'utf-8');
    const config = JSON.parse(data);
    config.authKey = newKey;
    await fs.writeFile(CONFIG_PATH, JSON.stringify(config, null, 2));
    res.json({ success: true });
  });

  // Booking Endpoints
  app.get('/api/bookings', isAuthorized, async (req, res) => {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    res.json(JSON.parse(data));
  });

  app.post('/api/bookings', async (req, res) => {
    const { name, email, phone, focus, message } = req.body;
    
    // Basic validation
    if (!name || !phone) return res.status(400).json({ error: 'Missing information' });

    const newBooking = {
      id: Date.now().toString(),
      name: sanitize(name),
      email: sanitize(email),
      phone: sanitize(phone),
      focus: sanitize(focus),
      message: sanitize(message),
      date: new Date().toISOString(),
      status: 'pending'
    };

    const data = await fs.readFile(DB_PATH, 'utf-8');
    const bookings = JSON.parse(data);

    // Duplicate prevention (simple: check if same phone/email in last 5 mins)
    const fiveMinsAgo = Date.now() - 5 * 60 * 1000;
    const isDuplicate = bookings.some((b: any) => 
      (b.phone === newBooking.phone || b.email === newBooking.email) && 
      new Date(b.date).getTime() > fiveMinsAgo
    );

    if (isDuplicate) return res.status(429).json({ error: 'Frequent submission. Please wait.' });

    bookings.unshift(newBooking);
    await fs.writeFile(DB_PATH, JSON.stringify(bookings, null, 2));
    res.status(201).json(newBooking);
  });

  app.delete('/api/bookings/:id', isAuthorized, async (req, res) => {
    const { id } = req.params;
    const data = await fs.readFile(DB_PATH, 'utf-8');
    let bookings = JSON.parse(data);
    bookings = bookings.filter((b: any) => b.id !== id);
    await fs.writeFile(DB_PATH, JSON.stringify(bookings, null, 2));
    res.json({ success: true });
  });

  // Specialties Endpoints
  app.get('/api/specialties', async (req, res) => {
    const data = await fs.readFile(SPECIALTIES_PATH, 'utf-8');
    res.json(JSON.parse(data));
  });

  app.post('/api/specialties', isAuthorized, async (req, res) => {
    const newSpecialty = { ...req.body, id: Date.now().toString() };
    const data = await fs.readFile(SPECIALTIES_PATH, 'utf-8');
    const specialties = JSON.parse(data);
    specialties.push(newSpecialty);
    await fs.writeFile(SPECIALTIES_PATH, JSON.stringify(specialties, null, 2));
    res.status(201).json(newSpecialty);
  });

  app.patch('/api/specialties/:id', isAuthorized, async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const data = await fs.readFile(SPECIALTIES_PATH, 'utf-8');
    let specialties = JSON.parse(data);
    const index = specialties.findIndex((s: any) => s.id === id);
    if (index !== -1) {
      specialties[index] = { ...specialties[index], ...updates };
      await fs.writeFile(SPECIALTIES_PATH, JSON.stringify(specialties, null, 2));
      res.json(specialties[index]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/specialties/:id', isAuthorized, async (req, res) => {
    const { id } = req.params;
    const data = await fs.readFile(SPECIALTIES_PATH, 'utf-8');
    let specialties = JSON.parse(data);
    specialties = specialties.filter((s: any) => s.id !== id);
    await fs.writeFile(SPECIALTIES_PATH, JSON.stringify(specialties, null, 2));
    res.json({ success: true });
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();

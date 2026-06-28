import React from 'react';
import { Zap, ShieldCheck, Sparkles } from 'lucide-react';

export const specialties = [
  {
    id: '01',
    title: 'Longevity & Bio-Hacking',
    description: 'Precision mapping of your cellular health to extend the human horizon.',
    extendedDescription: 'Lumina\'s Longevity program delivers a comprehensive, data-driven synthesis of your biological state. Utilizing advanced epigenetic sequencing and multi-omic profiling, we identify markers of physiological regression. Our protocols integrate proprietary NAD+ molecular stabilizers and senolytic-selective clearing to effectively reset your biological clock.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800',
    icon: <Zap className="w-5 h-5" />,
    pricing: '$250,000 — $1.2M Annual Protocol',
    practitioner: 'Dr. Elena Vukov',
    duration: '12 - 24 Months',
    practitionerRole: 'Director of Bio-Systems',
    practitionerBio: 'Former lead of the Longevity Institute at Max Planck, Dr. Vukov specializes in epigenetic rewiring and systemic bio-hacking for high-performance individuals.'
  },
  {
    id: '02',
    title: 'Regenerative Medicine',
    description: 'Bespoke therapies designed to rebuild and restore vital biological systems.',
    extendedDescription: 'We deploy the apex of restorative science, focusing on autologous cellular engineering and concentrated extracellular vesicles. By harnessing bioactive secretomes and exosomal messengers, we stimulate deep-tissue architectural repair, restoring systemic vitality to its ancestral peak performance.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    icon: <ShieldCheck className="w-5 h-5" />,
    pricing: 'Inquiry Basis — Tiered per Intervention',
    practitioner: 'Prof. Marcus Chen',
    duration: '4 - 8 Weeks',
    practitionerRole: 'Chief of Regenerative Surgery',
    practitionerBio: 'A pioneer in organoid technology, Prof. Chen leads our efforts in non-invasive restorative medicine and cellular scaffolding.'
  },
  {
    id: '03',
    title: 'Aesthetic Mastery',
    description: 'The intersection of surgical precision and artistic vision.',
    extendedDescription: 'Restoring beauty requires the precision of a surgeon and the soul of a master sculptor. Our aesthetic suite employs high-definition volumetric redistribution and structural bio-lifting. We meticulously recalibrate the facial architecture to reveal a corrected, chronologically non-existent version of yourself.',
    image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?auto=format&fit=crop&q=80&w=800',
    icon: <Sparkles className="w-5 h-5" />,
    pricing: '$85,000 — $450,000 per Suite',
    practitioner: 'Dr. Sofia Moretti',
    duration: '2 - 6 Weeks',
    practitionerRole: 'Director of Facial Architecture',
    practitionerBio: 'Trained in Florence as both a surgeon and a classical sculptor, Dr. Moretti brings an unparalleled artistic eye to restorative aesthetics.'
  }
];

export const faqs = [
  {
    question: "How do I initiate my recalibration process?",
    answer: "Every journey begins with a 72-hour biometric intake. We conduct deep-sequencing of your genome, measure telomere length, and map your neural architecture. This creates the baseline for your bespoke protocol."
  },
  {
    question: "Is absolute privacy guaranteed at your global sanctuaries?",
    answer: "Privacy is our highest virtue. All sanctuaries are 'Dark Zones' where electronic signatures are minimized. Your data is stored on air-gapped servers, and biometric consent is required for any record access."
  },
  {
    question: "What is the expected duration of a biological age reversal?",
    answer: "Typically, a regression of 5 to 10 biological years is achieved within a 24-month horizon. This requires strict adherence to RNA-guided infusions and precision nutrition protocols."
  },
  {
    question: "Do you offer concierge services for international residents?",
    answer: "Yes. Our Elite Concierge handles all logistical elements—from private aviation coordination to biometric synchronization across our global network of sanctuaries."
  },
  {
    question: "Are your treatments based on proven clinical outcomes?",
    answer: "All protocols are developed by our Internal Medical Board, utilizing peer-reviewed regenerative science and proprietary neural optimization research. We focus on measurable outcomes verified by third-party biological clocks."
  }
];

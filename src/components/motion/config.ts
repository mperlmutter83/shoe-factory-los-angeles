/*
  ╔════════════════════════════════════════════════════════════════════════╗
  ║  EDIT ME — every word of homepage copy and every brand color for the   ║
  ║  scroll-motion homepage lives here. You never need to touch engine.ts  ║
  ║  or motion.css. HTML is allowed in title strings (<br>, <em>).         ║
  ╚════════════════════════════════════════════════════════════════════════╝
*/

export const SITE = {
  /* ── COLORS ─────────────────────────────────────────────────────────── */
  colors: {
    primary: '#e17100', // brand amber (the site's amber-600 buttons): CTAs, tint, accents
    onPrimary: '#101828', // text on primary buttons
    accent: '#ffb900', // brand gold (the "Find Your Own Style" tagline): eyebrows, highlights
    ink: '#101828', // the site's gray-900 (footer color): page background / glass base
    text: '#f6f1e9', // main text
    muted: '#c3c7d0', // secondary text
  },

  /* ── CINEMATIC LOOK (0 = off) ───────────────────────────────────────── */
  look: {
    tintStrength: 0.3, // brand-primary color wash over the film (0 to 0.6)
    tintBlend: 'soft-light', // "soft-light" (subtle), "color" (strong recolor), "overlay"
    vignette: 0.7, // edge darkening (0 to 1)
    grain: 0.08, // film grain opacity (0 to 0.2)
  },

  /* ── FONTS ──────────────────────────────────────────────────────────── */
  fonts: {
    display: "var(--font-sfla-display), 'Times New Roman', serif", // Cormorant Garamond, loaded in MotionHome.tsx
    body: 'var(--font-inter), system-ui, -apple-system, sans-serif', // the site's Inter
    emphasis: 'italic', // <em> in headings: "italic" or "normal" (gold color only)
  },

  /* ── BUSINESS ───────────────────────────────────────────────────────── */
  brand: {
    name: 'Shoe Factory Los Angeles',
    logoFull: '', // no logo file yet: the loader shows the name as a wordmark
    phone: '(323) 918-4993',
    phoneHref: 'tel:+13239184993',
    ctaUrl: '/book',
  },

  loader: 'Loading the film',

  /* ── HERO ───────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: 'Find Your Own Style',
    title: 'Shoe Factory<br><em>Los Angeles</em>',
    sub: 'Expert footwear and accessories manufacturing since 2008, from first sketch to finished product.',
    ctaPrimary: 'Make An Appointment',
    ctaSecondary: 'Explore Services',
    caption: 'Pictured: gold crystal-net stiletto boot.',
    scrollCue: 'Scroll to take it apart',
  },

  /* ── ABOUT ──────────────────────────────────────────────────────────── */
  about: {
    eyebrow: 'About Us',
    title: 'Built in LA,<br>start to finish.',
    body: [
      'We are a Los Angeles-based footwear and accessories manufacturer, school, and network of international development and production companies.',
      'We offer full-package services from concept to end-product. With over 15 years of experience, our focus is to help guide you through every step along the way.',
    ],
    stats: [
      { value: '2008', label: 'Making footwear in Los Angeles' },
      { value: '15+', label: 'Years of experience' },
      { value: '11', label: 'Services, from concept to delivery' },
    ],
  },

  /* ── SERVICES ───────────────────────────────────────────────────────── */
  services: {
    eyebrow: 'Services',
    title: 'Everything between the idea and the shelf.',
    intro: 'Pick a single step or hand us the whole run. Every service is available on its own or as part of a full package.',
    items: [
      { name: 'Tech Packs', desc: 'Construction specs, materials and measurements a factory can build from.' },
      { name: 'Custom Lasts', desc: 'Lasts shaped to your fit, toe shape and heel height.' },
      { name: 'Sourcing Materials', desc: 'Leathers, skins, textiles, hardware and trims for your design.' },
      { name: 'Design', desc: 'Concept sketches through to a production-ready design.' },
      { name: '3D Modeling', desc: 'Digital models to review shape and proportion before sampling.' },
      { name: '3D Printing', desc: 'Printed prototypes, heels and parts for fast iteration.' },
      { name: 'Heel & Sole Injection Molding', desc: 'Custom heel and sole molds for your exact profile.' },
      { name: 'Shoe & Bag Samples', desc: 'Physical samples of footwear and handbags to approve and sell.' },
      { name: 'Bulk Production', desc: 'Production runs built to the approved sample.' },
      { name: 'Box & Packaging', desc: 'Branded boxes and packaging for retail and shipping.' },
      { name: 'Import & Delivery', desc: 'We handle import logistics and get the product to your door.' },
    ],
    moreTitle: '',
    more: [] as { name: string; href: string }[], // optional chip links, e.g. { name: 'Blog', href: '/blog' }
  },

  /* ── CALL TO ACTION ─────────────────────────────────────────────────── */
  cta: {
    eyebrow: 'Start Your Line',
    title: 'Book An Appointment Today',
    body: 'Tell us what you want to make. We will walk you through materials, timeline and cost, and map out every step to a finished product.',
    primary: 'Book An Appointment',
    secondaryPrefix: 'or call',
  },
};

/* ═══════════════════════ END OF EDITABLE SECTION ═══════════════════════ */

export type SiteConfig = typeof SITE;

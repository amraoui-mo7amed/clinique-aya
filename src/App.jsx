import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Stethoscope,
  Baby,
  Eye,
  Microscope,
  Activity,
  ShieldCheck,
  Mail,
  X,
  CheckCircle2,
  Instagram,
  Facebook,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    code: '01',
    title: 'Urgences Médico-Chirurgicales',
    desc: 'Prise en charge immédiate 24h/24 et 7j/7 par une équipe de garde dédiée aux urgences vitales et traumatologiques.',
    icon: Activity,
    tag: '24/7 Continu',
  },
  {
    code: '02',
    title: 'Chirurgie Générale & Spécialisée',
    desc: 'Blocs opératoires conformes aux standards internationaux pour interventions viscérales, digestives et programmées.',
    icon: ShieldCheck,
    tag: 'Bloc Stérile',
  },
  {
    code: '03',
    title: 'Maternité & Gynécologie',
    desc: 'Suivi prénatal complet, accouchements sécurisés et accompagnement post-natal dans un environnement serein.',
    icon: Baby,
    tag: 'Pôle Mère-Enfant',
  },
  {
    code: '04',
    title: 'Pédiatrie & Néonatologie',
    desc: 'Consultations pédiatriques spécialisées et surveillance néonatale attentive pour les nouveau-nés et nourrissons.',
    icon: Stethoscope,
    tag: 'Soins Pédiatriques',
  },
  {
    code: '05',
    title: 'Ophtalmologie Générale',
    desc: 'Bilans visuels complets, dépistage et suivi des pathologies oculaires pour adultes et enfants.',
    icon: Eye,
    tag: 'Vision',
  },
  {
    code: '06',
    title: 'Laboratoire & Imagerie Médicale',
    desc: 'Analyses biologiques rapides et radiologie de précision sur place pour un diagnostic sans délai.',
    icon: Microscope,
    tag: 'Diagnostic Intégré',
  },
];

const PHONES = [
  { label: 'Accueil & Urgences', num: '0662 13 11 32', href: 'tel:+213662131132' },
  { label: 'Standard Clinique', num: '023 57 80 97', href: 'tel:+21323578097' },
  { label: 'Secrétariat Médical', num: '0770 40 37 07', href: 'tel:+213770403707' },
  { label: 'Ligne Directe', num: '0558 97 81 45', href: 'tel:+213558978145' },
];

export default function App() {
  const mainRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 550);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.aya-hero', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.45,
      });

      gsap.utils.toArray('.aya-row').forEach((row) => {
        gsap.from(row, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: { trigger: row, start: 'top 86%', once: true },
        });
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2000);
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-[#F7F5F0] text-[#0B2E26] noise-overlay">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B2E26] text-[#F7F5F0]"
          >
            <span className="font-display text-4xl sm:text-5xl">Clinique Aya</span>
            <span className="mt-2 text-xs uppercase tracking-[0.35em] text-[#D95D39]">
              Birkhadem · Alger
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#F7F5F0]/85 border-b border-[#0B2E26]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#">
            <BrandLogo />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#0B2E26]/80">
            <a href="#specialites" className="hover:text-[#D95D39] transition-colors">
              Spécialités
            </a>
            <a href="#orientateur" className="hover:text-[#D95D39] transition-colors">
              Orientateur 24/7
            </a>
            <a href="#contact" className="hover:text-[#D95D39] transition-colors">
              Contacts
            </a>
          </nav>
          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-[#0B2E26] text-[#F7F5F0] px-5 py-2.5 text-sm font-medium hover:bg-[#D95D39] transition-colors"
          >
            Rendez-vous
          </button>
        </div>
      </header>

      {/* Monumental Centered Editorial Hero */}
      <section className="pt-20 pb-16 px-6 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="aya-hero inline-flex items-center gap-2 rounded-full bg-[#0B2E26] text-[#F7F5F0] px-4 py-1.5 text-xs uppercase tracking-[0.22em] mb-8">
            <span className="w-2 h-2 rounded-full bg-[#D95D39] animate-pulse" />
            Urgences 24h/24 · Birkhadem, Alger
          </div>

          <h1 className="aya-hero font-display text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.98] tracking-tight">
            La médecine de{' '}
            <span className="italic font-normal text-[#D95D39]">précision</span>,
            <br />à chaque instant.
          </h1>

          <p className="aya-hero mt-7 text-lg text-[#5C6F68] max-w-2xl mx-auto leading-relaxed">
            Établissement médico-chirurgical pluridisciplinaire à Cité Sorécal (Zonka). Chirurgie,
            maternité, pédiatrie, ophtalmologie, laboratoire et imagerie ouverts jour et nuit.
          </p>

          <div className="aya-hero mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-[#D95D39] text-white px-8 py-4 text-sm font-semibold hover:bg-[#0B2E26] transition-colors"
            >
              Prendre Rendez-vous
            </button>
            <a
              href="tel:+213662131132"
              className="rounded-full border border-[#0B2E26]/25 px-8 py-4 text-sm font-semibold hover:bg-[#0B2E26] hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Urgences : 0662 13 11 32
            </a>
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <div className="bg-[#0B2E26] text-[#F7F5F0] py-4 overflow-hidden border-y border-[#0B2E26]/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4 text-xs uppercase tracking-[0.24em]">
          <span>Urgences 24/7</span>
          <span className="text-[#D95D39]">•</span>
          <span>Chirurgie &amp; Maternité</span>
          <span className="text-[#D95D39]">•</span>
          <span>Pédiatrie &amp; Ophtalmologie</span>
          <span className="text-[#D95D39]">•</span>
          <span>Laboratoire &amp; Radiologie</span>
        </div>
      </div>

      {/* Sticky Left + Scrolling Right Showcase */}
      <section id="specialites" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D95D39] font-semibold">
              Pôles Cliniques
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
              Une prise en charge coordonnée sous un même toit.
            </h2>
            <p className="mt-5 text-[#5C6F68] leading-relaxed">
              Consultations spécialisées (cardiologie, dermatologie, gastro-entérologie,
              endocrinologie), imagerie et analyses biologiques sans déplacement externe.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href="https://www.facebook.com/Cliniqueayadz/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B2E26]/20 px-4 py-2 text-xs font-semibold hover:bg-[#0B2E26] hover:text-white transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" /> Facebook
              </a>
              <a
                href="https://www.instagram.com/ayaclinique/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B2E26]/20 px-4 py-2 text-xs font-semibold hover:bg-[#0B2E26] hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" /> @ayaclinique
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.code}
                  className="aya-row rounded-3xl bg-white border border-[#0B2E26]/10 p-7 sm:p-8 flex flex-col sm:flex-row gap-6 items-start justify-between hover:border-[#D95D39]/50 transition-colors"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#0B2E26] text-[#F7F5F0] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#D95D39] font-semibold">
                        {srv.code} · {srv.tag}
                      </span>
                      <h3 className="font-display text-2xl mt-1">{srv.title}</h3>
                      <p className="mt-2 text-sm text-[#5C6F68] leading-relaxed">{srv.desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedService(srv.title);
                      setModalOpen(true);
                    }}
                    aria-label={`Réserver ${srv.title}`}
                    className="w-10 h-10 rounded-full border border-[#0B2E26]/15 flex items-center justify-center shrink-0 hover:bg-[#D95D39] hover:text-white hover:border-[#D95D39] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InteractiveTool
        onBook={(dept) => {
          setSelectedService(dept);
          setModalOpen(true);
        }}
      />

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[#0B2E26] text-[#F7F5F0] p-8 sm:p-14 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl sm:text-5xl">Accès &amp; Contacts</h2>
            <div className="mt-8 space-y-4 text-sm text-[#F7F5F0]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D95D39] shrink-0" />
                <span>Cité Sorécal - Coopérative Amitié, Zonka, Birkhadem, Alger</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#D95D39] shrink-0" />
                <span>Ouvert 24h/24 et 7j/7</span>
              </div>
              <a href="mailto:cliniqueaya@gmail.com" className="flex items-center gap-3 hover:text-[#D95D39]">
                <Mail className="w-5 h-5 text-[#D95D39] shrink-0" />
                <span>cliniqueaya@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {PHONES.map((p) => (
              <a
                key={p.num}
                href={p.href}
                className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-[#D95D39] transition-colors"
              >
                <div className="text-xs uppercase tracking-wider text-white/60">{p.label}</div>
                <div className="font-display text-2xl mt-1">{p.num}</div>
              </a>
            ))}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+Aya+Birkhadem+Alger"
              target="_blank"
              rel="noreferrer"
              className="sm:col-span-2 rounded-2xl bg-[#D95D39] text-white p-5 flex items-center justify-between font-semibold hover:bg-white hover:text-[#0B2E26] transition-colors"
            >
              <span>Ouvrir dans Google Maps</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-[#0B2E26]/10 text-xs text-[#5C6F68]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique Aya — Birkhadem, Alger.</span>
          <span>Urgences 24h/24 · 0662 13 11 32</span>
        </div>
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B2E26]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#F7F5F0] rounded-3xl max-w-lg w-full p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#0B2E26]/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#0B2E26] mx-auto mb-4" />
                  <h3 className="font-display text-3xl">Demande enregistrée</h3>
                  <p className="mt-2 text-sm text-[#5C6F68]">
                    Notre secrétariat vous rappellera rapidement.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl">Prendre Rendez-vous</h3>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full rounded-xl border border-[#0B2E26]/20 bg-white px-4 py-3 text-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.code}>{s.title}</option>
                    ))}
                  </select>
                  <input required type="text" placeholder="Nom complet" className="w-full rounded-xl border border-[#0B2E26]/20 bg-white px-4 py-3 text-sm" />
                  <input required type="tel" placeholder="Téléphone" className="w-full rounded-xl border border-[#0B2E26]/20 bg-white px-4 py-3 text-sm" />
                  <button type="submit" className="w-full rounded-full bg-[#0B2E26] text-white py-3.5 text-sm font-semibold hover:bg-[#D95D39] transition-colors">
                    Confirmer
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

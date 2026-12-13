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
  Sparkles as SparkleIcon,
} from 'lucide-react';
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
  const scrollProgress = useRef(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: mainRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.from('.hero-reveal', {
        y: 44,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.55,
      });

      gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: (i % 3) * 0.08,
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.from('.stat-item', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stats-band',
          start: 'top 85%',
          once: true,
        },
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
    }, 2200);
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-[#F7F5F0] text-[#0B2E26] noise-overlay selection:bg-[#0B2E26] selection:text-[#F7F5F0]">
      {/* Preloader Curtain */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B2E26] text-[#F7F5F0]"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-5xl tracking-tight"
            >
              Clinique Aya
            </motion.span>
            <span className="mt-3 text-xs uppercase tracking-[0.35em] text-[#D95D39]">
              Birkhadem · Alger
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Emergency Ribbon */}
      <div className="bg-[#0B2E26] text-[#F7F5F0] text-xs py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D95D39] animate-pulse" />
            <span className="uppercase tracking-[0.18em] font-medium">
              Urgences Médico-Chirurgicales 24h/24 &amp; 7j/7
            </span>
          </div>
          <a
            href="tel:+213662131132"
            className="font-semibold tracking-wide hover:text-[#D95D39] transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            0662 13 11 32
          </a>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#F7F5F0]/80 border-b border-[#0B2E26]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-semibold tracking-tight text-[#0B2E26]">
              Clinique Aya
            </span>
            <span className="hidden sm:inline text-xs uppercase tracking-[0.22em] text-[#5C6F68]">
              عيادة آية
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#0B2E26]/80">
            <a href="#specialites" className="hover:text-[#D95D39] transition-colors">
              Spécialités
            </a>
            <a href="#parcours" className="hover:text-[#D95D39] transition-colors">
              Notre Approche
            </a>
            <a href="#contact" className="hover:text-[#D95D39] transition-colors">
              Accès &amp; Contacts
            </a>
          </nav>

          <button
            onClick={() => setModalOpen(true)}
            className="group inline-flex items-center gap-2 rounded-full bg-[#0B2E26] text-[#F7F5F0] px-5 py-2.5 text-sm font-medium hover:bg-[#D95D39] transition-all duration-300"
          >
            <span>Prendre Rendez-vous</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </header>

      {/* Hero Section with R3F 3D Canvas */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-[#0B2E26]/15 bg-white/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#0B2E26] mb-8">
              <SparkleIcon className="w-3.5 h-3.5 text-[#D95D39]" />
              Birkhadem · Alger
            </div>

            <h1 className="hero-reveal font-display text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-tight text-[#0B2E26]">
              La médecine de{' '}
              <span className="italic font-normal text-[#D95D39]">précision</span>,
              <br />à chaque instant.
            </h1>

            <p className="hero-reveal mt-6 text-lg sm:text-xl text-[#5C6F68] max-w-xl leading-relaxed">
              Établissement médico-chirurgical pluridisciplinaire à Birkhadem. Chirurgie,
              maternité, pédiatrie, imagerie et urgences opérationnelles jour et nuit.
            </p>

            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#D95D39] text-white px-7 py-4 text-sm font-semibold tracking-wide hover:bg-[#0B2E26] transition-colors duration-300 shadow-lg shadow-[#D95D39]/20"
              >
                Demander une consultation
              </button>
              <a
                href="tel:+213662131132"
                className="rounded-full border border-[#0B2E26]/25 px-7 py-4 text-sm font-semibold text-[#0B2E26] hover:bg-[#0B2E26] hover:text-[#F7F5F0] transition-colors duration-300 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Appeler les urgences
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative hero-reveal">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.25rem] bg-[#0B2E26] text-[#F7F5F0] p-8 sm:p-10 shadow-2xl shadow-[#0B2E26]/15 border border-[#0B2E26]/10 relative overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#D95D39]/20 blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#D95D39] font-semibold">
                    Permanence Médicale
                  </span>
                  <div className="font-display text-3xl mt-1">24h/24 · 7j/7</div>
                </div>
                <span className="w-12 h-12 rounded-2xl bg-[#D95D39] text-white flex items-center justify-center">
                  <Activity className="w-6 h-6" />
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  'Urgences Médico-Chirurgicales',
                  'Maternité & Gynécologie',
                  'Pédiatrie & Néonatologie',
                  'Laboratoire & Imagerie sur place',
                ].map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.85 + idx * 0.08 }}
                    className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm border border-white/10"
                  >
                    <span>{item}</span>
                    <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#F7F5F0]/70">
                <span>Cité Sorécal, Zonka, Birkhadem</span>
                <a href="tel:+213662131132" className="text-white font-semibold hover:text-[#D95D39] transition-colors">
                  0662 13 11 32 →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="stats-band border-y border-[#0B2E26]/10 bg-[#0B2E26] text-[#F7F5F0] py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { val: '24/7', label: 'Urgences & Garde Médicale' },
            { val: '8+', label: 'Pôles & Spécialités' },
            { val: 'Sur Place', label: 'Laboratoire & Imagerie' },
            { val: 'Zonka', label: 'Cité Sorécal, Birkhadem' },
          ].map((item, i) => (
            <div key={i} className="stat-item">
              <div className="font-display text-3xl sm:text-4xl text-[#D95D39]">{item.val}</div>
              <div className="mt-1.5 text-sm text-[#F7F5F0]/75">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties Grid */}
      <section id="specialites" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#D95D39] font-semibold">
                Pôles d&apos;Excellence
              </span>
              <h2 className="font-display text-4xl sm:text-5xl mt-3 tracking-tight">
                Une prise en charge globale
              </h2>
            </div>
            <p className="text-[#5C6F68] max-w-md text-sm sm:text-base">
              Des consultations spécialisées jusqu&apos;au bloc opératoire, chaque parcours patient
              est coordonné avec rigueur et humanité.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.code}
                  className="service-card group rounded-3xl bg-white border border-[#0B2E26]/10 p-8 hover:border-[#D95D39]/50 hover:shadow-xl hover:shadow-[#0B2E26]/5 transition-all duration-500 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-xs font-mono text-[#5C6F68]">{srv.code}</span>
                      <span className="text-[11px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#F7F5F0] text-[#0B2E26]">
                        {srv.tag}
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-[#0B2E26]/5 text-[#0B2E26] flex items-center justify-center mb-6 group-hover:bg-[#D95D39] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl mb-3">{srv.title}</h3>
                    <p className="text-sm text-[#5C6F68] leading-relaxed">{srv.desc}</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedService(srv.title);
                      setModalOpen(true);
                    }}
                    className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B2E26] group-hover:text-[#D95D39] transition-colors"
                  >
                    <span>Prendre rendez-vous</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Care Philosophy Section */}
      <section id="parcours" className="py-24 px-6 bg-[#ECE8DF]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D95D39] font-semibold">
              Parcours Patient
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
              Réactivité clinique &amp; confort hospitalier à Birkhadem.
            </h2>
            <p className="mt-6 text-[#5C6F68] leading-relaxed">
              Située à Cité Sorécal (Zonka), la Clinique Aya réunit sous un même toit
              consultations spécialisées (cardiologie, dermatologie, gastro-entérologie,
              endocrinologie), imagerie diagnostique et laboratoire d&apos;analyses médicales.
            </p>
          </div>
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {[
              {
                t: 'Accueil Immédiat',
                d: 'Orientation rapide vers le pôle d’urgence ou la consultation adaptée.',
              },
              {
                t: 'Diagnostic Intégré',
                d: 'Radiologie et analyses biologiques sur place sans déplacement externe.',
              },
              {
                t: 'Praticiens Qualifiés',
                d: 'Médecins spécialistes et équipes paramédicales à l’écoute.',
              },
              {
                t: 'Suivi Post-Opératoire',
                d: 'Accompagnement attentif en hospitalisation et en ambulatoire.',
              },
            ].map((box, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#F7F5F0] p-6 border border-[#0B2E26]/10"
              >
                <div className="font-display text-xl text-[#0B2E26] mb-2">{box.t}</div>
                <p className="text-sm text-[#5C6F68]">{box.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Patient Router */}
      <InteractiveTool
        onBook={(dept) => {
          setSelectedService(dept);
          setModalOpen(true);
        }}
      />

      {/* Contact & Location */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[#0B2E26] text-[#F7F5F0] p-8 sm:p-14 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#D95D39] font-semibold">
                Coordonnées &amp; Accès
              </span>
              <h2 className="font-display text-4xl sm:text-5xl mt-3">
                Nous contacter à tout moment
              </h2>
              <p className="mt-4 text-[#F7F5F0]/75 max-w-md">
                Notre secrétariat vous renseigne sur les horaires des praticiens et confirme vos
                rendez-vous.
              </p>
            </div>

            <div className="mt-10 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
                <span>Cité Sorécal - Coopérative Amitié, Zonka, Birkhadem, Alger</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#D95D39] shrink-0" />
                <span>Clinique &amp; Urgences : Ouvert 24h/24, 7j/7</span>
              </div>
              <a
                href="mailto:cliniqueaya@gmail.com"
                className="flex items-center gap-3 hover:text-[#D95D39] transition-colors"
              >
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
                className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 hover:border-[#D95D39] transition-all"
              >
                <div className="text-xs uppercase tracking-[0.18em] text-[#F7F5F0]/60">
                  {p.label}
                </div>
                <div className="mt-2 font-display text-2xl text-white">{p.num}</div>
              </a>
            ))}

            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+Aya+Birkhadem+Alger"
              target="_blank"
              rel="noreferrer"
              className="sm:col-span-2 rounded-2xl bg-[#D95D39] text-white p-6 flex items-center justify-between hover:bg-white hover:text-[#0B2E26] transition-colors"
            >
              <div>
                <div className="text-xs uppercase tracking-[0.18em] opacity-80">Navigation GPS</div>
                <div className="font-display text-2xl mt-1">Ouvrir dans Google Maps</div>
              </div>
              <ArrowUpRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-[#0B2E26]/10 text-xs text-[#5C6F68]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique Aya — Birkhadem, Alger.</span>
          <span>Urgences 24h/24 · 0662 13 11 32</span>
        </div>
      </footer>

      {/* Appointment Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B2E26]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              className="bg-[#F7F5F0] text-[#0B2E26] rounded-3xl max-w-lg w-full p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#0B2E26]/10 flex items-center justify-center hover:bg-[#D95D39] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-14 h-14 text-[#0B2E26] mx-auto mb-4" />
                  <h3 className="font-display text-3xl">Demande enregistrée</h3>
                  <p className="mt-2 text-sm text-[#5C6F68]">
                    Notre secrétariat vous contactera rapidement pour confirmer votre créneau.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl">Prendre Rendez-vous</h3>
                  <p className="text-sm text-[#5C6F68]">
                    Clinique Aya · Birkhadem, Alger
                  </p>
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold">
                      Spécialité
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0B2E26]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#D95D39]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.code} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-wider font-semibold">
                        Nom complet
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Votre nom"
                        className="mt-1.5 w-full rounded-xl border border-[#0B2E26]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#D95D39]"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider font-semibold">
                        Téléphone
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="05XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#0B2E26]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#D95D39]"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0B2E26] text-white py-4 text-sm font-semibold hover:bg-[#D95D39] transition-colors"
                  >
                    Confirmer la demande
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

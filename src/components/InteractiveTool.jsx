import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, AlertCircle, CheckSquare, ArrowRight } from 'lucide-react';

const PATHWAYS = [
  {
    id: 'urgence',
    label: 'Urgence Médicale ou Traumatologique',
    urgency: 'Immédiat · 24h/24 & 7j/7',
    department: 'Accueil Urgences Médico-Chirurgicales',
    phone: '0662 13 11 32',
    href: 'tel:+213662131132',
    prep: [
      'Présentez-vous directement à l’entrée Urgences (Cité Sorécal, Zonka)',
      'Apportez votre pièce d’identité et traitements en cours',
      'Appelez le 0662 13 11 32 avant votre arrivée pour préparer l’équipe de garde',
    ],
  },
  {
    id: 'maternite',
    label: 'Maternité, Grossesse ou Pédiatrie',
    urgency: 'Pôle Mère-Enfant',
    department: 'Gynécologie-Obstétrique & Pédiatrie',
    phone: '023 57 80 97',
    href: 'tel:+21323578097',
    prep: [
      'Munissez-vous du carnet de suivi prénatal ou carnet de santé',
      'Apportez les dernières échographies et bilan sanguin',
      'En cas de contractions ou fièvre élevée du nourrisson, accueil 24/7',
    ],
  },
  {
    id: 'labo',
    label: 'Analyses Médicales ou Radiologie',
    urgency: 'Diagnostic sur place',
    department: 'Laboratoire & Imagerie Médicale',
    phone: '0558 97 81 45',
    href: 'tel:+213558978145',
    prep: [
      'Respectez un jeûne de 8 à 12h pour les bilans lipidiques ou glycémiques',
      'Apportez l’ordonnance médicale et vos anciens clichés',
      'Résultats disponibles rapidement sur place',
    ],
  },
  {
    id: 'specialiste',
    label: 'Consultation Spécialisée (Cardio, Dermato, Ophtalmo...)',
    urgency: 'Sur rendez-vous',
    department: 'Secrétariat des Consultations',
    phone: '0770 40 37 07',
    href: 'tel:+213770403707',
    prep: [
      'Vérifiez les jours de présence du praticien auprès du secrétariat',
      'Apportez vos anciennes ordonnances et comptes-rendus',
      'Arrivez 15 minutes avant l’heure confirmée',
    ],
  },
];

export default function InteractiveTool({ onBook }) {
  const [selected, setSelected] = useState(PATHWAYS[0]);

  return (
    <section id="orientateur" className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-white border border-[#0B2E26]/10 p-8 sm:p-12 shadow-xl shadow-[#0B2E26]/5">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D95D39] font-semibold">
            Orientateur Patient 24/7
          </span>
          <h2 className="font-display text-3xl sm:text-4xl mt-2">
            Quel service correspond à votre besoin ?
          </h2>
          <p className="mt-2 text-sm text-[#5C6F68]">
            Sélectionnez votre situation pour obtenir la ligne directe adaptée et la liste de
            préparation avant votre venue à Birkhadem.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {PATHWAYS.map((p) => {
              const active = selected.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#0B2E26] text-[#F7F5F0] border-[#0B2E26]'
                      : 'bg-[#F7F5F0]/70 text-[#0B2E26] border-[#0B2E26]/10 hover:border-[#D95D39]'
                  }`}
                >
                  <span className="text-sm font-medium">{p.label}</span>
                  <ArrowRight className={`w-4 h-4 shrink-0 ${active ? 'text-[#D95D39]' : 'opacity-40'}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-[#F7F5F0] border border-[#0B2E26]/10 p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#0B2E26]/10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D95D39] font-semibold">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {selected.urgency}
                    </span>
                    <h3 className="font-display text-2xl mt-1">{selected.department}</h3>
                  </div>
                  <a
                    href={selected.href}
                    className="rounded-full bg-[#D95D39] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#0B2E26] transition-colors inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    {selected.phone}
                  </a>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="text-xs uppercase tracking-widest text-[#5C6F68] font-semibold">
                    Préparation recommandée
                  </div>
                  {selected.prep.map((step) => (
                    <div key={step} className="flex items-start gap-3 text-sm text-[#0B2E26]">
                      <CheckSquare className="w-4 h-4 text-[#D95D39] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#0B2E26]/10 flex justify-end">
                  <button
                    onClick={() => onBook(selected.department)}
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B2E26] hover:text-[#D95D39] transition-colors"
                  >
                    Demander un créneau dans ce pôle →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

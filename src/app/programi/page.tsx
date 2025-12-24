'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Users,
  Target,
  Award,
  ChevronRight,
  Check,
  Clock,
  Calendar,
  Zap,
} from 'lucide-react';

const programs = [
  {
    id: 'skolica',
    title: 'Skolica Karatea',
    subtitle: 'Za najmlađe polaznike',
    description:
      'Program dizajniran za decu od 4 do 7 godina. Kroz igru i zabavu, deca razvijaju osnovne motoricke sposobnosti, koordinaciju i discipline. Prvi koraci u svetu borilackih vestina u sigurnom i podsticajnom okruzenju.',
    age: '4-7 godina',
    icon: Users,
    color: 'from-primary to-primary-light',
    image: '/images/skolica.png',
    features: [
      'Razvoj motorickih sposobnosti',
      'Koordinacija i ravnoteza',
      'Osnove discipline',
      'Druzenje i timski rad',
      'Igra kroz sport',
      'Samopouzdanje',
    ],
    trainers: ['Slobodan Bitevic', 'Jelena Milivojcevic', 'Jovana Matejic'],
  },
  {
    id: 'pocetnici',
    title: 'Karate za Pocetnike',
    subtitle: 'Osnove karatea',
    description:
      'Idealan program za sve koji zele da zapocnu svoju karate avanturu. Ucenje osnovnih tehnika, stavova, i prvih kata. Program obuhvata i fizicku pripremu i mentalni razvoj.',
    age: '8+ godina',
    icon: Target,
    color: 'from-primary-dark to-primary',
    image: '/images/pocetnici.png',
    features: [
      'Osnovne tehnike (kihon)',
      'Uvod u kate',
      'Osnove kumitea',
      'Fizicka priprema',
      'Karate etikecija',
      'Polaganje za pojaseve',
    ],
    trainers: ['Slobodan Bitevic', 'Jelena Milivojcevic'],
  },
  {
    id: 'takmicarski',
    title: 'Takmicarski Karate',
    subtitle: 'Za buduće sampione',
    description:
      'Intenzivan program za one koji zele da se takmicare na nacionalnom i medjunarodnom nivou. Napredne tehnike, taktika, i mentalna priprema za takmicenja pod vodstvom svetskog sampiona.',
    age: 'Svi uzrasti',
    icon: Award,
    color: 'from-gold to-gold-light',
    image: '/images/takmicarski.png',
    features: [
      'Napredne tehnike',
      'Takmicarska taktika',
      'Mentalna priprema',
      'Individualni pristup',
      'Priprema za turnire',
      'Analiza performansi',
    ],
    trainers: ['Slobodan Bitevic'],
  },
];

const benefits = [
  {
    icon: Zap,
    title: 'Fizicka Spremnost',
    description: 'Razvoj snage, brzine, fleksibilnosti i izdrzljivosti.',
  },
  {
    icon: Target,
    title: 'Mentalna Snaga',
    description: 'Fokus, disciplina, samopouzdanje i kontrola emocija.',
  },
  {
    icon: Users,
    title: 'Socijalne Vestine',
    description: 'Postovanje, timski rad i prijateljstva za ceo zivot.',
  },
  {
    icon: Award,
    title: 'Licni Razvoj',
    description: 'Postavljanje i ostvarivanje ciljeva, upornost i odgovornost.',
  },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30L30 0z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-gold rounded-full" />
              <span className="text-gold text-sm font-medium tracking-wide">
                ZA SVE UZRASTE
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">
              NASI PROGRAMI
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Od prvih koraka do takmicarske arene. Programi prilagodjeni
              svim nivoima iskustva.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                id={program.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual */}
                <div
                  className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div
                    className={`aspect-[4/3] rounded-sm overflow-hidden relative bg-gradient-to-br ${program.color}`}
                  >
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={90}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="bg-white/10 backdrop-blur-sm rounded-sm p-6">
                        <div className="flex items-center gap-4 text-white">
                          <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            <span className="text-sm">60-90 min</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span className="text-sm">2-3x nedeljno</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`absolute -bottom-4 ${
                      index % 2 === 1 ? '-left-4' : '-right-4'
                    } w-24 h-24 bg-gold/20 rounded-sm -z-10`}
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                    {program.subtitle}
                  </div>
                  <h2 className="text-4xl font-display font-bold text-foreground mb-4">
                    {program.title}
                  </h2>
                  <div className="section-divider mb-6" />

                  <p className="text-lg text-muted mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="bg-surface rounded-sm p-6 mb-6">
                    <div className="text-sm font-medium text-foreground mb-4">
                      Sta obuhvata program:
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {program.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm text-muted">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 mb-8">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      <span className="text-sm text-muted">
                        Uzrast: {program.age}
                      </span>
                    </div>
                    <div className="text-sm text-muted">
                      <span className="font-medium">Treneri:</span>{' '}
                      {program.trainers.join(', ')}
                    </div>
                  </div>

                  <Link
                    href="/kontakt"
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    Prijavi Se
                    <ChevronRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-surface diagonal-stripes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              ZASTO KARATE?
            </h2>
            <div className="section-divider mx-auto" />
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
              Karate donosi brojne benefite za fizicki i mentalni razvoj.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-sm p-8 text-center card-hover"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
              SPREMAN DA POCNES?
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Zakazi besplatan probni trening i pronadji program koji ti
              najvise odgovara.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/kontakt"
                className="bg-white text-primary font-display font-semibold tracking-wide uppercase px-8 py-4 rounded-sm hover:bg-gold hover:text-foreground transition-colors"
              >
                Zakazi Trening
              </Link>
              <Link
                href="/lokacije"
                className="border-2 border-white text-white font-display font-semibold tracking-wide uppercase px-8 py-4 rounded-sm hover:bg-white hover:text-primary transition-colors"
              >
                Pogledaj Lokacije
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

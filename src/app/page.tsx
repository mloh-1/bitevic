'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Trophy,
  Users,
  MapPin,
  ChevronRight,
  Medal,
  Star,
  Target,
  Award,
} from 'lucide-react';

const achievements = [
  { number: '2x', label: 'Svetski Sampion', icon: Trophy },
  { number: '2x', label: 'Evropski Sampion', icon: Medal },
  { number: '4', label: 'Lokacije u Beogradu', icon: MapPin },
  { number: '15+', label: 'Godina Iskustva', icon: Star },
];

const programs = [
  {
    title: 'Skolica Karatea',
    subtitle: 'Za najmlađe',
    description:
      'Igra, zabava i prvi koraci u svetu karatea. Razvoj motorickih sposobnosti kroz strukturirane aktivnosti.',
    age: '4-7 godina',
    icon: Users,
    color: 'from-primary to-primary-light',
  },
  {
    title: 'Karate za Pocetnike',
    subtitle: 'Osnove karatea',
    description:
      'Ucenje osnovnih tehnika, kata i kumite. Idealno za sve koji zele da zapocnu svoju karate avanturu.',
    age: '8+ godina',
    icon: Target,
    color: 'from-primary-dark to-primary',
  },
  {
    title: 'Takmicarski Karate',
    subtitle: 'Napredni nivo',
    description:
      'Intenzivan program za one koji zele da se takmicare na nacionalnom i medjunarodnom nivou.',
    age: 'Svi uzrasti',
    icon: Award,
    color: 'from-gold to-gold-light',
  },
];

const locations = [
  { name: 'Vracar', address: 'Generala Rajevskog 4' },
  { name: 'Novi Beograd', address: 'Gandijeva 99' },
  { name: 'Novi Beograd', address: 'Omladinskih brigada 65a' },
  { name: 'Banjica', address: 'Paunova 9' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30L30 0z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl mx-auto text-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10"
              >
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                <span className="text-gold text-sm font-medium tracking-wide">
                  TRENIRAJ SA SVETSKIM SAMPIONOM
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-[0.95]"
              >
                KARATE KLUB
                <br />
                <span className="gold-shimmer">BITEVIC TEAM</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed"
              >
                Osnivac kluba{' '}
                <span className="text-white font-semibold">
                  Slobodan Bitevic
                </span>
                , dvostruki svetski i evropski sampion, profesor fizicke
                kulture. Vise od 15 godina iskustva u treniranju sampiona.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap justify-center gap-4 mb-12"
              >
                <Link href="/kontakt" className="btn-primary">
                  Zakazi Probni Trening
                </Link>
                <Link href="/o-nama" className="btn-secondary border-white/30 text-white hover:bg-white hover:text-foreground">
                  Saznaj Vise
                </Link>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap justify-center gap-6 sm:gap-8"
              >
                {achievements.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-sm flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-white">
                        {item.number}
                      </div>
                      <div className="text-xs text-white/60 tracking-wide">
                        {item.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-3 bg-gold rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-surface diagonal-stripes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              NASI PROGRAMI
            </h2>
            <div className="section-divider mx-auto" />
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
              Programi prilagodjeni svim uzrastima i nivoima iskustva. Od
              prvih koraka do takmicarske arene.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-sm overflow-hidden card-hover group"
              >
                {/* Gradient Header */}
                <div
                  className={`h-2 bg-gradient-to-r ${program.color}`}
                />
                <div className="p-8">
                  <div className="w-14 h-14 bg-surface rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <program.icon className="w-7 h-7" />
                  </div>
                  <div className="text-sm text-primary font-medium mb-2">
                    {program.subtitle}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-3">
                    {program.title}
                  </h3>
                  <p className="text-muted mb-4 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-surface">
                    <span className="text-sm text-muted">
                      Uzrast: {program.age}
                    </span>
                    <Link
                      href="/programi"
                      className="text-primary font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Detaljnije
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Slobodan's Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-surface rounded-sm overflow-hidden relative">
                <Image
                  src="/images/slobodan.png"
                  alt="Slobodan Bitevic - Svetski sampion u karateu"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={100}
                  priority
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-sm -z-10" />
              <div className="absolute -top-6 -left-6 w-20 h-20 border-4 border-gold rounded-sm -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
                OSNIVAC KLUBA
              </div>
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
                SLOBODAN BITEVIC
              </h2>
              <div className="section-divider mb-8" />

              <p className="text-lg text-muted mb-6 leading-relaxed">
                Dvostruki svetski i evropski sampion u karateu, profesor
                fizicke kulture. Karateom se bavi vise od 20 godina, a kao
                trener prenosi svoje znanje i iskustvo novim generacijama
                sampiona.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-sm flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      Svetski Sampion 2010
                    </div>
                    <div className="text-sm text-muted">
                      Pojedinacno i ekipno - Beograd
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-sm flex items-center justify-center shrink-0">
                    <Medal className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      Evropski Sampion 2011 & 2015
                    </div>
                    <div className="text-sm text-muted">
                      Cirih i Istanbul - Kumite -84kg / +84kg
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-sm flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      Novembarska Nagrada
                    </div>
                    <div className="text-sm text-muted">
                      Najvece priznanje grada Panceva
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/o-nama" className="btn-primary inline-flex items-center gap-2">
                Vise o Slobodanu
                <ChevronRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations Preview */}
      <section className="py-24 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
                4 LOKACIJE
                <br />
                <span className="text-primary">U BEOGRADU</span>
              </h2>
              <div className="section-divider mb-8" />
              <p className="text-lg text-white/70 mb-8">
                Izaberite lokaciju koja vam najvise odgovara. Svi nasi objekti
                su opremljeni profesionalnom opremom za treniranje karatea.
              </p>
              <Link
                href="/lokacije"
                className="btn-primary inline-flex items-center gap-2"
              >
                Pogledaj Sve Lokacije
                <ChevronRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-6 hover:bg-white/10 transition-colors group"
                >
                  <MapPin className="w-6 h-6 text-primary mb-3 group-hover:text-gold transition-colors" />
                  <div className="font-display text-lg font-semibold mb-1">
                    {location.name}
                  </div>
                  <div className="text-sm text-white/60">{location.address}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20L20 0z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
              SPREMAN ZA PRVI KORAK?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Zakazi besplatan probni trening i uveri se zasto smo pravi izbor
              za tebe i tvoju porodicu.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/kontakt"
                className="bg-white text-primary font-display font-semibold tracking-wide uppercase px-8 py-4 rounded-sm hover:bg-gold hover:text-foreground transition-colors"
              >
                Zakazi Trening
              </Link>
              <a
                href="tel:+381695544411"
                className="border-2 border-white text-white font-display font-semibold tracking-wide uppercase px-8 py-4 rounded-sm hover:bg-white hover:text-primary transition-colors"
              >
                Pozovi Nas
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

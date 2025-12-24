'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Trophy,
  Medal,
  Award,
  GraduationCap,
  Users,
  ChevronRight,
  Calendar,
  Target,
} from 'lucide-react';

const timeline = [
  {
    year: '2005',
    title: 'Svetsko Kadetsko Prvenstvo',
    description: 'Bronzana medalja, kategorija -76kg, Limasol, Kipar',
    type: 'bronze',
  },
  {
    year: '2006',
    title: 'Evropski Kadetski Sampion',
    description: 'Zlatna medalja, kategorija -76kg, Podgorica',
    type: 'gold',
  },
  {
    year: '2008',
    title: 'Evropsko Seniorsko Prvenstvo',
    description: 'Srebrna medalja, kategorija -80kg, Talin, Estonija',
    type: 'silver',
  },
  {
    year: '2010',
    title: 'Svetski Sampion',
    description: 'Dvostruko zlato - pojedinacno (-84kg) i ekipno, Beograd',
    type: 'gold',
  },
  {
    year: '2010',
    title: 'Svetsko Prvenstvo Tokio',
    description: 'Srebrna medalja ekipno, Japan',
    type: 'silver',
  },
  {
    year: '2011',
    title: 'Evropski Sampion',
    description: 'Zlatna medalja, kategorija -84kg, Cirih, Svajcarska',
    type: 'gold',
  },
  {
    year: '2012',
    title: 'Evropsko Seniorsko Prvenstvo',
    description: 'Bronzana medalja, kategorija -84kg, Tenerife, Spanija',
    type: 'bronze',
  },
  {
    year: '2013',
    title: 'Karate1 Premier League Grand Final',
    description: 'Srebrna medalja, kategorija +84kg, Salzburg',
    type: 'silver',
  },
  {
    year: '2014',
    title: 'Karate1 Premier League Grand Final',
    description: 'Srebrna medalja, kategorija +84kg, Salzburg',
    type: 'silver',
  },
  {
    year: '2015',
    title: 'Evropski Sampion',
    description: 'Zlatna medalja, kategorija +84kg, Istanbul, Turska',
    type: 'gold',
  },
  {
    year: '2016',
    title: 'Karate1 Premier League Salzburg',
    description: 'Zlatna medalja, kategorija +84kg',
    type: 'gold',
  },
  {
    year: '2017',
    title: 'Evropsko Seniorsko Prvenstvo',
    description: 'Bronzana medalja, kategorija +84kg, Kocaeli, Turska',
    type: 'bronze',
  },
  {
    year: '2018',
    title: 'Mediteranske Igre',
    description: 'Bronzana medalja, kategorija +84kg, Tarragona, Spanija',
    type: 'bronze',
  },
];

const trainers = [
  {
    name: 'Slobodan Bitevic',
    role: 'Osnivac i Glavni Trener',
    image: '/images/trainers/slobodan.png',
    description:
      'Dvostruki svetski i evropski sampion. Profesor fizicke kulture. Vise od 15 godina trenerskog iskustva.',
    achievements: [
      'Svetski sampion 2010',
      'Evropski sampion 2011, 2015',
      'Novembarska nagrada',
    ],
  },
  {
    name: 'Jelena Milivojcevic',
    role: 'Trener Skolice Karatea',
    image: '/images/trainers/jelena.png',
    description:
      'Bivsi reprezentativac Srbije u karateu. Zasluzni sportista sa nacionalnim priznanjem. Diplomirani profesor fizickog vaspitanja i sporta.',
    achievements: [
      'Osvajac mediteranskih igara',
      'Visestruki osvajac evropskih medalja',
      'Balkanske i nacionalne medalje',
    ],
  },
  {
    name: 'Djordje Tesanovic',
    role: 'Trener',
    image: '/images/trainers/djordje.png',
    description:
      'Aktivan reprezentativac Srbije u karateu. Clan KK Zrenjanin, karateom se bavi od 2004. godine. Osvajac medalja na svetskim i evropskim prvenstvima.',
    achievements: [
      'Svetsko prvenstvo 2021, 2023 - srebro/bronza',
      'Evropsko prvenstvo 2019 - srebro ekipno',
      'Balkanski sampion 2023',
    ],
  },
  {
    name: 'Jovana Matejic',
    role: 'Trener Motorike',
    image: '/images/trainers/jovana.png',
    description:
      'Zaduzena za razvoj motorickih sposobnosti kod dece. Specijalizovana za igru i druzenje kroz sport.',
    achievements: [
      'Razvoj motorike kod dece',
      'Sportske igre i aktivnosti',
      'Omiljena medju najmladjima',
    ],
  },
];

const stats = [
  { number: '2x', label: 'Svetski Sampion', icon: Trophy },
  { number: '2x', label: 'Evropski Sampion', icon: Medal },
  { number: '15+', label: 'Godina Iskustva', icon: Calendar },
  { number: '100+', label: 'Aktivnih Clanova', icon: Users },
];

export default function AboutPage() {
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
                UPOZNAJTE NAS
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">
              O NAMA
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Prica o strasti, posvecenju i uspesima. Od svetskih
              takmicenja do treniranja novih generacija sampiona.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Slobodan's Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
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
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/20 rounded-sm -z-10" />
              <div className="absolute -top-6 -left-6 w-20 h-20 border-4 border-primary rounded-sm -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
                OSNIVAC KLUBA
              </div>
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
                SLOBODAN BITEVIC
              </h2>
              <div className="section-divider mb-8" />

              <div className="space-y-6 text-muted leading-relaxed">
                <p>
                  Slobodan Bitevic je jedan od najuspesnijih srpskih karatista
                  svih vremena. Sa karijerom koja obuhvata vise od dve decenije,
                  osvojio je brojne zlatne medalje na svetskim i evropskim
                  takmicenjima.
                </p>
                <p>
                  Svoju karate karijeru zapoceo je u Karate klubu Dinamo Pancevo,
                  gde je trenirao pod mentorstvom legendarnog Predraga
                  Stojadinova, svetskog i evropskog sampiona. Prvi veliki uspesi
                  stigli su vec u kadetskoj i juniorskoj konkurenciji.
                </p>
                <p>
                  Pored sportske karijere, Slobodan je zavrsio Fakultet sporta u
                  Beogradu i stekao zvanje profesora fizicke kulture. Za sve
                  sto je ucinio na promociji sportskih vrednosti, grad Pancevo
                  mu je dodelio Novembarsku nagradu, najvece gradsko priznanje.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">
                    Profesor Fizicke Kulture
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">
                    Novembarska Nagrada
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                <div className="text-4xl font-display font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-surface diagonal-stripes">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              KARIJERA
            </h2>
            <div className="section-divider mx-auto" />
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-1/2" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center gap-8 mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gold rounded-full transform -translate-x-1/2 border-4 border-white z-10" />

                {/* Content */}
                <div
                  className={`ml-20 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'
                  }`}
                >
                  <div className="bg-white rounded-sm p-6 shadow-sm">
                    <div className="text-primary font-display font-bold text-lg mb-1">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              NAS TIM
            </h2>
            <div className="section-divider mx-auto" />
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
              Iskusni treneri posveceni razvoju svakog clana kluba.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface rounded-sm overflow-hidden card-hover"
              >
                {/* Trainer Photo */}
                <div className="aspect-square bg-surface-dark relative overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    quality={90}
                  />
                </div>

                <div className="p-6">
                  <div className="text-sm text-primary font-medium mb-1">
                    {trainer.role}
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">
                    {trainer.name}
                  </h3>
                  <p className="text-muted text-sm mb-4 leading-relaxed">
                    {trainer.description}
                  </p>
                  <div className="space-y-2">
                    {trainer.achievements.map((achievement, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm"
                      >
                        <Target className="w-4 h-4 text-gold shrink-0" />
                        <span className="text-muted">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
              POSTANI DEO NASEG TIMA
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Pridruzi se klubu sa tradicijom pobednika. Zakazi svoj prvi trening danas.
            </p>
            <Link
              href="/kontakt"
              className="btn-primary inline-flex items-center gap-2"
            >
              Zakazi Trening
              <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

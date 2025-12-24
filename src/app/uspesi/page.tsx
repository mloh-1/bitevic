'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Trophy, Medal, Award, ChevronRight, Filter, Star, Users } from 'lucide-react';

type MedalType = 'gold' | 'silver' | 'bronze';
type TabType = 'slobodan' | 'polaznici';

interface Achievement {
  year: number;
  competition: string;
  location: string;
  category: string;
  medal: MedalType;
  type: 'world' | 'european' | 'mediterranean' | 'balkan' | 'premier';
}

interface ChildAchievement {
  id: number;
  name: string;
  image: string;
  achievement: string;
  year: string;
  category: string;
}

const achievements: Achievement[] = [
  // 2018
  { year: 2018, competition: 'Mediteranske Igre', location: 'Tarragona, ESP', category: 'Kumite +84 kg', medal: 'bronze', type: 'mediterranean' },
  { year: 2018, competition: 'Mediteransko Prvenstvo', location: 'Novi Sad, SRB', category: 'Ekipni kumite', medal: 'bronze', type: 'mediterranean' },
  // 2017
  { year: 2017, competition: 'Karate1 Series A - Salzburg', location: 'Salzburg, AUT', category: 'Kumite +84 kg', medal: 'bronze', type: 'premier' },
  { year: 2017, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Kocaeli, TUR', category: 'Kumite +84 kg', medal: 'bronze', type: 'european' },
  // 2016
  { year: 2016, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Monpelje, FRA', category: 'Ekipni kumite', medal: 'bronze', type: 'european' },
  { year: 2016, competition: 'Karate1 Premier League - Hamburg', location: 'Hamburg, GER', category: 'Kumite +84 kg', medal: 'bronze', type: 'premier' },
  { year: 2016, competition: 'Karate1 Premier League - Salzburg', location: 'Salzburg, AUT', category: 'Kumite +84 kg', medal: 'gold', type: 'premier' },
  { year: 2016, competition: 'Balkansko Seniorsko Prvenstvo', location: 'Istanbul, TUR', category: 'Kumite +84 kg', medal: 'gold', type: 'balkan' },
  // 2015
  { year: 2015, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Istanbul, TUR', category: 'Kumite +84 kg', medal: 'gold', type: 'european' },
  { year: 2015, competition: 'Balkansko Seniorsko Prvenstvo', location: 'Cacak, SRB', category: 'Kumite +84 kg', medal: 'gold', type: 'balkan' },
  // 2014
  { year: 2014, competition: 'Karate1 Premier League - Grand Final', location: 'Salzburg, AUT', category: 'Kumite +84 kg', medal: 'silver', type: 'premier' },
  { year: 2014, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Tampere, FIN', category: 'Kumite +84 kg', medal: 'bronze', type: 'european' },
  // 2013
  { year: 2013, competition: 'Karate1 Premier League - Grand Final', location: 'Salzburg, AUT', category: 'Kumite +84 kg', medal: 'silver', type: 'premier' },
  // 2012
  { year: 2012, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Tenerife, ESP', category: 'Kumite -84 kg', medal: 'bronze', type: 'european' },
  { year: 2012, competition: 'Balkansko Seniorsko Prvenstvo', location: 'Herceg Novi, MNE', category: 'Kumite -84 kg', medal: 'gold', type: 'balkan' },
  // 2011
  { year: 2011, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Cirih, SUI', category: 'Kumite -84 kg', medal: 'gold', type: 'european' },
  // 2010
  { year: 2010, competition: 'Svetsko Seniorsko Prvenstvo', location: 'Beograd, SRB', category: 'Ekipni kumite', medal: 'gold', type: 'world' },
  { year: 2010, competition: 'Svetsko Seniorsko Prvenstvo', location: 'Beograd, SRB', category: 'Kumite -84 kg', medal: 'gold', type: 'world' },
  { year: 2010, competition: 'Svetsko Seniorsko Prvenstvo', location: 'Tokio, JPN', category: 'Ekipni kumite', medal: 'silver', type: 'world' },
  { year: 2010, competition: 'Svetsko Studentsko Prvenstvo', location: 'Podgorica, MNE', category: 'Kumite -84 kg', medal: 'silver', type: 'world' },
  { year: 2010, competition: 'Balkansko Seniorsko Prvenstvo', location: 'Loutraki, GRE', category: 'Kumite -84 kg', medal: 'gold', type: 'balkan' },
  { year: 2010, competition: 'Balkansko Seniorsko Prvenstvo', location: 'Loutraki, GRE', category: 'Ekipni kumite', medal: 'gold', type: 'balkan' },
  // 2008
  { year: 2008, competition: 'Evropsko Seniorsko Prvenstvo', location: 'Talin, EST', category: 'Kumite -80 kg', medal: 'silver', type: 'european' },
  // 2006
  { year: 2006, competition: 'Evropsko Kadetsko Prvenstvo', location: 'Podgorica, MNE', category: 'Kumite -76 kg', medal: 'gold', type: 'european' },
  // 2005
  { year: 2005, competition: 'Svetsko Kadetsko Prvenstvo', location: 'Limasol, CYP', category: 'Kumite -76 kg', medal: 'bronze', type: 'world' },
];

// Template for children achievements - add your own data here
const childrenAchievements: ChildAchievement[] = [
  {
    id: 1,
    name: 'Andrija Jagodic',
    image: '/images/uspesi/child1.png',
    achievement: '1. mesto na takmicenju Trofej Obrenovca',
    year: '2025',
    category: 'Kumite',
  },
  {
    id: 2,
    name: 'Danilo Joksimovic',
    image: '/images/uspesi/child2.png',
    achievement: '2. mesto na takmicenju Trofej Obrenovca',
    year: '2025',
    category: 'Kumite',
  },
  {
    id: 3,
    name: 'Jovana Mirkovic',
    image: '/images/uspesi/child3.png',
    achievement: '2. mesto na takmicenju Trofej Obrenovca',
    year: '2025',
    category: 'Kumite',
  },
  {
    id: 4,
    name: 'Andrija Jagodic, Despot Bugarcic i Danilo Joksimovic',
    image: '/images/uspesi/child4.png',
    achievement: '3. mesto na takmicenju Trofej Obrenovca',
    year: '2025',
    category: 'Pioniri ekipno',
  },
  {
    id: 5,
    name: 'Danilo Joksimovic, Despot Bugarcic, Andrija Jagodic i Aleksa Radocic',
    image: '/images/uspesi/child5.png',
    achievement: '1. mesto na Kupu Srbije',
    year: '2025',
    category: 'Pioniri ekipno',
  },
];

const medalColors = {
  gold: 'bg-gold text-foreground',
  silver: 'bg-gray-300 text-foreground',
  bronze: 'bg-amber-600 text-white',
};

const medalLabels = {
  gold: 'Zlato',
  silver: 'Srebro',
  bronze: 'Bronza',
};

const typeLabels = {
  world: 'Svetsko',
  european: 'Evropsko',
  mediterranean: 'Mediteransko',
  balkan: 'Balkansko',
  premier: 'Premier League',
};

const stats = {
  gold: achievements.filter((a) => a.medal === 'gold').length,
  silver: achievements.filter((a) => a.medal === 'silver').length,
  bronze: achievements.filter((a) => a.medal === 'bronze').length,
};

export default function AchievementsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('polaznici');
  const [filter, setFilter] = useState<MedalType | 'all'>('all');

  const filteredAchievements =
    filter === 'all'
      ? achievements
      : achievements.filter((a) => a.medal === filter);

  const groupedByYear = filteredAchievements.reduce((acc, achievement) => {
    if (!acc[achievement.year]) {
      acc[achievement.year] = [];
    }
    acc[achievement.year].push(achievement);
    return acc;
  }, {} as Record<number, Achievement[]>);

  const years = Object.keys(groupedByYear)
    .map(Number)
    .sort((a, b) => b - a);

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
                TRADICIJA POBEDNIKA
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">
              USPESI
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
              Medalje sa svetskih, evropskih i balkanskih takmicenja.
            </p>

            {/* Tab Switcher */}
            <div className="inline-flex bg-white/10 backdrop-blur-sm rounded-full p-1.5">
              <button
                onClick={() => setActiveTab('slobodan')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-display text-sm tracking-wide transition-all ${
                  activeTab === 'slobodan'
                    ? 'bg-gold text-foreground'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Trophy size={18} />
                Slobodan Bitevic
              </button>
              <button
                onClick={() => setActiveTab('polaznici')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-display text-sm tracking-wide transition-all ${
                  activeTab === 'polaznici'
                    ? 'bg-gold text-foreground'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Users size={18} />
                Polaznici Kluba
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeTab === 'slobodan' ? (
          <motion.div
            key="slobodan"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Stats */}
            <section className="py-12 bg-primary">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-3 gap-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                  >
                    <Trophy className="w-10 h-10 text-gold mx-auto mb-2" />
                    <div className="text-4xl font-display font-bold text-white">
                      {stats.gold}
                    </div>
                    <div className="text-sm text-white/70">Zlatnih Medalja</div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-center"
                  >
                    <Medal className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                    <div className="text-4xl font-display font-bold text-white">
                      {stats.silver}
                    </div>
                    <div className="text-sm text-white/70">Srebrnih Medalja</div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center"
                  >
                    <Award className="w-10 h-10 text-amber-500 mx-auto mb-2" />
                    <div className="text-4xl font-display font-bold text-white">
                      {stats.bronze}
                    </div>
                    <div className="text-sm text-white/70">Bronzanih Medalja</div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Achievements List */}
            <section className="py-24 bg-white">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Filter */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
                  <div className="flex items-center gap-2 text-muted mr-4">
                    <Filter size={18} />
                    <span className="text-sm font-medium">Filtriraj:</span>
                  </div>
                  {(['all', 'gold', 'silver', 'bronze'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilter(type)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        filter === type
                          ? 'bg-primary text-white'
                          : 'bg-surface text-foreground hover:bg-surface-dark'
                      }`}
                    >
                      {type === 'all' ? 'Sve' : medalLabels[type]}
                      {type !== 'all' && (
                        <span className="ml-1 opacity-70">
                          ({stats[type]})
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Timeline */}
                <div className="space-y-12">
                  <AnimatePresence mode="wait">
                    {years.map((year) => (
                      <motion.div
                        key={year}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        <div className="flex items-center gap-4 mb-6">
                          <div className="text-3xl font-display font-bold text-primary">
                            {year}
                          </div>
                          <div className="flex-1 h-px bg-surface-dark" />
                        </div>

                        <div className="space-y-4">
                          {groupedByYear[year].map((achievement, index) => (
                            <motion.div
                              key={`${achievement.competition}-${achievement.category}-${index}`}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-surface rounded-sm p-6 hover:shadow-md transition-shadow"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="flex items-start gap-4">
                                  <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${medalColors[achievement.medal]}`}
                                  >
                                    {achievement.medal === 'gold' ? (
                                      <Trophy size={20} />
                                    ) : achievement.medal === 'silver' ? (
                                      <Medal size={20} />
                                    ) : (
                                      <Award size={20} />
                                    )}
                                  </div>
                                  <div>
                                    <div className="text-xs text-primary font-medium mb-1">
                                      {typeLabels[achievement.type]}
                                    </div>
                                    <h3 className="font-display font-bold text-foreground mb-1">
                                      {achievement.competition}
                                    </h3>
                                    <p className="text-sm text-muted">
                                      {achievement.location}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div
                                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${medalColors[achievement.medal]}`}
                                  >
                                    {medalLabels[achievement.medal]}
                                  </div>
                                  <div className="text-sm text-muted mt-2">
                                    {achievement.category}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="polaznici"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Children Achievements */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-16"
                >
                  <h2 className="text-4xl font-display font-bold text-foreground mb-4">
                    USPESI NASIH POLAZNIKA
                  </h2>
                  <div className="section-divider mx-auto" />
                  <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
                    Nasi mladi karatisti postizu izvanredne rezultate na takmicenjima.
                  </p>
                </motion.div>

                {/* Achievement Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {childrenAchievements.map((child, index) => (
                    <motion.div
                      key={child.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-surface rounded-sm overflow-hidden group hover:shadow-xl transition-all duration-300"
                    >
                      {/* Image */}
                      <div className="relative bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
                        <Image
                          src={child.image}
                          alt={child.name}
                          width={670}
                          height={893}
                          className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

                        {/* Year Badge */}
                        <div className="absolute top-4 right-4 bg-gold text-foreground px-3 py-1 rounded-full text-sm font-display font-bold">
                          {child.year}
                        </div>

                        {/* Star decoration */}
                        <div className="absolute bottom-4 left-4 flex gap-1">
                          <Star className="w-5 h-5 text-gold fill-gold" />
                          <Star className="w-5 h-5 text-gold fill-gold" />
                          <Star className="w-5 h-5 text-gold fill-gold" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="text-xs text-primary font-medium mb-2 uppercase tracking-wide">
                          {child.category}
                        </div>
                        <h3 className="text-xl font-display font-bold text-foreground mb-2">
                          {child.name}
                        </h3>
                        <p className="text-muted text-sm leading-relaxed">
                          {child.achievement}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Social Media CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mt-16 text-center"
                >
                  <p className="text-muted mb-6">
                    Pratite nas na drustvenim mrezama za najnovije vesti o takmicenjima
                  </p>
                  <div className="flex justify-center gap-4">
                    <a
                      href="https://www.instagram.com/karate_klub_bitevic_team/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.facebook.com/p/Karate-klub-Bitevi%C4%87-team-61565335723795/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm"
                    >
                      Facebook
                    </a>
                  </div>
                </motion.div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
              POSTANI SLEDECI SAMPION
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Treniraj sa najboljima i ostvari svoje ciljeve.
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

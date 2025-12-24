'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MapPin, Phone, ChevronRight, Navigation } from 'lucide-react';

const locations = [
  {
    id: 'vracar',
    name: 'Vracar',
    address: 'Generala Rajevskog 4',
    fullAddress: 'Generala Rajevskog 4, Vracar, Beograd',
    coords: { lat: 44.7969, lng: 20.4757 },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Generala+Rajevskog+4+Beograd',
  },
  {
    id: 'gandijeva',
    name: 'Novi Beograd - Gandijeva',
    address: 'Gandijeva 99',
    fullAddress: 'Gandijeva 99, Novi Beograd, Beograd',
    coords: { lat: 44.8125, lng: 20.4089 },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gandijeva+99+Novi+Beograd',
  },
  {
    id: 'omladinskih',
    name: 'Novi Beograd - Omladinskih brigada',
    address: 'Omladinskih brigada 65a',
    fullAddress: 'Omladinskih brigada 65a, Novi Beograd, Beograd',
    coords: { lat: 44.8184, lng: 20.4178 },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Omladinskih+brigada+65a+Novi+Beograd',
  },
  {
    id: 'banjica',
    name: 'Banjica',
    address: 'Paunova 9',
    fullAddress: 'Paunova 9, Banjica, Beograd',
    coords: { lat: 44.7633, lng: 20.4756 },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Paunova+9+Banjica+Beograd',
  },
];

export default function LocationsPage() {
  const [activeLocation, setActiveLocation] = useState(locations[0]);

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
                4 LOKACIJE U BEOGRADU
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">
              LOKACIJE
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Pronađi lokaciju koja ti najvise odgovara. Svi nasi objekti su
              opremljeni profesionalnom opremom.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Location Cards */}
            <div className="lg:col-span-1 space-y-4">
              {locations.map((location, index) => (
                <motion.button
                  key={location.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveLocation(location)}
                  className={`w-full text-left p-6 rounded-sm transition-all ${
                    activeLocation.id === location.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-surface hover:bg-surface-dark'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-sm flex items-center justify-center shrink-0 ${
                        activeLocation.id === location.id
                          ? 'bg-white/20'
                          : 'bg-primary/10'
                      }`}
                    >
                      <MapPin
                        className={`w-5 h-5 ${
                          activeLocation.id === location.id
                            ? 'text-white'
                            : 'text-primary'
                        }`}
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-display font-bold mb-1 ${
                          activeLocation.id === location.id
                            ? 'text-white'
                            : 'text-foreground'
                        }`}
                      >
                        {location.name}
                      </h3>
                      <p
                        className={`text-sm ${
                          activeLocation.id === location.id
                            ? 'text-white/70'
                            : 'text-muted'
                        }`}
                      >
                        {location.address}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-surface rounded-sm overflow-hidden h-[500px] relative"
              >
                {/* Google Maps Embed */}
                <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(activeLocation.fullAddress)}&zoom=15`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Mapa - ${activeLocation.name}`}
                />

                {/* Location Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white rounded-sm p-4 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-display font-bold text-foreground">
                          {activeLocation.name}
                        </h4>
                        <p className="text-sm text-muted">
                          {activeLocation.fullAddress}
                        </p>
                      </div>
                      <a
                        href={activeLocation.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-sm text-sm font-medium hover:bg-primary-dark transition-colors"
                      >
                        <Navigation size={16} />
                        <span className="hidden sm:inline">Navigacija</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* All Locations Grid */}
      <section className="py-24 bg-surface diagonal-stripes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              SVE LOKACIJE
            </h2>
            <div className="section-divider mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-sm overflow-hidden card-hover"
              >
                {/* Mini Map */}
                <div className="h-48 relative">
                  <iframe
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(location.fullAddress)}&zoom=14`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Mapa - ${location.name}`}
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-display font-bold text-foreground mb-2">
                        {location.name}
                      </h3>
                      <div className="flex items-center gap-2 text-muted mb-4">
                        <MapPin size={16} className="text-primary" />
                        <span className="text-sm">{location.fullAddress}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary font-medium text-sm hover:text-primary-dark transition-colors"
                    >
                      <Navigation size={16} />
                      Otvori u Google Maps
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
              IMAS PITANJA?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Kontaktiraj nas za vise informacija o treninzima na bilo kojoj lokaciji.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+381695544411"
                className="bg-primary text-white font-display font-semibold tracking-wide uppercase px-8 py-4 rounded-sm hover:bg-primary-dark transition-colors flex items-center gap-2"
              >
                <Phone size={18} />
                069 55 444 11
              </a>
              <Link
                href="/kontakt"
                className="border-2 border-white text-white font-display font-semibold tracking-wide uppercase px-8 py-4 rounded-sm hover:bg-white hover:text-foreground transition-colors"
              >
                Kontakt Forma
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

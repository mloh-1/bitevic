'use client';

import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  Instagram,
  Facebook,
} from 'lucide-react';

const locations = [
  { name: 'Vracar', address: 'Generala Rajevskog 4' },
  { name: 'Novi Beograd', address: 'Gandijeva 99' },
  { name: 'Novi Beograd', address: 'Omladinskih brigada 65a' },
  { name: 'Banjica', address: 'Paunova 9' },
];

export default function ContactPage() {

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
                JAVITE NAM SE
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-white mb-6">
              KONTAKT
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Zakazi probni trening ili nas kontaktiraj za vise informacija.
              Tu smo za sva tvoja pitanja.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
              <h2 className="text-3xl font-display font-bold text-foreground mb-2">
                KONTAKT INFORMACIJE
              </h2>
              <div className="section-divider mb-8" />

              {/* Phone */}
              <div className="bg-surface rounded-sm p-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-sm flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted mb-1">Telefon</div>
                    <a
                      href="tel:+381695544411"
                      className="text-xl font-display font-bold text-foreground hover:text-primary transition-colors"
                    >
                      +381 69 55 444 11
                    </a>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="bg-surface rounded-sm p-6 mb-6">
                <div className="text-sm text-muted mb-4">Drustvene mreze</div>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/karate_klub_bitevic_team/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-white px-4 py-3 rounded-sm hover:shadow-md transition-shadow"
                  >
                    <Instagram className="w-6 h-6 text-pink-600" />
                    <div>
                      <div className="font-medium text-foreground">Instagram</div>
                      <div className="text-xs text-muted">
                        @karate_klub_bitevic_team
                      </div>
                    </div>
                  </a>
                  <a
                    href="https://www.facebook.com/p/Karate-klub-Bitevi%C4%87-team-61565335723795/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-white px-4 py-3 rounded-sm hover:shadow-md transition-shadow"
                  >
                    <Facebook className="w-6 h-6 text-blue-600" />
                    <div>
                      <div className="font-medium text-foreground">Facebook</div>
                      <div className="text-xs text-muted">Bitevic Team</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Locations */}
              <div className="bg-surface rounded-sm p-6">
                <div className="text-sm text-muted mb-4">Nase lokacije</div>
                <div className="space-y-4">
                  {locations.map((location, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 bg-white p-4 rounded-sm"
                    >
                      <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">
                          {location.name}
                        </div>
                        <div className="text-sm text-muted">
                          {location.address}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 relative">
        <iframe
          src="https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&origin=Generala+Rajevskog+4,Belgrade,Serbia&destination=Paunova+9,Belgrade,Serbia&waypoints=Gandijeva+99,Belgrade,Serbia|Omladinskih+brigada+65a,Belgrade,Serbia&mode=driving"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Nase lokacije u Beogradu"
        />
      </section>
    </>
  );
}

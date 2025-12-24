import Link from 'next/link';
import { Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const locations = [
  { name: 'Vracar', address: 'Generala Rajevskog 4' },
  { name: 'Novi Beograd', address: 'Gandijeva 99' },
  { name: 'Novi Beograd', address: 'Omladinskih brigada 65a' },
  { name: 'Banjica', address: 'Paunova 9' },
];

const quickLinks = [
  { href: '/o-nama', label: 'O Nama' },
  { href: '/programi', label: 'Programi' },
  { href: '/lokacije', label: 'Lokacije' },
  { href: '/uspesi', label: 'Uspesi' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-sm flex items-center justify-center font-display font-bold text-xl">
                BT
              </div>
              <div>
                <div className="font-display text-lg tracking-wide">
                  Bitevic Team
                </div>
                <div className="text-xs tracking-widest text-white/60">
                  KARATE KLUB
                </div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Treneri svetske klase. Osnivac kluba Slobodan Bitevic,
              dvostruki svetski i evropski sampion u karateu.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/karate_klub_bitevic_team/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/p/Karate-klub-Bitevi%C4%87-team-61565335723795/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg tracking-wide mb-6">
              Brzi Linkovi
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-display text-lg tracking-wide mb-6">
              Lokacije
            </h3>
            <ul className="space-y-4">
              {locations.map((location, index) => (
                <li key={index} className="flex items-start gap-3">
                  <MapPin size={16} className="text-primary mt-1 shrink-0" />
                  <div>
                    <div className="text-sm font-medium">{location.name}</div>
                    <div className="text-white/60 text-sm">{location.address}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg tracking-wide mb-6">
              Kontakt
            </h3>
            <div className="space-y-4">
              <a
                href="tel:+381695544411"
                className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
              >
                <Phone size={16} className="text-primary" />
                <span>+381 69 55 444 11</span>
              </a>
              <div className="pt-4">
                <Link
                  href="/kontakt"
                  className="btn-primary inline-block text-sm"
                >
                  Zakazi Trening
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <div>
              &copy; {new Date().getFullYear()} Karate Klub Bitevic Team. Sva prava zadrzana.
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span>Treniramo sampione</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

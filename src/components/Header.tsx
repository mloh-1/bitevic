'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Pocetna' },
  { href: '/o-nama', label: 'O Nama' },
  { href: '/programi', label: 'Programi' },
  { href: '/lokacije', label: 'Lokacije' },
  { href: '/galerija', label: 'Galerija' },
  { href: '/uspesi', label: 'Uspesi' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/images/logo.png"
              alt="Bitevic Team Logo"
              className="h-[72px] w-auto -my-3"
            />
            <div className={`transition-colors duration-300 ${isScrolled ? 'text-foreground' : 'text-white'}`}>
              <div className="font-display text-lg tracking-wide leading-tight">
                Bitevic Team
              </div>
              <div className="text-xs tracking-widest opacity-70">
                KARATE KLUB
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 font-display text-sm tracking-wider transition-colors ${
                    isScrolled
                      ? isActive
                        ? 'text-primary'
                        : 'text-foreground hover:text-primary'
                      : isActive
                      ? 'text-gold'
                      : 'text-white hover:text-gold'
                  }`}
                >
                  {link.label.toUpperCase()}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className={`absolute bottom-0 left-4 right-4 h-0.5 ${
                        isScrolled ? 'bg-primary' : 'bg-gold'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+381695544411"
              className={`hidden sm:flex items-center gap-2 font-display text-sm tracking-wide transition-colors ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
            >
              <Phone size={16} />
              <span>069 55 444 11</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors ${
                isScrolled ? 'text-foreground' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-surface-dark"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4">
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block py-3 font-display text-lg tracking-wide border-b border-surface ${
                        isActive ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {link.label.toUpperCase()}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.a
                href="tel:+381695544411"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="flex items-center gap-2 py-4 font-display text-primary"
              >
                <Phone size={18} />
                <span>069 55 444 11</span>
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

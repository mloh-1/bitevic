import type { Metadata } from 'next';
import { Oswald, Source_Sans_3 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const oswald = Oswald({
  variable: '--font-display',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
});

const sourceSans = Source_Sans_3({
  variable: '--font-body',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Karate Klub Bitevic Team | Beograd',
    template: '%s | Karate Klub Bitevic Team',
  },
  description:
    'Karate klub osnovan od strane Slobodana Bitevica, dvostrukog svetskog i evropskog sampiona. Treninzi za sve uzraste na 4 lokacije u Beogradu.',
  keywords: [
    'karate',
    'karate klub',
    'beograd',
    'srbija',
    'slobodan bitevic',
    'kumite',
    'borilacke vestine',
    'martial arts',
  ],
  authors: [{ name: 'Karate Klub Bitevic Team' }],
  openGraph: {
    title: 'Karate Klub Bitevic Team',
    description:
      'Treneri svetske klase. Dvostruki svetski i evropski sampion Slobodan Bitevic.',
    locale: 'sr_RS',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr">
      <body
        className={`${oswald.variable} ${sourceSans.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

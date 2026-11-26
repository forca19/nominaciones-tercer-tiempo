import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'V Gran Gala | Premios Tercer Tiempo 2026',
  description: 'Nominaciones oficiales de los Premios Tercer Tiempo Football 2026.',
  openGraph: {
    title: 'V Gran Gala | Premios Tercer Tiempo 2026',
    description: 'Una temporada. Grandes historias. Grandes personajes.',
    images: ['/invitacion-gala-2026.webp'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer"><span>✦</span> TERCER TIEMPO FOOTBALL <span>·</span> PREMIOS 2026 <span>✦</span></footer>
      </body>
    </html>
  );
}

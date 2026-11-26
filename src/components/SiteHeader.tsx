import Link from 'next/link';
import { Trophy } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Premios Tercer Tiempo, inicio">
        <span className="brand-mark"><Trophy size={19} /></span>
        <span><strong>TERCER TIEMPO</strong><small>FOOTBALL AWARDS · 2026</small></span>
      </Link>
      <nav aria-label="Navegación principal">
        <Link href="/">Inicio</Link>
        <Link href="/premios/deportivos">Deportivos</Link>
        <Link href="/premios/especiales">Especiales</Link>
      </nav>
    </header>
  );
}

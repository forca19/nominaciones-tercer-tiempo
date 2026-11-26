import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Shield, Star, Trophy } from 'lucide-react';
import { TeamStrip } from '@/components/TeamStrip';
import { sportsAwards, specialAwards } from '@/data/awards';

export default function HomePage() {
  return (
    <main>
      <section className="hero-shell">
        <div className="hero-glow" />
        <div className="hero-inner">
          <TeamStrip />
          <div className="hero-kicker"><span /> LA QUINTA ENTREGA ANUAL DE PREMIOS <span /></div>
          <div className="laurel-title">
            <span className="laurel">❧</span>
            <div><p className="hero-pretitle">PRESENTA</p><h1><span>V GRAN GALA</span><br />DE PREMIACIÓN</h1><p className="hero-year">DOS MIL VEINTISÉIS</p></div>
            <span className="laurel right">❧</span>
          </div>
          <div className="hero-ribbon">NOMINACIONES OFICIALES</div>
          <div className="hero-trophy-wrap">
            <Image src="/invitacion-gala-2026.webp" alt="Invitación oficial de la V Gran Gala de Premiación y Posada" fill priority className="hero-art" sizes="(max-width: 760px) 100vw, 760px" />
            <div className="hero-art-shade" />
            <div className="hero-quote">“Una noche para reconocer a las leyendas,<br /> coronar campeones y premiar a quienes llevan<br /> todo el año haciendo historia.”</div>
          </div>
          <p className="hero-subtitle">Una temporada. Grandes historias. Grandes personajes.</p>
          <Link href="/premios/deportivos" className="gold-button">DESCUBRIR NOMINACIONES <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="intro-section section-wrap">
        <p className="eyebrow">LA TEMPORADA 2026</p>
        <h2>Los nombres detrás<br /><em>de cada historia.</em></h2>
        <p className="section-copy">Llegó el momento de reconocer a quienes brillaron dentro de la cancha… y a quienes dieron material para contar historias fuera de ella.</p>
        <div className="stats-row">
          <div><strong>{sportsAwards.length}</strong><span>PREMIOS DEPORTIVOS</span></div>
          <div><strong>{specialAwards.length}</strong><span>PREMIOS ESPECIALES</span></div>
          <div><strong>{sportsAwards.reduce((n, a) => n + a.nominees.length, 0) + specialAwards.reduce((n, a) => n + a.nominees.length, 0)}</strong><span>NOMINACIONES</span></div>
        </div>
      </section>

      <section className="category-feature section-wrap">
        <Link href="/premios/deportivos" className="feature-card feature-sports">
          <div className="feature-icon"><Shield size={28} /></div><p className="eyebrow">CATEGORÍAS 01–06</p><h2>Premios<br /><em>deportivos</em></h2><p>El talento, el esfuerzo y los protagonistas de la temporada.</p><span className="feature-link">VER NOMINADOS <ArrowUpRight size={16} /></span>
        </Link>
        <Link href="/premios/especiales" className="feature-card feature-special">
          <div className="feature-icon"><Star size={28} /></div><p className="eyebrow">CATEGORÍAS 01–20</p><h2>Premios<br /><em>especiales</em></h2><p>Las anécdotas, las leyendas y los personajes que nunca fallan.</p><span className="feature-link">VER NOMINADOS <ArrowUpRight size={16} /></span>
        </Link>
      </section>

      <section className="closing-banner"><Trophy size={34} /><p>QUE COMIENCE LA GALA</p><h2>Y que gane el mejor.<br /><em>O el más señalado.</em></h2></section>
    </main>
  );
}

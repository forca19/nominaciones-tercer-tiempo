import { AwardCard } from '@/components/AwardCard';
import { sportsAwards } from '@/data/awards';
import { Trophy } from 'lucide-react';

export default function SportsAwardsPage() {
  return <main className="awards-page"><div className="page-heading"><p className="eyebrow">V GRAN GALA · 2026</p><Trophy className="heading-icon" size={32} /><h1>Premios <em>deportivos</em></h1><p>El reconocimiento a quienes dejaron huella dentro de la cancha.</p></div><div className="award-grid">{sportsAwards.map((award) => <AwardCard key={award.number} award={award} />)}</div><p className="page-footnote">FIVE CATEGORÍAS · UNA TEMPORADA PARA RECORDAR</p></main>;
}

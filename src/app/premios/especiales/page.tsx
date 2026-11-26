import { AwardCard } from '@/components/AwardCard';
import { specialAwards } from '@/data/awards';
import { Star } from 'lucide-react';

export default function SpecialAwardsPage() {
  return <main className="awards-page"><div className="page-heading"><p className="eyebrow">V GRAN GALA · 2026</p><Star className="heading-icon" size={32} /><h1>Premios <em>especiales</em></h1><p>Porque una temporada memorable también se construye con anécdotas.</p></div><div className="award-grid">{specialAwards.map((award) => <AwardCard key={award.number} award={award} />)}</div><p className="page-footnote">20 CATEGORÍAS · HISTORIAS QUE YA SON LEYENDA</p></main>;
}

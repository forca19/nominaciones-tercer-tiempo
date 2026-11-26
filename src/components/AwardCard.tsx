import { Award } from '@/data/awards';

export function AwardCard({ award }: { award: Award }) {
  return (
    <article className={`award-card ${award.pending ? 'award-pending' : ''}`}>
      <div className="award-card-top">
        <span className="award-number">{String(award.number).padStart(2, '0')}</span>
        <span className="award-icon" aria-hidden="true">{award.icon}</span>
        {award.pending && <span className="pending-tag">EN REVISIÓN</span>}
      </div>
      <h3>{award.title}</h3>
      <div className="nominee-list">
        {award.nominees.map((nominee, index) => (
          <span className="nominee" key={`${nominee}-${index}`}>{nominee}</span>
        ))}
      </div>
      {award.note && <p className="award-note">{award.note}</p>}
    </article>
  );
}

import Image from 'next/image';
import { teams } from '@/data/awards';

export function TeamStrip() {
  return (
    <div className="team-strip" aria-label="Equipos participantes">
      {teams.map((team) => (
        <div className="team-logo" key={team.name} title={team.name}>
          <Image src={team.image} alt={`Escudo ${team.name}`} width={112} height={112} />
        </div>
      ))}
    </div>
  );
}

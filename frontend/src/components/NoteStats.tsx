import type { Note } from '../types';
import { countByTag } from '../utils/stats';

interface NoteStatsProps {
  notes: Note[];
}

export default function NoteStats({ notes }: NoteStatsProps) {
  const entries = Object.entries(countByTag(notes)).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <aside className="note-stats" aria-label="Notes per etiqueta">
      {entries.length === 0 ? (
        <p>Encara no hi ha etiquetes.</p>
      ) : (
        <ul>
          {entries.map(([etiqueta, total]) => (
            <li key={etiqueta}>{`${etiqueta}: ${total}`}</li>
          ))}
        </ul>
      )}
    </aside>
  );
}

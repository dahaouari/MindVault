import type { Note } from '../types';
import NoteCard from './NoteCard';

interface NoteListProps {
  notes: Note[];
}

export default function NoteList({ notes }: NoteListProps) {
  return (
    <section aria-label="Llista de notes">
      {notes.length > 0 ? (
        notes.map((note) => <NoteCard key={note.id} note={note} />)
      ) : (
        <p>Encara no tens cap nota.</p>
      )}
    </section>
  );
}

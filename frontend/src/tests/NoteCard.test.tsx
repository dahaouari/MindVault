// frontend/src/tests/NoteCard.test.tsx
import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import NoteCard from '../components/NoteCard';
import type { Note } from '../types';

describe('NoteCard', () => {
    const note: Note = {
        id: 1,
        title: 'Aprendre React',
        content: 'JSX, components i props',
        tag: 'frontend',
    };

    test('és un article amb el títol com a heading de nivell 3', () => {
        render(<NoteCard note={note} />);
        expect(screen.getByRole('article')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Aprendre React', level: 3 })).toBeInTheDocument();
    });

    test('mostra el contingut i l\'etiqueta', () => {
        render(<NoteCard note={note} />);
        expect(screen.getByText('JSX, components i props')).toBeInTheDocument();
        expect(screen.getByText('frontend')).toBeInTheDocument();
    });

    test('canvia el que mostra quan canvien les props', () => {
        render(<NoteCard note={{ ...note, title: 'Una altra nota', tag: 'backend' }} />);
        expect(screen.getByRole('heading', { name: 'Una altra nota', level: 3 })).toBeInTheDocument();
        expect(screen.getByText('backend')).toBeInTheDocument();
    });
});
// frontend/src/tests/millora12_m09.test.ts
/// <reference types="node" />
// @vitest-environment node
import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const docPath = resolve(dirname(fileURLToPath(import.meta.url)), '../../../docs/UX_ANALISI.md');
const doc = readFileSync(docPath, 'utf-8');
const lines = doc.split(/\r?\n/);

function tableRows(body: string[]): string[][] {
    return body
        .filter(line => line.startsWith('|'))
        .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
}

describe('UX_ANALISI.md: comparació amb una competidora', () => {
    test('té sis seccions de segon nivell i la sisena és la comparació', () => {
        const sections = lines.filter(line => line.startsWith('## '));
        expect(sections).toHaveLength(6);
        expect(sections[5]).toMatch(/^## 6\. Comparació amb /);
    });

    test('la secció 6 té una taula Criteri de tres columnes amb quatre files plenes com a mínim', () => {
        const section6Start = lines.findIndex(line => line.startsWith('## 6.'));
        const section6Body = lines.slice(section6Start + 1);
        const rows = tableRows(section6Body);
        expect(rows[0]).toHaveLength(3);
        expect(rows[0][0]).toBe('Criteri');
        expect(rows[1][0]).toMatch(/^:?-{3,}:?$/);
        const dataRows = rows.slice(2);
        expect(dataRows.length).toBeGreaterThanOrEqual(4);
        dataRows.forEach(row => {
            expect(row).toHaveLength(3);
            row.forEach(cell => expect(cell.length).toBeGreaterThan(0));
        });
    });

    test('la secció 6 acaba amb una conclusió argumentada', () => {
        const section6Start = lines.findIndex(line => line.startsWith('## 6.'));
        const section6Body = lines.slice(section6Start + 1);
        const conclusioLine = section6Body.find(line => line.startsWith('**Conclusió:**'));
        expect(conclusioLine).toBeDefined();
        const text = conclusioLine!.replace(/^\*\*Conclusió:\*\*/, '').trim();
        expect(text.length).toBeGreaterThanOrEqual(40);
    });
});
# Setmana 12

## Experiment (M06)
- Què he fet: He esborrat el camp `tag: 'disseny'` de la tercera nota a `frontend/src/App.tsx`.
- Què esperava: Que tant `npm test` com `npm run typecheck` falléssin.
- Què ha passat (copia l'error): `npm test` ha passat (14/14 proves en verd), però `npm run typecheck` ha donat l'error `TS2741: Property 'tag' is missing in type '{ id: number; title: string; content: string; }' but required in type 'Note'`.
- Per què: Les proves només comproven el que s'ha programat que comprovin (en aquest cas, cap prova mirava el camp `tag` de les notes dins de l'App). TypeScript, en canvi, comprova que totes les dades compleixin estrictament la interfície `Note`. Per tant, les proves i els tipus vigilen coses diferents.

## Revisions amb la IA
| Mòdul | Què em proposa la IA | Què he fet (aplicat o descartat) | Per què |
|---|---|---|---|
| M06 | Cap revisió específica (no he executat el prompt de revisió) | Descartat | Les proves ja passaven i el codi era senzill; he preferit anar directe a la millora. |
| M07 | Cap revisió específica (no he executat el prompt de revisió) | Descartat | Les 10 proves passaven i el codi era el mínim de l'especificació. |
| M09 (Prompt M09-2) | No he executat el revisor | Descartat | He omplert el document pas a pas amb l'entrevistador (Prompt M09-1) i he revisat jo mateix que complia els criteris. |
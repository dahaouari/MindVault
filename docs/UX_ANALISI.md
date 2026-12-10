# Anàlisi UX — Spotify

## 1. Context

## 2. Model IPO

1. **Entrada:** L'usuari prem "Crear llista", afegeix títol, foto i descripció. **Procés:** L'app valida les dades, puja la imatge al servidor i guarda la llista a la base de dades de l'usuari. **Sortida:** La nova llista apareix a "La teva biblioteca" i es pot començar a omplir de cançons.

2. **Entrada:** L'usuari escriu el nom d'una cançó o artista al cercador. **Procés:** L'app envia la petició al servidor, que cerca coincidències a la base de dades i ordena per rellevància. **Sortida:** Es mostra una llista desplegable amb els resultats (cançons, artistes, llistes).

3. **Entrada:** L'usuari prem el botó de "Play" o "Pausa" a una cançó. **Procés:** L'app envia l'ordre al servidor de streaming, que comença a enviar l'àudio o atura el flux de dades. **Sortida:** La cançó comença a sonar (o es pausa) i la barra de reproducció s'actualitza amb el temps.

## 3. Usabilitat segons ISO 9241-11

1. **Eficàcia (5):** El cercador troba la cançó o l'artista immediatament mentre escric, amb una taxa d'encert del 100%.

2. **Eficiència (4):** Crear la llista és ràpid (3 passos: botó, títol, desar), però afegir la foto requereix obrir el selector d'arxius del sistema.

3. **Satisfacció (3):** La interfície és neta, però a vegades el sistema retalla la foto de portada de forma estranya i no em deixa ajustar-la manualment.

## 4. Tres decisions de factors humans

1. **Visibilitat de l'estat del sistema:** La barra de reproducció a la part inferior (Now Playing Bar) sempre mostra la cançó, el temps transcorregut i l'estat (play/pausa). *Per què funciona:* Redueix la incertesa de l'usuari; sempre sap què està passant a l'app sense haver de navegar a altres pantalles.

2. **Flexibilitat i eficiència d'ús:** El menú contextual (clic dret a l'escriptori o mantenir premut al mòbil) sobre una cançó. *Per què funciona:* Permet als usuaris experts fer accions freqüents (com "Afegir a la llista") en un sol pas, saltant-se menús secundaris.

3. **Reconeixement en lloc de recordar:** La secció "Escoltat recentment" o "Fet per a tu" a la pantalla d'inici. *Per què funciona:* Allibera la memòria de treball de l'usuari; no ha de recordar el nom de l'artista o la llista, només ha de reconèixer la portada visualment.

## 5. Què en prendré per a MindVault

1. **Visibilitat (Feedback de la IA):** Quan la IA estigui generant un resum, mostrarem un indicador de progrés amb missatges dinàmics (ex: "Analitzant conceptes...", "Redactant resum..."). Això informa l'usuari del que passa sense ser intrusiu ni saturar la interfície, mantenint l'estil visual de l'app.

2. **Flexibilitat (Comandes ràpides):** Implementarem un sistema de comandes tipus "slash" (ex: `/resum`, `/etiqueta`) a l'editor. Això dona als usuaris una eina ràpida, potent i amb identitat pròpia ("nostra") per executar accions sense haver de navegar per menús.

3. **Reconeixement (Affordances a l'inici):** A la pantalla principal de MindVault hi haurà botons i icones grans i clars (ex: "Nova nota", "Resum IA") que actuen com a *affordances*. Així l'usuari reconeix immediatament què pot fer sense haver de memoritzar l'estructura de l'app.

## 6. Comparació amb YouTube Music

1. **Eficàcia (tasca: reprendre la cançó que deixaves):** **Spotify:** Aconsegueixes reprendre la música immediatament des de la pantalla d'inici. **YouTube Music:** Aconsegueixes reprendre la música, però has de buscar la secció "Escolta de nou".

2. **Eficiència (passos necessaris):** **Spotify:** **2 clics:** Obres l'app i prems Play a la barra inferior o a "Escoltat recentment". **YouTube Music:** **3-4 clics:** Obres l'app, has de fer scroll per passar els "Mixes" automàtics i buscar la targeta a la part inferior.

3. **Satisfacció (fet observable):** **Spotify:** Sensació de control i continuïtat. L'app recorda exactament on eres. **YouTube Music:** Sensació de sobrecàrrega visual. L'app intenta vendre't nous "Mixes" abans de deixar-te continuar el teu.

4. **Factor humà (Visibilitat de l'estat):** **Spotify:** La "Now Playing Bar" (barra inferior) sempre és visible i accessible des de qualsevol pantalla. **YouTube Music:** La barra de reproducció a vegades queda tapada per la barra de navegació inferior o banners promocionals.

**Conclusió:**

Spotify guanya clarament en **eficiència** per a l'usuari recurrent que vol continuar on ho havia deixat. YouTube Music sacrifica aquesta eficiència per prioritzar el **descobriment** (mostrant nous mixes), la qual cosa genera una càrrega cognitiva més alta per a l'usuari que només vol escoltar la seva música. Per a MindVault, aprendrem que si l'usuari vol reprendre una tasca (com editar una nota), no hem de posar-li "banners" pel mig.

**Conclusió:**
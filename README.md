# Il Fascicolo — Enigmi & English

App offline per passare il tempo in aereo: 12 casi investigativi (facile/medio/difficile), 8 testi di lettura in inglese livello A1–A2 con domande, un cifrario di Cesare interattivo, 3 sudoku (facile/medio/difficile) e un cruciverba a tema investigativo.

Nessuna dipendenza esterna, nessun framework, nessuna chiamata di rete: apri `index.html` e funziona, anche in modalità aereo.

## Come pubblicarla su GitHub Pages

1. Crea un nuovo repository su GitHub (es. `fascicolo-di-volo`).
2. Carica tutti i file di questa cartella (`index.html`, `data.js`, `app.js`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`) nella root del repository.
3. Vai su **Settings → Pages**, in "Source" scegli il branch `main` e la cartella `/ (root)`, poi salva.
4. Dopo un paio di minuti l'app sarà online su `https://<tuo-utente>.github.io/fascicolo-di-volo/`.

## Uso offline

Basta aprire la pagina una volta con connessione (anche da GitHub Pages, o semplicemente aprendo `index.html` sul telefono/computer): il service worker (`sw.js`) mette tutto in cache e da quel momento l'app funziona senza rete. Su smartphone puoi anche usare "Aggiungi a schermata Home" per installarla come una vera app (PWA).

I progressi (casi risolti, testi letti, cifrari decifrati) restano salvati sul dispositivo, anche offline.

## Struttura dei file

- `index.html` — struttura e stile dell'app
- `data.js` — tutti i contenuti (casi, testi, cifrari): modificalo per aggiungere nuovi enigmi
- `app.js` — logica dell'interfaccia
- `manifest.json` + `sw.js` — rendono l'app installabile e disponibile offline

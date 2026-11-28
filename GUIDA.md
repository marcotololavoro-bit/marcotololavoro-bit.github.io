# Guida: dal file zip al sito online (costo: 0 €)

Tempo totale: circa 20 minuti. Ti serve solo un account GitHub.

## 1. Metti il sito su GitHub

1. Crea un account su [github.com](https://github.com) (se non ce l'hai). Il tuo username diventa l'indirizzo del sito: `username.github.io`. Sceglilo pulito (es. nome-cognome).
2. In alto a destra: **+** → **New repository**.
   - Repository name: **`username.github.io`** (con il tuo username esatto)
   - **Public**
   - **Create repository**
3. Nella pagina del repository vuoto clicca **uploading an existing file**.
4. Decomprimi lo zip e trascina **tutto il contenuto** della cartella `site` (non la cartella stessa).
   - Importante: ci sono due elementi nascosti, la cartella `.github` e il file `.pages.yml`. Su Mac premi **Cmd + Shift + .** nel Finder per vederli, poi trascina anche quelli. Senza `.github` il sito non si pubblica.
5. **Commit changes**.

## 2. Accendi GitHub Pages

1. Nel repository: **Settings** → **Pages**.
2. Sotto **Build and deployment** → **Source** scegli **GitHub Actions**.
3. Apri il file `astro.config.mjs`, clicca la matita (**Edit this file**) e cambia la riga
   `site: 'https://example.github.io'` in `site: 'https://username.github.io'`.
   **Commit changes**.
4. Vai su **Actions**: vedrai "Deploy to GitHub Pages" girare. Dopo circa un minuto il sito è online su `https://username.github.io`.

Da qui in poi, ogni modifica che salvi su GitHub ripubblica il sito da sola.

## 3. Personalizza (5 minuti)

Modifica `src/site.config.ts` direttamente su GitHub (matita → commit):

- `name`: nome e cognome, come vuoi apparire su Google.
- `linkedin`, `email`, `github`: i tuoi link (lascia `''` per nasconderli).
- `cv`: carica il PDF del CV nella cartella `public` (es. `public/cv.pdf`) e scrivi `'/cv.pdf'`. Appare il bottone "Download CV".

Controlla anche `src/data/cv.ts` (formazione, lavoro, associazioni) e i testi di About e Now: sono bozze scritte con le informazioni che avevo, rendile tue.

## 4. Scrivi dal browser o dal telefono (Pages CMS)

1. Vai su [app.pagescms.org](https://app.pagescms.org) → accedi con GitHub → autorizza il repository.
2. Vedrai le sezioni **Writing**, **Now page**, **About page**, **Library**.
3. Nuovo articolo: **Writing** → **Add an entry**. Compila titolo, riassunto, data, tipo e topic, scrivi il testo. Lascia **Draft** attivo finché non è pronto; quando lo spegni e salvi, l'articolo va online in un minuto.

Per le analisi aziendali c'è un modello già pronto: `src/content/writing/_template-company-analysis.md` (non viene pubblicato).

## 5. Pubblico e guadagni: attiva quando sei pronto

Tutto si accende scrivendo un valore in `src/site.config.ts`. Tutti i servizi hanno un piano gratuito.

| Cosa | Servizio | Campo nel config |
| --- | --- | --- |
| Newsletter | [buttondown.com](https://buttondown.com) | `buttondown: 'tuousername'` |
| Donazioni ("Buy me a coffee") | [ko-fi.com](https://ko-fi.com) | `kofi: 'tuapagina'` |
| Link affiliati ai libri | Amazon Associates | `amazonTag: 'tuotag-21'` |
| Statistiche visite (senza cookie) | [goatcounter.com](https://www.goatcounter.com) | `goatcounter: 'tuocodice'` |

Ordine realistico per i guadagni:
1. **Mesi 0–6, pubblico.** 2 articoli al mese, ognuno condiviso su LinkedIn con un riassunto nativo nel post (non solo il link). Newsletter attiva dal primo giorno: gli iscritti sono l'asset che vale.
2. **Dopo ~20 articoli, entrate piccole.** Ko-fi e affiliazioni sui libri della Library. Cifre basse, ma automatiche.
3. **Con un pubblico stabile, entrate vere.** Sponsor della newsletter, analisi su commissione per piccole aziende o investitori (la pagina Support è già pronta per questo), opportunità di lavoro arrivate grazie agli articoli.

Il ritorno più grande nel breve non sono i soldi: è un link nel CV che dimostra che sai analizzare un'azienda e scrivere in inglese.

## 6. Dominio personale (facoltativo, unico costo)

`username.github.io` va benissimo per iniziare. Se vuoi `nomecognome.com` (circa 10–15 € l'anno, es. su Cloudflare Registrar o Porkbun): in **Settings** → **Pages** → **Custom domain** inserisci il dominio e segui le istruzioni DNS. Poi aggiorna `site` in `astro.config.mjs`.

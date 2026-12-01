# NS Service – landing page

Sito statico (HTML + CSS + JS vanilla), nessuna build, nessuna dipendenza esterna.
Font Archivo self-hosted (licenza OFL in `assets/fonts/`), quindi nessuna chiamata a Google Fonts.

Anteprima locale:

    python3 -m http.server 8000

## Da completare prima della pubblicazione

Restano i campi in giallo `[DA COMPLETARE]` nel footer di tutte le pagine, obbligatori per le
società di capitali (art. 2250 c.c.): sede legale, numero REA, capitale sociale.
Se l'hosting definitivo non sarà Vercel, aggiornare il punto 5 di `privacy.html`.

## Script di terze parti (GA4, Meta Pixel, ecc.)

Vanno inseriti solo così, altrimenti partono senza consenso:

    <script type="text/plain" data-consent="statistiche">...</script>
    <script type="text/plain" data-consent="marketing">...</script>

Il banner cookie compare da solo appena ne esiste almeno uno. Aggiornare anche la tabella in `cookie.html`.

## Vercel

`vercel.json` contiene `X-Robots-Tag: noindex` per tenere l'anteprima fuori da Google.
**Va tolto prima di andare online con il dominio definitivo.**

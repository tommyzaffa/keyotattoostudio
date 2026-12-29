# Keyo Academy — acquisizione contatti (dicembre 2026)

Modifiche per non perdere richieste dalle Meta Ads, misurarle e preparare il tracciamento.

## File

| File | Cosa fa |
|---|---|
| `academy/index.html` | **Nuovo.** Il vecchio indirizzo `/academy/` porta a `/academy.html` conservando UTM, `fbclid` e ancora. |
| `404.html` | **Nuovo.** Pagina 404 con pulsanti Academy, WhatsApp e homepage. Qualsiasi vecchio indirizzo `/academy/...` viene portato su `/academy.html`. |
| `js/tracking.js` | **Nuovo.** Meta Pixel con banner di consenso (spento finché `META_PIXEL_ID` è vuoto) + salvataggio dell'origine della visita (UTM, `fbclid`, pagina di arrivo, referrer) per la sessione. |
| `js/academy.js` | **Nuovo.** Modulo Academy (validazione, stato di invio, errori con alternativa WhatsApp, niente doppi invii, campi di origine), WhatsApp precompilato nella lingua scelta, barra CTA fissa su mobile. |
| `academy.html` | Prima schermata (Locarno · 416 ore · 10 posti · inizio 2027, "Richiedi il colloquio" + WhatsApp), modulo rinnovato (`id="academyForm"`), consenso privacy, antispam, barra CTA mobile, link "Preferenze cookie". |
| `css/style.css` | Stili nuovi in fondo al file (sezione "ACADEMY — acquisizione contatti"). |
| `js/main.js` | Traduzioni IT/EN/DE/FR dei nuovi testi; testi privacy aggiornati (origine del contatto, Meta Pixel solo con consenso). |
| `privacy.html` | Testi privacy aggiornati, pulsante "Preferenze cookie", script di tracciamento. |
| `index.html`, `artist-*.html` | Solo: `js/tracking.js` + link "Preferenze cookie" (nascosto finché il Pixel è spento). |

Il modulo della homepage (`#contactForm`, Formspree `xeenernd`) non è stato toccato.

## Modulo Academy (Formspree `mgojnoed`)

Oltre a nome, telefono, email, esperienza e obiettivo (facoltativo), ogni richiesta porta:
`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `pagina_di_atterraggio`,
`pagina_modulo`, `referrer`, `dispositivo`, `lingua`, `inviato_il`, `event_id`, `privacy`.
Antispam: campo invisibile `_gotcha` (Formspree scarta gli invii che lo compilano).

## Attivare il Meta Pixel

1. In Meta Events Manager creare (o scegliere) il dataset/pixel collegato all'account pubblicitario KEYO ENT.
2. In `js/tracking.js` scrivere l'ID: `var META_PIXEL_ID = "123456789012345";`
3. Pubblicare. Da quel momento compaiono il banner di consenso e il link "Preferenze cookie".
4. Verifica: Events Manager → Test Events → aprire `https://keyotattoostudio.ch/academy.html`, accettare, inviare un modulo di prova.

| Azione | Evento Meta | Quando parte |
|---|---|---|
| Apertura pagina | `PageView` | dopo il consenso |
| Pagina Academy | `ViewContent` | all'apertura di academy.html (in coda finché la persona non accetta) |
| Clic "Richiedi il colloquio" | `AcademyCTAClick` (personalizzato) | clic sui pulsanti che portano al modulo |
| Clic WhatsApp | `Contact` | qualsiasi link WhatsApp |
| Modulo inviato | `Lead` | **solo** dopo risposta positiva di Formspree, con `eventID` uguale al campo `event_id` della richiesta |

Nessun nome, email o telefono viene inviato a Meta. Se il visitatore rifiuta, il Pixel non viene caricato.
La raccolta automatica del Pixel (`autoConfig`) è spenta: partono solo gli eventi della tabella.

**Senza consenso** la richiesta porta comunque gli UTM presenti nell'indirizzo della pagina del modulo, ma non `fbclid`,
e l'origine non viene ricordata passando da una pagina all'altra.

**Regole del banner, da non togliere:** nominare Meta e lo scopo, «Rifiuta» e «Accetta» identici, link alle «Preferenze cookie» su ogni pagina.
Se cambia ciò a cui si acconsente, aumentare la versione di `CONSENT_KEY` e aggiornare la privacy (`pp.*` in `js/main.js`, 4 lingue, e `privacy.html`).

Non incluso: **Conversions API** lato server. GitHub Pages non esegue codice server: serve un piccolo
servizio esterno (es. Cloudflare Worker). L'`event_id` è già generato per la deduplicazione futura.

## Debug

Aggiungere `?debug_tracking=1` all'indirizzo e aprire la console del browser: ogni evento viene stampato.
Anche con il Pixel spento, `window.keyoTrackLog` elenca gli eventi della pagina.

## UTM delle inserzioni

`utm_source=meta&utm_medium=paid_social&utm_campaign=<campagna>&utm_content=<creatività>&utm_term=<pubblico>`

## Tornare indietro

Ogni modifica è in un unico commit: `git revert <hash>` e push, oppure ripristinare i file dalla versione
precedente su GitHub. `academy/index.html` e `404.html` si possono anche solo cancellare.

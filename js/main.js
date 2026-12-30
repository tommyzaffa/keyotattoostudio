/* =========================================
   KEYO Tattoo Studio — keyo 2 — main JS
   ========================================= */
(function () {
  "use strict";

  /* -------- i18n (IT / EN / DE / FR) -------- */
  const I18N = {
    "nav.artists":      { it: "Artisti", en: "Artists", de: "Künstler", fr: "Artistes" },
    "nav.gallery":      { it: "Galleria", en: "Gallery", de: "Galerie", fr: "Galerie" },
    "nav.studio":       { it: "Studio", en: "Studio", de: "Studio", fr: "Studio" },
    "nav.reviews":      { it: "Recensioni", en: "Reviews", de: "Bewertungen", fr: "Avis" },
    "nav.contact":      { it: "Contatti", en: "Contact", de: "Kontakt", fr: "Contact" },
    "nav.book":         { it: "Prenota", en: "Book", de: "Buchen", fr: "Réserver" },

    "hero.cta1":        { it: "Prenota un appuntamento", en: "Book an appointment", de: "Termin buchen", fr: "Prendre rendez-vous" },
    "hero.cta2":        { it: "Galleria", en: "Gallery", de: "Galerie", fr: "Galerie" },

    "book.num":         { it: "01 — Prenota", en: "01 — Book", de: "01 — Buchen", fr: "01 — Réserver" },
    "book.title":       { it: "Il tuo prossimo tatuaggio inizia qui", en: "Your next tattoo starts here", de: "Dein nächstes Tattoo beginnt hier", fr: "Ton prochain tatouage commence ici" },
    "book.lead":        { it: "Raccontaci la tua idea e disegniamo insieme un progetto su misura. Consulenza gratuita, su appuntamento.", en: "Tell us your idea and we'll design a tailor-made project together. Free consultation, by appointment.", de: "Erzähl uns deine Idee und wir gestalten gemeinsam ein massgeschneidertes Projekt. Kostenlose Beratung, nach Vereinbarung.", fr: "Parle-nous de ton idée et créons ensemble un projet sur mesure. Consultation gratuite, sur rendez-vous." },
    "book.cta1":        { it: "Prenota una consulenza", en: "Book a consultation", de: "Beratung buchen", fr: "Réserver une consultation" },
    "book.fact.where":  { it: "Dove", en: "Where", de: "Wo", fr: "Où" },
    "book.fact.hours":  { it: "Orari", en: "Hours", de: "Öffnungszeiten", fr: "Horaires" },
    "book.fact.contact":{ it: "Contatto", en: "Contact", de: "Kontakt", fr: "Contact" },
    "book.hoursval":    { it: "Lun — Sab<br/>10—12 · 14—18:30", en: "Mon — Sat<br/>10—12 · 14—18:30", de: "Mo — Sa<br/>10—12 · 14—18:30", fr: "Lun — Sam<br/>10—12 · 14—18:30" },

    "artistsBand.sub":  { it: "talenti diversi · un'unica visione", en: "different talents · one vision", de: "verschiedene Talente · eine Vision", fr: "des talents variés · une seule vision" },
    "artists.num":      { it: "02 — Artisti", en: "02 — Artists", de: "02 — Künstler", fr: "02 — Artistes" },
    "artists.title":    { it: "I nostri tatuatori a Locarno", en: "Our tattoo artists in Locarno", de: "Unsere Tätowierer in Locarno", fr: "Nos tatoueurs à Locarno" },
    "gallery.title":    { it: "Tatuaggi fatti nel nostro studio", en: "Tattoos made in our studio", de: "Tattoos aus unserem Studio", fr: "Tatouages réalisés dans notre studio" },
    "artists.lead":     { it: "Quattro mani, quattro linguaggi. Scegli il tuo artista e guarda i suoi lavori.", en: "Four hands, four languages. Choose your artist and see their work.", de: "Vier Hände, vier Sprachen. Wähle deinen Künstler und sieh dir seine Arbeiten an.", fr: "Quatre mains, quatre langages. Choisis ton artiste et découvre ses œuvres." },
    "artists.viewwork": { it: "Vedi i lavori", en: "View work", de: "Arbeiten ansehen", fr: "Voir les œuvres" },

    "galleryBand.sub":  { it: "una selezione dei nostri lavori", en: "a selection of our work", de: "eine Auswahl unserer Arbeiten", fr: "une sélection de nos œuvres" },
    "gallery.num":      { it: "03 — Galleria", en: "03 — Gallery", de: "03 — Galerie", fr: "03 — Galerie" },

    "spaceBand.title":  { it: "Space", en: "Space", de: "Space", fr: "Space" },
    "spaceBand.sub":    { it: "il nostro studio · locarno", en: "our studio · locarno", de: "unser Studio · Locarno", fr: "notre studio · locarno" },
    "space.num":        { it: "04 — Studio", en: "04 — Studio", de: "04 — Studio", fr: "04 — Studio" },
    "space.title":      { it: "Il nostro spazio", en: "Our space", de: "Unser Raum", fr: "Notre espace" },
    "space.lead":       { it: "Un ambiente curato, igiene impeccabile, materiali certificati. Uno spazio pensato per metterti a tuo agio.", en: "A refined environment, impeccable hygiene, certified materials. A space designed to put you at ease.", de: "Ein gepflegtes Ambiente, einwandfreie Hygiene, zertifizierte Materialien. Ein Raum, in dem du dich wohlfühlst.", fr: "Un cadre soigné, une hygiène impeccable, des matériaux certifiés. Un espace pensé pour te mettre à l'aise." },

    "reviewsBand.sub":  { it: "le parole di chi è già passato", en: "words from those who've been here", de: "Worte von denen, die schon da waren", fr: "les mots de ceux qui sont déjà passés" },
    "reviews.num":      { it: "05 — Recensioni", en: "05 — Reviews", de: "05 — Bewertungen", fr: "05 — Avis" },
    "reviews.based":    { it: "Basato su <strong>81</strong> recensioni Google", en: "Based on <strong>81</strong> Google reviews", de: "Basierend auf <strong>81</strong> Google-Bewertungen", fr: "Basé sur <strong>81</strong> avis Google" },
    "reviews.readall":  { it: "Leggi tutte ↗", en: "Read all ↗", de: "Alle lesen ↗", fr: "Tout lire ↗" },

    "contactBand.sub":  { it: "hai un'idea? iniziamo a parlarne", en: "got an idea? let's talk", de: "hast du eine Idee? sprechen wir darüber", fr: "une idée ? parlons-en" },
    "contact.num":      { it: "06 — Contatti", en: "06 — Contact", de: "06 — Kontakt", fr: "06 — Contact" },
    "contact.label.address": { it: "Indirizzo", en: "Address", de: "Adresse", fr: "Adresse" },
    "contact.label.phone":   { it: "Telefono", en: "Phone", de: "Telefon", fr: "Téléphone" },
    "contact.label.email":   { it: "Email", en: "Email", de: "E-Mail", fr: "E-mail" },
    "contact.label.hours":   { it: "Orari", en: "Hours", de: "Öffnungszeiten", fr: "Horaires" },
    "contact.label.social":  { it: "Social", en: "Social", de: "Social", fr: "Réseaux" },
    "contact.hoursval": { it: "Lun — Sab: 10—12 · 14—18:30<br/>Domenica: <em>chiuso</em>", en: "Mon — Sat: 10—12 · 14—18:30<br/>Sunday: <em>closed</em>", de: "Mo — Sa: 10—12 · 14—18:30<br/>Sonntag: <em>geschlossen</em>", fr: "Lun — Sam : 10—12 · 14—18:30<br/>Dimanche : <em>fermé</em>" },

    "form.intro":       { it: "Raccontaci il tuo progetto. Ti risponderemo entro 48 ore.", en: "Tell us about your project. We'll reply within 48 hours.", de: "Erzähl uns von deinem Projekt. Wir antworten innerhalb von 48 Stunden.", fr: "Parle-nous de ton projet. Nous répondrons sous 48 heures." },
    "form.name":        { it: "Nome", en: "Name", de: "Name", fr: "Nom" },
    "form.email":       { it: "Email", en: "Email", de: "E-Mail", fr: "E-mail" },
    "form.style":       { it: "Stile", en: "Style", de: "Stil", fr: "Style" },
    "form.msg":         { it: "Descrivi il tuo progetto", en: "Describe your project", de: "Beschreibe dein Projekt", fr: "Décris ton projet" },
    "form.submit":      { it: "Invia richiesta", en: "Send request", de: "Anfrage senden", fr: "Envoyer la demande" },
    "form.privacy": { it: "Inviando la richiesta accetti che usiamo i tuoi dati per risponderti, come descritto nella <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a>.", en: "By sending the request you agree that we use your data to reply to you, as described in the <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a>.", de: "Mit dem Absenden erklärst du dich einverstanden, dass wir deine Daten verwenden, um dir zu antworten, wie in der <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a> beschrieben.", fr: "En envoyant la demande, tu acceptes que nous utilisions tes données pour te répondre, comme décrit dans la <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">politique de confidentialité</a>." },
    "form.opt.other":   { it: "Altro", en: "Other", de: "Andere", fr: "Autre" },

    "map.where":        { it: "Dove siamo", en: "Find us", de: "So findest du uns", fr: "Nous trouver" },
    "map.open":         { it: "Apri in Google Maps ↗", en: "Open in Google Maps ↗", de: "In Google Maps öffnen ↗", fr: "Ouvrir dans Google Maps ↗" },
    "map.consent.text": { it: "Caricando la mappa accetti la trasmissione dei tuoi dati (incluso l'indirizzo IP) a Google Maps, secondo la privacy policy di Google.", en: "By loading the map you agree to the transfer of your data (including your IP address) to Google Maps, in accordance with Google's privacy policy.", de: "Durch das Laden der Karte stimmst du der Übermittlung deiner Daten (einschliesslich deiner IP-Adresse) an Google Maps gemäss der Datenschutzerklärung von Google zu.", fr: "En chargeant la carte, tu acceptes la transmission de tes données (y compris ton adresse IP) à Google Maps, conformément à la politique de confidentialité de Google." },
    "map.consent.btn":  { it: "Carica la mappa", en: "Load the map", de: "Karte laden", fr: "Charger la carte" },
    "map.consent.more": { it: "Maggiori informazioni", en: "Learn more", de: "Mehr erfahren", fr: "En savoir plus" },

    "footer.credit":    { it: "Sviluppato da", en: "Developed by", de: "Entwickelt von", fr: "Développé par" },
    "footer.cookies": { it: "Preferenze cookie", en: "Cookie preferences", de: "Cookie-Einstellungen", fr: "Préférences cookies" },
    "footer.privacy":   { it: "Privacy Policy", en: "Privacy Policy", de: "Datenschutz", fr: "Confidentialité" },

    /* -------- Privacy Policy page -------- */
    "pp.back":          { it: "← Torna al sito", en: "← Back to site", de: "← Zurück zur Website", fr: "← Retour au site" },
    "pp.tag":           { it: "informativa sulla privacy", en: "privacy notice", de: "datenschutzerklärung", fr: "politique de confidentialité" },
    "pp.title":         { it: "Privacy Policy", en: "Privacy Policy", de: "Datenschutz", fr: "Confidentialité" },
    "pp.updated": { it: "Ultimo aggiornamento: 29 dicembre 2026", en: "Last updated: 29 December 2026", de: "Letzte Aktualisierung: 29. Dezember 2026", fr: "Dernière mise à jour : 29 décembre 2026" },
    "pp.intro.text":    { it: "La presente informativa descrive come Keyo Tattoo Studio raccoglie e tratta i dati personali degli utenti che visitano questo sito e utilizzano i moduli di contatto e iscrizione. Trattiamo i dati nel rispetto della Legge federale svizzera sulla protezione dei dati (nLPD) e, ove applicabile, del Regolamento europeo (GDPR).", en: "This notice describes how Keyo Tattoo Studio collects and processes the personal data of users who visit this website and use the contact and enrolment forms. We process data in accordance with the Swiss Federal Act on Data Protection (nFADP) and, where applicable, the European Regulation (GDPR).", de: "Diese Erklärung beschreibt, wie Keyo Tattoo Studio die personenbezogenen Daten der Nutzer erhebt und verarbeitet, die diese Website besuchen und die Kontakt- und Anmeldeformulare nutzen. Wir verarbeiten Daten gemäss dem Schweizer Datenschutzgesetz (revDSG) und, sofern anwendbar, der europäischen Verordnung (DSGVO).", fr: "La présente politique décrit comment Keyo Tattoo Studio collecte et traite les données personnelles des utilisateurs qui visitent ce site et utilisent les formulaires de contact et d'inscription. Nous traitons les données conformément à la loi fédérale suisse sur la protection des données (nLPD) et, le cas échéant, au règlement européen (RGPD)." },
    "pp.controller.title": { it: "Titolare del trattamento", en: "Data controller", de: "Verantwortlicher", fr: "Responsable du traitement" },
    "pp.controller.text": { it: "Keyo Tattoo Studio<br/>Via Al Castello 1, 6600 Locarno, Svizzera<br/>Email: <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a><br/>Telefono: +41 79 249 08 58", en: "Keyo Tattoo Studio<br/>Via Al Castello 1, 6600 Locarno, Switzerland<br/>Email: <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a><br/>Phone: +41 79 249 08 58", de: "Keyo Tattoo Studio<br/>Via Al Castello 1, 6600 Locarno, Schweiz<br/>E-Mail: <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a><br/>Telefon: +41 79 249 08 58", fr: "Keyo Tattoo Studio<br/>Via Al Castello 1, 6600 Locarno, Suisse<br/>Email : <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a><br/>Téléphone : +41 79 249 08 58" },
    "pp.data.title":    { it: "Dati che raccogliamo", en: "Data we collect", de: "Welche Daten wir erheben", fr: "Données que nous collectons" },
    "pp.data.text": { it: "Raccogliamo i dati che ci fornisci volontariamente tramite i moduli del sito: nome e cognome, indirizzo email, numero di telefono, stile scelto, livello di esperienza e il contenuto del tuo messaggio o dei tuoi obiettivi. Insieme alle richieste per la Keyo Academy registriamo anche alcune informazioni tecniche sull'origine del contatto (pagina di arrivo, campagna pubblicitaria e, solo se hai accettato i cookie, identificativo del clic sull'inserzione, sito di provenienza, tipo di dispositivo e dimensioni dello schermo, lingua, data e ora), che ci servono a capire quali canali funzionano. Non ti chiediamo dati sensibili e non effettuiamo noi stessi profilazione automatizzata.", en: "We collect the data you voluntarily provide through the site's forms: first and last name, email address, phone number, chosen style, level of experience and the content of your message or goals. Together with Keyo Academy requests we also record some technical information about where the contact came from (landing page, advertising campaign and, only if you accepted cookies, ad click identifier, referring site, device type and screen size, language, date and time), which helps us understand which channels work. We do not ask you for sensitive data and do not carry out automated profiling ourselves.", de: "Wir erheben die Daten, die du uns freiwillig über die Formulare der Website mitteilst: Vor- und Nachname, E-Mail-Adresse, Telefonnummer, gewählter Stil, Erfahrungsniveau sowie den Inhalt deiner Nachricht oder deiner Ziele. Zusammen mit Anfragen zur Keyo Academy speichern wir auch einige technische Angaben zur Herkunft des Kontakts (Einstiegsseite, Werbekampagne und, nur wenn du Cookies akzeptiert hast, Kennung des Anzeigenklicks, verweisende Website, Gerätetyp und Bildschirmgrösse, Sprache, Datum und Uhrzeit), damit wir verstehen, welche Kanäle funktionieren. Wir fragen keine besonders schützenswerten Daten ab und führen selbst kein automatisiertes Profiling durch.", fr: "Nous collectons les données que tu nous fournis volontairement via les formulaires du site : nom et prénom, adresse email, numéro de téléphone, style choisi, niveau d'expérience et le contenu de ton message ou de tes objectifs. Avec les demandes pour la Keyo Academy, nous enregistrons aussi quelques informations techniques sur l'origine du contact (page d'arrivée, campagne publicitaire et, uniquement si tu as accepté les cookies, identifiant du clic sur l'annonce, site de provenance, type d'appareil et taille de l'écran, langue, date et heure), qui nous aident à comprendre quels canaux fonctionnent. Nous ne te demandons pas de données sensibles et n'effectuons nous-mêmes aucun profilage automatisé." },
    "pp.purpose.title": { it: "Finalità del trattamento", en: "Purpose of processing", de: "Zweck der Verarbeitung", fr: "Finalité du traitement" },
    "pp.purpose.text": { it: "Utilizziamo i tuoi dati per rispondere alle richieste di contatto, gestire le richieste di appuntamento, i colloqui e le iscrizioni alla Keyo Academy, comunicarti le informazioni necessarie relative ai nostri servizi e capire da quali canali e inserzioni arrivano le richieste. I dati non vengono utilizzati per finalità di marketing senza il tuo consenso.", en: "We use your data to respond to contact requests, manage appointment requests, Keyo Academy interviews and enrolments, send you the information necessary about our services and understand which channels and ads requests come from. Data is not used for marketing purposes without your consent.", de: "Wir verwenden deine Daten, um Kontaktanfragen zu beantworten, Terminanfragen sowie Gespräche und Anmeldungen zur Keyo Academy zu bearbeiten, dir die notwendigen Informationen zu unseren Dienstleistungen zukommen zu lassen und zu verstehen, über welche Kanäle und Anzeigen die Anfragen kommen. Die Daten werden ohne deine Einwilligung nicht für Marketingzwecke verwendet.", fr: "Nous utilisons tes données pour répondre aux demandes de contact, gérer les demandes de rendez-vous, les entretiens et les inscriptions à la Keyo Academy, te transmettre les informations nécessaires sur nos services et comprendre de quels canaux et annonces proviennent les demandes. Les données ne sont pas utilisées à des fins marketing sans ton consentement." },
    "pp.legal.title":   { it: "Base giuridica", en: "Legal basis", de: "Rechtsgrundlage", fr: "Base légale" },
    "pp.legal.text": { it: "Il trattamento si fonda sul tuo consenso, prestato al momento dell'invio del modulo, e sull'esecuzione delle misure precontrattuali e contrattuali richieste (ad esempio la gestione di un appuntamento o di un'iscrizione). Il Meta Pixel e la mappa di Google si basano unicamente sul consenso che dai tramite il banner e il pulsante della mappa.", en: "Processing is based on your consent, given when you submit the form, and on the performance of the pre-contractual and contractual measures you request (for example handling an appointment or an enrolment). The Meta Pixel and the Google map rely solely on the consent you give through the banner and the map button.", de: "Die Verarbeitung beruht auf deiner Einwilligung, die du bei der Übermittlung des Formulars erteilst, sowie auf der Durchführung der von dir angeforderten vorvertraglichen und vertraglichen Massnahmen (z. B. die Bearbeitung eines Termins oder einer Anmeldung). Das Meta Pixel und die Google-Karte beruhen ausschliesslich auf der Einwilligung, die du über das Banner und die Schaltfläche der Karte erteilst.", fr: "Le traitement repose sur ton consentement, donné lors de l'envoi du formulaire, et sur l'exécution des mesures précontractuelles et contractuelles demandées (par exemple la gestion d'un rendez-vous ou d'une inscription). Le Meta Pixel et la carte Google reposent uniquement sur le consentement que tu donnes via la bannière et le bouton de la carte." },
    "pp.retention.title": { it: "Conservazione dei dati", en: "Data retention", de: "Aufbewahrung der Daten", fr: "Conservation des données" },
    "pp.retention.text": { it: "Conserviamo i dati personali solo per il tempo necessario a gestire la tua richiesta e adempiere agli obblighi di legge. Trascorso tale periodo, i dati vengono cancellati o resi anonimi.", en: "We retain personal data only for as long as necessary to handle your request and comply with legal obligations. After that period, data is deleted or anonymised.", de: "Wir bewahren personenbezogene Daten nur so lange auf, wie es zur Bearbeitung deiner Anfrage und zur Erfüllung gesetzlicher Pflichten erforderlich ist. Nach Ablauf dieses Zeitraums werden die Daten gelöscht oder anonymisiert.", fr: "Nous conservons les données personnelles uniquement pendant la durée nécessaire au traitement de ta demande et au respect des obligations légales. Passé ce délai, les données sont supprimées ou anonymisées." },
    "pp.sharing.title": { it: "Condivisione con terzi", en: "Sharing with third parties", de: "Weitergabe an Dritte", fr: "Partage avec des tiers" },
    "pp.sharing.text": { it: "Non vendiamo i tuoi dati e non li cediamo a terzi per finalità commerciali. Li ricevono solo i servizi necessari al sito, elencati qui con il Paese in cui li trattano:<ul class=\"legal-list\"><li><strong>Formspree</strong> (Stati Uniti): riceve ciò che scrivi nei moduli e ce lo inoltra per email. Il trasferimento è in relazione diretta con la richiesta che ci invii (art. 17 cpv. 1 lett. b LPD). <a href=\"https://formspree.io/legal/privacy-policy/\" target=\"_blank\" rel=\"noopener\">Informativa</a></li><li><strong>GitHub Pages</strong> (GitHub Inc., Stati Uniti): ospita il sito e registra l'indirizzo IP dei visitatori per motivi di sicurezza. <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">Informativa</a></li><li><strong>Google Maps</strong> (Google, Irlanda e Stati Uniti): solo se carichi la mappa. <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">Informativa</a></li><li><strong>Meta Pixel</strong> (Meta Platforms Ireland Ltd., Irlanda, e Meta Platforms Inc., Stati Uniti): solo se accetti i cookie (vedi «Cookie e tecnologie di tracciamento»). <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Informativa</a></li></ul>Per i trasferimenti negli Stati Uniti, GitHub, Google e Meta dichiarano di aderire allo Swiss-U.S. e all'EU-U.S. Data Privacy Framework, che garantiscono una protezione adeguata dei dati. Se ci scrivi su WhatsApp, vale anche l'informativa privacy di WhatsApp.", en: "We do not sell your data or pass it on to third parties for commercial purposes. Only the services the site needs receive it, listed here with the country where they process it:<ul class=\"legal-list\"><li><strong>Formspree</strong> (United States): receives what you write in the forms and forwards it to us by email. The transfer is directly connected with the request you send us (Art. 17 para. 1 lit. b FADP). <a href=\"https://formspree.io/legal/privacy-policy/\" target=\"_blank\" rel=\"noopener\">Privacy policy</a></li><li><strong>GitHub Pages</strong> (GitHub Inc., United States): hosts the site and logs visitors' IP addresses for security purposes. <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">Privacy policy</a></li><li><strong>Google Maps</strong> (Google, Ireland and United States): only if you load the map. <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">Privacy policy</a></li><li><strong>Meta Pixel</strong> (Meta Platforms Ireland Ltd., Ireland, and Meta Platforms Inc., United States): only if you accept cookies (see «Cookies and tracking technologies»). <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Privacy policy</a></li></ul>For transfers to the United States, GitHub, Google and Meta state that they participate in the Swiss-U.S. and EU-U.S. Data Privacy Frameworks, which ensure adequate data protection. If you message us on WhatsApp, WhatsApp's privacy policy also applies.", de: "Wir verkaufen deine Daten nicht und geben sie nicht zu kommerziellen Zwecken an Dritte weiter. Nur die für die Website nötigen Dienste erhalten sie, hier aufgeführt mit dem Land, in dem sie die Daten bearbeiten:<ul class=\"legal-list\"><li><strong>Formspree</strong> (USA): erhält, was du in die Formulare schreibst, und leitet es uns per E-Mail weiter. Die Übermittlung steht in unmittelbarem Zusammenhang mit deiner Anfrage (Art. 17 Abs. 1 lit. b DSG). <a href=\"https://formspree.io/legal/privacy-policy/\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a></li><li><strong>GitHub Pages</strong> (GitHub Inc., USA): hostet die Website und protokolliert die IP-Adressen der Besucher aus Sicherheitsgründen. <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a></li><li><strong>Google Maps</strong> (Google, Irland und USA): nur wenn du die Karte lädst. <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a></li><li><strong>Meta Pixel</strong> (Meta Platforms Ireland Ltd., Irland, und Meta Platforms Inc., USA): nur wenn du die Cookies akzeptierst (siehe «Cookies und Tracking-Technologien»). <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a></li></ul>Für Übermittlungen in die USA geben GitHub, Google und Meta an, am Swiss-U.S. und am EU-U.S. Data Privacy Framework teilzunehmen, die einen angemessenen Datenschutz gewährleisten. Wenn du uns über WhatsApp schreibst, gilt auch die Datenschutzerklärung von WhatsApp.", fr: "Nous ne vendons pas tes données et ne les cédons pas à des tiers à des fins commerciales. Seuls les services nécessaires au site les reçoivent, indiqués ici avec le pays où ils les traitent :<ul class=\"legal-list\"><li><strong>Formspree</strong> (États-Unis) : reçoit ce que tu écris dans les formulaires et nous le transmet par email. Le transfert est en relation directe avec la demande que tu nous envoies (art. 17 al. 1 let. b LPD). <a href=\"https://formspree.io/legal/privacy-policy/\" target=\"_blank\" rel=\"noopener\">Politique de confidentialité</a></li><li><strong>GitHub Pages</strong> (GitHub Inc., États-Unis) : héberge le site et enregistre l'adresse IP des visiteurs pour des raisons de sécurité. <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">Politique de confidentialité</a></li><li><strong>Google Maps</strong> (Google, Irlande et États-Unis) : uniquement si tu charges la carte. <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">Politique de confidentialité</a></li><li><strong>Meta Pixel</strong> (Meta Platforms Ireland Ltd., Irlande, et Meta Platforms Inc., États-Unis) : uniquement si tu acceptes les cookies (voir « Cookies et technologies de suivi »). <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Politique de confidentialité</a></li></ul>Pour les transferts vers les États-Unis, GitHub, Google et Meta déclarent adhérer aux Swiss-U.S. et EU-U.S. Data Privacy Frameworks, qui garantissent une protection adéquate des données. Si tu nous écris sur WhatsApp, la politique de confidentialité de WhatsApp s'applique également." },
    "pp.rights.title":  { it: "I tuoi diritti", en: "Your rights", de: "Deine Rechte", fr: "Tes droits" },
    "pp.rights.text":   { it: "Hai il diritto di accedere ai tuoi dati, chiederne la rettifica o la cancellazione, limitarne o opporti al trattamento e revocare il consenso in qualsiasi momento. Per esercitare questi diritti scrivici a <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>. Hai inoltre il diritto di presentare un reclamo all'autorità di controllo competente (in Svizzera: l'Incaricato federale della protezione dei dati e della trasparenza, IFPDT).", en: "You have the right to access your data, request its rectification or erasure, restrict or object to its processing and withdraw your consent at any time. To exercise these rights, write to us at <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>. You also have the right to lodge a complaint with the competent supervisory authority (in Switzerland: the Federal Data Protection and Information Commissioner, FDPIC).", de: "Du hast das Recht, auf deine Daten zuzugreifen, deren Berichtigung oder Löschung zu verlangen, die Verarbeitung einzuschränken oder ihr zu widersprechen und deine Einwilligung jederzeit zu widerrufen. Um diese Rechte auszuüben, schreibe uns an <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>. Du hast zudem das Recht, bei der zuständigen Aufsichtsbehörde Beschwerde einzureichen (in der Schweiz: der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte, EDÖB).", fr: "Tu as le droit d'accéder à tes données, d'en demander la rectification ou l'effacement, d'en limiter ou de t'opposer au traitement et de retirer ton consentement à tout moment. Pour exercer ces droits, écris-nous à <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>. Tu as également le droit d'introduire une réclamation auprès de l'autorité de contrôle compétente (en Suisse : le Préposé fédéral à la protection des données et à la transparence, PFPDT)." },
    "pp.cookies.title": { it: "Cookie e tecnologie di tracciamento", en: "Cookies and tracking technologies", de: "Cookies und Tracking-Technologien", fr: "Cookies et technologies de suivi" },
    "pp.cookies.text": { it: "<strong>Senza consenso</strong> il sito salva sul tuo dispositivo (localStorage) solo la lingua scelta e la tua scelta sui cookie, che ti richiediamo dopo un anno. Non usiamo cookie nostri.<br/><br/><strong>Solo se accetti</strong> nel banner:<ul class=\"legal-list\"><li>carichiamo il <strong>Meta Pixel</strong>, che usa i cookie _fbp e _fbc per misurare l'efficacia delle nostre inserzioni su Facebook e Instagram (ad esempio quante persone inviano una richiesta dopo aver visto un annuncio). Il Pixel registra le pagine visitate, i clic sui pulsanti di contatto (ad esempio WhatsApp) e l'invio del modulo della Keyo Academy. Non inviamo a Meta nome, email o telefono. Meta può usare questi dati anche per scopi propri, come mostrarti pubblicità personalizzata, e trattarli negli Stati Uniti;</li><li>ricordiamo per la durata della visita (sessionStorage) la campagna da cui sei arrivato e l'identificativo del clic sull'inserzione, che ci arrivano insieme alla richiesta se compili il modulo della Keyo Academy.</li></ul>Puoi rifiutare senza alcuno svantaggio e cambiare o revocare la scelta in qualsiasi momento con il link «Preferenze cookie» in fondo alla pagina: se revochi, il Pixel viene disattivato e i suoi cookie su questo sito vengono cancellati.", en: "<strong>Without consent</strong> the site only stores on your device (localStorage) your chosen language and your cookie choice, which we ask for again after one year. We do not use cookies of our own.<br/><br/><strong>Only if you accept</strong> in the banner:<ul class=\"legal-list\"><li>we load the <strong>Meta Pixel</strong>, which uses the _fbp and _fbc cookies to measure the effectiveness of our ads on Facebook and Instagram (for example how many people send a request after seeing an ad). The Pixel records the pages visited, clicks on contact buttons (for example WhatsApp) and the submission of the Keyo Academy form. We do not send Meta your name, email or phone number. Meta may also use this data for its own purposes, such as showing you personalised ads, and process it in the United States;</li><li>we remember for the length of your visit (sessionStorage) the campaign you came from and the ad click identifier, which reach us with your request if you fill in the Keyo Academy form.</li></ul>You can decline without any disadvantage and change or withdraw your choice at any time with the «Cookie preferences» link at the bottom of the page: if you withdraw it, the Pixel is switched off and its cookies on this site are deleted.", de: "<strong>Ohne Einwilligung</strong> speichert die Website auf deinem Gerät (localStorage) nur die gewählte Sprache und deine Cookie-Entscheidung, nach der wir nach einem Jahr erneut fragen. Eigene Cookies verwenden wir nicht.<br/><br/><strong>Nur wenn du im Banner akzeptierst</strong>:<ul class=\"legal-list\"><li>laden wir das <strong>Meta Pixel</strong>, das mit den Cookies _fbp und _fbc die Wirksamkeit unserer Anzeigen auf Facebook und Instagram misst (zum Beispiel wie viele Personen nach einer Anzeige eine Anfrage senden). Das Pixel erfasst die besuchten Seiten, Klicks auf Kontakt-Schaltflächen (zum Beispiel WhatsApp) und das Absenden des Formulars der Keyo Academy. Name, E-Mail und Telefonnummer senden wir nicht an Meta. Meta kann diese Daten auch für eigene Zwecke nutzen, etwa für personalisierte Werbung, und sie in den USA bearbeiten;</li><li>merken wir uns für die Dauer des Besuchs (sessionStorage) die Kampagne, über die du gekommen bist, und die Kennung des Anzeigenklicks; beides erreicht uns zusammen mit deiner Anfrage, wenn du das Formular der Keyo Academy ausfüllst.</li></ul>Du kannst ohne Nachteile ablehnen und deine Entscheidung jederzeit über den Link «Cookie-Einstellungen» unten auf der Seite ändern oder widerrufen: Bei einem Widerruf wird das Pixel deaktiviert und seine Cookies auf dieser Website werden gelöscht.", fr: "<strong>Sans ton accord</strong>, le site n'enregistre sur ton appareil (localStorage) que la langue choisie et ton choix concernant les cookies, que nous te redemandons après un an. Nous n'utilisons pas de cookies propres.<br/><br/><strong>Uniquement si tu acceptes</strong> dans la bannière :<ul class=\"legal-list\"><li>nous chargeons le <strong>Meta Pixel</strong>, qui utilise les cookies _fbp et _fbc pour mesurer l'efficacité de nos publicités sur Facebook et Instagram (par exemple combien de personnes envoient une demande après avoir vu une annonce). Le Pixel enregistre les pages visitées, les clics sur les boutons de contact (par exemple WhatsApp) et l'envoi du formulaire de la Keyo Academy. Nous n'envoyons à Meta ni nom, ni email, ni téléphone. Meta peut aussi utiliser ces données à ses propres fins, par exemple pour te montrer des publicités personnalisées, et les traiter aux États-Unis ;</li><li>nous mémorisons pendant la visite (sessionStorage) la campagne dont tu viens et l'identifiant du clic sur l'annonce, qui nous parviennent avec ta demande si tu remplis le formulaire de la Keyo Academy.</li></ul>Tu peux refuser sans aucun désavantage et modifier ou retirer ton choix à tout moment via le lien « Préférences cookies » en bas de page : si tu le retires, le Pixel est désactivé et ses cookies sur ce site sont supprimés." },
    "pp.maps.title":    { it: "Mappa e Google Maps", en: "Map and Google Maps", de: "Karte und Google Maps", fr: "Carte et Google Maps" },
    "pp.maps.text": { it: "Nella sezione contatti mostriamo la nostra posizione tramite Google Maps. Per tutelare la tua privacy, la mappa non viene caricata automaticamente: appare un segnaposto e la mappa viene mostrata solo dopo che clicchi sul pulsante di consenso. Al momento del caricamento, Google potrebbe raccogliere dati come il tuo indirizzo IP e utilizzare cookie propri; il trattamento è soggetto alla privacy policy di Google. Finché non presti il consenso, la mappa non trasmette alcun dato a Google.", en: "In the contact section we show our location via Google Maps. To protect your privacy, the map is not loaded automatically: a placeholder is shown and the map only appears after you click the consent button. When loaded, Google may collect data such as your IP address and use its own cookies; this processing is subject to Google's privacy policy. Until you give consent, the map does not transmit any data to Google.", de: "Im Kontaktbereich zeigen wir unseren Standort über Google Maps. Zum Schutz deiner Privatsphäre wird die Karte nicht automatisch geladen: Es wird ein Platzhalter angezeigt und die Karte erscheint erst, nachdem du auf die Zustimmungsschaltfläche geklickt hast. Beim Laden kann Google Daten wie deine IP-Adresse erheben und eigene Cookies verwenden; diese Verarbeitung unterliegt der Datenschutzerklärung von Google. Solange du nicht zustimmst, übermittelt die Karte keine Daten an Google.", fr: "Dans la section contact, nous affichons notre emplacement via Google Maps. Pour protéger ta vie privée, la carte n'est pas chargée automatiquement : un espace réservé s'affiche et la carte n'apparaît qu'après que tu aies cliqué sur le bouton de consentement. Lors du chargement, Google peut collecter des données telles que ton adresse IP et utiliser ses propres cookies ; ce traitement est soumis à la politique de confidentialité de Google. Tant que tu ne donnes pas ton consentement, la carte ne transmet aucune donnée à Google." },
    "pp.changes.title": { it: "Modifiche a questa informativa", en: "Changes to this notice", de: "Änderungen dieser Erklärung", fr: "Modifications de cette politique" },
    "pp.changes.text":  { it: "Ci riserviamo il diritto di aggiornare la presente informativa. Eventuali modifiche saranno pubblicate su questa pagina con la relativa data di aggiornamento.", en: "We reserve the right to update this notice. Any changes will be published on this page together with the relevant update date.", de: "Wir behalten uns das Recht vor, diese Erklärung zu aktualisieren. Etwaige Änderungen werden auf dieser Seite mit dem entsprechenden Aktualisierungsdatum veröffentlicht.", fr: "Nous nous réservons le droit de mettre à jour cette politique. Toute modification sera publiée sur cette page avec la date de mise à jour correspondante." },
    "pp.contact.title": { it: "Contatti", en: "Contact", de: "Kontakt", fr: "Contact" },
    "pp.contact.text":  { it: "Per qualsiasi domanda relativa a questa informativa o al trattamento dei tuoi dati, contattaci a <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>.", en: "For any questions regarding this notice or the processing of your data, contact us at <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>.", de: "Bei Fragen zu dieser Erklärung oder zur Verarbeitung deiner Daten kontaktiere uns unter <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>.", fr: "Pour toute question concernant cette politique ou le traitement de tes données, contacte-nous à <a href=\"mailto:info@keyotattoostudio.ch\">info@keyotattoostudio.ch</a>." },

    "artist.back":      { it: "← Tutti gli artisti", en: "← All artists", de: "← Alle Künstler", fr: "← Tous les artistes" },
    "artist.role.founder": { it: "Founder · Resident", en: "Founder · Resident", de: "Founder · Resident", fr: "Founder · Resident" },
    "artist.role.resident":{ it: "Resident", en: "Resident", de: "Resident", fr: "Resident" },

    "side.l1": { it: "artisti residenti", en: "artists in residence", de: "künstler in residenz", fr: "artistes en résidence" },
    "side.l2": { it: "realismo · microrealismo", en: "realism · micro-realism", de: "realismus · mikrorealismus", fr: "réalisme · micro-réalisme" },
    "side.l3": { it: "ogni linea una storia", en: "every line a story", de: "jede linie eine geschichte", fr: "chaque ligne une histoire" },
    "side.l4": { it: "il rituale del segno", en: "the ritual of the mark", de: "das ritual des zeichens", fr: "le rituel du trait" },
    "side.r1": { it: "locarno ch", en: "locarno ch", de: "locarno ch", fr: "locarno ch" },
    "side.r2": { it: "via al castello 1", en: "via al castello 1", de: "via al castello 1", fr: "via al castello 1" },
    "side.r3": { it: "est. 2019", en: "est. 2019", de: "est. 2019", fr: "est. 2019" },
    "side.r4": { it: "su appuntamento", en: "by appointment", de: "nach vereinbarung", fr: "sur rendez-vous" },
    "side.b1": { it: "appuntamenti aperti", en: "appointment open", de: "termine offen", fr: "rendez-vous ouverts" },
    "side.b2": { it: "walk-in benvenuti", en: "walk-in welcome", de: "walk-in willkommen", fr: "walk-in bienvenue" },
    "side.b3": { it: "design su misura", en: "custom design", de: "individuelles design", fr: "design sur mesure" },

    "hero.meta": { it: "Tatuaggi su misura · Ogni stile, ogni storia", en: "Custom tattoos · Every style, every story", de: "Tattoos nach Mass · Jeder Stil, jede Geschichte", fr: "Tatouages sur mesure · Chaque style, chaque histoire" },

    "style.realismo":      { it: "Realismo", en: "Realism", de: "Realismus", fr: "Réalisme" },
    "style.microrealismo": { it: "Microrealismo", en: "Micro-realism", de: "Mikrorealismus", fr: "Micro-réalisme" },
    "style.blackwork":     { it: "Blackwork", en: "Blackwork", de: "Blackwork", fr: "Blackwork" },
    "style.color":         { it: "Color", en: "Color", de: "Color", fr: "Couleur" },

    "artiststyle.keyo":  { it: "Realismo · Microrealismo · Concettuale", en: "Realism · Micro-realism · Conceptual", de: "Realismus · Mikrorealismus · Konzeptionell", fr: "Réalisme · Micro-réalisme · Conceptuel" },
    "artiststyle.dario": { it: "Line work · Mandala · Blackwork · Semi realism", en: "Line work · Mandala · Blackwork · Semi realism", de: "Linework · Mandala · Blackwork · Semi-Realismus", fr: "Line work · Mandala · Blackwork · Semi-réalisme" },
    "artiststyle.marta": { it: "Color · Illustrativo", en: "Color · Illustrative", de: "Color · Illustrativ", fr: "Couleur · Illustratif" },
    "artiststyle.andrew": { it: "Black &amp; Grey · Realismo · Chicano", en: "Black &amp; Grey · Realism · Chicano", de: "Black &amp; Grey · Realismus · Chicano", fr: "Black &amp; Grey · Réalisme · Chicano" },

    "review.1": { it: "Non è solo un tatuatore, Omar è un artista che trasforma emozioni in pelle. Ogni idea viene ascoltata, capita e valorizzata. La sua bravura si vede nei dettagli, ma si sente soprattutto nell'anima di ogni tatuaggio.", en: "He's not just a tattooist — Omar is an artist who turns emotions into skin. Every idea is heard, understood and elevated. His skill shows in the details, but you feel it most in the soul of every tattoo.", de: "Er ist nicht nur ein Tätowierer — Omar ist ein Künstler, der Emotionen in Haut verwandelt. Jede Idee wird gehört, verstanden und veredelt. Sein Können zeigt sich in den Details, aber man spürt es vor allem in der Seele jedes Tattoos.", fr: "Ce n'est pas qu'un tatoueur — Omar est un artiste qui transforme les émotions en peau. Chaque idée est écoutée, comprise et valorisée. Son talent se voit dans les détails, mais se ressent surtout dans l'âme de chaque tatouage." },
    "review.2": { it: "La qualità dei tatuaggi è superba, come persona è spettacolare, accoglie ogni suo cliente con calore.", en: "The quality of the tattoos is superb, and as a person he's spectacular — he welcomes every client with warmth.", de: "Die Qualität der Tattoos ist hervorragend, und als Mensch ist er spektakulär — er empfängt jeden Kunden herzlich.", fr: "La qualité des tatouages est superbe, et en tant que personne il est spectaculaire — il accueille chaque client avec chaleur." },
    "review.3": { it: "È il mio secondo tatuaggio che faccio da Omar e posso dire che oltre ad essere un grandissimo professionista lavora veramente molto bene. Se dovessi consigliarlo direi di andare da lui al 100%.", en: "This is my second tattoo with Omar and I can say that besides being a great professional, he truly does excellent work. If I had to recommend him, I'd say go to him 100%.", de: "Es ist mein zweites Tattoo bei Omar und ich kann sagen, dass er nicht nur ein grossartiger Profi ist, sondern wirklich hervorragend arbeitet. Wenn ich ihn empfehlen müsste, würde ich sagen: geh zu 100% zu ihm.", fr: "C'est mon deuxième tatouage chez Omar et je peux dire qu'en plus d'être un grand professionnel, il travaille vraiment très bien. Si je devais le recommander, je dirais d'aller chez lui à 100%." },

    /* ===== ACADEMY ===== */
    "nav.academy":   { it: "Academy", en: "Academy", de: "Academy", fr: "Academy" },
    "ac.back":       { it: "← Torna al sito", en: "← Back to site", de: "← Zurück zur Seite", fr: "← Retour au site" },

    /* Hero */
    "ac.hero.sub":   { it: "Diventa tatuatore professionista in 8 mesi", en: "Become a professional tattoo artist in 8 months", de: "Werde in 8 Monaten professioneller Tätowierer", fr: "Deviens tatoueur professionnel en 8 mois" },
    "ac.hero.lead": { it: "Corso per tatuatori a Locarno, in Ticino: 416 ore che ti portano dalle basi del disegno fino a tatuare su pelle reale, con tutto quello che serve per diventare un tatuatore professionista. Tutto il materiale del corso è a carico dello studio e, per i più meritevoli, c'è la possibilità di <strong>lavorare con noi</strong>.", en: "A tattoo course in Locarno, Ticino: 416 hours that take you from the basics of drawing all the way to tattooing real skin, with everything you need to become a professional tattoo artist. All course materials are provided by the studio and, for the most deserving, there's the chance to <strong>work with us</strong>.", de: "Tätowierkurs in Locarno, im Tessin: 416 Stunden, die dich von den Grundlagen des Zeichnens bis zum Tätowieren auf echter Haut bringen – mit allem, was du brauchst, um professioneller Tätowierer zu werden. Das gesamte Kursmaterial stellt das Studio, und die Besten haben die Möglichkeit, <strong>bei uns zu arbeiten</strong>.", fr: "Formation de tatoueur à Locarno, au Tessin : 416 heures qui t'emmènent des bases du dessin jusqu'au tatouage sur peau réelle, avec tout ce qu'il faut pour devenir tatoueur professionnel. Tout le matériel du cours est fourni par le studio et, pour les plus méritants, il y a la possibilité de <strong>travailler avec nous</strong>." },
    "ac.hero.job": { it: "Possibilità di lavorare con noi", en: "Chance to work with us", de: "Möglichkeit, bei uns zu arbeiten", fr: "Possibilité de travailler avec nous" },
    "ac.hero.start": { it: "Marzo 2027", en: "March 2027", de: "März 2027", fr: "Mars 2027" },
    "ac.hero.spots": { it: "Solo 10 posti", en: "Only 10 spots", de: "Nur 10 Plätze", fr: "Seulement 10 places" },
    "ac.hero.cta1": { it: "Richiedi il colloquio", en: "Request an interview", de: "Gespräch anfragen", fr: "Demander un entretien" },
    "ac.hero.cta2":  { it: "Scopri il programma", en: "See the program", de: "Programm ansehen", fr: "Voir le programme" },

    /* Course */
    "ac.intro.num":  { it: "Il corso", en: "The course", de: "Der Kurs", fr: "Le cours" },
    "ac.intro.title":{ it: "Da zero a<br>professionista", en: "From zero to<br>professional", de: "Vom Anfänger<br>zum Profi", fr: "De zéro à<br>professionnel" },
    "ac.intro.lead": { it: "Un percorso di 8 mesi, con inizio previsto a marzo 2027, che ti porta dalle fondamenta teoriche ai tuoi primi tatuaggi reali su pelle, con un portfolio professionale e gli strumenti per avviare la tua carriera.", en: "An 8-month path, planned to start in March 2027, that takes you from the theoretical foundations to your first real tattoos on skin, with a professional portfolio and the tools to launch your career.", de: "Ein 8-monatiger Weg mit geplantem Start im März 2027, der dich von den theoretischen Grundlagen bis zu deinen ersten echten Tattoos auf Haut führt – mit einem professionellen Portfolio und den Werkzeugen für deinen Karrierestart.", fr: "Un parcours de 8 mois, avec un début prévu en mars 2027, qui te mène des fondations théoriques à tes premiers vrais tatouages sur peau, avec un portfolio professionnel et les outils pour lancer ta carrière." },
    "ac.stat.months":   { it: "Mesi di percorso", en: "Months of training", de: "Monate Ausbildung", fr: "Mois de formation" },
    "ac.stat.hours": { it: "Ore totali, di cui 384 in studio", en: "Total hours, 384 of them in the studio", de: "Stunden insgesamt, davon 384 im Studio", fr: "Heures au total, dont 384 au studio" },
    "ac.stat.real": { it: "Tatuaggi reali garantiti", en: "Real tattoos guaranteed", de: "Echte Tattoos garantiert", fr: "Vrais tatouages garantis" },
    "ac.stat.spots": { it: "Posti in tutto", en: "Spots in total", de: "Plätze insgesamt", fr: "Places au total" },
    "ac.hours.lessons.label": { it: "Lezioni in studio", en: "Lessons in the studio", de: "Unterricht im Studio", fr: "Cours au studio" },
    "ac.hours.lessons.text":  { it: "Ogni settimana la domenica (6 ore) e una sera da 4 ore.", en: "Every week on Sunday (6 hours) and one 4-hour evening.", de: "Jede Woche am Sonntag (6 Stunden) und an einem Abend mit 4 Stunden.", fr: "Chaque semaine le dimanche (6 heures) et un soir de 4 heures." },
    "ac.hours.sat.label":     { it: "Sabati in studio", en: "Saturdays in the studio", de: "Samstage im Studio", fr: "Samedis au studio" },
    "ac.hours.sat.text":      { it: "Un sabato al mese accanto ai nostri artisti mentre lavorano con i clienti.", en: "One Saturday a month alongside our artists while they work with clients.", de: "Ein Samstag im Monat an der Seite unserer Künstler, während sie mit Kunden arbeiten.", fr: "Un samedi par mois aux côtés de nos artistes pendant qu'ils travaillent avec les clients." },
    "ac.hours.home.label":    { it: "Pratica a casa", en: "Practice at home", de: "Üben zu Hause", fr: "Pratique à la maison" },
    "ac.hours.home.text":     { it: "Disegni ed esercizi assegnati ogni settimana e corretti a lezione.", en: "Drawings and exercises assigned every week and reviewed in class.", de: "Zeichnungen und Übungen jede Woche, im Unterricht korrigiert.", fr: "Dessins et exercices donnés chaque semaine et corrigés en cours." },

    /* Included */
    "ac.inc.num":        { it: "Cosa è incluso", en: "What's included", de: "Was inbegriffen ist", fr: "Ce qui est inclus" },
    "ac.inc.title":      { it: "Nessun costo extra", en: "No extra costs", de: "Keine Zusatzkosten", fr: "Aucun coût supplémentaire" },
    "ac.inc.gift.label": { it: "In regalo", en: "Our gift", de: "Geschenkt", fr: "Offert" },
    "ac.inc.gift.title": { it: "Il kit per iniziare a tatuare", en: "The kit to start tattooing", de: "Das Kit zum Tätowieren", fr: "Le kit pour commencer à tatouer" },
    "ac.inc.gift.text": { it: "<ul class=\"ac-kit\"><li class=\"ac-kit-main\">Macchinetta a penna wireless, con cavo di ricarica</li><li>Cartucce liner, magnum, round magnum e round shader</li><li>Colore nero e capsule porta pigmenti</li><li>Pelle sintetica, carta ectografica, penna e soluzione per stencil</li><li>Igiene e cura: benda copri grip, sapone antibatterico, spruzzetta, burro per tattoo, abbassalingua e lamette</li></ul>", en: "<ul class=\"ac-kit\"><li class=\"ac-kit-main\">Wireless pen tattoo machine, with charging cable</li><li>Liner, magnum, round magnum and round shader cartridges</li><li>Black ink and ink caps</li><li>Synthetic skin, thermal paper, stencil pen and transfer solution</li><li>Hygiene and care: grip covers, antibacterial soap, squeeze bottle, tattoo butter, tongue depressors and medical blades</li></ul>", de: "<ul class=\"ac-kit\"><li class=\"ac-kit-main\">Kabellose Pen-Tattoomaschine, mit Ladekabel</li><li>Liner-, Magnum-, Round-Magnum- und Round-Shader-Kartuschen</li><li>Schwarze Farbe und Farbkappen</li><li>Kunsthaut, Thermopapier, Stencil-Stift und Transferlösung</li><li>Hygiene und Pflege: Griffschutz, antibakterielle Seife, Spritzflasche, Tattoo-Butter, Spatel und medizinische Klingen</li></ul>", fr: "<ul class=\"ac-kit\"><li class=\"ac-kit-main\">Machine stylo sans fil, avec câble de recharge</li><li>Cartouches liner, magnum, round magnum et round shader</li><li>Encre noire et capsules à pigments</li><li>Peau synthétique, papier thermique, stylo et solution pour stencil</li><li>Hygiène et soin : protège-grip, savon antibactérien, flacon pissette, beurre pour tatouage, abaisse-langues et lames médicales</li></ul>" },
    "ac.inc.mat.label":  { it: "A carico dello studio", en: "Covered by the studio", de: "Vom Studio übernommen", fr: "À la charge du studio" },
    "ac.inc.mat.title":  { it: "Tutto il materiale del corso", en: "All course materials", de: "Das gesamte Kursmaterial", fr: "Tout le matériel du cours" },
    "ac.inc.mat.text":   { it: "Pelli sintetiche, inchiostri, aghi, stencil, materiale monouso e postazioni: per tutti gli 8 mesi non devi comprare nulla.", en: "Synthetic skins, inks, needles, stencils, single-use materials and workstations: for all 8 months you don't need to buy anything.", de: "Kunsthaut, Tinten, Nadeln, Stencils, Einwegmaterial und Arbeitsplätze: während der ganzen 8 Monate musst du nichts kaufen.", fr: "Peaux synthétiques, encres, aiguilles, stencils, matériel à usage unique et postes de travail : pendant les 8 mois, tu n'as rien à acheter." },
    "ac.inc.mat.note": { it: "Tutto il materiale del corso è a carico dello studio: pelli sintetiche, inchiostri, aghi, stencil, materiale monouso e postazioni per tutti gli 8 mesi. Non devi comprare nulla.", en: "All course materials are provided by the studio: synthetic skins, inks, needles, stencils, disposables and workstations for all 8 months. You don't have to buy anything.", de: "Das gesamte Kursmaterial stellt das Studio: Kunsthaut, Farben, Nadeln, Stencils, Einwegmaterial und Arbeitsplätze für alle 8 Monate. Du musst nichts kaufen.", fr: "Tout le matériel du cours est fourni par le studio : peaux synthétiques, encres, aiguilles, stencils, matériel jetable et postes de travail pendant les 8 mois. Tu n'as rien à acheter." },
    "ac.inc.list": { it: "<li>3 tatuaggi reali su modello garantiti, sotto supervisione</li><li>8 sabati in studio accanto agli artisti</li><li>Esame finale e attestato Keyo Academy</li><li>Portfolio professionale pronto da presentare</li><li>Disegno digitale con Procreate su iPad</li>", en: "<li>3 guaranteed real tattoos on models, under supervision</li><li>8 Saturdays in the studio alongside the artists</li><li>Final exam and Keyo Academy certificate</li><li>Professional portfolio ready to present</li><li>Digital drawing with Procreate on iPad</li>", de: "<li>3 garantierte echte Tattoos an Modellen, unter Aufsicht</li><li>8 Samstage im Studio an der Seite der Künstler</li><li>Abschlussprüfung und Keyo-Academy-Zertifikat</li><li>Professionelles Portfolio, bereit zum Präsentieren</li><li>Digitales Zeichnen mit Procreate auf dem iPad</li>", fr: "<li>3 vrais tatouages garantis sur modèles, sous supervision</li><li>8 samedis au studio aux côtés des artistes</li><li>Examen final et certificat Keyo Academy</li><li>Portfolio professionnel prêt à présenter</li><li>Dessin numérique avec Procreate sur iPad</li>" },
    /* Program */
    "ac.prog.num":   { it: "Il programma", en: "The program", de: "Das Programm", fr: "Le programme" },
    "ac.prog.title": { it: "8 mesi, passo dopo passo", en: "8 months, step by step", de: "8 Monate, Schritt für Schritt", fr: "8 mois, étape par étape" },
    "ac.prog.lead":  { it: "Ogni mese: le prime due settimane di teoria, le ultime due di pratica.", en: "Every month: the first two weeks are theory, the last two are practice.", de: "Jeden Monat: die ersten zwei Wochen Theorie, die letzten zwei Praxis.", fr: "Chaque mois : les deux premières semaines de théorie, les deux dernières de pratique." },

    /* Program — category labels */
    "ac.cat.teoria":       { it: "Teoria", en: "Theory", de: "Theorie", fr: "Théorie" },
    "ac.cat.igiene":       { it: "Igiene", en: "Hygiene", de: "Hygiene", fr: "Hygiène" },
    "ac.cat.pratica":      { it: "Pratica", en: "Practice", de: "Praxis", fr: "Pratique" },
    "ac.cat.disegno":      { it: "Disegno", en: "Drawing", de: "Zeichnen", fr: "Dessin" },
    "ac.cat.anatomia":     { it: "Anatomia", en: "Anatomy", de: "Anatomie", fr: "Anatomie" },
    "ac.cat.stili":        { it: "Studio degli stili", en: "Style study", de: "Stilstudium", fr: "Étude des styles" },
    "ac.cat.composizione": { it: "Composizione", en: "Composition", de: "Komposition", fr: "Composition" },
    "ac.cat.tecnica":      { it: "Tecnica", en: "Technique", de: "Technik", fr: "Technique" },
    "ac.cat.stencil":      { it: "Stencil", en: "Stencil", de: "Stencil", fr: "Stencil" },
    "ac.cat.linework":     { it: "Linework", en: "Linework", de: "Linework", fr: "Linework" },
    "ac.cat.riempimenti":  { it: "Riempimenti", en: "Fills", de: "Füllungen", fr: "Remplissages" },
    "ac.cat.whip":         { it: "Whip Shading", en: "Whip Shading", de: "Whip Shading", fr: "Whip Shading" },
    "ac.cat.workflow":     { it: "Tattoo Workflow", en: "Tattoo Workflow", de: "Tattoo Workflow", fr: "Tattoo Workflow" },
    "ac.cat.avanzate":     { it: "Tecniche avanzate", en: "Advanced techniques", de: "Fortgeschrittene Techniken", fr: "Techniques avancées" },
    "ac.cat.preparazione": { it: "Preparazione", en: "Preparation", de: "Vorbereitung", fr: "Préparation" },
    "ac.cat.valutazione":  { it: "Valutazione", en: "Assessment", de: "Bewertung", fr: "Évaluation" },
    "ac.cat.marketing":    { it: "Marketing", en: "Marketing", de: "Marketing", fr: "Marketing" },
    "ac.cat.business":     { it: "Business", en: "Business", de: "Business", fr: "Business" },
    "ac.cat.portfolio":    { it: "Portfolio", en: "Portfolio", de: "Portfolio", fr: "Portfolio" },
    "ac.cat.esame":        { it: "Esame finale", en: "Final exam", de: "Abschlussprüfung", fr: "Examen final" },
    "ac.cat.obiettivo":    { it: "Obiettivo", en: "Goal", de: "Ziel", fr: "Objectif" },

    /* Program — month numbers */
    "ac.m1.num": { it: "Mese 1", en: "Month 1", de: "Monat 1", fr: "Mois 1" },
    "ac.m2.num": { it: "Mese 2", en: "Month 2", de: "Monat 2", fr: "Mois 2" },
    "ac.m3.num": { it: "Mese 3", en: "Month 3", de: "Monat 3", fr: "Mois 3" },
    "ac.m4.num": { it: "Mese 4", en: "Month 4", de: "Monat 4", fr: "Mois 4" },
    "ac.m5.num": { it: "Mese 5", en: "Month 5", de: "Monat 5", fr: "Mois 5" },
    "ac.m6.num": { it: "Mese 6", en: "Month 6", de: "Monat 6", fr: "Mois 6" },
    "ac.m7.num": { it: "Mese 7", en: "Month 7", de: "Monat 7", fr: "Mois 7" },
    "ac.m8.num": { it: "Mese 8", en: "Month 8", de: "Monat 8", fr: "Mois 8" },

    /* Program — month titles */
    "ac.m1.title": { it: "Fondamenta del tatuatore", en: "Foundations of the tattooist", de: "Grundlagen des Tätowierers", fr: "Fondamentaux du tatoueur" },
    "ac.m2.title": { it: "Disegno applicato al tatuaggio", en: "Drawing applied to tattooing", de: "Zeichnen fürs Tätowieren", fr: "Dessin appliqué au tatouage" },
    "ac.m3.title": { it: "Stili e composizione", en: "Styles and composition", de: "Stile und Komposition", fr: "Styles et composition" },
    "ac.m4.title": { it: "Macchinette e attrezzatura", en: "Machines and equipment", de: "Maschinen und Ausrüstung", fr: "Machines et équipement" },
    "ac.m5.title": { it: "Tecniche di tatuaggio", en: "Tattooing techniques", de: "Tätowiertechniken", fr: "Techniques de tatouage" },
    "ac.m6.title": { it: "Progetti completi", en: "Complete projects", de: "Komplette Projekte", fr: "Projets complets" },
    "ac.m7.title": { it: "Pelle umana supervisionata", en: "Supervised human skin", de: "Echte Haut unter Aufsicht", fr: "Peau humaine supervisée" },
    "ac.m8.title": { it: "Business e certificazione", en: "Business and certification", de: "Business und Zertifizierung", fr: "Business et certification" },

    /* Month 1 */
    "ac.m1.teoria":  { it: "<li>Storia del tatuaggio</li><li>Evoluzione degli stili</li><li>Etica professionale</li><li>Mentalità del tatuatore professionista</li><li>Normative e responsabilità</li>", en: "<li>History of tattooing</li><li>Evolution of styles</li><li>Professional ethics</li><li>Mindset of the professional tattooist</li><li>Regulations and responsibilities</li>", de: "<li>Geschichte des Tätowierens</li><li>Entwicklung der Stile</li><li>Berufsethik</li><li>Mentalität des professionellen Tätowierers</li><li>Vorschriften und Verantwortung</li>", fr: "<li>Histoire du tatouage</li><li>Évolution des styles</li><li>Éthique professionnelle</li><li>Mentalité du tatoueur professionnel</li><li>Réglementations et responsabilités</li>" },
    "ac.m1.igiene":  { it: "<li>Contaminazione crociata</li><li>DPI e materiali monouso</li><li>Preparazione postazione</li><li>Smaltimento rifiuti</li>", en: "<li>Cross-contamination</li><li>PPE and single-use materials</li><li>Workstation setup</li><li>Waste disposal</li>", de: "<li>Kreuzkontamination</li><li>PSA und Einwegmaterialien</li><li>Vorbereitung des Arbeitsplatzes</li><li>Abfallentsorgung</li>", fr: "<li>Contamination croisée</li><li>EPI et matériel à usage unique</li><li>Préparation du poste</li><li>Élimination des déchets</li>" },
    "ac.m1.pratica": { it: "<li>Linee su carta</li><li>Controllo del tratto</li><li>Esercizi quotidiani di precisione</li>", en: "<li>Lines on paper</li><li>Stroke control</li><li>Daily precision exercises</li>", de: "<li>Linien auf Papier</li><li>Strichkontrolle</li><li>Tägliche Präzisionsübungen</li>", fr: "<li>Lignes sur papier</li><li>Contrôle du trait</li><li>Exercices quotidiens de précision</li>" },

    /* Month 2 */
    "ac.m2.disegno":  { it: "<li>Linea</li><li>Forme geometriche</li><li>Volumi</li><li>Chiaroscuro</li><li>Contrasto</li>", en: "<li>Line</li><li>Geometric shapes</li><li>Volumes</li><li>Chiaroscuro</li><li>Contrast</li>", de: "<li>Linie</li><li>Geometrische Formen</li><li>Volumen</li><li>Hell-Dunkel</li><li>Kontrast</li>", fr: "<li>Ligne</li><li>Formes géométriques</li><li>Volumes</li><li>Clair-obscur</li><li>Contraste</li>" },
    "ac.m2.anatomia": { it: "<li>Principali gruppi muscolari</li><li>Movimento del corpo</li><li>Flusso del tatuaggio</li>", en: "<li>Main muscle groups</li><li>Body movement</li><li>Tattoo flow</li>", de: "<li>Wichtigste Muskelgruppen</li><li>Körperbewegung</li><li>Tattoo-Fluss</li>", fr: "<li>Principaux groupes musculaires</li><li>Mouvement du corps</li><li>Flux du tatouage</li>" },
    "ac.m2.pratica":  { it: "<li>Flash tattoo</li><li>Composizioni semplici</li><li>Disegni giornalieri</li>", en: "<li>Flash tattoo</li><li>Simple compositions</li><li>Daily drawings</li>", de: "<li>Flash-Tattoo</li><li>Einfache Kompositionen</li><li>Tägliche Zeichnungen</li>", fr: "<li>Flash tattoo</li><li>Compositions simples</li><li>Dessins quotidiens</li>" },
    "ac.m2.goal":     { it: "Creare i primi 20 flash personali", en: "Create your first 20 personal flash designs", de: "Erstelle deine ersten 20 persönlichen Flash-Designs", fr: "Créer tes 20 premiers flashs personnels" },

    /* Month 3 */
    "ac.m3.stili":        { it: "<li>Traditional</li><li>Colore</li><li>Blackwork</li><li>Fine Line</li><li>Black &amp; Grey</li>", en: "<li>Traditional</li><li>Color</li><li>Blackwork</li><li>Fine Line</li><li>Black &amp; Grey</li>", de: "<li>Traditional</li><li>Color</li><li>Blackwork</li><li>Fine Line</li><li>Black &amp; Grey</li>", fr: "<li>Traditional</li><li>Couleur</li><li>Blackwork</li><li>Fine Line</li><li>Black &amp; Grey</li>" },
    "ac.m3.composizione": { it: "<li>Posizionamento sul corpo</li><li>Lettura a distanza</li><li>Equilibrio visivo</li>", en: "<li>Placement on the body</li><li>Readability from a distance</li><li>Visual balance</li>", de: "<li>Platzierung am Körper</li><li>Lesbarkeit aus Distanz</li><li>Visuelle Balance</li>", fr: "<li>Placement sur le corps</li><li>Lisibilité à distance</li><li>Équilibre visuel</li>" },
    "ac.m3.pratica":      { it: "<li>Progettazione di tatuaggi completi</li><li>Adattamento su sagome anatomiche</li>", en: "<li>Designing complete tattoos</li><li>Adapting to anatomical outlines</li>", de: "<li>Gestaltung kompletter Tattoos</li><li>Anpassung an anatomische Vorlagen</li>", fr: "<li>Conception de tatouages complets</li><li>Adaptation sur gabarits anatomiques</li>" },

    /* Month 4 */
    "ac.m4.tecnica": { it: "<li>Rotary</li><li>Pen</li><li>Aghi e configurazioni</li><li>Voltaggi</li><li>Inchiostri</li>", en: "<li>Rotary</li><li>Pen</li><li>Needles and configurations</li><li>Voltages</li><li>Inks</li>", de: "<li>Rotary</li><li>Pen</li><li>Nadeln und Konfigurationen</li><li>Spannungen</li><li>Tinten</li>", fr: "<li>Rotary</li><li>Pen</li><li>Aiguilles et configurations</li><li>Voltages</li><li>Encres</li>" },
    "ac.m4.stencil": { it: "<li>Creazione</li><li>Applicazione</li><li>Posizionamento corretto</li>", en: "<li>Creation</li><li>Application</li><li>Correct placement</li>", de: "<li>Erstellung</li><li>Anwendung</li><li>Korrekte Platzierung</li>", fr: "<li>Création</li><li>Application</li><li>Placement correct</li>" },
    "ac.m4.pratica": { it: "<li>Prime esercitazioni su pelle sintetica</li><li>Linee dritte</li><li>Curve</li><li>Cerchi perfetti</li>", en: "<li>First exercises on synthetic skin</li><li>Straight lines</li><li>Curves</li><li>Perfect circles</li>", de: "<li>Erste Übungen auf Kunsthaut</li><li>Gerade Linien</li><li>Kurven</li><li>Perfekte Kreise</li>", fr: "<li>Premiers exercices sur peau synthétique</li><li>Lignes droites</li><li>Courbes</li><li>Cercles parfaits</li>" },
    "ac.m4.goal":    { it: "Padronanza dell'attrezzatura", en: "Mastery of the equipment", de: "Beherrschung der Ausrüstung", fr: "Maîtrise de l'équipement" },

    /* Month 5 */
    "ac.m5.linework":    { it: "<li>Linee sottili</li><li>Linee spesse</li><li>Saturazione</li>", en: "<li>Thin lines</li><li>Thick lines</li><li>Saturation</li>", de: "<li>Dünne Linien</li><li>Dicke Linien</li><li>Sättigung</li>", fr: "<li>Lignes fines</li><li>Lignes épaisses</li><li>Saturation</li>" },
    "ac.m5.riempimenti": { it: "<li>Nero pieno</li><li>Packing</li>", en: "<li>Solid black</li><li>Packing</li>", de: "<li>Vollschwarz</li><li>Packing</li>", fr: "<li>Noir plein</li><li>Packing</li>" },
    "ac.m5.whip":        { it: "<li>Tecniche base</li><li>Tecniche avanzate</li>", en: "<li>Basic techniques</li><li>Advanced techniques</li>", de: "<li>Grundtechniken</li><li>Fortgeschrittene Techniken</li>", fr: "<li>Techniques de base</li><li>Techniques avancées</li>" },
    "ac.m5.pratica":     { it: "<li>Pelle sintetica</li><li>Progetti completi</li>", en: "<li>Synthetic skin</li><li>Complete projects</li>", de: "<li>Kunsthaut</li><li>Komplette Projekte</li>", fr: "<li>Peau synthétique</li><li>Projets complets</li>" },
    "ac.m5.goal":        { it: "Completare almeno 8 tatuaggi sintetici", en: "Complete at least 8 synthetic tattoos", de: "Mindestens 8 Tattoos auf Kunsthaut fertigstellen", fr: "Réaliser au moins 8 tatouages sur peau synthétique" },

    /* Month 6 */
    "ac.m6.workflow": { it: "<li>Consulenza cliente</li><li>Preparazione stencil</li><li>Esecuzione completa</li>", en: "<li>Client consultation</li><li>Stencil preparation</li><li>Full execution</li>", de: "<li>Kundenberatung</li><li>Stencil-Vorbereitung</li><li>Komplette Ausführung</li>", fr: "<li>Consultation client</li><li>Préparation du stencil</li><li>Exécution complète</li>" },
    "ac.m6.avanzate": { it: "<li>Cover-up base</li><li>Correzione errori</li><li>Gestione diverse tipologie di pelle</li>", en: "<li>Basic cover-up</li><li>Error correction</li><li>Managing different skin types</li>", de: "<li>Basis-Cover-up</li><li>Fehlerkorrektur</li><li>Umgang mit verschiedenen Hauttypen</li>", fr: "<li>Cover-up de base</li><li>Correction des erreurs</li><li>Gestion des différents types de peau</li>" },
    "ac.m6.pratica":  { it: "<li>Simulazioni reali</li><li>Sessioni complete</li><li>Preparazione al tatuaggio reale</li>", en: "<li>Realistic simulations</li><li>Full sessions</li><li>Preparing for the real tattoo</li>", de: "<li>Realitätsnahe Simulationen</li><li>Komplette Sitzungen</li><li>Vorbereitung auf das echte Tattoo</li>", fr: "<li>Simulations réelles</li><li>Sessions complètes</li><li>Préparation au vrai tatouage</li>" },
    "ac.m6.goal":     { it: "Realizzare tatuaggi completi in autonomia", en: "Produce complete tattoos independently", de: "Komplette Tattoos eigenständig umsetzen", fr: "Réaliser des tatouages complets en autonomie" },

    /* Month 7 */
    "ac.m7.preparazione": { it: "<li>Consenso informato</li><li>Gestione cliente</li><li>Aftercare</li>", en: "<li>Informed consent</li><li>Client management</li><li>Aftercare</li>", de: "<li>Einverständniserklärung</li><li>Kundenbetreuung</li><li>Nachsorge</li>", fr: "<li>Consentement éclairé</li><li>Gestion du client</li><li>Aftercare</li>" },
    "ac.m7.pratica": { it: "<li>Tatuaggi reali su modello</li><li>Supervisione costante</li><li>Debriefing dopo ogni sessione</li>", en: "<li>Real tattoos on models</li><li>Constant supervision</li><li>Debrief after every session</li>", de: "<li>Echte Tattoos an Modellen</li><li>Ständige Aufsicht</li><li>Debriefing nach jeder Sitzung</li>", fr: "<li>Vrais tatouages sur modèles</li><li>Supervision constante</li><li>Débriefing après chaque séance</li>" },
    "ac.m7.valutazione":  { it: "<li>Tecnica</li><li>Igiene</li><li>Comportamento professionale</li>", en: "<li>Technique</li><li>Hygiene</li><li>Professional conduct</li>", de: "<li>Technik</li><li>Hygiene</li><li>Professionelles Verhalten</li>", fr: "<li>Technique</li><li>Hygiène</li><li>Comportement professionnel</li>" },
    "ac.m7.goal": { it: "Primi tatuaggi su persona eseguiti", en: "First tattoos on a person completed", de: "Erste Tattoos an einer Person ausgeführt", fr: "Premiers tatouages sur une personne réalisés" },
    /* Month 8 */
    "ac.m8.marketing": { it: "<li>Instagram e TikTok</li><li>Creazione contenuti</li><li>Fotografia del tatuaggio</li>", en: "<li>Instagram and TikTok</li><li>Content creation</li><li>Tattoo photography</li>", de: "<li>Instagram und TikTok</li><li>Content-Erstellung</li><li>Tattoo-Fotografie</li>", fr: "<li>Instagram et TikTok</li><li>Création de contenu</li><li>Photographie du tatouage</li>" },
    "ac.m8.business":  { it: "<li>Prezzi</li><li>Preventivi</li><li>Gestione agenda</li><li>Collaborazioni con studi</li>", en: "<li>Pricing</li><li>Quotes</li><li>Schedule management</li><li>Collaborations with studios</li>", de: "<li>Preise</li><li>Kostenvoranschläge</li><li>Terminverwaltung</li><li>Zusammenarbeit mit Studios</li>", fr: "<li>Tarifs</li><li>Devis</li><li>Gestion de l'agenda</li><li>Collaborations avec des studios</li>" },
    "ac.m8.portfolio": { it: "<li>Selezione lavori</li><li>Presentazione professionale</li>", en: "<li>Work selection</li><li>Professional presentation</li>", de: "<li>Auswahl der Arbeiten</li><li>Professionelle Präsentation</li>", fr: "<li>Sélection des travaux</li><li>Présentation professionnelle</li>" },
    "ac.m8.esame": { it: "<li>Test teorico</li><li>Tattoo finale</li><li>Revisione portfolio</li><li>Colloquio individuale</li>", en: "<li>Theory test</li><li>Final tattoo</li><li>Portfolio review</li><li>Individual interview</li>", de: "<li>Theorietest</li><li>Abschluss-Tattoo</li><li>Portfolio-Review</li><li>Einzelgespräch</li>", fr: "<li>Test théorique</li><li>Tatouage final</li><li>Revue du portfolio</li><li>Entretien individuel</li>" },
    /* Week */
    "ac.week.num":        { it: "Organizzazione", en: "Schedule", de: "Organisation", fr: "Organisation" },
    "ac.week.title":      { it: "La tua settimana", en: "Your week", de: "Deine Woche", fr: "Ta semaine" },
    "ac.week.day.label":  { it: "Giornata", en: "Full day", de: "Ganzer Tag", fr: "Journée" },
    "ac.week.day.val":    { it: "6 ore", en: "6 hours", de: "6 Stunden", fr: "6 heures" },
    "ac.week.day.text": { it: "Ogni domenica, 10:00–12:00 e 13:00–17:00. Mattina teoria e dimostrazioni, pomeriggio pratica.", en: "Every Sunday, 10:00–12:00 and 13:00–17:00. Theory and demos in the morning, practice in the afternoon.", de: "Jeden Sonntag, 10:00–12:00 und 13:00–17:00. Vormittags Theorie und Demos, nachmittags Praxis.", fr: "Chaque dimanche, 10h00–12h00 et 13h00–17h00. Le matin théorie et démonstrations, l'après-midi pratique." },
    "ac.week.eve.label":  { it: "Sera", en: "Evening", de: "Abend", fr: "Soir" },
    "ac.week.eve.val":    { it: "4 ore", en: "4 hours", de: "4 Stunden", fr: "4 heures" },
    "ac.week.eve.text": { it: "Una sera a settimana, 17:30–21:30. Il giorno lo decidiamo insieme a voi.", en: "One evening a week, 17:30–21:30. We choose the day together with you.", de: "Ein Abend pro Woche, 17:30–21:30. Den Tag legen wir gemeinsam mit euch fest.", fr: "Un soir par semaine, 17h30–21h30. Le jour, on le choisit ensemble." },
    "ac.week.sat.label":  { it: "Sabato in studio", en: "Saturday in the studio", de: "Samstag im Studio", fr: "Samedi au studio" },
    "ac.week.sat.val":    { it: "1 al mese", en: "1 a month", de: "1 pro Monat", fr: "1 par mois" },
    "ac.week.sat.text": { it: "10:00–18:00 accanto ai nostri artisti: sedute dal vivo, rapporto con il cliente, domande. La data la scegliamo insieme, in base ai tuoi orari e alle tue possibilità.", en: "10:00–18:00 alongside our artists: live sessions, client relations, questions. We choose the date together, based on your schedule and availability.", de: "10:00–18:00 an der Seite unserer Künstler: Live-Sitzungen, Kundenkontakt, Fragen. Das Datum wählen wir gemeinsam, je nach deinen Zeiten und Möglichkeiten.", fr: "10h00–18h00 aux côtés de nos artistes : séances en direct, relation client, questions. La date, on la choisit ensemble, selon tes horaires et tes disponibilités." },
    "ac.week.home.label": { it: "A casa", en: "At home", de: "Zu Hause", fr: "À la maison" },
    "ac.week.home.val":   { it: "~1 ora", en: "~1 hour", de: "~1 Stunde", fr: "~1 heure" },
    "ac.week.home.text":  { it: "A settimana: disegni ed esercizi assegnati, corretti alla lezione successiva.", en: "Per week: assigned drawings and exercises, reviewed at the next lesson.", de: "Pro Woche: Zeichnungen und Übungen, in der nächsten Lektion korrigiert.", fr: "Par semaine : dessins et exercices donnés, corrigés au cours suivant." },
    "ac.week.note": { it: "8 mesi, inizio previsto a marzo 2027", en: "8 months, planned start in March 2027", de: "8 Monate, geplanter Start März 2027", fr: "8 mois, début prévu mars 2027" },
    /* Cost */
    "ac.cost.num": { it: "Costi e pagamento", en: "Cost and payment", de: "Kosten und Zahlung", fr: "Coût et paiement" },
    "ac.cost.title": { it: "Quanto costa", en: "How much it costs", de: "Was es kostet", fr: "Combien ça coûte" },
    "ac.price.a.label": { it: "A rate", en: "In instalments", de: "In Raten", fr: "En plusieurs fois" },
    "ac.price.a.text": { it: "Paghi a rate, senza interessi. Acconto e piano rate te li spieghiamo al colloquio.", en: "Pay in instalments, interest-free. We explain the deposit and instalment plan at the interview.", de: "Du zahlst in Raten, zinsfrei. Anzahlung und Ratenplan erklären wir dir im Gespräch.", fr: "Tu paies en plusieurs fois, sans intérêts. L'acompte et le plan de paiement, on te les explique lors de l'entretien." },
    "ac.price.b.label": { it: "Pagamento immediato", en: "Immediate payment", de: "Sofortzahlung", fr: "Paiement immédiat" },
    "ac.price.b.text": { it: "Paghi tutto in una volta e risparmi CHF 500.", en: "Pay everything at once and save CHF 500.", de: "Du zahlst alles auf einmal und sparst CHF 500.", fr: "Tu paies tout en une fois et tu économises CHF 500." },
    "ac.cost.text": { it: "Al colloquio conoscitivo gratuito ti spieghiamo nel dettaglio piano rate, acconto e scadenze, senza impegno. Materiale e kit sono sempre inclusi: nessun costo extra.", en: "At the free introductory interview we explain the instalment plan, deposit and due dates in detail, with no commitment. Materials and kit are always included: no extra costs.", de: "Im kostenlosen Kennenlerngespräch erklären wir dir Ratenplan, Anzahlung und Fälligkeiten im Detail, unverbindlich. Material und Kit sind immer inklusive: keine Zusatzkosten.", fr: "Lors de l'entretien de présentation gratuit, nous t'expliquons en détail le plan de paiement, l'acompte et les échéances, sans engagement. Matériel et kit toujours inclus : aucun coût supplémentaire." },
    "ac.cost.wa":    { it: "Scrivici su WhatsApp", en: "Message us on WhatsApp", de: "Schreib uns auf WhatsApp", fr: "Écris-nous sur WhatsApp" },
    "ac.cost.meet":  { it: "Richiedi un colloquio", en: "Request an interview", de: "Gespräch anfragen", fr: "Demander un entretien" },

    /* Result */
    "ac.result.num": { it: "Cosa ti porti a casa", en: "What you take home", de: "Was du mitnimmst", fr: "Ce que tu emportes" },
    "ac.result.title": { it: "Alla fine dell'Academy saprai", en: "By the end of the Academy you'll be able to", de: "Am Ende der Academy kannst du", fr: "À la fin de l'Academy, tu sauras" },
    "ac.result.list": { it: "<li><strong>Disegnare</strong><span>Dalle basi del disegno fino a sviluppare il tuo stile.</span></li><li><strong>Progettare su iPad</strong><span>Con Procreate, dal bozzetto allo stencil pronto da applicare.</span></li><li><strong>Tatuare</strong><span>Linework, riempimenti e whip shading, con 3 tatuaggi reali su persona sotto la nostra supervisione.</span></li><li><strong>Lavorare in sicurezza</strong><span>Igiene, postazione di lavoro e rapporto con il cliente.</span></li><li><strong>Portfolio professionale</strong><span>I tuoi lavori raccolti in modo professionale, pronti da presentare.</span></li><li><strong>Attestato Keyo Academy</strong><span>Dopo l'esame finale, con il tuo kit per iniziare subito.</span></li><li><strong>Lavorare con noi</strong><span>A fine percorso, chi si distingue ha la possibilità di entrare nel team di Keyo Tattoo Studio.</span></li>", en: "<li><strong>Draw</strong><span>From the basics of drawing to developing your own style.</span></li><li><strong>Design on iPad</strong><span>With Procreate, from sketch to a ready-to-apply stencil.</span></li><li><strong>Tattoo</strong><span>Linework, fills and whip shading, with 3 real tattoos on people under our supervision.</span></li><li><strong>Work safely</strong><span>Hygiene, workstation and client relations.</span></li><li><strong>Professional portfolio</strong><span>Your work collected professionally, ready to present.</span></li><li><strong>Keyo Academy certificate</strong><span>After the final exam, with your kit to start right away.</span></li><li><strong>Work with us</strong><span>At the end of the course, those who stand out have the chance to join the Keyo Tattoo Studio team.</span></li>", de: "<li><strong>Zeichnen</strong><span>Von den Grundlagen des Zeichnens bis zu deinem eigenen Stil.</span></li><li><strong>Entwerfen auf dem iPad</strong><span>Mit Procreate, von der Skizze bis zum fertigen Stencil.</span></li><li><strong>Tätowieren</strong><span>Linework, Füllungen und Whip Shading, mit 3 echten Tattoos an Menschen unter unserer Aufsicht.</span></li><li><strong>Sicher arbeiten</strong><span>Hygiene, Arbeitsplatz und Kundenkontakt.</span></li><li><strong>Professionelles Portfolio</strong><span>Deine Arbeiten professionell zusammengestellt, bereit zum Präsentieren.</span></li><li><strong>Keyo-Academy-Zertifikat</strong><span>Nach der Abschlussprüfung, mit deinem Kit für den direkten Start.</span></li><li><strong>Mit uns arbeiten</strong><span>Wer sich am Ende des Kurses hervortut, hat die Möglichkeit, ins Team von Keyo Tattoo Studio einzusteigen.</span></li>", fr: "<li><strong>Dessiner</strong><span>Des bases du dessin jusqu'à développer ton propre style.</span></li><li><strong>Concevoir sur iPad</strong><span>Avec Procreate, du croquis au stencil prêt à appliquer.</span></li><li><strong>Tatouer</strong><span>Linework, remplissages et whip shading, avec 3 vrais tatouages sur personne sous notre supervision.</span></li><li><strong>Travailler en sécurité</strong><span>Hygiène, poste de travail et relation client.</span></li><li><strong>Portfolio professionnel</strong><span>Tes travaux réunis de façon professionnelle, prêts à être présentés.</span></li><li><strong>Certificat Keyo Academy</strong><span>Après l'examen final, avec ton kit pour commencer tout de suite.</span></li><li><strong>Travailler avec nous</strong><span>À la fin du parcours, ceux qui se démarquent ont la possibilité de rejoindre l'équipe de Keyo Tattoo Studio.</span></li>" },
    /* FAQ */
    "ac.faq.num":   { it: "Domande frequenti", en: "FAQ", de: "Häufige Fragen", fr: "Questions fréquentes" },
    "ac.faq.title": { it: "Prima di iscriverti", en: "Before you enroll", de: "Bevor du dich anmeldest", fr: "Avant de t'inscrire" },
    "ac.faq.q1": { it: "Serve saper già disegnare?", en: "Do I need to know how to draw?", de: "Muss ich schon zeichnen können?", fr: "Faut-il déjà savoir dessiner ?" },
    "ac.faq.a1": { it: "No. Il corso parte dalle basi del disegno e accoglie anche chi non ha esperienza. Al colloquio conoscitivo valutiamo il tuo livello e i tuoi obiettivi.", en: "No. The course starts from the basics of drawing and welcomes complete beginners too. At the introductory interview we look at your level and your goals.", de: "Nein. Der Kurs beginnt bei den Grundlagen des Zeichnens und ist auch für Anfänger ohne Erfahrung. Im Kennenlerngespräch schauen wir uns dein Niveau und deine Ziele an.", fr: "Non. Le cours part des bases du dessin et accueille aussi ceux qui n'ont aucune expérience. Lors de l'entretien, nous évaluons ton niveau et tes objectifs." },
    "ac.faq.q2": { it: "Quanto tempo devo dedicare?", en: "How much time do I need?", de: "Wie viel Zeit muss ich investieren?", fr: "Combien de temps dois-je y consacrer ?" },
    "ac.faq.a2": { it: "La domenica (6 ore) e una sera da 4 ore a settimana, un sabato al mese in studio e circa un'ora a settimana a casa. È pensato per chi lavora.", en: "Sunday (6 hours) and one 4-hour evening a week, one Saturday a month in the studio and about an hour a week at home. It's designed for people who work.", de: "Sonntags (6 Stunden) und einen Abend mit 4 Stunden pro Woche, einen Samstag im Monat im Studio und etwa eine Stunde pro Woche zu Hause. Der Kurs ist für Berufstätige gedacht.", fr: "Le dimanche (6 heures) et un soir de 4 heures par semaine, un samedi par mois au studio et environ une heure par semaine à la maison. C'est pensé pour ceux qui travaillent." },
    "ac.faq.q3": { it: "Quanto costa il corso?", en: "How much does the course cost?", de: "Was kostet der Kurs?", fr: "Combien coûte le cours ?" },
    "ac.faq.a3": { it: "L'investimento è di CHF 8'000, da pagare a rate senza interessi, oppure CHF 7'500 con pagamento immediato. Piano rate, acconto e scadenze te li spieghiamo nel dettaglio al colloquio conoscitivo gratuito, senza impegno. Materiale e kit sono inclusi.", en: "The investment is CHF 8,000, payable in interest-free instalments, or CHF 7,500 with immediate payment. We explain the instalment plan, deposit and due dates in detail at the free introductory interview, with no commitment. Materials and kit are included.", de: "Die Investition beträgt CHF 8'000, zinsfrei in Raten zahlbar, oder CHF 7'500 bei Sofortzahlung. Ratenplan, Anzahlung und Fälligkeiten erklären wir dir im kostenlosen Kennenlerngespräch im Detail, unverbindlich. Material und Kit sind inklusive.", fr: "L'investissement est de CHF 8'000, payable en plusieurs fois sans intérêts, ou CHF 7'500 avec paiement immédiat. Nous t'expliquons en détail le plan de paiement, l'acompte et les échéances lors de l'entretien de présentation gratuit, sans engagement. Matériel et kit inclus." },
    "ac.faq.q4": { it: "Devo comprare materiale?", en: "Do I have to buy materials?", de: "Muss ich Material kaufen?", fr: "Dois-je acheter du matériel ?" },
    "ac.faq.a4": { it: "No. Tutto il materiale del corso è a carico dello studio, e alla fine ti regaliamo il kit per iniziare a tatuare.", en: "No. All course materials are covered by the studio, and at the end we give you the kit to start tattooing.", de: "Nein. Das gesamte Kursmaterial übernimmt das Studio, und am Ende schenken wir dir das Kit zum Tätowieren.", fr: "Non. Tout le matériel du cours est à la charge du studio, et à la fin nous t'offrons le kit pour commencer à tatouer." },
    "ac.faq.q5": { it: "Si tatua su pelle reale?", en: "Do we tattoo on real skin?", de: "Wird auf echter Haut tätowiert?", fr: "Tatoue-t-on sur de la vraie peau ?" },
    "ac.faq.a5": { it: "Sì: esegui 3 tatuaggi reali garantiti su modello, sempre sotto la supervisione dei nostri artisti. I primi due al mese 7, il terzo come prova finale dell'esame.", en: "Yes: you do 3 guaranteed real tattoos on models, always under the supervision of our artists. The first two in month 7, the third as the final exam piece.", de: "Ja: Du machst 3 garantierte echte Tattoos an Modellen, immer unter Aufsicht unserer Künstler. Die ersten zwei im 7. Monat, das dritte als Abschlussprüfung.", fr: "Oui : tu réalises 3 vrais tatouages garantis sur modèles, toujours sous la supervision de nos artistes. Les deux premiers au 7e mois, le troisième comme épreuve finale de l'examen." },
    "ac.faq.q6": { it: "Cosa ottengo alla fine?", en: "What do I get at the end?", de: "Was bekomme ich am Ende?", fr: "Qu'est-ce que j'obtiens à la fin ?" },
    "ac.faq.a6": { it: "Un portfolio professionale con i tuoi 3 tatuaggi reali, l'attestato Keyo Academy dopo l'esame finale e il tuo kit per iniziare.", en: "A professional portfolio with your 3 real tattoos, the Keyo Academy certificate after the final exam and your starter kit.", de: "Ein professionelles Portfolio mit deinen 3 echten Tattoos, das Keyo-Academy-Zertifikat nach der Abschlussprüfung und dein Starter-Kit.", fr: "Un portfolio professionnel avec tes 3 vrais tatouages, le certificat Keyo Academy après l'examen final et ton kit pour commencer." },
    /* Enrollment */
    "ac.enroll.num":    { it: "Iscrizione", en: "Enrollment", de: "Anmeldung", fr: "Inscription" },
    "ac.enroll.title": { it: "Richiedi il colloquio conoscitivo", en: "Request the introductory interview", de: "Kennenlerngespräch anfragen", fr: "Demande l'entretien de présentation" },
    "ac.enroll.lead": { it: "Inizio previsto: marzo 2027. L'Academy prevede 10 posti e le richieste di colloquio restano aperte fino al raggiungimento dei posti disponibili. Non è previsto un acquisto diretto: lasciaci i tuoi dati per fissare un colloquio conoscitivo gratuito, così ci conosciamo e ti spieghiamo bene come funziona il percorso. Nessun impegno.", en: "Planned start: March 2027. The Academy has 10 spots and interview requests stay open until all spots are filled. There is no direct purchase: leave your details to book a free introductory interview, so we can meet and explain how the program works. No commitment.", de: "Geplanter Start: März 2027. Die Academy bietet 10 Plätze, Anfragen für ein Gespräch sind offen, bis alle Plätze vergeben sind. Ein direkter Kauf ist nicht vorgesehen: Hinterlass deine Daten für ein kostenloses Kennenlerngespräch, damit wir uns kennenlernen und dir genau erklären, wie der Kurs funktioniert. Unverbindlich.", fr: "Début prévu : mars 2027. L'Academy compte 10 places et les demandes d'entretien restent ouvertes jusqu'à ce que toutes les places soient prises. Il n'y a pas d'achat direct : laisse-nous tes coordonnées pour fixer un entretien de présentation gratuit, afin de faire connaissance et de bien t'expliquer le fonctionnement du parcours. Sans engagement." },
    "ac.enroll.studio": { it: "Studio", en: "Studio", de: "Studio", fr: "Studio" },
    "ac.form.fullname": { it: "Nome e cognome <span class=\"req\" aria-hidden=\"true\">*</span>", en: "Full name <span class=\"req\" aria-hidden=\"true\">*</span>", de: "Vor- und Nachname <span class=\"req\" aria-hidden=\"true\">*</span>", fr: "Prénom et nom <span class=\"req\" aria-hidden=\"true\">*</span>" },
    "ac.form.phone":      { it: "Telefono", en: "Phone", de: "Telefon", fr: "Téléphone" },
    "ac.form.experience": { it: "Esperienza nel disegno / tatuaggio <span class=\"req\" aria-hidden=\"true\">*</span>", en: "Drawing / tattoo experience <span class=\"req\" aria-hidden=\"true\">*</span>", de: "Erfahrung im Zeichnen / Tätowieren <span class=\"req\" aria-hidden=\"true\">*</span>", fr: "Expérience en dessin / tatouage <span class=\"req\" aria-hidden=\"true\">*</span>" },
    "ac.form.exp.none":     { it: "Nessuna", en: "None", de: "Keine", fr: "Aucune" },
    "ac.form.exp.basic":    { it: "Base", en: "Basic", de: "Grundkenntnisse", fr: "Notions de base" },
    "ac.form.exp.inter":    { it: "Intermedia", en: "Intermediate", de: "Fortgeschritten", fr: "Intermédiaire" },
    "ac.form.exp.advanced": { it: "Avanzata", en: "Advanced", de: "Sehr fortgeschritten", fr: "Avancée" },
    "ac.cta.interview": { it: "Richiedi il colloquio", en: "Request an interview", de: "Gespräch anfragen", fr: "Demander un entretien" },
    "ac.hero.hours": { it: "416 ore", en: "416 hours", de: "416 Stunden", fr: "416 heures" },
    "ac.hero.spots10": { it: "10 posti", en: "10 spots", de: "10 Plätze", fr: "10 places" },
    "ac.hero.proof": { it: "<span class=\"ac-proof-hi\"><a href=\"#kit\" class=\"ac-gift\">Kit con macchinetta in regalo</a></span>Pratica supervisionata · 3 tatuaggi reali garantiti sotto la nostra supervisione", en: "<span class=\"ac-proof-hi\"><a href=\"#kit\" class=\"ac-gift\">Starter kit with machine as a gift</a></span>Supervised practice · 3 guaranteed real tattoos under our supervision", de: "<span class=\"ac-proof-hi\"><a href=\"#kit\" class=\"ac-gift\">Kit mit Maschine geschenkt</a></span>Betreute Praxis · 3 garantierte echte Tattoos unter unserer Aufsicht", fr: "<span class=\"ac-proof-hi\"><a href=\"#kit\" class=\"ac-gift\">Kit avec machine offert</a></span>Pratique encadrée · 3 vrais tatouages garantis sous notre supervision" },
    "ac.form.phonewa": { it: "Telefono / WhatsApp <span class=\"req\" aria-hidden=\"true\">*</span>", en: "Phone / WhatsApp <span class=\"req\" aria-hidden=\"true\">*</span>", de: "Telefon / WhatsApp <span class=\"req\" aria-hidden=\"true\">*</span>", fr: "Téléphone / WhatsApp <span class=\"req\" aria-hidden=\"true\">*</span>" },
    "ac.form.goal": { it: "Cosa vuoi ottenere dal percorso? (facoltativo)", en: "What do you want to get out of the program? (optional)", de: "Was möchtest du mit dem Kurs erreichen? (optional)", fr: "Qu'attends-tu du parcours ? (facultatif)" },
    "ac.form.privacy": { it: "<strong>Obbligatorio:</strong> accetto che Keyo Tattoo Studio usi i miei dati per ricontattarmi sulla Keyo Academy, come descritto nella <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a>. <span class=\"req\" aria-hidden=\"true\">*</span>", en: "<strong>Required:</strong> I agree that Keyo Tattoo Studio may use my data to contact me about the Keyo Academy, as described in the <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a>. <span class=\"req\" aria-hidden=\"true\">*</span>", de: "<strong>Pflichtfeld:</strong> Ich bin einverstanden, dass Keyo Tattoo Studio meine Daten verwendet, um mich zur Keyo Academy zu kontaktieren, wie in der <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a> beschrieben. <span class=\"req\" aria-hidden=\"true\">*</span>", fr: "<strong>Obligatoire :</strong> j'accepte que Keyo Tattoo Studio utilise mes données pour me recontacter au sujet de la Keyo Academy, comme décrit dans la <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">politique de confidentialité</a>. <span class=\"req\" aria-hidden=\"true\">*</span>" },
    "ac.form.email": { it: "Email <span class=\"req\" aria-hidden=\"true\">*</span>", en: "Email <span class=\"req\" aria-hidden=\"true\">*</span>", de: "E-Mail <span class=\"req\" aria-hidden=\"true\">*</span>", fr: "E-mail <span class=\"req\" aria-hidden=\"true\">*</span>" },
    "ac.form.exp.choose": { it: "Seleziona il tuo livello", en: "Select your level", de: "Wähle dein Niveau", fr: "Choisis ton niveau" },
    "ac.form.reqnote": { it: "I campi con * sono obbligatori.", en: "Fields marked * are required.", de: "Mit * markierte Felder sind Pflichtfelder.", fr: "Les champs marqués * sont obligatoires." },
    "ac.form.note": { it: "Ti ricontattiamo entro un giorno lavorativo per fissare il colloquio.", en: "We'll get back to you within one working day to book the interview.", de: "Wir melden uns innerhalb eines Werktags, um das Gespräch zu vereinbaren.", fr: "Nous te recontactons sous un jour ouvrable pour fixer l'entretien." },
    "ac.form.submit": { it: "Richiedi il colloquio conoscitivo", en: "Request the introductory interview", de: "Kennenlerngespräch anfragen", fr: "Demander l'entretien" }
  };
  const STATUS = {
    ok:  { it: "Richiesta inviata. Ti risponderemo a breve.", en: "Request sent. We'll get back to you soon.", de: "Anfrage gesendet. Wir melden uns in Kürze.", fr: "Demande envoyée. Nous vous répondrons bientôt." },
    err: { it: "Si è verificato un errore. Riprova o scrivici su Instagram.", en: "Something went wrong. Try again or message us on Instagram.", de: "Ein Fehler ist aufgetreten. Versuch es erneut oder schreib uns auf Instagram.", fr: "Une erreur s'est produite. Réessaie ou écris-nous sur Instagram." }
  };
  const LANGS = ["it", "en", "de", "fr"];
  // Pagine con lingua propria (/en/, /de/, /fr/) o solo in italiano (pagine per stile)
  const pageLang = document.documentElement.getAttribute("data-page-lang");
  const fixedLang = document.documentElement.hasAttribute("data-fixed-lang");
  const isHome = !!document.querySelector('link[rel="alternate"][hreflang]');
  let currentLang = (function () {
    if (pageLang) return pageLang;
    try { const s = localStorage.getItem("keyo-lang"); if (s && LANGS.includes(s)) return s; } catch (e) {}
    return "it";
  })();
  function applyLang(lang) {
    if (!LANGS.includes(lang)) lang = "it";
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const dict = I18N[el.getAttribute("data-i18n")];
      if (dict && dict[lang] != null) el.innerHTML = dict[lang];
    });
    document.querySelectorAll(".lang-switch button").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    if (fixedLang) return;
    try { localStorage.setItem("keyo-lang", lang); } catch (e) {}
  }
  applyLang(currentLang);
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.addEventListener("click", () => {
      const lang = b.getAttribute("data-lang");
      const path = lang === "it" ? "/" : "/" + lang + "/";
      if (isHome && window.location.pathname.replace(/index\.html$/, "") !== path) {
        try { localStorage.setItem("keyo-lang", lang); } catch (e) {}
        window.location.href = path;
        return;
      }
      applyLang(lang);
    });
  });

  /* -------- Google Maps: click-to-load (privacy consent) -------- */
  (function () {
    const box = document.getElementById("mapConsent");
    const btn = document.getElementById("mapLoadBtn");
    if (!box || !btn) return;
    btn.addEventListener("click", function () {
      const src = box.getAttribute("data-map-src");
      if (!src) return;
      const iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = "Keyo Tattoo Studio — Via al Castello 1, 6600 Locarno";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(iframe);
    });
  })();

  /* -------- Loader: lock scroll during intro -------- */
  const hasLoader = !!document.getElementById("loader");
  if (hasLoader) {
    document.documentElement.classList.add("no-scroll");
    document.body.classList.add("no-scroll");
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const blockScroll = (e) => { if (document.body.classList.contains("no-scroll")) e.preventDefault(); };
  const blockKeys = (e) => {
    if (!document.body.classList.contains("no-scroll")) return;
    if ([" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) e.preventDefault();
  };
  window.addEventListener("wheel", blockScroll, { passive: false });
  window.addEventListener("touchmove", blockScroll, { passive: false });
  window.addEventListener("keydown", blockKeys);

  // Honor an incoming hash (e.g. arriving from academy.html via index.html#artisti):
  // after the loader hides, scroll to the requested section instead of the top.
  function scrollToIncomingHash() {
    const hash = window.location.hash;
    const target = hash && hash.length > 1 ? document.querySelector(hash) : null;
    if (!target || hash === "#home" || target.classList.contains("band")) {
      window.scrollTo(0, 0);
      return;
    }
    const navEl = document.getElementById("nav");
    const navH = navEl ? navEl.getBoundingClientRect().height : 60;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navH + 40;
    window.scrollTo(0, Math.max(0, top));
  }

  window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    if (!loader) { scrollToIncomingHash(); return; }
    setTimeout(() => {
      loader.classList.add("hide");
      document.documentElement.classList.remove("no-scroll");
      document.body.classList.remove("no-scroll");
      scrollToIncomingHash();
    }, 2300);
    setTimeout(() => loader.remove(), 3300);
  });

  /* -------- Year -------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------- Nav scrolled state -------- */
  const nav = document.getElementById("nav");
  if (nav) {
    const onScroll = () => { nav.classList.toggle("scrolled", window.scrollY > 30); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* -------- Mobile menu -------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("open");
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
        navToggle.classList.remove("open");
        navLinks.classList.remove("open");
      })
    );
  }

  /* -------- Side rotating phrases -------- */
  document.querySelectorAll(".phrase-stack").forEach((stack, sIdx) => {
    const phrases = Array.from(stack.querySelectorAll(".phrase"));
    if (phrases.length <= 1) return;
    let i = 0;
    const interval = 4800 + sIdx * 800;
    setInterval(() => {
      phrases[i].classList.remove("active");
      i = (i + 1) % phrases.length;
      phrases[i].classList.add("active");
    }, interval);
  });

  /* -------- Media band sliders (the "video" slots) -------- */
  const hero = document.getElementById("heroSlider");
  const sliders = [];
  if (hero) sliders.push(hero);
  document.querySelectorAll("[data-slider]").forEach(s => sliders.push(s));
  sliders.forEach((slider, sIdx) => {
    const slides = slider.querySelectorAll(".band-slide");
    if (slides.length <= 1) return;
    let idx = 0;
    setInterval(() => {
      slides[idx].classList.remove("active");
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add("active");
    }, 5200 + sIdx * 300);
  });

  /* -------- Reveal on scroll -------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* -------- Academy quick navigation + CTA visibility -------- */
  (function () {
    const monthLinks = Array.from(document.querySelectorAll("[data-ac-month-link]"));
    const months = monthLinks
      .map((link) => {
        const href = link.getAttribute("href") || "";
        return href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
      })
      .filter(Boolean);

    if (monthLinks.length && months.length) {
      let requestedMonthId = months.some((month) => "#" + month.id === window.location.hash)
        ? window.location.hash.slice(1)
        : null;
      const setActiveMonth = (id) => {
        monthLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + id));
        months.forEach((month) => month.classList.toggle("active-month", month.id === id));
      };
      const updateActiveMonth = () => {
        const monthNav = document.querySelector(".ac-month-nav");
        const marker = monthNav ? monthNav.getBoundingClientRect().bottom + 10 : Math.min(window.innerHeight * 0.32, 280);
        if (requestedMonthId) {
          const requested = months.find((month) => month.id === requestedMonthId);
          if (requested) {
            const requestedRect = requested.getBoundingClientRect();
            if (requestedRect.top <= marker && requestedRect.bottom >= marker) {
              setActiveMonth(requestedMonthId);
              return;
            }
          }
          requestedMonthId = null;
        }
        let current = months[0];
        let closest = Infinity;
        months.forEach((month) => {
          const rect = month.getBoundingClientRect();
          if (rect.bottom < marker) return;
          const distance = Math.abs(rect.top - marker);
          if (distance < closest) {
            closest = distance;
            current = month;
          }
        });
        setActiveMonth(current.id);
      };
      monthLinks.forEach((link) => {
        link.addEventListener("click", () => {
          const href = link.getAttribute("href") || "";
          if (href.startsWith("#")) {
            requestedMonthId = href.slice(1);
            setActiveMonth(requestedMonthId);
          }
        });
      });
      window.addEventListener("scroll", updateActiveMonth, { passive: true });
      window.addEventListener("resize", updateActiveMonth);
      updateActiveMonth();
    }

    const floatingCta = document.querySelector(".ac-floating-cta");
    const enrollment = document.getElementById("iscrizione");
    const quickAction = document.querySelector(".ac-action-solid");
    const program = document.getElementById("programma");
    if (floatingCta) {
      const updateFloatingCta = () => {
        const afterQuickAction = !quickAction || quickAction.getBoundingClientRect().bottom < window.innerHeight - 80;
        const beforeEnrollment = !enrollment || enrollment.getBoundingClientRect().top > window.innerHeight * 0.5;
        const programRect = program ? program.getBoundingClientRect() : null;
        const programInView = programRect ? programRect.top < window.innerHeight && programRect.bottom > 0 : false;
        const shouldShow = afterQuickAction && beforeEnrollment && !programInView;
        floatingCta.classList.toggle("is-visible", shouldShow);
        floatingCta.classList.toggle("is-hidden", !shouldShow);
      };
      window.addEventListener("scroll", updateFloatingCta, { passive: true });
      window.addEventListener("resize", updateFloatingCta);
      updateFloatingCta();
    }
  })();

  /* -------- Lightbox -------- */
  const items = Array.from(document.querySelectorAll(".g-item"));
  const lb = document.getElementById("lightbox");
  if (lb && items.length) {
    const lbImg = document.getElementById("lbImg");
    const lbClose = document.getElementById("lbClose");
    const lbPrev = document.getElementById("lbPrev");
    const lbNext = document.getElementById("lbNext");
    let lbIdx = 0;
    const openLb = (i) => {
      lbIdx = i;
      lbImg.src = items[i].getAttribute("data-src");
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    const closeLb = () => {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    const move = (dir) => {
      lbIdx = (lbIdx + dir + items.length) % items.length;
      lbImg.src = items[lbIdx].getAttribute("data-src");
    };
    items.forEach((it, i) => it.addEventListener("click", () => openLb(i)));
    lbClose.addEventListener("click", closeLb);
    lbPrev.addEventListener("click", () => move(-1));
    lbNext.addEventListener("click", () => move(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "ArrowRight") move(1);
    });
  }

  /* -------- Smooth anchor scroll -------- */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let frame = null;
  const scrollTo = (targetTop) => {
    if (frame) cancelAnimationFrame(frame);
    const startTop = window.pageYOffset;
    const maxTop = document.documentElement.scrollHeight - window.innerHeight;
    const endTop = Math.max(0, Math.min(targetTop, maxTop));
    const distance = endTop - startTop;
    if (prefersReduced || Math.abs(distance) < 1) { window.scrollTo(0, endTop); return; }
    const duration = Math.min(1300, Math.max(850, Math.abs(distance) * 0.5));
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      window.scrollTo(0, startTop + distance * easeInOutCubic(p));
      if (p < 1) frame = requestAnimationFrame(tick); else frame = null;
    };
    frame = requestAnimationFrame(tick);
  };
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      // The hero is a permanently-pinned band, so its rect.top is always ~0;
      // scroll straight to the very top instead of using the offset calc.
      if (href === "#home" || target.classList.contains("band")) { scrollTo(0); return; }
      const navH = nav ? nav.getBoundingClientRect().height : 60;
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
      let top = targetTop - navH + 40;
      if (target.classList.contains("ac-month")) {
        const monthNav = document.querySelector(".ac-month-nav");
        const monthNavH = monthNav ? monthNav.getBoundingClientRect().height : 0;
        top = targetTop - navH - monthNavH - 72;
      }
      scrollTo(top);
    });
  });

  /* -------- Fit bracketed titles to one line (shrink, never wrap/orphan 「」) -------- */
  function fitTitle(el) {
    el.style.fontSize = "";
    const parent = el.parentElement;
    const pcs = getComputedStyle(parent);
    // The title uses white-space:nowrap, so it grows to its content width and
    // never "overflows itself" — compare its content width to the AVAILABLE
    // width instead (parent inner box, capped to the viewport with a small margin).
    const avail = Math.min(
      parent.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight),
      document.documentElement.clientWidth - 28
    );
    for (let i = 0; i < 6 && el.scrollWidth > avail + 1; i++) {
      const base = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = Math.max(16, base * (avail / el.scrollWidth) * 0.97) + "px";
    }
  }
  function fitTitles() {
    document.querySelectorAll(".hero-title, .band-title, .page-hero-title").forEach(fitTitle);
  }
  fitTitles();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);
  let fitT;
  window.addEventListener("resize", () => { clearTimeout(fitT); fitT = setTimeout(fitTitles, 120); });

  /* -------- Contact form (Formspree) -------- */
  const cf = document.getElementById("contactForm");
  const cfStatus = document.getElementById("formStatus");
  const cfBtn = document.getElementById("cfSubmit");
  if (cf && cfStatus) {
    cf.addEventListener("submit", async (e) => {
      e.preventDefault();
      cfStatus.classList.remove("show", "ok", "err");
      if (cfBtn) { cfBtn.disabled = true; cfBtn.style.opacity = .6; }
      try {
        const res = await fetch(cf.action, { method: "POST", body: new FormData(cf), headers: { Accept: "application/json" } });
        if (res.ok) {
          cfStatus.textContent = STATUS.ok[currentLang] || STATUS.ok.it;
          cfStatus.classList.add("show", "ok");
          cf.reset();
        } else {
          cfStatus.textContent = STATUS.err[currentLang] || STATUS.err.it;
          cfStatus.classList.add("show", "err");
        }
      } catch {
        cfStatus.textContent = STATUS.err[currentLang] || STATUS.err.it;
        cfStatus.classList.add("show", "err");
      } finally {
        if (cfBtn) { cfBtn.disabled = false; cfBtn.style.opacity = 1; }
      }
    });
  }
})();

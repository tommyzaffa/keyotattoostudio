/* =========================================================================
   Keyo — Tracciamento Meta (Pixel) con consenso
   -------------------------------------------------------------------------
   COME ATTIVARLO: inserire l'ID del dataset/pixel Meta in META_PIXEL_ID
   (solo cifre, lo trovi in Meta Events Manager). Finché è vuoto:
     - nessuno script di Meta viene caricato,
     - nessun banner viene mostrato,
     - gli eventi vengono solo registrati in window.keyoTrackLog (per i test).
   Con l'ID inserito, il Pixel parte SOLO se il visitatore accetta nel banner.
   Eventi: PageView, ViewContent (pagina Academy), Contact (clic WhatsApp),
   AcademyCTAClick (clic su "Richiedi il colloquio"), Lead (SOLO dopo che il
   modulo è stato accettato dal server). Nessun nome/email/telefono a Meta.
   REGOLE DEL BANNER (LPD, art. 45c LTC, GDPR) — da non togliere:
     - il testo deve dire chi riceve i dati (Meta) e a cosa servono;
     - "Rifiuta" e "Accetta" devono avere la stessa evidenza;
     - senza consenso niente Pixel, niente fbclid e niente origine salvata.
   Debug: aggiungere ?debug_tracking=1 all'indirizzo e aprire la console.
   ========================================================================= */
(function () {
  "use strict";

  var META_PIXEL_ID = "1071844042602186"; // ← es. "123456789012345". Vuoto = tracciamento spento.

  var CONSENT_KEY = "keyo-consent-v2";      // cambiare versione se cambia ciò a cui si acconsente
  var OLD_CONSENT_KEY = "keyo-consent-v1";
  var CONSENT_DAYS = 365;                    // dopo un anno la scelta viene richiesta di nuovo
  var STANDARD = ["PageView", "ViewContent", "Lead", "Contact", "CompleteRegistration", "InitiateCheckout", "Schedule"];
  var enabled = /^\d{6,20}$/.test(META_PIXEL_ID);
  var debug = /[?&]debug_tracking=1\b/.test(location.search);
  var loaded = false;
  var queue = [];

  window.keyoTrackLog = window.keyoTrackLog || [];

  function log() {
    if (!debug || !window.console) return;
    console.log.apply(console, ["[keyo-tracking]"].concat([].slice.call(arguments)));
  }

  function getConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
      if (!c) {
        // Chi aveva già rifiutato non viene disturbato di nuovo; chi aveva accettato il vecchio testo sceglie da capo.
        c = JSON.parse(localStorage.getItem(OLD_CONSENT_KEY) || "null");
        if (!c || c.value !== "denied") return null;
      }
      var age = Date.now() - new Date(c.date).getTime();
      return age < CONSENT_DAYS * 864e5 ? c.value : null;
    } catch (e) { return null; }
  }
  function setConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ value: value, date: new Date().toISOString() }));
      localStorage.removeItem(OLD_CONSENT_KEY);
    } catch (e) {}
  }

  // Cancella i cookie lasciati dal Pixel quando il consenso viene revocato
  function clearMetaCookies() {
    var host = location.hostname.replace(/^www\./, "");
    ["_fbp", "_fbc"].forEach(function (n) {
      ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  }

  function newEventId(prefix) {
    var rnd = (window.crypto && crypto.getRandomValues)
      ? Array.prototype.map.call(crypto.getRandomValues(new Uint32Array(2)), function (n) { return n.toString(36); }).join("")
      : Math.random().toString(36).slice(2);
    return (prefix || "ev") + "." + Date.now().toString(36) + "." + rnd;
  }

  function loadPixel() {
    if (loaded || !enabled) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    // Solo gli eventi elencati sopra: niente raccolta automatica di clic e contenuti della pagina.
    window.fbq("set", "autoConfig", false, META_PIXEL_ID);
    window.fbq("init", META_PIXEL_ID);
    loaded = true;
    send("PageView", {}, {});
    while (queue.length) { var q = queue.shift(); send(q[0], q[1], q[2]); }
  }

  function send(name, params, opts) {
    var std = STANDARD.indexOf(name) >= 0;
    var extra = opts && opts.eventID ? { eventID: opts.eventID } : undefined;
    window.fbq(std ? "track" : "trackCustom", name, params || {}, extra);
    log("inviato a Meta:", name, params, extra || "");
  }

  /**
   * keyoTrack(nome, parametri, { eventID })
   * Registra sempre l'evento in window.keyoTrackLog e lo inoltra a Meta solo
   * se il Pixel è configurato e il visitatore ha dato il consenso.
   */
  function track(name, params, opts) {
    opts = opts || {};
    var entry = { name: name, params: params || {}, eventID: opts.eventID || null, time: new Date().toISOString() };
    window.keyoTrackLog.push(entry);
    try { window.dispatchEvent(new CustomEvent("keyo:track", { detail: entry })); } catch (e) {}
    log("evento:", entry);
    if (!enabled) return;
    var c = getConsent();
    if (c === "denied") return;
    // Consenso non ancora dato: l'evento resta in coda e parte solo se la persona accetta.
    if (c !== "granted" || !loaded) { queue.push([name, params, opts]); return; }
    send(name, params, opts);
  }

  /* ---------------- Origine del contatto (UTM, fbclid) ----------------
     Serve a riportare l'origine dentro la richiesta del modulo (non va a Meta).
     Viene salvata nel browser, per la sessione, solo con il consenso: altrimenti
     vale per la pagina aperta e l'identificativo del clic (fbclid) viene tolto. */
  var ATTR_KEY = "keyo-attribution-v1";
  var ATTR_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
  function cleanUrl(url) {
    if (!url || getConsent() === "granted") return url || "";
    return url.replace(/([?&])fbclid=[^&#]*(&?)/g, function (m, start, more) { return more ? start : ""; });
  }
  function persistAttribution() {
    try {
      if (getConsent() === "granted") sessionStorage.setItem(ATTR_KEY, JSON.stringify(attribution));
      else sessionStorage.removeItem(ATTR_KEY);
    } catch (e) {}
  }
  function captureAttribution() {
    var stored = null;
    if (getConsent() === "granted") {
      try { stored = JSON.parse(sessionStorage.getItem(ATTR_KEY) || "null"); } catch (e) {}
    }
    var qs = new URLSearchParams(location.search);
    var fromUrl = {};
    var hasNew = false;
    ATTR_FIELDS.forEach(function (k) { var v = qs.get(k); if (v) { fromUrl[k] = v.slice(0, 200); hasNew = true; } });
    if (!stored || hasNew) {
      stored = fromUrl;
      stored.landing_page = location.pathname + location.search;
      stored.referrer = document.referrer ? document.referrer.slice(0, 300) : "";
      stored.first_seen = new Date().toISOString();
    }
    return stored;
  }
  var attribution = captureAttribution();
  persistAttribution();
  window.keyoCleanUrl = cleanUrl;
  window.keyoAttribution = function () {
    var a = {};
    Object.keys(attribution).forEach(function (k) { a[k] = attribution[k]; });
    if (getConsent() !== "granted") delete a.fbclid;
    a.landing_page = cleanUrl(a.landing_page);
    a.referrer = cleanUrl(a.referrer);
    return a;
  };

  window.keyoTrack = track;
  window.keyoNewEventId = newEventId;
  window.keyoTracking = {
    enabled: enabled,
    consent: getConsent,
    openPreferences: function () { showBanner(true); }
  };

  /* ---------------- Banner consenso ---------------- */
  var TXT = {
    it: { text: "Solo con il tuo consenso usiamo i cookie di Meta (Facebook e Instagram) per misurare l'efficacia delle nostre inserzioni. Meta riceve i dati della visita e può usarli anche per scopi propri. Puoi cambiare idea quando vuoi da «Preferenze cookie».", accept: "Accetta tutti", reject: "Rifiuta tutti", more: "Maggiori informazioni" },
    en: { text: "Only with your consent, we use cookies from Meta (Facebook and Instagram) to measure how well our ads work. Meta receives data about your visit and may also use it for its own purposes. You can change your mind at any time under «Cookie preferences».", accept: "Accept all", reject: "Decline all", more: "Learn more" },
    de: { text: "Nur mit deiner Einwilligung verwenden wir Cookies von Meta (Facebook und Instagram), um die Wirksamkeit unserer Anzeigen zu messen. Meta erhält Daten über deinen Besuch und kann sie auch für eigene Zwecke nutzen. Du kannst deine Wahl jederzeit unter «Cookie-Einstellungen» ändern.", accept: "Alle akzeptieren", reject: "Alle ablehnen", more: "Mehr erfahren" },
    fr: { text: "Uniquement avec ton accord, nous utilisons les cookies de Meta (Facebook et Instagram) pour mesurer l'efficacité de nos publicités. Meta reçoit les données de ta visite et peut aussi les utiliser à ses propres fins. Tu peux changer d'avis à tout moment via « Préférences cookies ».", accept: "Tout accepter", reject: "Tout refuser", more: "En savoir plus" }
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "it").slice(0, 2);
    return TXT[l] ? l : "it";
  }

  var banner = null;
  function showBanner(force) {
    if (!enabled) return;
    if (!force && getConsent()) return;
    if (banner) banner.remove();
    var t = TXT[lang()];
    banner = document.createElement("div");
    banner.className = "consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Cookie");
    banner.innerHTML =
      '<p class="consent-text"><span class="consent-msg"></span> <a class="consent-more" href="/privacy.html#cookie"></a></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="consent-reject"></button>' +
      '<button type="button" class="consent-accept"></button>' +
      '</div>';
    banner.querySelector(".consent-msg").textContent = t.text;
    banner.querySelector(".consent-accept").textContent = t.accept;
    banner.querySelector(".consent-reject").textContent = t.reject;
    banner.querySelector(".consent-more").textContent = t.more;
    banner.querySelector(".consent-accept").addEventListener("click", function () {
      setConsent("granted"); persistAttribution(); banner.remove(); banner = null; document.body.classList.remove("has-consent-banner"); loadPixel();
    });
    banner.querySelector(".consent-reject").addEventListener("click", function () {
      var wasGranted = getConsent() === "granted";
      setConsent("denied"); persistAttribution(); clearMetaCookies(); queue.length = 0; banner.remove(); banner = null; document.body.classList.remove("has-consent-banner");
      if (wasGranted) location.reload(); // scarica il Pixel già caricato
    });
    document.body.appendChild(banner);
    document.body.classList.add("has-consent-banner");
  }

  // Se il banner è aperto e la persona cambia lingua, il testo la segue
  new MutationObserver(function () { if (banner) showBanner(true); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* ---------------- Eventi automatici ---------------- */
  function onReady(fn) {
    if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn);
  }

  onReady(function () {
    // Link "Preferenze cookie" visibili solo quando il tracciamento esiste davvero
    document.querySelectorAll("[data-cookie-prefs]").forEach(function (el) {
      if (!enabled) { el.hidden = true; return; }
      el.hidden = false;
      el.addEventListener("click", function (e) { e.preventDefault(); showBanner(true); });
    });

    if (enabled && getConsent() === "granted") loadPixel();
    else showBanner(false);

    var view = document.body.getAttribute("data-track-view");
    if (view === "academy") {
      track("ViewContent", { content_name: "Keyo Academy 2027", content_category: "academy" });
    }

    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (/wa\.me\/|api\.whatsapp\.com/.test(href)) {
        track("Contact", {
          content_name: view === "academy" ? "Keyo Academy 2027" : "Keyo Tattoo Studio",
          content_category: view === "academy" ? "academy" : "studio",
          contact_method: "whatsapp",
          placement: a.getAttribute("data-track-contact") || "link"
        });
      } else if (a.hasAttribute("data-track-cta")) {
        track("AcademyCTAClick", { placement: a.getAttribute("data-track-cta") });
      }
    }, true);
  });
})();

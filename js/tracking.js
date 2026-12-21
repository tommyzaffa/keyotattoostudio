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
   Debug: aggiungere ?debug_tracking=1 all'indirizzo e aprire la console.
   ========================================================================= */
(function () {
  "use strict";

  var META_PIXEL_ID = "1416375547114215"; // ← es. "123456789012345". Vuoto = tracciamento spento.

  var CONSENT_KEY = "keyo-consent-v1";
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
    try { var v = localStorage.getItem(CONSENT_KEY); return v ? JSON.parse(v).value : null; } catch (e) { return null; }
  }
  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ value: value, date: new Date().toISOString() })); } catch (e) {}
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
     Salvata per la sessione nel browser (non è un cookie, non va a Meta):
     serve solo a riportare l'origine dentro la richiesta del modulo. */
  var ATTR_KEY = "keyo-attribution-v1";
  var ATTR_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
  function captureAttribution() {
    var stored = null;
    try { stored = JSON.parse(sessionStorage.getItem(ATTR_KEY) || "null"); } catch (e) {}
    var qs = new URLSearchParams(location.search);
    var fromUrl = {};
    var hasNew = false;
    ATTR_FIELDS.forEach(function (k) { var v = qs.get(k); if (v) { fromUrl[k] = v.slice(0, 200); hasNew = true; } });
    if (!stored || hasNew) {
      stored = fromUrl;
      stored.landing_page = location.pathname + location.search;
      stored.referrer = document.referrer ? document.referrer.slice(0, 300) : "";
      stored.first_seen = new Date().toISOString();
      try { sessionStorage.setItem(ATTR_KEY, JSON.stringify(stored)); } catch (e) {}
    }
    return stored;
  }
  var attribution = captureAttribution();
  window.keyoAttribution = function () { return attribution || {}; };

  window.keyoTrack = track;
  window.keyoNewEventId = newEventId;
  window.keyoTracking = {
    enabled: enabled,
    consent: getConsent,
    openPreferences: function () { showBanner(true); }
  };

  /* ---------------- Banner consenso ---------------- */
  var TXT = {
    it: { text: "Solo con il tuo consenso usiamo i cookie di Meta per capire quante persone ci contattano dopo aver visto le nostre inserzioni su Facebook e Instagram.", accept: "Accetta", reject: "Rifiuta", more: "Privacy Policy" },
    en: { text: "Only with your consent, we use Meta cookies to understand how many people contact us after seeing our ads on Facebook and Instagram.", accept: "Accept", reject: "Decline", more: "Privacy Policy" },
    de: { text: "Nur mit deiner Einwilligung verwenden wir Cookies von Meta, um zu verstehen, wie viele Personen uns nach unseren Anzeigen auf Facebook und Instagram kontaktieren.", accept: "Akzeptieren", reject: "Ablehnen", more: "Datenschutz" },
    fr: { text: "Uniquement avec ton accord, nous utilisons les cookies de Meta pour savoir combien de personnes nous contactent après avoir vu nos publicités sur Facebook et Instagram.", accept: "Accepter", reject: "Refuser", more: "Confidentialité" }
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
      '<p class="consent-text"></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="ac-btn consent-reject"></button>' +
      '<button type="button" class="ac-btn consent-accept"></button>' +
      '</div>' +
      '<a class="consent-more" href="/privacy.html"></a>';
    banner.querySelector(".consent-text").textContent = t.text;
    banner.querySelector(".consent-accept").textContent = t.accept;
    banner.querySelector(".consent-reject").textContent = t.reject;
    banner.querySelector(".consent-more").textContent = t.more;
    banner.querySelector(".consent-accept").addEventListener("click", function () {
      setConsent("granted"); banner.remove(); banner = null; document.body.classList.remove("has-consent-banner"); loadPixel();
    });
    banner.querySelector(".consent-reject").addEventListener("click", function () {
      var wasGranted = getConsent() === "granted";
      setConsent("denied"); queue.length = 0; banner.remove(); banner = null; document.body.classList.remove("has-consent-banner");
      if (wasGranted) location.reload(); // scarica il Pixel già caricato
    });
    document.body.appendChild(banner);
    document.body.classList.add("has-consent-banner");
  }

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

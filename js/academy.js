/* =========================================================================
   Keyo Academy — modulo richiesta colloquio, WhatsApp precompilato,
   barra CTA mobile. Richiede js/tracking.js (caricato prima di questo file).
   ========================================================================= */
(function () {
  "use strict";

  var WA_NUMBER = "41792490858"; // +41 79 249 08 58 — numero mostrato sulla pagina
  var WA_PHONE_LABEL = "+41 79 249 08 58";

  var MSG = {
    it: {
      wa: "Ciao, ho visto la Keyo Academy e vorrei informazioni sul percorso di 8 mesi e sul colloquio conoscitivo.",
      sending: "Invio in corso…",
      sent: "Richiesta inviata ✓",
      ok: "<strong>Richiesta ricevuta, grazie!</strong> Ti ricontattiamo al più presto per fissare il colloquio conoscitivo. Se preferisci, scrivici subito su <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-success\">WhatsApp</a>.",
      again: "Invia un'altra richiesta",
      err: "<strong>Invio non riuscito.</strong> Riprova tra qualche istante oppure scrivici su <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-error\">WhatsApp</a> o chiamaci al {phone}.",
      errFields: "Controlla i campi evidenziati.",
      name: "Inserisci nome e cognome.",
      email: "Inserisci un indirizzo email valido.",
      phone: "Inserisci un numero di telefono valido, ad es. +41 79 123 45 67.",
      privacy: "Per inviare la richiesta devi accettare la Privacy Policy.",
      exp: "Seleziona il tuo livello di esperienza."
    },
    en: {
      wa: "Hi, I saw the Keyo Academy and I'd like information about the 8-month program and the introductory interview.",
      sending: "Sending…",
      sent: "Request sent ✓",
      ok: "<strong>Request received, thank you!</strong> We'll get back to you as soon as possible to set up the introductory interview. If you prefer, message us now on <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-success\">WhatsApp</a>.",
      again: "Send another request",
      err: "<strong>Sending failed.</strong> Please try again in a moment or message us on <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-error\">WhatsApp</a> or call {phone}.",
      errFields: "Please check the highlighted fields.",
      name: "Please enter your full name.",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid phone number, e.g. +41 79 123 45 67.",
      privacy: "To send the request you need to accept the Privacy Policy.",
      exp: "Please select your experience level."
    },
    de: {
      wa: "Hallo, ich habe die Keyo Academy gesehen und hätte gerne Infos zum 8-monatigen Kurs und zum Kennenlerngespräch.",
      sending: "Wird gesendet…",
      sent: "Anfrage gesendet ✓",
      ok: "<strong>Anfrage erhalten, danke!</strong> Wir melden uns so bald wie möglich, um das Kennenlerngespräch zu vereinbaren. Wenn du möchtest, schreib uns gleich auf <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-success\">WhatsApp</a>.",
      again: "Weitere Anfrage senden",
      err: "<strong>Senden fehlgeschlagen.</strong> Versuch es gleich nochmal oder schreib uns auf <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-error\">WhatsApp</a> bzw. ruf an: {phone}.",
      errFields: "Bitte prüfe die markierten Felder.",
      name: "Bitte gib deinen Vor- und Nachnamen ein.",
      email: "Bitte gib eine gültige E-Mail-Adresse ein.",
      phone: "Bitte gib eine gültige Telefonnummer ein, z. B. +41 79 123 45 67.",
      privacy: "Um die Anfrage zu senden, musst du die Datenschutzerklärung akzeptieren.",
      exp: "Bitte wähle dein Erfahrungsniveau."
    },
    fr: {
      wa: "Bonjour, j'ai vu la Keyo Academy et j'aimerais des informations sur le parcours de 8 mois et l'entretien de présentation.",
      sending: "Envoi en cours…",
      sent: "Demande envoyée ✓",
      ok: "<strong>Demande reçue, merci !</strong> Nous te recontactons au plus vite pour fixer l'entretien de présentation. Si tu préfères, écris-nous tout de suite sur <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-success\">WhatsApp</a>.",
      again: "Envoyer une autre demande",
      err: "<strong>L'envoi a échoué.</strong> Réessaie dans un instant ou écris-nous sur <a href=\"{wa}\" target=\"_blank\" rel=\"noopener\" data-track-contact=\"form-error\">WhatsApp</a> ou appelle le {phone}.",
      errFields: "Vérifie les champs signalés.",
      name: "Indique ton prénom et ton nom.",
      email: "Indique une adresse email valide.",
      phone: "Indique un numéro de téléphone valide, ex. +41 79 123 45 67.",
      privacy: "Pour envoyer la demande, tu dois accepter la politique de confidentialité.",
      exp: "Choisis ton niveau d'expérience."
    }
  };

  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "it").slice(0, 2);
    return MSG[l] ? l : "it";
  }
  function t(key) { return MSG[lang()][key] || MSG.it[key]; }
  function waUrl() { return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t("wa")); }
  function fill(str) { return str.replace(/\{wa\}/g, waUrl()).replace(/\{phone\}/g, WA_PHONE_LABEL); }

  /* ---------------- WhatsApp precompilato (segue la lingua scelta) ---------------- */
  function updateWaLinks() {
    document.querySelectorAll("[data-wa]").forEach(function (a) { a.setAttribute("href", waUrl()); });
  }
  updateWaLinks();
  new MutationObserver(updateWaLinks).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* ---------------- Modulo ---------------- */
  var form = document.getElementById("academyForm");
  if (form) initForm(form);

  function deviceInfo() {
    var ua = navigator.userAgent || "";
    var type = /iPad|Tablet|(Android(?!.*Mobile))/i.test(ua) ? "tablet" : (/Mobi|iPhone|Android/i.test(ua) ? "mobile" : "desktop");
    var os = /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /Android/i.test(ua) ? "Android" : /Windows/i.test(ua) ? "Windows" : /Mac OS X/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : "altro";
    return type + " · " + os + " · " + window.screen.width + "×" + window.screen.height;
  }

  function digitsOk(phone) {
    var p = phone.replace(/[\s().\-\/]/g, "");
    if (/^00/.test(p)) p = "+" + p.slice(2);
    return /^\+?\d{7,15}$/.test(p);
  }

  function setFieldError(field, message) {
    var wrap = field.closest(".field") || field.parentElement;
    var box = wrap.querySelector(".field-error");
    if (!box) { box = document.createElement("p"); box.className = "field-error"; box.id = field.id + "-err"; wrap.appendChild(box); }
    if (message) {
      box.textContent = message;
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", box.id);
      wrap.classList.add("has-error");
    } else {
      box.textContent = "";
      field.removeAttribute("aria-invalid");
      wrap.classList.remove("has-error");
    }
  }

  function validate(f) {
    var bad = [];
    var name = f.elements.nome, email = f.elements.email, phone = f.elements.telefono, exp = f.elements.esperienza, privacy = f.elements.privacy;
    var checks = [
      [name, name.value.trim().length >= 2, "name"],
      [email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()), "email"],
      [phone, digitsOk(phone.value.trim()), "phone"],
      [exp, !!exp.value, "exp"],
      [privacy, privacy.checked, "privacy"]
    ];
    checks.forEach(function (c) {
      setFieldError(c[0], c[1] ? "" : t(c[2]));
      if (!c[1]) bad.push(c[0]);
    });
    return bad;
  }

  function fillHidden(f, eventId) {
    var attr = (window.keyoAttribution && window.keyoAttribution()) || {};
    var now = new Date();
    var set = function (n, v) { if (f.elements[n]) f.elements[n].value = v == null ? "" : String(v); };
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach(function (k) { set(k, attr[k] || ""); });
    set("pagina_di_atterraggio", attr.landing_page || "");
    set("referrer", attr.referrer || document.referrer || "");
    set("pagina_modulo", location.href.split("#")[0]);
    set("dispositivo", deviceInfo());
    set("lingua", lang() + " (browser: " + (navigator.language || "?") + ")");
    set("inviato_il", now.toLocaleString("it-CH", { timeZone: "Europe/Zurich" }) + " (" + now.toISOString() + ")");
    set("event_id", eventId);
  }

  function initForm(f) {
    var btn = f.querySelector('[type="submit"]');
    var status = document.getElementById("academyFormStatus");
    var btnLabelKey = btn ? btn.getAttribute("data-i18n") : null;
    var btnLabelHtml = "";
    var busy = false;

    // Rimuove l'errore mentre la persona corregge
    f.addEventListener("input", function (e) {
      if (e.target.closest(".has-error")) setFieldError(e.target, "");
    });
    f.addEventListener("change", function (e) {
      if ((e.target.name === "privacy" && e.target.checked) || (e.target.name === "esperienza" && e.target.value)) setFieldError(e.target, "");
    });

    function showStatus(kind, html) {
      status.className = "form-status show " + kind;
      status.innerHTML = html;
    }
    function setBusy(on) {
      busy = on;
      if (!btn) return;
      btn.disabled = on;
      btn.setAttribute("aria-busy", on ? "true" : "false");
      if (on) { btnLabelHtml = btn.innerHTML; btn.removeAttribute("data-i18n"); btn.textContent = t("sending"); }
      else { if (btnLabelKey) btn.setAttribute("data-i18n", btnLabelKey); if (btnLabelHtml) btn.innerHTML = btnLabelHtml; }
    }

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return; // niente doppio invio
      status.className = "form-status";
      status.innerHTML = "";

      var bad = validate(f);
      if (bad.length) {
        showStatus("err", t("errFields"));
        bad[0].focus();
        return;
      }

      var eventId = window.keyoNewEventId ? window.keyoNewEventId("lead") : String(Date.now());
      fillHidden(f, eventId);
      setBusy(true);

      var ctrl = "AbortController" in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);

      fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" }, signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) {
          clearTimeout(timer);
          if (!res.ok) throw new Error("HTTP " + res.status);
          // Lead parte SOLO qui: il servizio del modulo ha accettato la richiesta.
          if (window.keyoTrack) window.keyoTrack("Lead", { content_name: "Keyo Academy 2027", content_category: "academy" }, { eventID: eventId });
          f.classList.add("is-sent");
          if (btn) { btn.disabled = true; btn.removeAttribute("data-i18n"); btn.textContent = t("sent"); }
          busy = true;
          showStatus("ok", fill(t("ok")) + ' <button type="button" class="form-again">' + t("again") + "</button>");
          status.querySelector(".form-again").addEventListener("click", function () {
            f.reset(); f.classList.remove("is-sent"); setBusy(false);
            status.className = "form-status"; status.innerHTML = "";
            f.elements.nome.focus();
          });
          status.focus && status.focus();
        })
        .catch(function () {
          clearTimeout(timer);
          setBusy(false);
          showStatus("err", fill(t("err")));
        });
    });
  }

  /* ---------------- Barra CTA fissa su mobile ---------------- */
  var bar = document.getElementById("acStickyCta");
  var heroBtns = document.querySelector(".ac-hero .ac-btns");
  var enroll = document.getElementById("iscrizione");
  if (bar && "IntersectionObserver" in window) {
    var heroVisible = true, enrollVisible = false, typing = false;
    var update = function () {
      var show = !heroVisible && !enrollVisible && !typing;
      bar.classList.toggle("is-visible", show);
      bar.setAttribute("aria-hidden", show ? "false" : "true");
      bar.querySelectorAll("a").forEach(function (a) { a.tabIndex = show ? 0 : -1; });
    };
    if (heroBtns) new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; update(); }).observe(heroBtns);
    if (enroll) new IntersectionObserver(function (en) { enrollVisible = en[0].isIntersecting; update(); }, { rootMargin: "0px 0px -10% 0px" }).observe(enroll);
    document.addEventListener("focusin", function (e) { if (e.target.matches("input, select, textarea")) { typing = true; update(); } });
    document.addEventListener("focusout", function () { typing = false; setTimeout(update, 50); });
    update();
  }
})();

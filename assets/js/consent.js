/*
  Gestione consenso cookie conforme alle Linee guida del Garante Privacy (10 giugno 2021).

  - Nessuno script non tecnico parte prima del consenso: vanno inseriti come
    <script type="text/plain" data-consent="statistiche|marketing">.
  - La X chiude il banner e vale come rifiuto.
  - "Rifiuta" e "Accetta" hanno lo stesso peso visivo.
  - La scelta resta valida 6 mesi, poi il banner viene riproposto.
  - Il banner compare solo se nella pagina c'è almeno uno script soggetto a consenso.
    Se il sito usa solo strumenti tecnici il banner non serve (e non va mostrato).
*/
(function () {
  "use strict";

  var KEY = "ns_cookie_consent";
  var VERSION = 1;                       // incrementare se cambiano le finalità
  var MAX_AGE = 1000 * 60 * 60 * 24 * 182; // 6 mesi

  var CATEGORIES = [
    { id: "statistiche", label: "Statistiche", desc: "Ci aiutano a capire quante persone visitano il sito e quali pagine leggono." },
    { id: "marketing", label: "Marketing", desc: "Servono a mostrarti nostre pubblicità su altri siti e social, in base a come usi questo sito." }
  ];

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (c.v !== VERSION || Date.now() - c.ts > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  }

  function save(choices) {
    var c = { v: VERSION, ts: Date.now(), choices: choices };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  function gatedScripts() {
    return document.querySelectorAll('script[type="text/plain"][data-consent]');
  }

  function usedCategories() {
    var used = {};
    gatedScripts().forEach(function (s) { used[s.getAttribute("data-consent")] = true; });
    return CATEGORIES.filter(function (c) { return used[c.id]; });
  }

  function activate(choices) {
    gatedScripts().forEach(function (old) {
      if (!choices[old.getAttribute("data-consent")]) return;
      var s = document.createElement("script");
      for (var i = 0; i < old.attributes.length; i++) {
        var a = old.attributes[i];
        if (a.name !== "type" && a.name !== "data-consent") s.setAttribute(a.name, a.value);
      }
      s.text = old.text;
      old.replaceWith(s);
    });
  }

  var box = null;

  function close() {
    if (box) { box.remove(); box = null; }
    document.body.classList.remove("has-cookie-banner");
  }

  function decide(choices) {
    var hadConsent = read();
    save(choices);
    close();
    // Se l'utente revoca un consenso già dato, ricarichiamo per fermare gli script attivi.
    if (hadConsent && Object.keys(hadConsent.choices).some(function (k) {
      return hadConsent.choices[k] && !choices[k];
    })) {
      location.reload();
      return;
    }
    activate(choices);
  }

  function all(value) {
    var o = {};
    CATEGORIES.forEach(function (c) { o[c.id] = value; });
    return o;
  }

  function el(html) {
    var d = document.createElement("div");
    d.innerHTML = html.trim();
    return d.firstChild;
  }

  function open(showPrefs) {
    close();
    var cats = usedCategories();
    var current = read();
    var policy = document.body.getAttribute("data-cookie-policy") || "cookie.html";

    if (!cats.length) {
      box = el(
        '<div class="cc" role="dialog" aria-labelledby="cc-title">' +
          '<div class="cc-box">' +
            '<button type="button" class="cc-close" aria-label="Chiudi">&times;</button>' +
            '<h2 id="cc-title">Preferenze cookie</h2>' +
            '<p>Questo sito usa solo strumenti tecnici, necessari a farlo funzionare. ' +
            'Non usiamo cookie di statistica o di profilazione, quindi non c’è nulla da accettare o rifiutare. ' +
            '<a href="' + policy + '">Leggi la cookie policy</a>.</p>' +
            '<div class="cc-actions"><button type="button" class="btn cc-btn" data-cc="ok">Ho capito</button></div>' +
          '</div>' +
        '</div>'
      );
      box.querySelector(".cc-close").onclick = close;
      box.querySelector('[data-cc="ok"]').onclick = close;
      document.body.appendChild(box);
      document.body.classList.add("has-cookie-banner");
      box.querySelector('[data-cc="ok"]').focus();
      return;
    }

    var rows = cats.map(function (c) {
      var on = current && current.choices[c.id] ? " checked" : "";
      return '<div class="cc-row"><label for="cc-' + c.id + '"><strong>' + c.label + '</strong><small>' + c.desc + '</small></label>' +
        '<span class="cc-switch"><input type="checkbox" id="cc-' + c.id + '" data-cat="' + c.id + '"' + on + '><span></span></span></div>';
    }).join("");

    box = el(
      '<div class="cc" role="dialog" aria-labelledby="cc-title" aria-describedby="cc-desc">' +
        '<div class="cc-box">' +
          '<button type="button" class="cc-close" aria-label="Chiudi e rifiuta i cookie non necessari">&times;</button>' +
          '<h2 id="cc-title">Cookie</h2>' +
          '<p id="cc-desc">Usiamo cookie tecnici per far funzionare il sito. Con il tuo permesso usiamo anche cookie ' +
          (cats.length > 1 ? 'di statistica e di marketing' : (cats[0].id === "marketing" ? 'di marketing' : 'di statistica')) +
          '. Puoi accettarli, rifiutarli o scegliere quali attivare, e cambiare idea quando vuoi dal link “Preferenze cookie” in fondo alla pagina. ' +
          '<a href="' + policy + '">Cookie policy</a>.</p>' +
          '<div class="cc-prefs"' + (showPrefs ? "" : " hidden") + '>' +
            '<div class="cc-row"><span><strong>Tecnici</strong><small>Necessari al funzionamento del sito. Sempre attivi.</small></span>' +
            '<span class="cc-switch"><input type="checkbox" checked disabled aria-label="Cookie tecnici, sempre attivi"><span></span></span></div>' +
            rows +
          '</div>' +
          '<div class="cc-actions">' +
            '<button type="button" class="btn cc-btn" data-cc="reject">Rifiuta</button>' +
            '<button type="button" class="btn cc-btn-outline" data-cc="custom">' + (showPrefs ? "Salva le scelte" : "Personalizza") + '</button>' +
            '<button type="button" class="btn cc-btn" data-cc="accept">Accetta</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    var prefs = box.querySelector(".cc-prefs");
    box.querySelector(".cc-close").onclick = function () { decide(all(false)); };
    box.querySelector('[data-cc="reject"]').onclick = function () { decide(all(false)); };
    box.querySelector('[data-cc="accept"]').onclick = function () { decide(all(true)); };
    box.querySelector('[data-cc="custom"]').onclick = function (e) {
      if (prefs.hidden) {
        prefs.hidden = false;
        e.currentTarget.textContent = "Salva le scelte";
        return;
      }
      var c = all(false);
      prefs.querySelectorAll("input[data-cat]").forEach(function (i) { c[i.getAttribute("data-cat")] = i.checked; });
      decide(c);
    };

    document.body.appendChild(box);
    document.body.classList.add("has-cookie-banner");
  }

  document.querySelectorAll(".js-cookie-prefs").forEach(function (b) {
    b.addEventListener("click", function () { open(true); });
  });

  var stored = read();
  if (stored) {
    activate(stored.choices);
  } else if (usedCategories().length) {
    open(false);
  }
})();

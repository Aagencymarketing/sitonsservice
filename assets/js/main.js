(function () {
  "use strict";

  var NUMBER = "393339069053";
  var GREETING = "Ciao, vi scrivo dal sito di NS Service.";

  // Una soluzione per ogni problema del selettore nell'hero.
  var SOLUTIONS = {
    spia: {
      title: "Fai una foto al cruscotto e mandacela.",
      intro: "Il colore della spia dice quanto è urgente. Rossa, come olio, freni o temperatura: fermati appena puoi e non ripartire. Gialla o arancione: puoi guidare, ma falla controllare presto.",
      list: ["Diagnosi per trovare la causa vera, non solo per spegnere la spia", "Ti spieghiamo cosa abbiamo trovato, con la scheda lavori in mano"],
      cta: "Manda la foto della spia",
      msg: "Ciao, vi scrivo dal sito. Mi si è accesa una spia sul cruscotto, vi mando una foto. Il modello è: "
    },
    rumore: {
      title: "Registra il rumore e mandacelo.",
      intro: "Un fischio, un colpo sulle buche, uno sfregamento quando freni: ogni rumore dice qualcosa. Un video di dieci secondi fatto col telefono ci aiuta già a capire da dove arriva.",
      list: ["La mettiamo sul ponte e troviamo da dove viene", "Ti spieghiamo cosa abbiamo trovato, con la scheda lavori in mano"],
      cta: "Manda il video su WhatsApp",
      msg: "Ciao, vi scrivo dal sito. La mia macchina fa un rumore strano, vi mando un video. Il modello è: "
    },
    revisione: {
      title: "Prenota la revisione: la facciamo qui.",
      intro: "Siamo centro revisioni autorizzato dalla Motorizzazione, per auto e moto fino a 35 quintali. Il giorno della revisione porta la carta di circolazione.",
      list: ["La macchina va sul ponte e la guardiamo tutta", "Se c'è qualcosa da sistemare lo sai subito, senza girare tra officine"],
      cta: "Prenota la revisione",
      msg: "Ciao, vorrei prenotare una revisione. Il modello è: "
    },
    tagliando: {
      title: "Mandaci modello, anno e chilometri.",
      intro: "Olio e filtri li scegliamo per il tuo motore, come dice il libretto. Non un olio unico per tutte le macchine, e non in mezz'ora: l'olio deve scolare bene.",
      list: ["Tagliando completo con la macchina sul ponte", "Controllo da sotto e scheda lavori consegnata a te"],
      cta: "Chiedi il prezzo del tagliando",
      msg: "Ciao, vorrei fare il tagliando. Modello, anno e chilometri: "
    },
    gomme: {
      title: "Mandaci la misura delle gomme.",
      intro: "La trovi scritta sul fianco della gomma, per esempio 195/65 R15. Con quella ti diciamo cosa abbiamo e a quanto.",
      list: ["Cambio gomme, smontaggio ed equilibratura", "Convergenza, così le gomme nuove non si consumano storte"],
      cta: "Manda la misura su WhatsApp",
      msg: "Ciao, devo cambiare le gomme. La misura è: "
    },
    perde: {
      title: "Non rimandare: falla vedere.",
      intro: "Fumo bianco, nero o blu e macchie sotto la macchina dicono cose diverse. Una perdita piccola oggi può diventare un danno grosso domani: abbiamo visto un motore fondere per un litro d'olio che mancava.",
      list: ["La mettiamo sul ponte e troviamo la perdita", "Ti spieghiamo cosa abbiamo trovato, con la scheda lavori in mano"],
      cta: "Manda una foto su WhatsApp",
      msg: "Ciao, vi scrivo dal sito. La mia macchina fuma o perde qualcosa, vi mando una foto. Il modello è: "
    },
    partire: {
      title: "Spesso è la batteria. Ma va controllata.",
      intro: "Quando la mattina fa fatica a partire, le cause più comuni sono la batteria, il motorino di avviamento o, sui diesel, le candelette. Meglio controllarla prima che ti lasci a piedi.",
      list: ["Controllo della batteria e dell'impianto elettrico", "Diagnosi elettrauto per trovare la causa"],
      cta: "Scrivici su WhatsApp",
      msg: "Ciao, vi scrivo dal sito. La mia macchina fa fatica a partire la mattina. Il modello è: "
    },
    gpl: {
      title: "Impianti, collaudi e bombole: tutto qui.",
      intro: "Dopo 10 anni le bombole del GPL vanno revisionate o sostituite: la data la trovi sulla carta di circolazione. Se è vicina, scrivici.",
      list: ["Revisione delle bombole GPL", "Impianti e collaudi GPL"],
      cta: "Scrivici per il GPL",
      msg: "Ciao, vi scrivo dal sito per l'impianto GPL. Il modello è: "
    }
  };

  function waHref(text) {
    return "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(text);
  }

  var form = document.getElementById("picker");
  var hidden = document.getElementById("wa-text");
  var hero = document.querySelector(".hero");
  var side = document.querySelector(".hero-side");
  var panel = document.getElementById("solution");
  var place = document.querySelector(".place");
  var waLinks = document.querySelectorAll(".js-wa");
  if (!form || !hidden || !panel) return;

  var radios = form.querySelectorAll('input[type="radio"]');
  radios.forEach(function (r) { r.removeAttribute("name"); r.name = "problema"; });
  var current = null;

  var elTitle = panel.querySelector(".solution-title");
  var elIntro = panel.querySelector(".solution-intro");
  var elList = panel.querySelector(".solution-list");
  var elCta = panel.querySelector(".solution-cta");
  var elCtaLabel = panel.querySelector(".solution-cta-label");

  // Su mobile la soluzione compare subito sotto i problemi, non in fondo all'hero.
  var mq = window.matchMedia("(max-width: 960px)");
  function placePanel() {
    if (mq.matches) {
      form.querySelector("fieldset").after(panel);
    } else if (panel.parentNode !== side) {
      side.appendChild(panel);
    }
  }
  placePanel();
  if (mq.addEventListener) mq.addEventListener("change", placePanel);

  function setLinks(text) {
    hidden.value = text;
    var href = waHref(text);
    waLinks.forEach(function (a) { a.href = href; });
  }

  function show(key) {
    var s = SOLUTIONS[key];
    if (!s) return;
    current = key;
    elTitle.textContent = s.title;
    elIntro.textContent = s.intro;
    elList.innerHTML = "";
    s.list.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      elList.appendChild(li);
    });
    elCta.href = waHref(s.msg);
    elCtaLabel.textContent = s.cta;
    setLinks(s.msg);

    panel.hidden = false;
    if (place) place.hidden = !mq.matches;
    hero.classList.add("has-solution");
    panel.classList.remove("is-in");
    void panel.offsetWidth;
    panel.classList.add("is-in");

    if (mq.matches) {
      var r = panel.getBoundingClientRect();
      if (r.top < 70 || r.top > window.innerHeight * .55) {
        window.scrollTo({ top: window.scrollY + r.top - 84, behavior: "smooth" });
      }
    }
  }

  function hide() {
    current = null;
    radios.forEach(function (r) { r.checked = false; });
    panel.hidden = true;
    if (place) place.hidden = false;
    hero.classList.remove("has-solution");
    setLinks(GREETING);
  }

  radios.forEach(function (r) {
    // Un secondo tocco sullo stesso problema lo deseleziona.
    r.addEventListener("click", function () {
      if (current === r.value) { hide(); } else { show(r.value); }
    });
  });
  panel.querySelector(".solution-close").addEventListener("click", function () {
    hide();
    var first = form.querySelector('input[type="radio"]');
    if (first) first.focus();
  });

  setLinks(GREETING);

  // Il pulsante WhatsApp flottante compare solo quando la call to action dell'hero non è più visibile.
  var floatBtn = document.querySelector(".wa-float");
  var heroCta = document.querySelector(".hero-cta");
  if (floatBtn && heroCta && "IntersectionObserver" in window) {
    floatBtn.classList.add("is-hidden");
    new IntersectionObserver(function (entries) {
      floatBtn.classList.toggle("is-hidden", entries[0].isIntersecting);
    }).observe(heroCta);
  }
})();

// Comparsa morbida degli elementi allo scroll. Disattivata con "riduci movimento".
(function () {
  "use strict";
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var items = document.querySelectorAll(".story, .service, .steps li, .fact, .faq details, .statement-title, .contact-photo, .section .h2");
  document.documentElement.classList.add("reveal-on");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el);
  });
})();

// Orari di oggi, calcolati sull'ora italiana. Non conosce le festività: per questo
// mostriamo solo l'orario del giorno e non "aperto adesso".
(function () {
  "use strict";
  var el = document.querySelector(".js-hours");
  var label = document.querySelector(".js-hours-label");
  if (!el || !window.Intl) return;

  var FULL = "8:30–12:30 e 14:30–18:30";
  var HOURS = [null, FULL, FULL, FULL, FULL, FULL, "8:30–12:30"]; // 0 = domenica


  var wd;
  try {
    wd = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Rome", weekday: "short" }).format(new Date());
  } catch (e) { return; }
  var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  if (day < 0) return;

  var rows = document.querySelectorAll(".hours tbody tr");
  var rowIndex = day === 0 ? 2 : (day === 6 ? 1 : 0);
  if (rows[rowIndex]) rows[rowIndex].classList.add("is-today");

  label.textContent = "Oggi";
  if (HOURS[day]) {
    el.textContent = "Aperti " + HOURS[day];
  } else {
    el.textContent = "Chiusi. Riapriamo lunedì alle 8:30";
  }
  el.title = "Lun–ven " + FULL + ", sabato 8:30–12:30, domenica chiuso";

})();

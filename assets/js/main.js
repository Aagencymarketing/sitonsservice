(function () {
  "use strict";

  var NUMBER = "393339069053";
  var GREETING = "Ciao, vi scrivo dal sito di NS Service.";

  var form = document.getElementById("picker");
  var hidden = document.getElementById("wa-text");
  var waLinks = document.querySelectorAll(".js-wa");
  if (!form || !hidden) return;

  var boxes = form.querySelectorAll('input[type="checkbox"]');
  // Con JS attivo inviamo solo il testo del messaggio, non i singoli checkbox.
  boxes.forEach(function (b) { b.removeAttribute("name"); });

  var preview = document.createElement("p");
  preview.className = "wa-preview";
  preview.hidden = true;
  preview.setAttribute("aria-live", "polite");
  form.querySelector(".hero-cta").after(preview);

  function joinList(items) {
    if (items.length < 2) return items.join("");
    return items.slice(0, -1).join(", ") + " e " + items[items.length - 1];
  }

  function buildMessage() {
    var picked = [];
    boxes.forEach(function (b) { if (b.checked) picked.push(b.value); });
    if (!picked.length) return { text: GREETING, picked: 0 };
    var text = "Ciao, vi scrivo dal sito. La mia macchina " + joinList(picked) +
      ". Il modello è: ";
    return { text: text, picked: picked.length };
  }

  function update() {
    var msg = buildMessage();
    hidden.value = msg.text;
    var href = "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(msg.text);
    waLinks.forEach(function (a) { a.href = href; });

    if (msg.picked) {
      preview.textContent = "Ti apriamo WhatsApp con questo messaggio: “" + msg.text +
        "…” Aggiungi il modello e invia.";
      preview.hidden = false;
    } else {
      preview.hidden = true;
    }
  }

  form.addEventListener("change", update);
  update();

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

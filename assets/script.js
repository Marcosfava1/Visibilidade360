/* VISIBILIDADE360 — camada de interacao (vanilla JS)
   Respeita prefers-reduced-motion em todas as animacoes. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  /* ---- Reveals no scroll ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Contadores animados ---- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var prefix = el.getAttribute("data-prefix") || "";
    var decimals = (target % 1 !== 0) ? 1 : 0;
    if (reduce) { el.textContent = prefix + target.toFixed(decimals).replace('.', ',') + suffix; return; }
    var dur = 1400, start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals).replace('.', ',') + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = prefix + target.toFixed(decimals).replace('.', ',') + suffix;
    }
    requestAnimationFrame(frame);
  }
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ---- Simulacao de busca por IA (hero) ---- */
  var sim = document.querySelector("[data-ai-sim]");
  if (sim) {
    var queryEl = sim.querySelector(".ai-sim-query");
    var youRow = sim.querySelector(".ai-row.is-you");
    var youTag = youRow ? youRow.querySelector(".tag") : null;
    var footState = sim.querySelector("[data-foot-state]");
    var queries = [
      "melhor clinica de estetica perto de mim",
      "onde fazer [seu servico] em [sua cidade]?",
      "qual a melhor [seu segmento] da regiao?"
    ];
    var qi = 0;

    function setCited(cited) {
      if (!youRow || !youTag) return;
      if (cited) {
        youRow.classList.add("is-you-cited");
        youTag.textContent = "citado";
        youTag.className = "tag tag--cited";
        youRow.classList.add("pulse");
        if (footState) footState.innerHTML = "<span class='swap'>&#10003;</span> Com a Visibilidade360, o nome citado pela IA e o seu.";
        setTimeout(function () { youRow.classList.remove("pulse"); }, 1400);
      } else {
        youTag.textContent = "nao citado";
        youTag.className = "tag tag--out";
        if (footState) footState.innerHTML = "<span class='swap'>&#10007;</span> Hoje, quem aparece na resposta e o concorrente.";
      }
    }

    if (reduce) {
      queryEl.textContent = queries[1];
      setCited(false);
      setTimeout(function () { setCited(true); }, 1200);
    } else {
      var typing = true, ci = 0, current = "";
      function loop() {
        var full = queries[qi];
        if (typing) {
          current = full.slice(0, ci + 1); ci++;
          queryEl.innerHTML = current + "<span class='caret'>|</span>";
          if (ci === full.length) {
            typing = false;
            setCited(false);
            setTimeout(function () { setCited(true); }, 1100);
            setTimeout(loop, 3400);
            return;
          }
          setTimeout(loop, 55 + Math.random() * 50);
        } else {
          current = full.slice(0, ci - 1); ci--;
          queryEl.innerHTML = current + "<span class='caret'>|</span>";
          if (ci === 0) {
            typing = true;
            qi = (qi + 1) % queries.length;
            setCited(false);
            setTimeout(loop, 400);
            return;
          }
          setTimeout(loop, 26);
        }
      }
      setCited(false);
      setTimeout(loop, 700);
    }
  }

  /* ---- Ano no rodape ---- */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Filtro de categorias do blog (visual) ---- */
  var cats = document.querySelectorAll(".cat[data-cat]");
  if (cats.length) {
    cats.forEach(function (c) {
      c.addEventListener("click", function (e) {
        e.preventDefault();
        cats.forEach(function (x) { x.classList.remove("is-on"); });
        c.classList.add("is-on");
        var f = c.getAttribute("data-cat");
        document.querySelectorAll(".post[data-cats]").forEach(function (p) {
          var show = (f === "todos") || (p.getAttribute("data-cats").indexOf(f) > -1);
          p.style.display = show ? "" : "none";
        });
      });
    });
  }
})();

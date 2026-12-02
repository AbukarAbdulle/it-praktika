// ---------- Kleine Helfer ----------

// Icons als SVG, damit keine Bibliothek nötig ist
const icons = {
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  koffer: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  medaille: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"/></svg>',
  kalender: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  uhr: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  buch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/></svg>',
  pfeil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

// Deko-Kugeln wie in der Farbvorlage.
// Jede Kugel: [links %, oben %, Grösse in % der Breite, Farbe]
const kugelLayouts = {
  hero: [
    [62, -18, 30, "petrol"], [80, 22, 22, "rose"], [55, 48, 18, "dunkel"],
    [88, 70, 14, "petrol"], [70, 78, 10, "rose"], [46, 8, 7, "rose"], [95, 2, 9, "dunkel"]
  ],
  kopf: [
    [78, -30, 26, "rose"], [90, 30, 16, "petrol"], [68, 50, 12, "dunkel"], [62, -10, 6, "petrol"]
  ],
  newsletter: [
    [-6, 40, 22, "petrol"], [10, -30, 14, "rose"], [85, 60, 18, "dunkel"], [92, -20, 10, "rose"]
  ],
  cta: [
    [80, -20, 26, "rose"], [92, 40, 14, "petrol"], [70, 60, 10, "dunkel"]
  ],
  cover: [
    [[55, 10, 55, "rose"], [10, 55, 30, "petrol"], [85, 70, 20, "dunkel"]],
    [[-10, -20, 50, "petrol"], [60, 40, 38, "rose"], [40, 75, 16, "dunkel"]],
    [[30, 20, 45, "dunkel"], [70, -15, 30, "rose"], [5, 60, 22, "rose"]],
    [[65, 30, 50, "petrol"], [15, 0, 28, "rose"], [35, 70, 18, "petrol"]],
    [[20, 25, 40, "rose"], [70, 50, 30, "dunkel"], [85, -10, 18, "petrol"]],
    [[-5, 40, 35, "dunkel"], [45, -25, 45, "petrol"], [80, 55, 25, "rose"]]
  ]
};

function kugelnHtml(layout) {
  let html = '<div class="kugel-buehne korn" aria-hidden="true">';
  for (const k of layout) {
    html += `<span class="kugel kugel-${k[3]}" style="left:${k[0]}%;top:${k[1]}%;width:${k[2]}%;aspect-ratio:1"></span>`;
  }
  return html + "</div>";
}

// Alle Elemente mit data-kugeln="hero" usw. bekommen die Deko
function renderKugeln() {
  document.querySelectorAll("[data-kugeln]").forEach(function (el) {
    el.insertAdjacentHTML("afterbegin", kugelnHtml(kugelLayouts[el.dataset.kugeln]));
  });
}

// Anfangsbuchstaben, falls kein Foto vorhanden ist
function initialen(name) {
  return name.split(" ").map(teil => teil[0]).join("");
}

function fotoHtml(p) {
  if (p.foto) {
    return `<img src="${p.foto}" alt="Foto von ${p.name}">`;
  }
  return `<div class="avatar" aria-hidden="true">${initialen(p.name)}</div>`;
}

function statusHtml(p, solid) {
  const text = p.status === "verfuegbar" ? "verfügbar" : "besetzt";
  const extra = solid ? " status-solid" : "";
  return `<span class="status status-${p.status}${extra}">${text}</span>`;
}

// "2026-10-18" -> "18. Oktober 2026"
function datumText(iso) {
  const monate = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const teile = iso.split("-");
  return Number(teile[2]) + ". " + monate[Number(teile[1]) - 1] + " " + teile[0];
}

// Artikel nach Datum, neueste zuerst
function artikelSortiert() {
  return artikel.slice().sort((a, b) => b.datum.localeCompare(a.datum));
}

// Jede Blog-Kategorie bekommt eine Farbe aus dem Schema
function coverFarbe(kategorie) {
  const farben = {
    "Cloud & KI": "petrol",
    "KI & Ausbildung": "schiefer",
    "Karriere": "pflaume",
    "Karriere & Ausbildung": "tief",
    "Für Unternehmen": "schiefer",
    "Unternehmen": "schiefer",
    "Ausbildung": "petrol",
    "Bewerbungstipps": "rose",
    "IT-Trends": "tief"
  };
  return farben[kategorie] || "schiefer";
}

function coverHtml(a, gross) {
  const index = artikel.indexOf(a);
  const layout = kugelLayouts.cover[index % kugelLayouts.cover.length];
  const klasse = gross ? " artikel-cover-gross" : "";
  return `<div class="artikel-cover cover-${coverFarbe(a.kategorie)}${klasse}">${kugelnHtml(layout)}</div>`;
}

// ---------- Header, Newsletter und Footer ----------
function renderLayout() {
  const aktiveSeite = document.body.dataset.page;
  const links = [
    { href: "praktikanten.html", text: "Praktikanten", page: "praktikanten" },
    { href: "ueber-uns.html", text: "Über uns", page: "ueber-uns" },
    { href: "schule.html", text: "Schule", page: "schule" },
    { href: "blog.html", text: "Blog", page: "blog" },
    { href: "faq.html", text: "FAQ", page: "faq" },
    { href: "module.html", text: "Module EFZ", page: "module" },
    { href: "#newsletter", text: "Newsletter", page: "newsletter" }
  ];

  let navHtml = "";
  for (const link of links) {
    const aktiv = link.page === aktiveSeite ? ' class="active" aria-current="page"' : "";
    navHtml += `<li><a href="${link.href}"${aktiv}>${link.text}</a></li>`;
  }
  const kontaktAktiv = aktiveSeite === "kontakt" ? ' aria-current="page"' : "";
  navHtml += `<li><a class="nav-kontakt" href="kontakt.html"${kontaktAktiv}>Kontakt</a></li>`;

  const logo = `
    <a class="logo" href="index.html">
      <span class="logo-punkt" aria-hidden="true"></span>
      <span class="logo-text">
        <span class="logo-name">IT-Praktika</span>
        <span class="logo-sub">Praktikanten der Benedict-Schule Luzern</span>
      </span>
    </a>`;

  document.getElementById("header").innerHTML = `
    <a class="skip-link" href="#main">Zum Inhalt springen</a>
    <header class="site-header">
      <div class="container header-inner">
        ${logo}
        <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menü</button>
        <nav class="nav" id="nav" aria-label="Hauptnavigation">
          <ul>${navHtml}</ul>
        </nav>
      </div>
    </header>`;

  // Newsletter steht auf jeder Seite direkt über dem Footer
  document.getElementById("footer").innerHTML = `
    <section class="newsletter" id="newsletter">
      <div class="container">
        <div class="newsletter-box" data-kugeln="newsletter">
          <div>
            <h2>Newsletter abonnieren</h2>
            <p>Erfahren Sie als Erste, wenn neue Praktikanten verfügbar sind. Dazu Praxistipps für Ausbildungsbetriebe, etwa einmal im Monat.</p>
          </div>
          <form id="newsletter-form" novalidate>
            <label for="newsletter-email">Ihre geschäftliche E-Mail</label>
            <div class="newsletter-zeile">
              <input type="email" id="newsletter-email" autocomplete="email" placeholder="name@firma.ch">
              <button type="submit" class="btn btn-rose">Anmelden</button>
            </div>
            <p class="error" id="newsletter-fehler" aria-live="polite"></p>
            <p class="success" id="newsletter-erfolg" role="status">Danke! Sie sind jetzt angemeldet.</p>
            <p class="newsletter-hinweis">Abmeldung jederzeit mit einem Klick möglich.</p>
          </form>
        </div>
      </div>
    </section>
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            ${logo}
            <p>Das Portal für Betriebe, die motivierte Informatik-Praktikanten EFZ der Benedict-Schule Luzern suchen.</p>
          </div>
          <div>
            <h3>Navigation</h3>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="praktikanten.html">Praktikanten</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="faq.html">FAQ</a></li>
              <li><a href="module.html">Module EFZ</a></li>
              <li><a href="kontakt.html">Kontakt</a></li>
            </ul>
          </div>
          <div>
            <h3>Kontakt</h3>
            <p>Benedict-Schule Luzern AG<br>Informatik-Praktikum<br>Inseliquai 12B, 6005 Luzern</p>
            <p><a href="mailto:info@it-praktika.ch">info@it-praktika.ch</a><br>
            <a href="tel:+41412270101">041 227 01 01</a></p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Benedict-Schule Luzern AG</span>
          <span>Ein Projekt der Informatik-Praktikanten</span>
        </div>
      </div>
    </footer>`;

  // Mobiles Menü auf- und zuklappen
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", function () {
    const offen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", offen);
  });
  // Menü schliessen, wenn ein Link angeklickt wurde (z.B. Newsletter)
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
    }
  });
}

// ---------- Praktikanten ----------
function praktikantKarte(p) {
  const tags = p.skills.map(s => `<li>${s}</li>`).join("");
  const besetzt = p.status === "besetzt" ? " ist-besetzt" : "";
  return `
    <a class="p-karte${besetzt}" href="profil.html?id=${p.id}">
      <div class="p-karte-bild">${fotoHtml(p)}${statusHtml(p, true)}</div>
      <div class="p-karte-text">
        <h3>${p.name}</h3>
        <p class="p-karte-meta">${p.fachrichtung} · ${p.semester}. Semester · ab ${p.start}</p>
        <ul class="tags" aria-label="Skills">${tags}</ul>
        <span class="p-karte-fuss">Profil ansehen →</span>
      </div>
    </a>`;
}

// Startseite: drei verfügbare Praktikanten
function renderVorschau() {
  const ziel = document.getElementById("vorschau");
  if (!ziel) return;

  const verfuegbar = praktikanten.filter(p => p.status === "verfuegbar");
  let html = "";
  for (const p of verfuegbar.slice(0, 3)) {
    html += praktikantKarte(p);
  }
  ziel.innerHTML = html;

  const anzahl = document.getElementById("anzahl-verfuegbar");
  if (anzahl) anzahl.textContent = verfuegbar.length;
}

// Übersicht mit zwei Filtern: Status und Skill
function renderPraktikanten() {
  const liste = document.getElementById("praktikanten-liste");
  if (!liste) return;

  const statusFilter = document.getElementById("status-filter");
  const skillFilter = document.getElementById("skill-filter");
  let gewaehlterStatus = "alle";
  let gewaehlterSkill = "Alle";

  // Alle Skills sammeln, ohne Doppelte
  const alleSkills = [];
  for (const p of praktikanten) {
    for (const skill of p.skills) {
      if (!alleSkills.includes(skill)) alleSkills.push(skill);
    }
  }
  alleSkills.sort();

  let optionen = '<option value="Alle">Alle Skills</option>';
  for (const skill of alleSkills) {
    optionen += `<option value="${skill}">${skill}</option>`;
  }
  skillFilter.innerHTML = optionen;

  function zeigeKarten() {
    let gefiltert = praktikanten;
    if (gewaehlterStatus !== "alle") {
      gefiltert = gefiltert.filter(p => p.status === gewaehlterStatus);
    }
    if (gewaehlterSkill !== "Alle") {
      gefiltert = gefiltert.filter(p => p.skills.includes(gewaehlterSkill));
    }

    let html = "";
    for (const p of gefiltert) {
      html += praktikantKarte(p);
    }
    if (gefiltert.length === 0) {
      html = '<p class="leer">Keine Praktikanten mit dieser Auswahl gefunden.</p>';
    }
    liste.innerHTML = html;
    document.getElementById("anzahl").textContent = gefiltert.length + " Praktikant(en) gefunden";
  }

  statusFilter.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") return;
    statusFilter.querySelectorAll("button").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    gewaehlterStatus = event.target.dataset.status;
    zeigeKarten();
  });

  skillFilter.addEventListener("change", function () {
    gewaehlterSkill = skillFilter.value;
    zeigeKarten();
  });

  zeigeKarten();
}

// Passende Artikel für ein Profil: je mehr gemeinsame Themen, desto weiter oben
function verwandteArtikel(p) {
  const stichworte = p.skills.concat(p.kompetenzen);
  const mitPunkten = artikelSortiert().map(function (a) {
    let punkte = 0;
    for (const thema of a.themen) {
      if (stichworte.includes(thema)) punkte++;
    }
    return { artikel: a, punkte: punkte };
  });
  mitPunkten.sort((x, y) => y.punkte - x.punkte);
  return mitPunkten.slice(0, 3).map(x => x.artikel);
}

// Profilseite: liest die id aus der Adresse, z.B. profil.html?id=lena-meier
function renderProfil() {
  const ziel = document.getElementById("profil");
  if (!ziel) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const p = praktikanten.find(person => person.id === id);

  if (!p) {
    ziel.innerHTML = '<p class="leer">Dieses Profil wurde nicht gefunden. <a href="praktikanten.html">Zurück zur Übersicht</a></p>';
    return;
  }

  document.title = p.name + " | IT-Praktika";
  const kompetenzen = p.kompetenzen.map(s => `<li>${s}</li>`).join("");
  const skills = p.skills.map(s => `<li>${s}</li>`).join("");
  const staerken = p.staerken.map(s => `<li>${s}</li>`).join("");

  // Projekte oder Hinweis, dass keine vorhanden sind
  let projekteHtml = '<p class="leer">Noch keine Projekte vorhanden</p>';
  if (p.projekte.length > 0) {
    projekteHtml = '<div class="grid grid-2">';
    for (const projekt of p.projekte) {
      const technik = projekt.technik.map(t => `<li>${t}</li>`).join("");
      projekteHtml += `
        <article class="karte projekt-karte">
          <div class="icon-rund icon-schiefer">${icons.koffer}</div>
          <h3>${projekt.titel}</h3>
          <p class="meta">${projekt.jahr}</p>
          <p>${projekt.text}</p>
          <ul class="tags" aria-label="Technologien">${technik}</ul>
        </article>`;
    }
    projekteHtml += "</div>";
  }

  // Erfolge & Auszeichnungen
  let erfolgeHtml = '<p class="leer">Noch keine Erfolge eingetragen</p>';
  if (p.erfolge.length > 0) {
    erfolgeHtml = '<div class="erfolge-liste">';
    for (const e of p.erfolge) {
      erfolgeHtml += `
        <article class="erfolg">
          <div class="icon-rund icon-rose">${icons.medaille}</div>
          <div class="erfolg-kopf">
            <h3>${e.titel}</h3>
            <span class="label">${e.typ}</span>
          </div>
          <p>${e.text}</p>
          <span class="erfolg-datum">${icons.kalender}${e.datum}</span>
        </article>`;
    }
    erfolgeHtml += "</div>";
  }

  // Verwandte Artikel
  let artikelHtml = "";
  for (const a of verwandteArtikel(p)) {
    artikelHtml += artikelKarte(a);
  }

  // Vorherige und nächste Person (am Ende wieder von vorne)
  const index = praktikanten.indexOf(p);
  const vorher = praktikanten[(index - 1 + praktikanten.length) % praktikanten.length];
  const nachher = praktikanten[(index + 1) % praktikanten.length];

  ziel.innerHTML = `
    <a class="zurueck" href="praktikanten.html">← Alle Praktikanten</a>

    <section class="profil-kopf" aria-label="Profil">
      <div class="profil-foto">${fotoHtml(p)}</div>
      <div>
        <div class="profil-titel">
          <h1>${p.name}</h1>
          ${statusHtml(p, false)}
          <span class="label">${p.semester}. Semester</span>
        </div>
        <p class="profil-fach">${p.fachrichtung}</p>
        <p>${p.text}</p>
        <p class="profil-unter">Erkennbare Kompetenzen</p>
        <ul class="tags" aria-label="Kompetenzen">${kompetenzen}</ul>
        <div class="kontakt-zeile">
          <a class="mail-link" href="mailto:${p.email}">${icons.mail}${p.email}</a>
          <a class="btn btn-primaer btn-klein" href="kontakt.html?praktikant=${p.id}">${icons.mail}Kontakt aufnehmen</a>
        </div>
      </div>
    </section>

    <div class="zwei-spalten profil-abschnitt">
      <div class="karte">
        <h3>Eckdaten</h3>
        <dl class="fakten">
          <div><dt>Wohnort</dt><dd>${p.ort}</dd></div>
          <div><dt>Praktikum ab</dt><dd>${p.start}</dd></div>
          <div><dt>Status</dt><dd>${p.status === "verfuegbar" ? "verfügbar" : "besetzt"}</dd></div>
        </dl>
        <p class="profil-unter">Skills</p>
        <ul class="tags" aria-label="Skills">${skills}</ul>
      </div>
      <div class="karte">
        <h3>Stärken</h3>
        <ul class="check-list">${staerken}</ul>
      </div>
    </div>

    <section class="profil-abschnitt">
      <div class="profil-abschnitt-titel">${icons.koffer}<h2>Projekte</h2></div>
      ${projekteHtml}
    </section>

    <section class="profil-abschnitt">
      <div class="profil-abschnitt-titel">${icons.medaille}<h2>Erfolge &amp; Auszeichnungen</h2></div>
      ${erfolgeHtml}
    </section>

    <section class="profil-abschnitt">
      <div class="zentriert">
        <h2>Verwandte Artikel</h2>
        <p class="lead">Mehr über die Technologien und Themen, mit denen ${p.name.split(" ")[0]} arbeitet.</p>
      </div>
      <div class="artikel-grid" style="margin-top:28px">${artikelHtml}</div>
      <p class="zentriert" style="margin-top:32px"><a class="btn btn-rahmen" href="blog.html">Alle Artikel ansehen</a></p>
    </section>

    <nav class="profil-nav" aria-label="Weitere Praktikanten">
      <a href="profil.html?id=${vorher.id}">← ${vorher.name}</a>
      <a href="profil.html?id=${nachher.id}">${nachher.name} →</a>
    </nav>`;
}

// ---------- Blog ----------
function artikelKarte(a) {
  return `
    <a class="artikel-karte" href="artikel.html?id=${a.id}">
      ${coverHtml(a, false)}
      <div class="artikel-text">
        <span><span class="label">${a.kategorie}</span></span>
        <h3>${a.titel}</h3>
        <p>${a.teaser}</p>
        <div class="artikel-meta">
          <span>${icons.kalender}${datumText(a.datum)}</span>
          <span>${icons.uhr}${a.lesezeit} Min.</span>
        </div>
      </div>
    </a>`;
}

// Startseite: die drei neuesten Artikel
function renderNeuesteArtikel() {
  const ziel = document.getElementById("neueste-artikel");
  if (!ziel) return;
  let html = "";
  for (const a of artikelSortiert().slice(0, 3)) {
    html += artikelKarte(a);
  }
  ziel.innerHTML = html;
}

function renderBlog() {
  const liste = document.getElementById("blog-liste");
  if (!liste) return;
  const filter = document.getElementById("blog-filter");

  // Kategorien sammeln, ohne Doppelte
  const kategorien = [];
  for (const a of artikel) {
    if (!kategorien.includes(a.kategorie)) kategorien.push(a.kategorie);
  }

  let buttons = '<button class="active" data-kategorie="Alle">Alle</button>';
  for (const k of kategorien) {
    buttons += `<button data-kategorie="${k}">${k}</button>`;
  }
  filter.innerHTML = buttons;

  function zeige(kategorie) {
    let gefiltert = artikelSortiert();
    if (kategorie !== "Alle") {
      gefiltert = gefiltert.filter(a => a.kategorie === kategorie);
    }
    let html = "";
    for (const a of gefiltert) {
      html += artikelKarte(a);
    }
    liste.innerHTML = html;
  }

  filter.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") return;
    filter.querySelectorAll("button").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    zeige(event.target.dataset.kategorie);
  });

  zeige("Alle");
}

// Einzelner Artikel, z.B. artikel.html?id=programmiersprachen-2026
function renderArtikel() {
  const ziel = document.getElementById("artikel");
  if (!ziel) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const a = artikel.find(x => x.id === id);
  if (!a) {
    ziel.innerHTML = '<p class="leer">Dieser Artikel wurde nicht gefunden. <a href="blog.html">Zum Blog</a></p>';
    return;
  }
  document.title = a.titel + " | IT-Praktika Blog";

  let inhalt = `<p class="lead">${a.teaser}</p>`;
  for (const teil of a.inhalt) {
    inhalt += `<h2>${teil.h}</h2><p>${teil.p}</p>`;
  }

  // Drei weitere Artikel, zuerst aus der gleichen Kategorie
  const weitere = artikelSortiert()
    .filter(x => x.id !== a.id)
    .sort((x, y) => (y.kategorie === a.kategorie) - (x.kategorie === a.kategorie))
    .slice(0, 3);
  let weitereHtml = "";
  for (const w of weitere) {
    weitereHtml += artikelKarte(w);
  }

  ziel.innerHTML = `
    <div class="artikel-seite">
      <a class="zurueck" href="blog.html">← Zum Blog</a>
      ${coverHtml(a, true)}
      <h1>${a.titel}</h1>
      <div class="artikel-meta">
        <span class="label">${a.kategorie}</span>
        <span>${icons.kalender}${datumText(a.datum)}</span>
        <span>${icons.uhr}${a.lesezeit} Min. Lesezeit</span>
      </div>
      <div class="artikel-inhalt">${inhalt}</div>
      <div class="cta-box" data-kugeln="cta">
        <h2>Passende Praktikanten gesucht?</h2>
        <p>Sehen Sie sich die Profile an und nehmen Sie direkt Kontakt auf.</p>
        <a class="btn btn-rose" href="praktikanten.html">Praktikanten ansehen</a>
      </div>
    </div>
    <section class="profil-abschnitt">
      <h2 class="zentriert">Weitere Artikel</h2>
      <div class="artikel-grid" style="margin-top:24px">${weitereHtml}</div>
    </section>`;
}

// ---------- FAQ ----------
function faqHtml(eintrag) {
  return `
    <details class="faq-eintrag">
      <summary><span class="faq-kat">${eintrag.kategorie}</span><br>${eintrag.frage}</summary>
      <div class="faq-antwort"><p>${eintrag.antwort}</p></div>
    </details>`;
}

function renderFaq() {
  const liste = document.getElementById("faq-liste");
  if (!liste) return;
  const filter = document.getElementById("faq-filter");

  let buttons = '<button class="active" data-kategorie="Alle">Alle Fragen</button>';
  for (const k of faqKategorien) {
    buttons += `<button data-kategorie="${k}">${k}</button>`;
  }
  filter.innerHTML = buttons;

  function zeige(kategorie) {
    let gefiltert = faq;
    if (kategorie !== "Alle") {
      gefiltert = faq.filter(f => f.kategorie === kategorie);
    }
    liste.innerHTML = gefiltert.map(faqHtml).join("");
  }

  filter.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") return;
    filter.querySelectorAll("button").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    zeige(event.target.dataset.kategorie);
  });

  zeige("Alle");
}

// Startseite: drei häufige Fragen
function renderFaqVorschau() {
  const ziel = document.getElementById("faq-vorschau");
  if (!ziel) return;
  ziel.innerHTML = [faq[0], faq[2], faq[14]].map(faqHtml).join("");
}

// ---------- Module EFZ ----------
function renderModule() {
  const ziel = document.getElementById("modul-liste");
  if (!ziel) return;

  const jahrFilter = document.getElementById("jahr-filter");
  const typFilter = document.getElementById("typ-filter");
  const bereichFilter = document.getElementById("bereich-filter");

  // Bereiche sammeln
  const bereiche = [];
  for (const m of efzModule) {
    if (!bereiche.includes(m.bereich)) bereiche.push(m.bereich);
  }
  bereiche.sort();
  let optionen = '<option value="Alle">Alle Bereiche</option>';
  for (const b of bereiche) {
    optionen += `<option value="${b}">${b}</option>`;
  }
  bereichFilter.innerHTML = optionen;

  function zeige() {
    const jahr = jahrFilter.value;
    const typ = typFilter.value;
    const bereich = bereichFilter.value;
    let html = "";
    let gesamt = 0;

    for (let j = 1; j <= 4; j++) {
      if (jahr !== "Alle" && Number(jahr) !== j) continue;

      let liste = efzModule.filter(m => m.jahr === j);
      if (typ !== "Alle") liste = liste.filter(m => m.typ === typ);
      if (bereich !== "Alle") liste = liste.filter(m => m.bereich === bereich);
      if (liste.length === 0) continue;
      gesamt += liste.length;

      const pflicht = liste.filter(m => m.typ === "Pflicht").length;
      let karten = "";
      for (const m of liste) {
        const typKlasse = m.typ === "Pflicht" ? "typ-pflicht" : "typ-wahl";
        karten += `
          <article class="modul">
            <div class="modul-nr"><small>M</small>${m.nr}</div>
            <h3>${m.titel}</h3>
            <p>${m.text}</p>
            <div class="modul-tags"><span class="${typKlasse}">${m.typ}</span><span>${m.bereich}</span></div>
          </article>`;
      }

      html += `
        <section class="jahr-block">
          <div class="jahr-kopf">
            <span class="jahr-zahl">${j}</span>
            <div>
              <h2>${j}. Lehrjahr</h2>
              <p>${liste.length} Module · ${pflicht} Pflicht · ${liste.length - pflicht} Wahlpflicht</p>
            </div>
          </div>
          <div class="modul-grid">${karten}</div>
        </section>`;
    }

    if (gesamt === 0) {
      html = '<p class="leer">Keine Module mit dieser Auswahl gefunden.</p>';
    }
    ziel.innerHTML = html;
  }

  jahrFilter.addEventListener("change", zeige);
  typFilter.addEventListener("change", zeige);
  bereichFilter.addEventListener("change", zeige);
  zeige();
}

// ---------- Formulare ----------
function emailGueltig(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim());
}

// Kontaktformular prüfen (ohne Versand, da kein Backend)
function initKontakt() {
  const form = document.getElementById("kontakt-form");
  if (!form) return;

  // Kommt man von einem Profil, ist die Anfrage schon vorbereitet
  const id = new URLSearchParams(window.location.search).get("praktikant");
  const p = praktikanten.find(person => person.id === id);
  if (p) {
    const hinweis = document.getElementById("anfrage-hinweis");
    hinweis.innerHTML = `${p.foto ? `<img src="${p.foto}" alt="">` : ""}<span>Ihre Anfrage betrifft <strong>${p.name}</strong> (${p.email})</span>`;
    hinweis.style.display = "flex";
    document.getElementById("nachricht").value =
      "Guten Tag\n\nWir interessieren uns für " + p.name + " als Praktikant/in in unserem Betrieb. Bitte nehmen Sie mit uns Kontakt auf.\n\nFreundliche Grüsse";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let ok = true;

    const felder = [
      { id: "name", meldung: "Bitte geben Sie Ihren Namen ein." },
      { id: "firma", meldung: "Bitte geben Sie Ihre Firma ein." },
      { id: "email", meldung: "Bitte geben Sie eine gültige E-Mail-Adresse ein." },
      { id: "nachricht", meldung: "Bitte schreiben Sie eine Nachricht." }
    ];

    for (const feld of felder) {
      const input = document.getElementById(feld.id);
      const fehler = document.getElementById(feld.id + "-fehler");
      let gueltig = input.value.trim() !== "";

      if (feld.id === "email") {
        gueltig = emailGueltig(input.value);
      }

      if (gueltig) {
        input.classList.remove("invalid");
        input.removeAttribute("aria-invalid");
        fehler.textContent = "";
      } else {
        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");
        fehler.textContent = feld.meldung;
        ok = false;
      }
    }

    if (ok) {
      document.getElementById("erfolg").style.display = "block";
      form.reset();
    }
  });
}

// Newsletter-Anmeldung (ohne Versand, da kein Backend)
function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const input = document.getElementById("newsletter-email");
    const fehler = document.getElementById("newsletter-fehler");

    if (emailGueltig(input.value)) {
      input.classList.remove("invalid");
      fehler.textContent = "";
      document.getElementById("newsletter-erfolg").style.display = "block";
      form.reset();
    } else {
      input.classList.add("invalid");
      fehler.textContent = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    }
  });
}

renderLayout();
renderVorschau();
renderPraktikanten();
renderProfil();
renderNeuesteArtikel();
renderBlog();
renderArtikel();
renderFaq();
renderFaqVorschau();
renderModule();
renderKugeln();
initKontakt();
initNewsletter();

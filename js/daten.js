// Alle Inhalte der Website an einem Ort.
// Beispielprofile, später durch echte ersetzen.

// ---------- Praktikanten ----------
// status: "verfuegbar" oder "besetzt"
// projekte: leer lassen [], wenn noch keine vorhanden sind
const praktikanten = [
  {
    id: "lena-meier",
    foto: "images/praktikanten/lena-meier.jpg",
    name: "Lena Meier",
    email: "Meier.Lena@bene-edu.ch",
    status: "verfuegbar",
    fachrichtung: "Applikationsentwicklung",
    semester: 3,
    ort: "Kriens LU",
    start: "August 2027",
    skills: ["C#", "SQL", "HTML/CSS"],
    kompetenzen: ["Datenbanken & SQL", "Backend", "Datenanalyse"],
    text: "Ich besuche das 3. Semester als Informatikerin Applikationsentwicklung. Mich interessiert vor allem, wie Daten sauber gespeichert und ausgewertet werden.",
    staerken: ["Genaues Arbeiten", "Datenbanken", "Teamarbeit"],
    projekte: [
      {
        titel: "Bibliotheks-Verwaltung",
        text: "Desktop-Applikation in C# zum Ausleihen und Zurückgeben von Büchern, mit eigener SQL-Datenbank.",
        technik: ["C#", "SQL Server"],
        jahr: "2026"
      }
    ],
    erfolge: [
      { titel: "Analytisches Denken", text: "Zerlegt Probleme in kleine Schritte und findet strukturierte Lösungen.", datum: "01.05.2026", typ: "Soft Skill" },
      { titel: "Modul 164 mit Bestnote", text: "Datenbanken erstellen und Daten einfügen mit der Note 6 abgeschlossen.", datum: "20.06.2026", typ: "Technische Fähigkeit" }
    ]
  },
  {
    id: "luca-bianchi",
    foto: "images/praktikanten/luca-bianchi.jpg",
    name: "Luca Bianchi",
    email: "Bianchi.Luca@bene-edu.ch",
    status: "besetzt",
    fachrichtung: "Applikationsentwicklung",
    semester: 3,
    ort: "Emmen LU",
    start: "August 2027",
    skills: ["Java", "JavaScript", "HTML/CSS"],
    kompetenzen: ["Webentwicklung", "UX & Design", "Frontend"],
    text: "Am liebsten baue ich Webseiten und kleine Web-Apps. Im Praktikum möchte ich lernen, wie Software in einem echten Team entsteht.",
    staerken: ["Webdesign", "Schnelle Auffassung", "Kreativität"],
    projekte: [
      {
        titel: "Vereins-Website FC Emmen Junioren",
        text: "Responsive Website mit Spielplan und Galerie, gebaut mit HTML, CSS und JavaScript.",
        technik: ["HTML/CSS", "JavaScript"],
        jahr: "2026"
      },
      {
        titel: "To-do-App",
        text: "Kleine Web-App, die Aufgaben im Browser speichert und nach Datum sortiert.",
        technik: ["JavaScript"],
        jahr: "2025"
      }
    ],
    erfolge: [
      { titel: "Kreative Gestaltung", text: "Entwirft Oberflächen, die gut aussehen und einfach zu bedienen sind.", datum: "15.03.2026", typ: "Soft Skill" }
    ]
  },
  {
    id: "sara-hoxha",
    foto: "images/praktikanten/sara-hoxha.jpg",
    name: "Sara Hoxha",
    email: "Hoxha.Sara@bene-edu.ch",
    status: "verfuegbar",
    fachrichtung: "Applikationsentwicklung",
    semester: 4,
    ort: "Luzern",
    start: "Februar 2027",
    skills: ["C#", "Java", "SQL"],
    kompetenzen: ["Objektorientierung", "Datenbanken & SQL", "Testing"],
    text: "Ich programmiere gerne objektorientiert und mag es, Probleme Schritt für Schritt zu lösen.",
    staerken: ["Logisches Denken", "Ausdauer", "Englisch"],
    projekte: [],
    erfolge: [
      { titel: "Cambridge B2 First", text: "Englisch-Zertifikat auf Niveau B2 erfolgreich bestanden.", datum: "10.12.2025", typ: "Zertifikat" },
      { titel: "C# Programmierung", text: "Solide Programmierkenntnisse in C# für Applikationsentwicklung.", datum: "01.06.2026", typ: "Technische Fähigkeit" }
    ]
  },
  {
    id: "abukar-abdulle",
    foto: "images/praktikanten/abukar_abdulle.jpg",
    name: "Abukar Abdulle",
    email: "Abdulle.Abukar@bene-edu.ch",
    status: "verfuegbar",
    fachrichtung: "Applikationsentwicklung",
    semester: 3,
    ort: "Sursee LU",
    start: "August 2027",
    skills: ["Python", "SQL", "Netzwerk"],
    kompetenzen: ["Netzwerk", "Cloud", "Datenbanken & SQL"],
    text: "Neben dem Programmieren interessiere ich mich für Netzwerke und wie Systeme zusammenarbeiten.",
    staerken: ["Netzwerktechnik", "Zuverlässigkeit", "Hilfsbereitschaft"],
    projekte: [
      {
        titel: "Digitale Absenzenliste",
        text: "UI-Entwurf für eine Absenzenliste mit eigener Ansicht für Lehrpersonen und für Lernende.",
        technik: ["UX", "Wireframes"],
        jahr: "2026"
      },
      {
        titel: "Cloud-Konzept mit Azure",
        text: "Konzept für eine automatische Dateianalyse in der Cloud, inklusive Kostenschätzung.",
        technik: ["Azure", "Cloud"],
        jahr: "2026"
      }
    ],
    erfolge: [
      { titel: "Teamfähigkeit", text: "Hilft im Klassenteam mit und erklärt anderen gerne schwierige Themen.", datum: "01.04.2026", typ: "Soft Skill" }
    ]
  },
  {
    id: "mia-steiner",
    foto: "images/praktikanten/mia-steiner.jpg",
    name: "Mia Steiner",
    email: "Steiner.Mia@bene-edu.ch",
    status: "besetzt",
    fachrichtung: "Applikationsentwicklung",
    semester: 4,
    ort: "Horw LU",
    start: "Februar 2027",
    skills: ["JavaScript", "HTML/CSS", "C#"],
    kompetenzen: ["UX & Design", "Webentwicklung", "Frontend"],
    text: "Mir ist wichtig, dass Anwendungen einfach zu bedienen sind. Deshalb beschäftige ich mich gerne mit Benutzeroberflächen.",
    staerken: ["Benutzerfreundlichkeit", "Kommunikation", "Sorgfalt"],
    projekte: [],
    erfolge: []
  },
  {
    id: "elias-frei",
    foto: "images/praktikanten/elias-frei.jpg",
    name: "Elias Frei",
    email: "Frei.Elias@bene-edu.ch",
    status: "verfuegbar",
    fachrichtung: "Applikationsentwicklung",
    semester: 3,
    ort: "Ebikon LU",
    start: "August 2027",
    skills: ["Java", "Python", "SQL"],
    kompetenzen: ["Backend", "Datenanalyse", "Objektorientierung"],
    text: "Ich lerne schnell neue Programmiersprachen und freue mich darauf, mein Wissen in einem Betrieb anzuwenden.",
    staerken: ["Mathematik", "Selbständigkeit", "Neugier"],
    projekte: [
      {
        titel: "Wetter-Auswertung",
        text: "Python-Skript, das Wetterdaten aus einer CSV-Datei einliest und als Diagramm darstellt.",
        technik: ["Python"],
        jahr: "2026"
      }
    ],
    erfolge: [
      { titel: "Känguru der Mathematik", text: "Unter den besten 10 % der Region Zentralschweiz.", datum: "21.03.2025", typ: "Auszeichnung" }
    ]
  }
];

// ---------- Blog ----------
// themen: Stichworte, damit auf dem Profil passende Artikel erscheinen
const artikel = [
  {
    id: "cloud-datenhoheit-ki-governance",
    titel: "Schweizer Cloud, Datenhoheit und KI-Governance: ein Praxisleitfaden für KMU",
    kategorie: "Cloud & KI",
    datum: "2026-10-18",
    lesezeit: 7,
    teaser: "Wie KMU Cloud- und KI-Projekte mit klarer Datenklassifikation, sauberen Zugriffsrechten und menschlicher Verantwortung sicher aufsetzen.",
    themen: ["Cloud", "Netzwerk", "Datenbanken & SQL", "Unternehmen"],
    inhalt: [
      { h: "Zuerst die Daten sortieren", p: "Bevor ein Betrieb Daten in die Cloud verschiebt, sollte klar sein, welche Daten öffentlich, intern oder vertraulich sind. Diese einfache Einteilung entscheidet, wo Daten liegen dürfen und wer sie sehen darf." },
      { h: "Zugriffe klein halten", p: "Jede Person bekommt nur die Rechte, die sie für ihre Arbeit braucht. Auch Praktikanten arbeiten mit eigenen Konten und nie mit geteilten Admin-Zugängen." },
      { h: "Der Mensch entscheidet", p: "KI-Werkzeuge können Vorschläge machen. Die Verantwortung für Entscheide bleibt aber bei einer Person im Betrieb. Das gehört schriftlich festgehalten." }
    ]
  },
  {
    id: "ki-im-it-praktikum",
    titel: "KI im IT-Praktikum: sicher, sinnvoll und lernwirksam einsetzen",
    kategorie: "KI & Ausbildung",
    datum: "2026-10-18",
    lesezeit: 8,
    teaser: "Wie Betriebe und Praktikanten KI verantwortungsvoll nutzen: mit Datenschutz, kritischer Prüfung, Code-Reviews und echten Lernaufgaben.",
    themen: ["Python", "JavaScript", "C#", "Java", "Testing", "Unternehmen"],
    inhalt: [
      { h: "Klare Regeln von Anfang an", p: "Legen Sie am ersten Tag fest, welche KI-Werkzeuge erlaubt sind und welche Daten nie hineinkopiert werden dürfen, zum Beispiel Kundendaten oder Passwörter." },
      { h: "Verstehen statt kopieren", p: "Praktikanten sollen erklären können, was der vorgeschlagene Code macht. Ein kurzes Code-Review pro Woche zeigt schnell, ob das Wissen wirklich sitzt." },
      { h: "Tests als Sicherheitsnetz", p: "Automatische Tests prüfen, ob der Code tut, was er soll, egal ob er von Hand oder mit KI-Hilfe geschrieben wurde." }
    ]
  },
  {
    id: "karrierewege-informatiker-efz",
    titel: "Karrierewege nach dem Informatiker EFZ: So planst du deinen nächsten Schritt",
    kategorie: "Karriere",
    datum: "2026-10-18",
    lesezeit: 6,
    teaser: "Vom ersten Praxisjahr über Fachausweis und HF bis zum FH-Studium: Welche Wege sich nach dem EFZ eröffnen.",
    themen: ["Karriere"],
    inhalt: [
      { h: "Erst Praxis sammeln", p: "Viele starten nach dem Abschluss direkt im Praktikumsbetrieb. Ein bis zwei Jahre Berufserfahrung machen jede Weiterbildung leichter." },
      { h: "Weiterbildung", p: "Möglich sind der eidgenössische Fachausweis, die Höhere Fachschule (HF) oder mit Berufsmaturität ein Studium an der Fachhochschule." }
    ]
  },
  {
    id: "ki-veraendert-entwickler-jobs",
    titel: "Wie KI Entwickler-Jobs verändert: Umbruch statt Untergang",
    kategorie: "Karriere & Ausbildung",
    datum: "2026-07-17",
    lesezeit: 9,
    teaser: "KI macht Entwickler nicht überflüssig, sie verändert den Beruf. Warum Applikationsentwickler gute Gründe für Optimismus haben.",
    themen: ["Karriere", "Python", "JavaScript"],
    inhalt: [
      { h: "Weniger Tipparbeit, mehr Denkarbeit", p: "KI übernimmt einfache, sich wiederholende Aufgaben. Wichtiger werden Planung, Architektur und das Prüfen von Lösungen." },
      { h: "Was das für die Ausbildung heisst", p: "Grundlagen bleiben zentral. Wer versteht, wie Software aufgebaut ist, kann KI-Werkzeuge gezielt und sicher einsetzen." }
    ]
  },
  {
    id: "was-unternehmen-erwarten-koennen",
    titel: "Was Unternehmen von IT-Praktikanten der Benedict-Schule erwarten können",
    kategorie: "Für Unternehmen",
    datum: "2026-05-06",
    lesezeit: 6,
    teaser: "Welche fachlichen und persönlichen Kompetenzen die Praktikanten mitbringen und warum Betriebe von der Zusammenarbeit profitieren.",
    themen: ["Unternehmen", "C#", "Java", "SQL", "HTML/CSS", "Webentwicklung"],
    inhalt: [
      { h: "Fachlich", p: "Nach zwei Jahren Schule können die Praktikanten programmieren, Datenbanken entwerfen und einfache Webapplikationen bauen." },
      { h: "Persönlich", p: "Sie haben gelernt, in Projekten zu arbeiten, Aufgaben selbst zu planen und Ergebnisse vorzustellen." }
    ]
  },
  {
    id: "karrierepfade-nach-efz",
    titel: "Karrierepfade nach dem Informatiker EFZ – Deine Möglichkeiten in der Schweiz",
    kategorie: "Ausbildung",
    datum: "2026-04-19",
    lesezeit: 8,
    teaser: "Der Informatiker EFZ ist einer der gefragtesten Abschlüsse der Schweiz. Ein Überblick über Weiterbildungen und Berufsfelder.",
    themen: ["Karriere"],
    inhalt: [
      { h: "Viele Richtungen", p: "Ob Softwareentwicklung, Cloud, Security oder Projektleitung: Mit dem EFZ steht vieles offen." },
      { h: "Zertifikate", p: "Herstellerzertifikate, etwa von Microsoft oder AWS, ergänzen den Abschluss und zeigen Fachwissen in einem Spezialgebiet." }
    ]
  },
  {
    id: "warum-it-praktikum-luzern",
    titel: "Warum ein IT-Praktikum für Luzerner Unternehmen unverzichtbar ist",
    kategorie: "Unternehmen",
    datum: "2026-03-16",
    lesezeit: 5,
    teaser: "Der Fachkräftemangel in der ICT trifft Luzerner KMU hart. Warum ein Praktikum eine sinnvolle und günstige Lösung ist.",
    themen: ["Unternehmen"],
    inhalt: [
      { h: "Nachwuchs selbst aufbauen", p: "Wer heute Praktikanten ausbildet, hat morgen Fachkräfte, die den Betrieb bereits kennen." },
      { h: "Frischer Blick", p: "Praktikanten bringen aktuelles Wissen aus der Schule mit und stellen auch mal Fragen, die das Team weiterbringen." }
    ]
  },
  {
    id: "richtigen-praktikanten-finden",
    titel: "Wie finde ich den richtigen IT-Praktikanten für mein Unternehmen?",
    kategorie: "Unternehmen",
    datum: "2026-03-12",
    lesezeit: 6,
    teaser: "Worauf es bei der Auswahl ankommt und wie die Vermittlung in der Praxis abläuft.",
    themen: ["Unternehmen"],
    inhalt: [
      { h: "Anforderungen klären", p: "Überlegen Sie zuerst, in welchem Bereich der Praktikant arbeiten soll: Web, Datenbanken, interne Tools oder Support." },
      { h: "Profile vergleichen", p: "Auf dem Portal sehen Sie Skills, Projekte und Erfolge jedes Praktikanten. Nehmen Sie direkt per E-Mail Kontakt auf." }
    ]
  },
  {
    id: "pruefungsangst-pa",
    titel: "Prüfungsangst und wie ich mich optimal auf die Abschlussprüfung vorbereite",
    kategorie: "Ausbildung",
    datum: "2026-03-12",
    lesezeit: 5,
    teaser: "Fast alle Lernenden kennen das mulmige Gefühl vor der PA. Mit den richtigen Strategien geht es selbstbewusst in die Prüfung.",
    themen: ["Ausbildung"],
    inhalt: [
      { h: "Früh planen", p: "Ein Lernplan über mehrere Wochen nimmt Druck weg. Kleine Etappen sind leichter als eine lange Nacht vor der Prüfung." },
      { h: "Üben wie in der Prüfung", p: "Alte Aufgaben unter Zeitdruck lösen hilft, die Situation kennenzulernen." }
    ]
  },
  {
    id: "alle-module-erklaert",
    titel: "Alle Module für Applikationsentwickler EFZ einfach erklärt",
    kategorie: "Ausbildung",
    datum: "2026-03-12",
    lesezeit: 9,
    teaser: "Was lernen Applikationsentwickler in vier Lehrjahren? Die 40 Module verständlich erklärt, für Betriebe und Interessierte.",
    themen: ["Ausbildung", "SQL", "C#", "Java", "Netzwerk", "Cloud"],
    inhalt: [
      { h: "Aufbau", p: "Die Ausbildung besteht aus Pflicht- und Wahlpflichtmodulen, verteilt auf vier Lehrjahre. Die vollständige Liste finden Sie auf unserer Seite Module EFZ." },
      { h: "Schwerpunkte", p: "Programmierung, Datenbanken, Web und Cloud bilden den Kern. Dazu kommen Projektmanagement und Sicherheit." }
    ]
  },
  {
    id: "standortbestimmung-it-lehre",
    titel: "Standortbestimmung in der IT-Lehre: Der Schlüssel zum Ausbildungserfolg",
    kategorie: "Karriere",
    datum: "2026-01-22",
    lesezeit: 5,
    teaser: "Warum Standortgespräche für IT-Lernende so wichtig sind und wie sie gut ablaufen.",
    themen: ["Ausbildung", "Unternehmen"],
    inhalt: [
      { h: "Regelmässig zurückschauen", p: "Im Standortgespräch besprechen Betrieb, Schule und Lernende, was gut läuft und wo es noch Unterstützung braucht." },
      { h: "Ziele festhalten", p: "Am Ende stehen zwei, drei konkrete Ziele bis zum nächsten Gespräch." }
    ]
  },
  {
    id: "tipps-praktikum-stellensuche",
    titel: "Tipps zur erfolgreichen IT-Praktikum-Stellensuche in der Schweiz",
    kategorie: "Bewerbungstipps",
    datum: "2026-01-18",
    lesezeit: 6,
    teaser: "Mit der richtigen Strategie und Vorbereitung steigen die Chancen auf einen guten Praktikumsplatz deutlich.",
    themen: ["Karriere"],
    inhalt: [
      { h: "Eigene Projekte zeigen", p: "Ein kleines Projekt, das man vorführen kann, sagt oft mehr als jede Note." },
      { h: "Gezielt bewerben", p: "Lieber wenige, gut passende Bewerbungen schreiben als viele gleiche." }
    ]
  },
  {
    id: "kompetenzen-informatiker-efz",
    titel: "Kompetenzen von Informatiker EFZ – Fachrichtung Applikationsentwicklung",
    kategorie: "Karriere",
    datum: "2026-01-03",
    lesezeit: 7,
    teaser: "Die Kernkompetenzbereiche der Ausbildung: von Programmierung über Cloud bis zu Machine Learning und IoT.",
    themen: ["C#", "Java", "Python", "SQL", "Cloud", "Netzwerk", "Objektorientierung"],
    inhalt: [
      { h: "Programmieren", p: "Objektorientiert und funktional programmieren, Applikationen entwerfen und testen." },
      { h: "Daten und Infrastruktur", p: "Datenbanken modellieren, Cloud-Dienste nutzen und Netzwerke verstehen." }
    ]
  },
  {
    id: "programmiersprachen-2026",
    titel: "Die wichtigsten Programmiersprachen für IT-Praktikanten 2026",
    kategorie: "IT-Trends",
    datum: "2025-12-29",
    lesezeit: 5,
    teaser: "Welche Sprachen sollten angehende IT-Praktikanten können? Die gefragtesten Technologien 2026.",
    themen: ["Python", "JavaScript", "Java", "C#", "SQL"],
    inhalt: [
      { h: "Die Klassiker", p: "Java und C# sind in vielen Schweizer Betrieben gesetzt. Python ist beliebt für Automatisierung und Datenanalyse." },
      { h: "Web", p: "JavaScript und TypeScript sind für Webapplikationen kaum wegzudenken. SQL braucht man fast überall." }
    ]
  },
  {
    id: "tipps-praktikumsbewerbung",
    titel: "10 Tipps für eine erfolgreiche IT-Praktikumsbewerbung",
    kategorie: "Bewerbungstipps",
    datum: "2025-12-29",
    lesezeit: 6,
    teaser: "Wie man sich optimal vorbereitet und sich von anderen Bewerbungen abhebt.",
    themen: ["Karriere"],
    inhalt: [
      { h: "Sorgfalt zählt", p: "Rechtschreibung, ein sauberer Lebenslauf und ein passendes Motivationsschreiben machen den ersten Eindruck." },
      { h: "Vorbereitet ins Gespräch", p: "Wer sich über den Betrieb informiert hat, kann gezielte Fragen stellen." }
    ]
  },
  {
    id: "karrierewege-informatik-lehre",
    titel: "Karrierewege nach der Informatik-Lehre: Welche Optionen gibt es?",
    kategorie: "Karriere",
    datum: "2025-12-29",
    lesezeit: 5,
    teaser: "Nach der Informatik-Lehre stehen viele Türen offen. Ein Überblick über Karrierepfade und Weiterbildungen.",
    themen: ["Karriere"],
    inhalt: [
      { h: "Spezialisieren oder breit bleiben", p: "Manche vertiefen sich in ein Thema wie Security, andere wechseln später in Projektleitung oder Beratung." }
    ]
  }
];

// ---------- FAQ für Betriebe ----------
const faqKategorien = ["Kosten & Vergütung", "Vertrag & Dauer", "Pflichten", "Versicherung & Ferien", "Praktische Fragen"];

const faq = [
  { kategorie: "Kosten & Vergütung", frage: "Wie hoch ist die Praktikumsvergütung für IT-Praktikanten?", antwort: "Die Vergütung liegt typischerweise zwischen CHF 800 und CHF 1'200 pro Monat. Die genaue Höhe hängt vom Ausbildungsjahr, den Vorkenntnissen und der Grösse des Betriebs ab. Im Vergleich zu Junior-Entwicklern (CHF 5'000–7'000) oder Freelancern (CHF 12'000–18'000) ist ein Praktikum sehr kosteneffizient." },
  { kategorie: "Kosten & Vergütung", frage: "Welche zusätzlichen Kosten kommen auf uns zu?", antwort: "Neben der Vergütung übernehmen Sie die üblichen Sozialversicherungsbeiträge (AHV, IV, EO, ALV) und die Unfallversicherung (UVG), zusammen etwa 12–14 % der Bruttovergütung. Vermittlungsgebühren gibt es keine. Die Benedict-Schule vermittelt kostenlos." },
  { kategorie: "Vertrag & Dauer", frage: "Wie lange dauert ein IT-Praktikum?", antwort: "In der Regel 12 bis 24 Monate. So können die Praktikanten fundierte Praxiserfahrung sammeln und sich gut ins Team einleben. Kürzere Praktika von 6 bis 12 Monaten sind in Ausnahmefällen möglich." },
  { kategorie: "Vertrag & Dauer", frage: "Welche Kündigungsfristen gelten?", antwort: "In den ersten drei Monaten (Probezeit) gilt eine Frist von 7 Tagen. Danach ein Monat auf Ende eines Kalendermonats. Die Fristen gelten für beide Seiten. Abweichungen sind möglich, solange sie für den Praktikanten nicht nachteilig sind." },
  { kategorie: "Vertrag & Dauer", frage: "Brauchen wir einen schriftlichen Praktikumsvertrag?", antwort: "Ja. Der Vertrag hält Dauer, Vergütung, Arbeitszeiten, Kündigungsfristen und Aufgaben fest. Die Benedict-Schule stellt Ihnen gerne eine Mustervorlage zur Verfügung." },
  { kategorie: "Pflichten", frage: "Welche Pflichten haben wir als Praktikumsbetrieb?", antwort: "Sie bieten eine Ausbildung, die zu den Lernzielen der Schule passt: eine Betreuungsperson, eine Einführung in die Abläufe, praxisnahe Aufgaben, regelmässiges Feedback und Unterstützung bei den Praxisberichten. Die Arbeitsschutzbestimmungen gelten wie für alle Mitarbeitenden." },
  { kategorie: "Pflichten", frage: "Müssen wir eine Betreuungsperson stellen?", antwort: "Ja. Die Betreuungsperson hat fundierte IT-Kenntnisse, beantwortet fachliche Fragen, gibt Feedback und begleitet den Praktikanten durch das ganze Praktikum. Die Schule bietet bei Bedarf Schulungen dafür an." },
  { kategorie: "Pflichten", frage: "Welche Arbeitszeiten gelten?", antwort: "Für volljährige Praktikanten gelten die üblichen 40–42 Stunden pro Woche. Für Minderjährige gelten besondere Schutzbestimmungen: höchstens 9 Stunden pro Tag und 45 Stunden pro Woche. Überstunden sollten vermieden werden." },
  { kategorie: "Versicherung & Ferien", frage: "Wie ist der Praktikant versichert?", antwort: "Sie versichern den Praktikanten gegen Berufs- und Nichtberufsunfälle (UVG) und rechnen die Sozialversicherungsbeiträge ab. Die Krankenversicherung schliesst der Praktikant selbst ab." },
  { kategorie: "Versicherung & Ferien", frage: "Wie viele Ferientage stehen dem Praktikanten zu?", antwort: "Mindestens 5 Wochen pro Jahr. Die Ferien sollten wenn möglich in die Schulferien der Benedict-Schule fallen, damit kein Unterricht verpasst wird." },
  { kategorie: "Praktische Fragen", frage: "Welche Aufgaben können wir zuweisen?", antwort: "Die Praktikanten können kleinere Projekte selbständig umsetzen, bei grösseren Projekten mitarbeiten, Wartungsaufgaben übernehmen und Support leisten. Die Aufgaben sollten zu den Lernzielen der Ausbildung passen." },
  { kategorie: "Praktische Fragen", frage: "Wie läuft die Zusammenarbeit mit der Schule?", antwort: "Die Schule ist während des ganzen Praktikums für Sie da. Es gibt regelmässige Praktikumsbesuche und zweimal pro Jahr ein Feedbackgespräch mit Ihnen, dem Praktikanten und der Schule." },
  { kategorie: "Praktische Fragen", frage: "Können wir den Praktikanten danach übernehmen?", antwort: "Ja, das ist ausdrücklich erwünscht. Rund 60–70 % der Praktikanten werden danach fest angestellt. Sie kennen dann bereits Ihre Abläufe, Ihr Team und Ihre Technologien." },
  { kategorie: "Praktische Fragen", frage: "Was passiert, wenn das Praktikum nicht funktioniert?", antwort: "In der Probezeit können Sie mit 7 Tagen Frist kündigen, danach mit einem Monat. Die Schule hilft vorher gerne bei der Lösung von Problemen und vermittelt bei Bedarf einen Ersatz." },
  { kategorie: "Praktische Fragen", frage: "Wie läuft der Bewerbungsprozess ab?", antwort: "1. Sie wählen Praktikanten auf diesem Portal aus oder kontaktieren uns. 2. Wir besprechen Ihre Anforderungen. 3. Sie führen Vorstellungsgespräche. 4. Wir unterstützen beim Vertrag. 5. Das Praktikum startet. Insgesamt dauert das meist 2–4 Wochen." }
];

// ---------- Module EFZ Applikationsentwicklung ----------
// typ: "Pflicht" oder "Wahlpflicht"
const efzModule = [
  { nr: 106, titel: "Datenbanken abfragen, bearbeiten und warten", bereich: "Data Management", typ: "Pflicht", jahr: 1, text: "Daten mit SQL abfragen, ändern und Datenbanken pflegen." },
  { nr: 117, titel: "Informatik- und Netzinfrastruktur für ein kleines Unternehmen realisieren", bereich: "Network Management", typ: "Pflicht", jahr: 1, text: "Ein kleines Firmennetz planen und aufbauen." },
  { nr: 122, titel: "Abläufe mit einer Scriptsprache automatisieren", bereich: "Service Management", typ: "Pflicht", jahr: 1, text: "Wiederkehrende Aufgaben mit Skripten automatisieren." },
  { nr: 162, titel: "Daten analysieren und modellieren", bereich: "Data Management", typ: "Pflicht", jahr: 1, text: "Datenmodelle entwerfen, zum Beispiel als ERM." },
  { nr: 164, titel: "Datenbanken erstellen und Daten einfügen", bereich: "Data Management", typ: "Pflicht", jahr: 1, text: "Tabellen anlegen, Beziehungen definieren und Daten importieren." },
  { nr: 187, titel: "ICT-Arbeitsplatz mit Betriebssystem in Betrieb nehmen", bereich: "System Management", typ: "Pflicht", jahr: 1, text: "Einen Arbeitsplatz-PC installieren und einrichten." },
  { nr: 216, titel: "Internet of Everything-Endgeräte in bestehende Plattform integrieren", bereich: "Network Management", typ: "Wahlpflicht", jahr: 1, text: "Sensoren und smarte Geräte in eine Plattform einbinden." },
  { nr: 231, titel: "Datenschutz und Datensicherheit anwenden", bereich: "Security/Risk Management", typ: "Pflicht", jahr: 1, text: "Daten schützen und das Datenschutzgesetz anwenden." },
  { nr: 293, titel: "Webauftritt erstellen und veröffentlichen", bereich: "Web Engineering", typ: "Pflicht", jahr: 1, text: "Eine Website mit HTML und CSS bauen und online stellen." },
  { nr: 319, titel: "Applikationen entwerfen und implementieren", bereich: "Application Engineering", typ: "Pflicht", jahr: 1, text: "Erste eigene Programme planen und umsetzen." },
  { nr: 431, titel: "Aufträge im eigenen Berufsumfeld selbstständig durchführen", bereich: "Project Management", typ: "Pflicht", jahr: 1, text: "Aufträge planen, durchführen und dokumentieren." },

  { nr: 107, titel: "ICT-Lösungen mit Blockchain Technologie umsetzen", bereich: "Application Engineering", typ: "Wahlpflicht", jahr: 2, text: "Grundlagen und Einsatz der Blockchain kennenlernen." },
  { nr: 109, titel: "Dienste in der Public Cloud betreiben und überwachen", bereich: "System Management", typ: "Wahlpflicht", jahr: 2, text: "Cloud-Dienste betreiben und überwachen." },
  { nr: 114, titel: "Codierungs-, Kompressions- und Verschlüsselungsverfahren einsetzen", bereich: "Security/Risk Management", typ: "Pflicht", jahr: 2, text: "Wie Daten codiert, komprimiert und verschlüsselt werden." },
  { nr: 165, titel: "NoSQL-Datenbanken einsetzen", bereich: "Data Management", typ: "Pflicht", jahr: 2, text: "Mit Dokumenten-Datenbanken wie MongoDB arbeiten." },
  { nr: 190, titel: "Virtualisierungsplattform aufbauen und betreiben", bereich: "System Management", typ: "Wahlpflicht", jahr: 2, text: "Virtuelle Maschinen einrichten und betreiben." },
  { nr: 210, titel: "Public Cloud für Anwendungen nutzen", bereich: "Application Engineering", typ: "Wahlpflicht", jahr: 2, text: "Applikationen in der Cloud bereitstellen." },
  { nr: 248, titel: "ICT-Lösungen mit aktuellen Technologien realisieren", bereich: "Business Engineering", typ: "Wahlpflicht", jahr: 2, text: "Neue Technologien in einem Projekt ausprobieren." },
  { nr: 254, titel: "Geschäftsprozesse im eigenen Berufsumfeld beschreiben", bereich: "Business Engineering", typ: "Pflicht", jahr: 2, text: "Abläufe im Betrieb erfassen und als Prozess darstellen." },
  { nr: 259, titel: "ICT-Lösungen mit Machine Learning entwickeln", bereich: "Business Engineering", typ: "Wahlpflicht", jahr: 2, text: "Einfache Machine-Learning-Modelle anwenden." },
  { nr: 294, titel: "Frontend einer interaktiven Webapplikation realisieren", bereich: "Web Engineering", typ: "Pflicht", jahr: 2, text: "Interaktive Oberflächen mit JavaScript bauen." },
  { nr: 295, titel: "Backend für Applikationen realisieren", bereich: "Web Engineering", typ: "Pflicht", jahr: 2, text: "Server und REST-Schnittstellen programmieren." },
  { nr: 320, titel: "Objektorientiert Programmieren", bereich: "Application Engineering", typ: "Pflicht", jahr: 2, text: "Klassen, Objekte, Vererbung und Schnittstellen." },
  { nr: 322, titel: "Benutzerschnittstellen entwerfen und implementieren", bereich: "Application Engineering", typ: "Pflicht", jahr: 2, text: "Benutzerfreundliche Oberflächen planen und umsetzen." },
  { nr: 346, titel: "Cloud Lösungen konzipieren und realisieren", bereich: "Business Engineering", typ: "Pflicht", jahr: 2, text: "Cloud-Lösungen inklusive Kosten planen." },
  { nr: 347, titel: "Dienst mit Container anwenden", bereich: "Application Engineering", typ: "Pflicht", jahr: 2, text: "Applikationen mit Docker verpacken und starten." },
  { nr: 426, titel: "Software mit agilen Methoden entwickeln", bereich: "Application Engineering", typ: "Pflicht", jahr: 2, text: "In Sprints mit Scrum arbeiten." },

  { nr: 110, titel: "Daten mit Tools analysieren und darstellen", bereich: "Data Management", typ: "Wahlpflicht", jahr: 3, text: "Daten auswerten und als Diagramm zeigen." },
  { nr: 183, titel: "Applikationssicherheit implementieren", bereich: "Application Engineering", typ: "Pflicht", jahr: 3, text: "Typische Sicherheitslücken erkennen und schliessen." },
  { nr: 185, titel: "Sicherheitsmassnahmen für KMU IT analysieren und implementieren", bereich: "Security/Risk Management", typ: "Wahlpflicht", jahr: 3, text: "Die IT eines KMU sicherer machen." },
  { nr: 217, titel: "Service für Internet of Everything konzipieren, planen und aufbauen", bereich: "Network Management", typ: "Wahlpflicht", jahr: 3, text: "Einen eigenen IoT-Dienst planen und bauen." },
  { nr: 223, titel: "Multi-User-Applikationen objektorientiert realisieren", bereich: "Application Engineering", typ: "Wahlpflicht", jahr: 3, text: "Applikationen, die mehrere Personen gleichzeitig nutzen." },
  { nr: 306, titel: "Kleinprojekte im eigenen Berufsumfeld abwickeln", bereich: "Project Management", typ: "Pflicht", jahr: 3, text: "Ein kleines Projekt von A bis Z leiten." },
  { nr: 323, titel: "Funktional Programmieren", bereich: "Application Engineering", typ: "Pflicht", jahr: 3, text: "Mit Funktionen statt Zuständen programmieren." },
  { nr: 335, titel: "Mobile-Applikation realisieren", bereich: "Application Engineering", typ: "Wahlpflicht", jahr: 3, text: "Eine App für Smartphones entwickeln." },
  { nr: 450, titel: "Applikationen testen", bereich: "Quality Management", typ: "Pflicht", jahr: 3, text: "Tests planen, schreiben und automatisieren." },

  { nr: 241, titel: "Innovative ICT-Lösungen initialisieren", bereich: "Business Engineering", typ: "Pflicht", jahr: 4, text: "Eine neue Idee prüfen und ein Projekt aufsetzen." },
  { nr: 245, titel: "Innovative ICT-Lösungen umsetzen", bereich: "Business Engineering", typ: "Pflicht", jahr: 4, text: "Die geplante Idee umsetzen und einführen." },
  { nr: 321, titel: "Verteilte Systeme programmieren", bereich: "Application Engineering", typ: "Pflicht", jahr: 4, text: "Programme, die über mehrere Rechner verteilt laufen." },
  { nr: 324, titel: "DevOps-Prozesse mit Tools unterstützen", bereich: "Application Engineering", typ: "Pflicht", jahr: 4, text: "Builds, Tests und Deployments automatisieren." }
];

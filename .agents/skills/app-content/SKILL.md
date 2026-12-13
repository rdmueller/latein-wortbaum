---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

- Latein als 2. Fremdsprache, Gymnasium Sekundarstufe I. Stufen der Karte: 5-6, 7-8, 9-10 = Drittel des Lehrgangs
  (5-6 = 1.–2. Lernjahr, 9-10 = Übergang zur Lektüre/Latinum), nicht Jahrgänge.
- Orientierung: die Lernlandkarte `map/latein.yaml` von lernapps/apps, Strang `wortschatz`, mit ihren
  Lehrplan-Fundstellen (Hessen, Bayern LehrplanPLUS, NRW, Kerncurriculum Hessen). Keine eigene Lehrplanlektüre.
- Bauauftrag: lernapps/apps#528. Kein Material des Creators.
- Latein ist Reflexionssprache: keine Kommunikationssituationen, kein Hören und Sprechen (keine Stimmen für Latein).

## Competencies

App: `strand: latein/wortschatz`. Eine Seite je Baustein, Reihenfolge nach `requires`. Keine Wiederholungsseiten,
kein `ahead`.

Stand: Kapitel 1 (5-6, erste Version) und Kapitel 2 (7-8, Inkrement `increment/7-8`). Kapitel 3 (9-10) ist geplant
und kommt als Inkrement `increment/9-10`, erst nach Go des Creators. Die Bilder dafür erzeugt `scripts/wortbaum.mjs`
schon (`baum-suffixe.svg`, `baum-ganz.svg`).

1. Kapitel `lesen-lernen-ordnen` (5-6)
   - `aussprache` – `aussprache-und-betonung`: „Ich kann lateinische Wörter richtig aussprechen und nach der
     Paenultima-Regel betonen.“
   - `vokabeln-lernen` – `vokabeln-lernen`: „Ich kann Vokabeln mit allen Lernangaben, zum Beispiel Genitiv, Genus und
     Stammformen, lernen und regelmäßig wiederholen.“
   - `wortarten` – `wortarten`: „Ich kann die Wortarten Substantiv, Adjektiv, Verb, Pronomen, Adverb, Präposition und
     Konjunktion unterscheiden.“
   - `wortfamilien-und-sachfelder` – `wortfelder-und-sachfelder`: „Ich kann Vokabeln nach Wortfamilien, Wortfeldern
     und Sachfeldern ordnen.“
   - `lautgesetze` – `lautgesetze`: „Ich kann Lautveränderungen wie die Assimilation (ad-ferre wird zu afferre), den
     Rhotazismus und die Vokalschwächung erkennen.“
2. Kapitel `vorsilben-und-bedeutung` (7-8)
   - `praefixe` – `wortbildung-praefixe`: „Ich kann zusammengesetzte Wörter in Präfix und Grundwort zerlegen und so
     ihre Bedeutung erschließen, zum Beispiel ab-ire und ad-esse.“
   - `bedeutung-im-kontext` – `bedeutung-im-kontext`: „Ich kann bei einem Wort mit mehreren Bedeutungen die passende
     Bedeutung aus dem Zusammenhang wählen.“
3. Kapitel `nachsilben-und-neue-woerter` (9-10) – geplant
   - `suffixe` – `wortbildung-suffixe`: „Ich kann abgeleitete Wörter an ihren Suffixen erkennen, zum Beispiel -tor,
     -tas, -io und -osus, und ihre Bedeutung erschließen.“
   - `unbekannte-woerter` – `unbekannte-woerter-erschliessen`: „Ich kann die Bedeutung eines unbekannten Wortes aus
     verwandten Wörtern, der Wortbildung und dem Zusammenhang erschließen.“

Übungs-ids von Kapitel 1 (Präfix je Seite):
- `aussprache`: `aussprache-cicero`, `betonung-fenestra`, `betonung-zuordnen`, `betonung-schritte`,
  `betonung-silbe-schreiben`, `aussprache-servus`
- `vokabeln-lernen`: `angabe-karte`, `angabe-ergaenzen`, `angabe-vollstaendig`, `karteikasten-schritte`,
  `karteikasten-fach`, `lernen-verteilt`
- `wortarten`: `wortart-kein-verb`, `wortart-zuordnen`, `wortart-veraenderlich`, `wortart-benennen`, `wortart-bene`
- `wortfamilien-und-sachfelder`: `ordnen-verwandt`, `ordnen-art`, `ordnen-familie-capere`, `ordnen-ergaenzen`,
  `ordnen-liber`
- `lautgesetze`: `laut-afferre`, `laut-benennen`, `laut-grundwort`, `laut-corpus`, `laut-vokal`

Übungs-ids von Kapitel 2:
- `praefixe`: `praefix-adire`, `praefix-bedeutung`, `praefix-zerlegen`, `praefix-bauen`, `praefix-in-verneinung`,
  `praefix-attrahere`
- `bedeutung-im-kontext`: `kontext-bellum`, `kontext-petere`, `kontext-colere-gerere`, `kontext-schreiben`,
  `kontext-erste-bedeutung`

Offene Kartenfrage: `vokabeln-lernen` nennt Genitiv, Genus und Stammformen, verlangt aber nichts aus der
Formenlehre. Die App zeigt sie als feste Teile der Lernangabe und erklärt keine Formen.

## Content structure

- Rahmen: keine Figur, keine Geschichte. Der **Wortbaum** trägt die App und wächst von Seite zu Seite.
- Jede Seite, in dieser Reihenfolge:
  1. `einstieg` – eine kleine Aufgabe vor jeder Erklärung (Frage mit Begründung im `info`), dazu ein Satz, was die
     Seite bringt und wie sie an die vorige anschließt.
  2. ein bis zwei Erklärabschnitte mit eigenem Titel, der sagt, was der Abschnitt tut (z. B. `regel`, `beispiele`),
     mit dem Baum-Bild der Seite.
  3. `uebung` – mindestens 4 Übungen, leicht → schwer: erkennen, dann anwenden, dann übertragen.
  4. `weiter` (Titel „Was du jetzt kannst“) – ein Satz Rückblick und „Als Nächstes wächst …“. Am Kapitelende
     (Titel „Dein Baum nach dem ersten Kapitel“) zuerst ein `figure` mit `baum-kapitel-<n>.svg`, dann der Rückblick.
- Lautgesetze: Assimilation an der eigenen Familie (*ad* + *capere* → *accipere*: Assimilation und
  Vokalschwächung in einem Wort); Rhotazismus nur an Lernangaben (*genus, generis*), ohne Formenlehre.
- Länge: höchstens 350 Wörter Lesetext, höchstens 4 Textblöcke in Folge, Bild oder Übung in den ersten 4 Blöcken.
- Muta cum liquida nur als `note`, nie in einer Übung.

## Terminology

- Lernende werden geduzt; kurze Sätze, Deutsch für Klasse 6–10.
- Feste Wörter des Baums: **Wortbaum**, **Wurzel** (der gemeinsame Kern einer Wortfamilie, z. B. *cap-*),
  **Stamm** (das Grundwort, z. B. *capere*), **Ast** (eine Wortfamilie), **Zweig** (Präfix oder Suffix),
  **Blatt** (ein Wort), **Blattfarbe** (Wortart), **Klang der Wurzel** (Lautgesetze).
- Fachwörter mit `definition` beim ersten Auftreten: Silbe, Paenultima, Länge (Naturlänge, Positionslänge), Diphthong,
  Lernangabe, Stammformen, Wortart, Wortfamilie, Wortfeld, Sachfeld, Assimilation, Vokalschwächung, Rhotazismus,
  Präfix, Suffix.
- Fachbegriffe zuerst deutsch, der Fachbegriff in Klammern: „die vorletzte Silbe (Paenultima)“, „Regel der vorletzten
  Silbe (Paenultima-Regel)“, „Angleichung (Assimilation)“, „Wechsel von s zu r (Rhotazismus)“, „Vorsilbe (Präfix)“.
- Schreibweise: „Paenultima“ (nicht „Pänultima“), „Substantiv“ (nicht „Nomen“, außer in Zitaten der Karte).
- Lateinische Wörter kursiv (nur in Textblöcken, Tabellen, Bildunterschriften; in Übungen ohne Sternchen), immer mit Makrons (ā ē ī ō ū). Bedeutungen in „…“.
- Aussprache: Die App lehrt c/ch = k, ae = „ai“, oe = „oi“, v = deutsches w (Schulregel, Entscheidung für alle
  Latein-Apps), qu = kw, s scharf – als Tabelle „So sprichst du in diesen Apps“ (2 Spalten, Beispiel in Spalte 2).
  Getrennt davon der Kasten „Eine andere Schulaussprache“ (c vor e, i, ae, oe wie „z“, ae wie „ä“, oe wie „ö“, ti vor
  Vokal wie „zi“) mit „Welche Aussprache deine Klasse nutzt, sagt dir deine Lehrkraft. Betonung und Längen sind in
  beiden gleich.“ Eigener Randkasten „Wie sprachen die Römer?“: v vermutlich wie englisches w in *water*.
- Präfix *in-*: bei Verben räumlich („hinein, an, auf, gegen“: *īnferre*, *incipere*), bei Adjektiven und
  Substantiven oft Verneinung („un-“: *īnfēlīx*, *iniūria*). Nie pauschal „hinein“.

## Exercise patterns

Alle `language-task` haben `languages: { source: de, target: la }` und `form: { accents: ok }`: Makrons muss
niemand tippen; der Aufgabentext sagt das. Wo nur die Länge entscheidet (*liber*/*līber*), wird gewählt, nicht
getippt. Jede falsche Option hat ein `info` mit Grund, jede `language-task` 1–3 `mistakes` mit der Regel.

| Muster | Baustein | Form | Beispiel |
|---|---|---|---|
| Betonung bestimmen | aussprache-und-betonung | `single-choice`, Silben als Optionen, `info` mit Grund | `aussprache.yaml`, `betonung-fenestra` |
| Betonungsart zuordnen | aussprache-und-betonung | `matching` Wort ↔ „vorletzte / drittletzte Silbe“ | `betonung-zuordnen` |
| Regel in Schritten | aussprache, unbekannte-woerter | `ordering` | `betonung-schritte` |
| Lernangabe ergänzen | vokabeln-lernen | `language-task` `gap` | *dux, [ducis] m.* |
| Wortart zuordnen | wortarten | `matching`, `multiple-choice` | *bene* → Adverb |
| Ast oder Feld | wortfelder-und-sachfelder | `matching` Wort ↔ Familie/Wortfeld/Sachfeld | *captīvus* → Familie *capere* |
| Lautgesetz benennen | lautgesetze | `matching`, `true-false` | *afferre* → Assimilation |
| Wort bauen | praefixe, suffixe | `language-task` `write` mit `cue` | „ex + dūcere, herausführen“ → *ēdūcere* |
| Wort zerlegen | praefixe, suffixe | `language-task` `write` (Präfix-Grundwort mit Bindestrich) | *accipere* → *ad-capere* |
| Bedeutung im Satz | bedeutung-im-kontext | `language-task` `choice` in der deutschen Übersetzung | *bellum gerit* → „er führt Krieg“ |
| Bedeutung erschließen | suffixe, unbekannte-woerter | `language-task` `write`, `direction: to-source` | *audītor* → „Zuhörer“ |

## Figures

- Der Wortbaum: je Seite eine SVG `src/images/baum-<seite>.svg`, erzeugt von `scripts/wortbaum.mjs` (eine Vorlage,
  ein Datensatz je Seite). Eigene Zeichnung, Lizenz `CC-BY-4.0`.
- Aufbau: Wurzel *cap- · cēp- · capt-* unten, Stamm *capere*, linker Ast Präfixe, rechter Ast Suffixe, zweiter Baum
  *dūcere* nur ab den Seiten, die ihn brauchen. Blätter tragen das Wort als Text.
- Wortart: Farbe **und** Form (Verb rund grün, Substantiv eckig rot, Adjektiv gelb mit abgerundeten Ecken), dazu
  eine Legende unten links untereinander, dazu „blass: schon da · kräftig: neu“, wenn blasse Blätter da sind. Unten
  bleiben 50 px frei für das Lizenz-Abzeichen (Bildhöhe 620 bei 640 Breite). Nie nur Farbe.
- Schrift 24 im Bild (640 breit), damit sie bei 360 px lesbar bleibt. Die Wurzel-Beschriftung ohne das Wort
  „Wurzel“: *cap- · cēp- · capt-*, ab `lautgesetze` mit *cip-*; zweiter Baum *dūc- · duc- · duct-*.
- Seiten-Datensätze: `aussprache`, `vokabeln-lernen`, `wortarten`, `wortfamilien-und-sachfelder`, `lautgesetze`,
  `kapitel-1`, `praefixe` (Label „Präfixe“ an beiden Bäumen), `bedeutung-im-kontext` (Blatt *capere* mit
  Bedeutungsfächer), `kapitel-2`, `suffixe`, `ganz`.
- Präfixe und Suffixe stehen im Baum erst ab der Seite getrennt, die sie behandelt (`split` in `scripts/wortbaum.mjs`).
- Was auf der Seite neu wächst, ist kräftig, der Rest blass (Deckkraft 0,35). Der Baum zeigt die Beispiele der
  Erklärung, nie die Lösung einer Übung.
- `alt` beschreibt alle Teile in Text; `caption` sagt, worauf man schaut.

## Sources

- Lernlandkarte `map/latein.yaml` (lernapps/apps) für Bausteine und Reihenfolge.
- de.wikipedia.org: „Lateinische Aussprache“ (Betonungsregeln, Pänultimaregel, Muta cum liquida), „Rhotazismus“,
  „Wortfeld“, „Wortfamilie“, „Polysemie“. Nur Fakten, keine Sätze übernommen.
- en.wiktionary.org: jedes lateinische Lemma mit Längen und Bedeutung, geprüft im Kopf `{{la-…}}` des Eintrags.
  Wortliste mit Prüfdatum: `scripts/woerter.txt`.
- Kein Grundwortschatz neben der Karte: Wörter aus dem üblichen Wortschatz der ersten Lernjahre.

## Adding a chapter or round

1. Baustein auf der Karte suchen (`map/latein.yaml`), `requires` prüfen; fehlt einer, Vorschlag an lernapps/apps.
2. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `src/app.yaml` unter `chapters` eintragen.
3. Je Baustein eine Seite nach „Content structure“, Übungen aus „Exercise patterns“.
4. Neue Wörter in `scripts/woerter.txt`, jedes auf Wiktionary prüfen. 1 bis 3 Übungen je Seite in `selfAssessment` des `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
5. Den Baum in `scripts/wortbaum.mjs` um einen Datensatz erweitern, `node scripts/wortbaum.mjs` ausführen.
6. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Übungsfelder (Frage, Option, info, explanation, Paare, cue) zeigen kein Markdown: lateinische Wörter dort ohne Sternchen schreiben (Fehler: *Cicerō* erschien mit Sternchen).
- Übungswörter sind nie die Beispielwörter der Erklärung, und sie stehen ungetrennt da (Fehler: die Zuordnung nahm genau die vier getrennten Wörter des Regelkastens, Lernende ordneten nur zurück).
- Rechte Seiten von `matching` höchstens etwa 35 Zeichen: Die Auswahllisten schneiden sie bei 360 px ab.
- Schreibaufgaben zur Betonung mit `form: { case: ok, punctuation: ok }`: Die Seite schreibt betonte Silben groß, Lernende tun es dann auch.
- Eine Einstiegsfrage, deren falsche Option später als „auch richtig“ gilt, sagt das im `info` gleich mit (Fehler: „Zizero“ war falsch und galt im nächsten Kasten als richtig).
- Tabellen bei 360 px: höchstens zwei Spalten, wenn ein Fachwort wie „Vokalschwächung“ in der ersten Spalte steht; Wortart oder Gesetz fett vor den Doppelpunkt in dieselbe Zelle (Fehler: drei Spalten liefen rechts aus dem Bild).
- Jedes Wort einer Auswahl- oder Lückenaufgabe hat vorher auf der Seite eine Bedeutung (Fehler: hostis, arma, ātrium waren nie erklärt; jetzt ein `vocabulary`-Block „Wörter für die Übungen“).
- Ein Bild darf die Lösung einer Übung auf derselben Seite nicht zeigen (Fehler: der Baum zeigte die Familie capere direkt über der Frage nach ihr).
- Lautgesetze nie als heute gültige Regel formulieren: Rhotazismus „in alter Zeit“ (Fehler: *rosa* hätte nach der Regel *rora* heißen müssen).
- Verwandte Wörter können verschieden lange Vokale haben (*dux*/*dūcere*); Länge nie als Prüfkriterium für Verwandtschaft nennen.
- Bei zwei Silben ist immer die erste betont, auch wenn sie lang ist: Zuordnungen zu den Fällen der Paenultima-Regel nur mit eindeutigen Wörtern (*deus*, nicht *Rōma*).
- Eine Bedeutung je Wort in der ganzen App (*capere* „fassen, nehmen“; *servus* „Sklave, Diener“).
- Lateinische Sätze lassen genau eine Lesart zu: kein Satz, in dem zwei Wörter Nominativ und Akkusativ sein können (Neutra, -ēs-Plurale der 3. Deklination), und keine zweite Bedeutung des Verbs, die auch Sinn ergibt (Fehler: *Mīlitēs hostēs petunt*; jetzt *Mīles hostem gladiō petit*).
- Präfix-Tabellen nennen die Lautumgebung der Kurzformen (*ē-* vor b, d, g, l, m, n, r, v; *ā-* vor m, v; *im-*, *com-* vor b, m, p), sonst raten Lernende *exvocāre* (Fehler aus dem Lernenden-Check).
- Etiketten wie „(Verb)“ in Optionen verraten die Lösung, wenn der Text die Regel nach Wortart erklärt (Fehler: Aufgabe zu *in-* als Verneinung).
- Die richtige Option ist nicht die längste (Fehler: „herangehen, auf etwas zugehen“).
- Eine Abschnittsüberschrift verrät keine Antwort (Fehler: „Krieg tragen?“ über der Frage nach *bellum gerere*).
- Hinweise in Vokabelblöcken nehmen keine Übung vorweg (Fehler: „ā, ab – mit petere: jemanden um etwas bitten“ löste zwei Aufgaben).
- Ablenker einer Auswahl sind auch im Deutschen falsch; ein Ablenker, der einen sinnvollen deutschen Satz ergibt, ist eine zweite richtige Antwort (Fehler: „Der Soldat pflegt Waffen“).
- Jedes lateinische Wort einer Übung steht mit Bedeutung auf derselben Seite, Formen außer Nominativ und Akkusativ mit Übersetzung (*gladiō*: mit dem Schwert).
- Die Legende passt zur Seite: Wo kräftig nicht „neu“ heißt, sagt sie, was kräftig bedeutet (`dimNote` in `scripts/wortbaum.mjs`).
- Fachbegriff zuerst deutsch, Fachbegriff in Klammern (Feedback #5: „Was ist denn die Paenultima?“ – die Definition stand davor, wurde aber übersehen).
- Ein Beispiel darf eine Regel nicht vereinfacht aussehen lassen: Fall 3 der Betonungsregel braucht ein Wort mit vier Silben (*fa-MI-li-a*), sonst wirkt „drittletzte“ wie „erste“ (Feedback #5 zu *capere*).
- Zwei gültige Konventionen optisch getrennt, die der App zuerst als klare Antwort (Feedback #5: Tabelle mischte Schulregel und antike Aussprache).

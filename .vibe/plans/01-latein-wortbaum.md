---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Plan: Der Wortbaum – Latein, erste Version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Begonnen am 30.11.2026. Explore, Plan, Code, Commit.*

## Goal

Lernende im Lateinunterricht (2. Fremdsprache) lassen einen Wortbaum wachsen: Sie lesen und betonen lateinische Wörter, lernen Vokabeln mit ihren Lernangaben, ordnen sie nach Wortart und Wortfamilie, zerlegen Wörter in Präfix, Stamm und Suffix und erschließen so unbekannte Wörter.

## Key decisions

- Archetyp `explainer`: Bauauftrag #528 nennt einen Explainer; Lernende brauchen Erklärung und Abbildung (Wortbaum) vor dem Üben, geübt wird mit Fragen und Sprachaufgaben auf jeder Seite.
- Strang-App `latein/wortschatz`, 3 Kapitel, 9 Seiten, eine Seite je Baustein (Bauauftrag #528).
- Keine Wiederholungsseiten: alle `requires` der 9 Bausteine liegen innerhalb der App (Karte geprüft).
- Kein `scope`: keine `open-task`, kein Material des Creators (structure.md).
- Fallback ohne `npx`: Die Plan-Dateien kamen per Klon von lernapps/tooling, weil der Auto-Mode `npx --yes @lernapps/tooling` blockiert. Haken und Phase setze ich bis zur Freigabe von `npx` von Hand.

## Notes

- Strang: `latein/wortschatz` (map/latein.yaml, `explainerFocus: competency`, Status draft). Keine App übt diese Bausteine bisher (keine Latein-Einträge in `entries/`): alles Lücken.
- Kapitel und Bausteine (Reihenfolge nach `requires`):
  1. Lesen, lernen, ordnen (5-6): `aussprache-und-betonung` · `vokabeln-lernen` · `wortarten` · `wortfelder-und-sachfelder` (requires wortarten) · `lautgesetze`
  2. Vorsilben und Bedeutung (7-8): `wortbildung-praefixe` (requires wortfelder-und-sachfelder, lautgesetze) · `bedeutung-im-kontext` (requires vokabeln-lernen)
  3. Nachsilben und neue Wörter (9-10): `wortbildung-suffixe` (requires wortfelder-und-sachfelder) · `unbekannte-woerter-erschliessen` (requires praefixe, suffixe, bedeutung-im-kontext)
- Versteckte Voraussetzung: `vokabeln-lernen` nennt Genitiv, Genus und Stammformen als Lernangaben; die Formenlehre (Deklination, `stammformen`) übt die App nicht. Die Seite behandelt die Lernangaben als feste Einträge der Vokabelangabe („so steht es im Verzeichnis, so lernst du es“), ohne die Formen zu erklären (guess).
- Übungsformen (foreign-languages.md): Zuordnen, Auswahl, `language-task` (write, gap, choice, table), Ordnen. Keine Stimmen für Latein: Aussprache wird Lesen (welche Buchstaben wie klingen, Längen, Betonung).
- Didaktik: Wortbaum, der von Kapitel zu Kapitel wächst (Stamm = Wurzel, Wortarten = Blattfarben, Wortfamilien = Äste, Präfixe/Suffixe = neue Zweige, Lautgesetze = „Klang der Wurzel“).
- Abgrenzung: siehe Bauauftrag #528 (ohne Lehn-/Fremdwörter, Wendungen, Inschriften, Wörterbuch, Lektürewortschatz, Flexion).
- Offene Kartenfrage (Creator: notieren): `vokabeln-lernen` nennt Genitiv, Genus, Stammformen als Lernangaben, ohne `requires` aus der Formenlehre. Die App zeigt sie als feste Teile der Lernangabe und erklärt keine Formen (Creator bestätigt).
- Aussprache (Creator): restituiert (c/ch = k, ae = „ai“, oe = „oi“, v = dt. w, qu = kw); einmal neutral: Schulaussprache (c vor e/i/ae/oe = „z“, ae = „ä“) ist auch akzeptiert, Betonung und Längen sind gleich. Makrons auf allen lateinischen Wörtern; in Betonungsaufgaben verraten sie nicht die gefragte Lösung.
- Rahmen (Creator): keine Figur. Der Wortbaum trägt die App: eine SVG je Seite mit dem Teil, der gerade wächst; am Kapitelende der gewachsene Baum. Durchgehende Familie: *capere* (capiō, capere, cēpī, captum → accipere, recipere, excipere, incipere, captīvus, captīvitās, captiō) – alle Formen per Wiktionary geprüft; zweite Familie *dūcere* (dux, ductor, addūcere, abdūcere, ēdūcere). Keine Volksetymologie (porta/portāre bleibt draußen).

### Seiten (explore-structure)

| Kapitel | Seite (Datei) | Baustein | Voraussetzung, die die App nicht übt |
|---|---|---|---|
| 1 Lesen, lernen, ordnen | lesen-lernen-ordnen/aussprache | aussprache-und-betonung | keine |
| 1 | lesen-lernen-ordnen/vokabeln-lernen | vokabeln-lernen | Formenlehre (nur als Lernangabe, s. o.) |
| 1 | lesen-lernen-ordnen/wortarten | wortarten | Wortarten im Deutschen (Grundschule) |
| 1 | lesen-lernen-ordnen/wortfamilien-und-sachfelder | wortfelder-und-sachfelder | keine |
| 1 | lesen-lernen-ordnen/lautgesetze | lautgesetze | keine |
| 2 Vorsilben und Bedeutung | vorsilben-und-bedeutung/praefixe | wortbildung-praefixe | keine |
| 2 | vorsilben-und-bedeutung/bedeutung-im-kontext | bedeutung-im-kontext | keine |
| 3 Nachsilben und neue Wörter | nachsilben-und-neue-woerter/suffixe | wortbildung-suffixe | 4. Stammform (als Lernangabe von Seite 2) |
| 3 | nachsilben-und-neue-woerter/unbekannte-woerter | unbekannte-woerter-erschliessen | keine |

Keine Wiederholungsseiten, kein `ahead` (alle `requires` stehen auf früheren Seiten).

### Wie Lernende hinkommen, welcher Fehler abgefangen wird

- aussprache-und-betonung: Sie trennen Silben, prüfen die vorletzte Silbe (lang durch Makron, Diphthong oder zwei Konsonanten) und leiten daraus die Betonung ab. Fehler: deutsche Anfangsbetonung (*ámīcus* statt *amīcus*); Positionslänge übersehen (*púella* statt *puélla*).
- vokabeln-lernen: Sie lesen Vokabelangaben (Nomen mit Genitiv und Genus, Verb mit Stammformen, Adjektiv mit drei Endungen) und ergänzen fehlende Angaben; sie ordnen die Schritte des Karteikastens. Fehler: nur die deutsche Bedeutung lernen; alles auf einmal statt verteilt wiederholen.
- wortarten: Sie erkennen die Wortart an der Lernangabe und am Wortbaustein und färben die Blätter. Fehler: „-us heißt Nomen“ (*magnus* ist Adjektiv); Adverb und Adjektiv verwechselt (*bene*/*bonus*).
- wortfelder-und-sachfelder: Sie sortieren Wörter auf Äste (gleiche Wurzel = Familie), in Wortfelder (ähnliche Bedeutung, gleiche Wortart) und Sachfelder (ein Thema, gemischte Wortarten). Fehler: Wortfeld und Wortfamilie verwechselt; gleicher Klang ohne Verwandtschaft (*liber* „Buch“ / *līber* „frei“).
- lautgesetze: Sie vergleichen Grund- und veränderte Form und benennen das Gesetz (Assimilation *ad-ferre → afferre*, Vokalschwächung *capere → accipere*, Rhotazismus *genus, generis*). Fehler: *accipere* nicht als Verwandter von *capere* erkannt; *-r-* im Genitiv für ein anderes Wort gehalten.
- wortbildung-praefixe: Sie zerlegen Verben in Präfix und Grundwort und bauen aus Bedeutung und Präfix neue Wörter (*ē-dūcere* „herausführen“). Fehler: *af-/ac-* nicht als *ad-* erkannt; Vokalschwächung übersehen (*facere → efficere*, Creator); *in-* bei Verben „hinein“, nicht „un-“.
- bedeutung-im-kontext: Sie wählen für *petere*, *colere*, *gerere* die Bedeutung, die zum Satz passt, und begründen sie mit einem Signalwort. Fehler: immer die erste Bedeutung der Vokabelangabe (*bellum gerere* = „Krieg tragen“).
- wortbildung-suffixe: Sie trennen das Suffix ab, finden das Grundwort (bei *-tor*, *-iō* über die 4. Stammform) und leiten die Bedeutung ab (*duct-or* „Führer“). Fehler: *captiō* (Nomen) mit *capiō* (Verb) verwechselt; *-ōsus* mit gewöhnlichem *-us* gleichgesetzt.
- unbekannte-woerter-erschliessen: Sie wenden die Reihenfolge Wurzel → Zweige (Präfix, Suffix) → Zusammenhang auf neue Wörter an (*inimīcus*, *audītor*, *perīculōsus*). Fehler: raten nach deutschem Gleichklang; Kontext nicht gegenprüfen.

### Umfang

- Drin: die 9 Bausteine; Wörter aus dem Grundwortschatz der ersten Lernjahre (etwa 70 Wörter, Liste im Content method), alle mit Makrons nach Wiktionary.
- Draußen (Bauauftrag #528): Lehn- und Fremdwörter, Wendungen, Inschriften (#543); Wörterbuch, Lektürewortschatz (#537); Flexion (#529 ff.). Kein Hören und Sprechen: Für Latein gibt es keine Stimmen, Aussprache wird Lesen.
- Präfixe: ab, ad, con, dē, ex/ē, in, prō, re(d); Suffixe genau die der Karte: -tor, -tās, -iō, -ōsus.
- Sprache: nur Deutsch.

### Quellen (geöffnet)

- Karte `map/latein.yaml` (lernapps/apps, Stand 30.11.2026) mit den Lehrplan-Fundstellen HE, BY, NW, KC.
- de.wikipedia.org: „Lateinische Aussprache“ (Abschnitt Betonungsregeln, Pänultimaregel, Muta cum liquida), „Rhotazismus“ (genus, generis), „Wortfeld“, „Wortfamilie“, „Polysemie“ – nur Fakten, keine Sätze übernommen.
- en.wiktionary.org: Lemmata mit Längen (capiō, accipiō, recipiō, incipiō, excipiō, captīvus, captīvitās, captiō, efficiō, dūcō, dux, ductor; geprüft am 30.11.2026). Die übrigen Wörter prüfe ich in Code einzeln.
- Nicht geprüft: Lehrpläne selbst (laut Skill bei einer Strang-App nicht nötig).


### Prüfungen in Code (Kapitel 1)

- Lernenden-Check Musterseite: Zizero-Widerspruch, fehlende Trennregel, „ohne Strich = kurz“, Zuordnung mit Wörtern des Regelkastens, Großschreibung betonter Silben – behoben.
- Fachprüfung (Latein-Lehrkraft-Rolle): Längen-Regel für Verwandtschaft falsch (behoben), Wurzel *duc-* fehlte (behoben), fehlende Makrons in einem Alt-Text (behoben), Rhotazismus als heute gültige Regel (behoben: „in alter Zeit“, *rosa*), Adjektiv „drei Endungen“ zu absolut (behoben: „meist“), dazu Glossen und Formulierungen (Wortart-Definition, *servus*, *cēp-*, Schulaussprache *oe*, *ti*).
- Lernenden-Check ganze App: *Rōma* in der Zuordnung mehrdeutig (→ *deus*), Muta-cum-liquida-Versprechen gebrochen (*fenestra* → *taberna*), Übungen als Kopie des Textes (neue Wörter: *sagitta*, *ancilla*, *cēna*, *amīcus*, *Rōmānus*, *vidēre*, *excipere*, *incipere*), Bild verriet Lösung (Aufgabe jetzt zu *vocāre*/*vōx*), unerklärte Wörter in der Auswahl (neuer Vokabelblock), Äste vs. Bäume vereinheitlicht, Übergang Seite 4 → 5 (*afferre*), Lizenz-Abzeichen über der Legende, Baum-Schrift zu klein, Tabellen zu breit bei 360 px – alles behoben.
- Laufzeit-Grenzen, nicht änderbar: Zuordnung und Reihenfolge melden nur „x von y richtig“; „Hilfe“ erscheint erst mit eingeschaltetem KI-Tutor.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Creator: „Mach Explore und Plan fertig und melde dich an der Grenze Plan → Code mit der Zusammenfassung“ – Research-Checkpoint wird mit dem Plan-Checkpoint gemeinsam gezeigt; Annahmen vorher bestätigt („alle bestätigt“).

### Answers

- Goal: (Bauauftrag #528, Creator) „Ich weiß, wie lateinische Wörter gebaut und verwandt sind, und kann deshalb Vokabeln lernen und unbekannte Wörter erschließen.“
- Learners: (Bauauftrag #528) Latein als 2. Fremdsprache am Gymnasium, Stufen 5-6, 7-8, 9-10 als Drittel des Lehrgangs (5-6 = 1.–2. Lernjahr, 9-10 = Übergang zur Lektüre/Latinum).
- Model and focus: (Bauauftrag) der wachsende Wortbaum als Bild; Übungen auf jeder Seite. Kein Katalog-Vorbild (erste Latein-App).
- Hurdles: (Creator: „alle bestätigt“) falsche Betonung, Wortfeld ↔ Wortfamilie, ad-/af- nicht als dasselbe Präfix erkannt, erste statt kontextpassender Bedeutung; ergänzt: „Präfix-Verben mit Vokalschwächung nicht erkannt (facere → efficere)“.
- Content: (Creator) „Inhalte aus Lehrplänen/Grundwortschatz“ – ich schreibe sie aus Quellen; kein eigenes Material.
- Amount: (Creator) „alle 9 Seiten“.
- Languages: (Creator) „nur Deutsch“.
- Look and feel: fixed by the archetype.
- Terms: (Creator bestätigt) Wortbaum, Wurzel = Stamm, Ast = Wortfamilie, Zweig = Präfix/Suffix, Blattfarbe = Wortart, „Klang der Wurzel“ = Lautgesetze.
- Finding the app: (Creator bestätigt) „Latein Wortschatz lernen, Wortbildung, Präfixe Suffixe, Betonung Latein“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-<archetype>-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja – Plan und Content-Methode bestätigt. Bitte vorher einbauen: Hinweis Schulaussprache, Muta cum liquida nur Randnotiz; in- bei Verben räumlich, bei Adjektiven/Nomen oft Verneinung; Assimilation an ad-capere → accipere, Rhotazismus mit klarem Paar; Musterseite als Text plus 360-px-Befund schicken.

### Content method

**Bausteine der App**
- Blöcke: `vocabulary` (neue Wörter mit Lernangaben, Makrons, `gender` bei Nomen), `table` (Präfixe, Suffixe, Lautgesetze), `figure` mit eigener SVG (Wortbaum), `example`/`note`, `definition` (Paenultima, Wortfamilie, Wortfeld, Sachfeld, Assimilation, Vokalschwächung, Rhotazismus, Präfix, Suffix).
- Übungen: Fragetypen (`single-choice`, `multiple-choice`, `true-false`, `matching`, `ordering`) und `language-task` (`languages: { source: de, target: la }`, Modi `write`, `gap`, `choice`, `table`). Je Seite mindestens 4 Übungen, höchstens die Hälfte Ankreuzaufgaben, pro Seite eine andere Mischung.
- Makrons: Antworten in `language-task` verlangen Makrons nicht; `form: { accents: ok }` mit Grund im Aufgabentext („Längenzeichen musst du nicht tippen“), damit Tastatur keine Hürde ist (guess). Wo die Antwort nur über die Länge entschieden wird (*liber*/*līber*), wird gewählt, nicht getippt.
- Kein Hören und Sprechen: keine Stimmen für Latein (`explainer-language-practice`); Aussprache als Lese-Regeln mit Lautschrift-Ersatz in deutschen Buchstaben („Kikero“).
- Wortquelle: Es gibt keinen Latein-Grundwortschatz neben der Karte. Ich nehme Wörter, die in den ersten Lernjahren üblich sind, und prüfe jedes Lemma mit Längen auf en.wiktionary.org; die Liste steht im Content-Guide.
- Keine Komponente (`prefer-built-in-block`): Zerlegen, Sortieren und Betonen gehen mit `matching`, `ordering`, `language-task` und Fragen; der Baum ist ein Bild, keine Bedienfläche.

**Der Wortbaum (Abbildung)**
- Eine SVG je Seite (`src/images/baum-<seite>.svg`, eigene Zeichnung, CC-BY-4.0), immer derselbe Baum, gezeichnet aus einer Vorlage: Wurzel *cap-/cep-/capt-*, Stamm, Äste (Familien), Zweige (Präfixe, Suffixe), Blätter (Wörter, Farbe = Wortart, zusätzlich Muster/Beschriftung, nicht nur Farbe). Was auf der Seite neu wächst, ist hervorgehoben; der Rest blass.
- Lernhandlung (`explainer-representation-explained`): Lernende lesen am Baum ab, welcher Teil gerade wächst, und ordnen dann in der Übung selbst Wörter dorthin ein. Der Baum zeigt die Beispiele der Erklärung, nie die Lösung einer Übung (`explainer-figure-hides-answer`). Am Ende jedes Kapitels der ganze Baum des Kapitels als Rückblick („Das ist dein Baum jetzt“).
- `alt` beschreibt jeden Baum vollständig in Text.

**Muster (je Baustein)**
| Muster | Kompetenzart | Form | Beispiel |
|---|---|---|---|
| Betonung bestimmen | erkennen, anwenden | `single-choice` (Silben als Optionen, je mit Grund im `info`) und `matching` Wort ↔ „vorletzte/drittletzte Silbe“ | *fenestra* → fe-**nes**-tra, weil -nes- zwei Konsonanten folgen |
| Regel in Schritten | ordnen | `ordering` | Silben trennen → vorletzte prüfen → betonen |
| Lernangabe ergänzen | Form der Angabe | `language-task` `gap` | *dux, [ducis] m.* |
| Wortart zuordnen | zuordnen | `matching` / `multiple-choice` | *bene* → Adverb |
| Ast/Feld sortieren | zuordnen | `matching` (Wort ↔ Familie/Wortfeld/Sachfeld) | *captīvus* → Familie *capere* |
| Lautgesetz benennen | erkennen | `matching` / `true-false` mit Grund | *afferre* → Assimilation |
| Wort bauen | anwenden | `language-task` `write` (Cue: Präfix + Grundwort + Bedeutung) | „ex + dūcere, herausführen“ → *ēdūcere* |
| Bedeutung im Satz | auswählen | `language-task` `choice` in der deutschen Übersetzung | *bellum gerit* → „er führt Krieg“ (nicht „trägt“) |
| Bedeutung erschließen | anwenden | `language-task` `write`, `direction: to-source` | *audītor* → „Zuhörer“ |
- Falsche Antworten: jede Option hat ein `info` mit dem Grund, jede `language-task` 1–3 `mistakes` mit der Regel (z. B. „ad- passt sich an: ad + f → aff“).

**Seiten (Engagement)**
1. aussprache – Einstieg: „Wie sprichst du *Cicero* aus?“ (Wahl, Auflösung mit c = k). Wechsel: Lautregeln (Tabelle) → Silben trennen (Aufgabe) → Paenultima-Regel (Beispielbox) → Übungen. Belohnung: „Du kannst jedes Wort mit Längenzeichen richtig betonen“; Baum: die Wurzel klingt (*capere*). 
2. vokabeln-lernen – Einstieg: Welche Angabe fehlt auf dieser Vokabelkarte? Wechsel: Karte lesen → Lernangaben je Wortart (vocabulary) → Karteikasten (ordnen). Belohnung: eigene vollständige Karte; Baum: erste Blätter (capere, dux).
3. wortarten – Einstieg: Welches Wort ist kein Verb? Wechsel: Blattfarben-Tabelle → Merkmale an der Lernangabe → zuordnen. Belohnung: alle Blätter gefärbt.
4. wortfamilien-und-sachfelder – Einstieg: Welche zwei Wörter sind verwandt? (*liber*/*līber* als Falle). Wechsel: Ast, Feld, Sachfeld unterscheiden → sortieren. Belohnung: erste Äste (*capere*, *amāre*).
5. lautgesetze – Einstieg: Warum heißt es *afferre* und nicht *adferre*? (aussprechen lassen). Wechsel: drei Gesetze mit je einem Paar → benennen → umkehren. Belohnung: Kapitel-Rückblick, ganzer Baum Kapitel 1.
6. praefixe – Einstieg: *ab-īre* und *ad-īre*: wohin geht man? Wechsel: Präfix-Tabelle → zerlegen → bauen → Bedeutungsverschiebung (*incipere* „anfangen“). Belohnung: neue Zweige an *capere* und *dūcere*.
7. bedeutung-im-kontext – Einstieg: „Er trägt Krieg“ – klingt das richtig? Wechsel: Bedeutungsfächer (Tabelle) → Signalwörter → im Satz wählen. Belohnung: Kapitel-Rückblick.
8. suffixe – Einstieg: *capiō* oder *captiō* – welches ist ein Ding? Wechsel: vier Suffixe (Tabelle) → Grundwort finden über die 4. Stammform → bilden. Belohnung: Zweige nach oben.
9. unbekannte-woerter – Einstieg: ein nie gesehenes Wort (*inimīcus*) deuten. Wechsel: drei Schritte (ordnen) → anwenden → im Satz prüfen. Belohnung: der ganze Baum, Rückblick über die App.
- Geschichte: keine (Creator); der Baum zeigt, wo die App steht und was als Nächstes wächst; jede Seite endet mit „Als Nächstes wächst …“.

**Voraussetzungen außerhalb der App**: keine Wiederholungsseite, kein Link nötig (s. Notes).

**Ergänzungen des Creators zur Bestätigung**
- Aussprache: neutraler Hinweis auf die Schulaussprache (c vor e/i/ae/oe = „z“, ae = „ä“), beides akzeptiert, Betonung und Längen gleich. Muta cum liquida nur als kurze Randnotiz, nicht in den Pflichtübungen.
- *in-*: bei Verben räumlich („hinein, an, auf, gegen“: *inferre*, *incipere*), bei Adjektiven/Nomen oft Verneinung (*in-fēlīx*, *in-iūria*). Kein Pauschal-„hinein“.
- Lautgesetze: Assimilation an der eigenen Familie (*ad-capere → accipere*: Assimilation und Vokalschwächung in einem Wort). Rhotazismus mit klarem Paar (*genus – generis*, *flōs – flōris*), ohne Formenlehre.
- Alle Lemmata mit Längen auf Wiktionary prüfen.

**Ein späteres Kapitel** fügt einen Ordner unter `src/` mit `chapter.yaml` an, nimmt die Baum-Vorlage und lässt einen neuen Teil wachsen.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype <archetype>`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-<archetype>`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Baum-Vorlage (SVG-Generator aus einer Datei) und Musterseite lesen-lernen-ordnen/aussprache: Lautregeln, Silben trennen, Paenultima-Regel, Baum mit klingender Wurzel, mindestens 4 Übungen (Betonung wählen, Wort ↔ Silbe zuordnen, Regel ordnen, Lautwahr/falsch)
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite: Ja, freigegeben. Erste Version = nur Kapitel 1 (5-6); Kapitel 2 und 3 als Inkremente increment/7-8 und increment/9-10 erst nach Go. Zusätzlich fachlicher Prüfer als Sub-Agent je Seite bzw. vor dem PR. Nicht mergen.
- [x] Seite lesen-lernen-ordnen/vokabeln-lernen: Vokabelkarte mit Lernangaben (vocabulary), Karteikasten, Lernangaben ergänzen (gap), Baum mit ersten Blättern
- [x] Seite lesen-lernen-ordnen/wortarten: Blattfarben-Tabelle, Merkmale an der Lernangabe, Wortarten zuordnen, Baum mit gefärbten Blättern
- [x] Seite lesen-lernen-ordnen/wortfamilien-und-sachfelder: Ast, Wortfeld, Sachfeld unterscheiden und sortieren, Falle liber/līber, Baum mit ersten Ästen
- [x] Seite lesen-lernen-ordnen/lautgesetze: Assimilation, Vokalschwächung, Rhotazismus benennen und umkehren; Kapitel-Rückblick mit ganzem Baum von Kapitel 1
- [x] (skipped: erste Version nur Kapitel 1, Stufe 5-6, auf Wunsch des Creators; Kapitel 2 und 3 folgen als Inkremente increment/7-8 und increment/9-10 nach Go) Seite vorsilben-und-bedeutung/praefixe: Präfix-Tabelle, Verben zerlegen und bauen (capere, dūcere, facere → efficere), Bedeutungsverschiebung incipere, Baum mit Präfix-Zweigen
- [x] (skipped: erste Version nur Kapitel 1, Stufe 5-6, auf Wunsch des Creators; Kapitel 2 und 3 folgen als Inkremente increment/7-8 und increment/9-10 nach Go) Seite vorsilben-und-bedeutung/bedeutung-im-kontext: petere, colere, gerere im Satz, Signalwörter, Bedeutung wählen; Kapitel-Rückblick
- [x] (skipped: erste Version nur Kapitel 1, Stufe 5-6, auf Wunsch des Creators; Kapitel 2 und 3 folgen als Inkremente increment/7-8 und increment/9-10 nach Go) Seite nachsilben-und-neue-woerter/suffixe: -tor, -tās, -iō, -ōsus, Grundwort über 4. Stammform, captiō ↔ capiō, Baum mit Suffix-Zweigen
- [x] (skipped: erste Version nur Kapitel 1, Stufe 5-6, auf Wunsch des Creators; Kapitel 2 und 3 folgen als Inkremente increment/7-8 und increment/9-10 nach Go) Seite nachsilben-und-neue-woerter/unbekannte-woerter: drei Schritte Wurzel → Zweige → Zusammenhang, neue Wörter erschließen, ganzer Baum als Rückblick der App
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

Entwurf; `grades` (guess): Latein als 2. Fremdsprache beginnt in Klasse 6 (BY) oder 7 (HE, NW), Kapitel 1 = 1.–2. Lernjahr. Der Creator entscheidet. `commit` folgt nach dem Veröffentlichen.

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Der Wortbaum: Latein-Wörter lernen und verstehen"
subject: latein
grades: [6, 7]
summary: >-
  Lateinische Wörter sind gebaut wie ein Baum. Du lernst, Wörter richtig zu lesen und nach der Paenultima-Regel zu
  betonen, Vokabeln mit allen Lernangaben zu lernen und mit dem Karteikasten zu wiederholen, Wortarten zu erkennen,
  Wörter nach Wortfamilien, Wortfeldern und Sachfeldern zu ordnen und veränderte Wurzeln wiederzufinden
  (Assimilation, Vokalschwächung, Rhotazismus). Ein Wortbaum wächst von Seite zu Seite mit.
url: https://rdmueller.github.io/latein-wortbaum/
keywords:
  - Latein Wortschatz lernen
  - Betonung Latein
  - Paenultima-Regel
  - Vokabeln lernen
  - Wortarten
  - Wortfamilie
  - Lautgesetze
  - Wortbildung
strand: latein/wortschatz
creator:
  name: Ralf D. Müller
  url: https://github.com/rdmueller
source: https://github.com/rdmueller/latein-wortbaum
commit: <volle Commit-ID von main nach dem Veröffentlichen>
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

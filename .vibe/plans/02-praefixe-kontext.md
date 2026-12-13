---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: praefixe-kontext

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende zerlegen zusammengesetzte Verben in Präfix und Grundwort, erschließen so ihre Bedeutung (auch mit Assimilation und Vokalschwächung) und wählen bei Wörtern mit mehreren Bedeutungen die, die zum Satz passt.

## Key decisions

- Kapitel 2 `vorsilben-und-bedeutung` mit zwei Seiten, je ein Baustein, wie im Plan der ersten Version (Creator: Go für Inkrement 7-8).
- Kapitel 1 bleibt inhaltlich unverändert, außer ein Fund betrifft alle Seiten (Creator).
- Keine Komponente, keine neue Seitenstruktur: Muster des Content-Guides genügen (guess).
- Präfixe: ab, ad, con, dē, ex/ē, in, prō, re(d) – die acht häufigsten im Grundwortschatz (guess).
- Mehrdeutige Wörter: *petere*, *colere*, *gerere* als Übungswörter, *capere* als Einstieg am Baum (guess).
- Branch heißt `increment/7-8` statt `increment/02-praefixe-kontext` (Creator).
- Lateinische Sätze nur mit eindeutigem Subjekt: kein Satz, in dem zwei Wörter Nominativ und Akkusativ sein können (Creator: *Mīlitēs hostēs petunt* → *Mīles hostem petit*).
- Kein `scope`: keine `open-task`, kein Material des Creators (wie erste Version).
- Entry: `grades: [6, 7, 8, 9]`, summary um Kapitel 2 ergänzt (Creator).

## Notes

- Kapitel 2 „Vorsilben und Bedeutung“ (Stufe 7-8, 3. Lernjahr):
  - Seite `vorsilben-und-bedeutung/praefixe` – `wortbildung-praefixe`: „Ich kann zusammengesetzte Wörter in Präfix und Grundwort zerlegen und so ihre Bedeutung erschließen, zum Beispiel ab-ire und ad-esse.“ requires `wortfelder-und-sachfelder`, `lautgesetze` (beide in Kapitel 1).
  - Seite `vorsilben-und-bedeutung/bedeutung-im-kontext` – `bedeutung-im-kontext`: „Ich kann bei einem Wort mit mehreren Bedeutungen die passende Bedeutung aus dem Zusammenhang wählen.“ requires `vokabeln-lernen` (Kapitel 1).
- Keine Wiederholungsseite: alle `requires` stehen in Kapitel 1. Jede Seite bleibt ohne Kapitel 1 verständlich: Sie nennt kurz, was sie braucht (Assimilation, Vokalschwächung in einem Satz).
- Didaktik `praefixe`: Präfix = neuer Zweig am Baum. Lernende lesen die Bedeutung des Präfixes, zerlegen Verben (Präfix + Grundwort) und bauen aus Bedeutung und Präfix neue Wörter. Assimilation (*ad* + *capere* → *accipere*, *in* + *pōnere* → *impōnere*) und Vokalschwächung kommen aus Kapitel 1 wieder. Bedeutungsverschiebung (*incipere* „anfangen“, *adesse* „helfen“): Die wörtliche Bedeutung ist ein Startpunkt, der Satz entscheidet. Fehler, die das Feedback abfängt: *ac-/af-/im-* nicht als *ad-/in-* erkannt; *in-* bei Verben als „un-“ gelesen (bei Adjektiven/Substantiven oft Verneinung: *īnfēlīx*, *iniūria*); Vokalschwächung übersehen (*efficere* ← *facere*).
- Didaktik `bedeutung-im-kontext`: Ein Wort hat in der Vokabelangabe mehrere Bedeutungen; das Signalwort im Satz (wer oder was betroffen ist, ein Ort) entscheidet. Lernende ordnen Sätze den Bedeutungen zu und schreiben die passende Übersetzung. Fehler: immer die erste Bedeutung der Vokabelangabe (*bellum gerere* „Krieg tragen“).
- Wörter (alle auf Wiktionary mit Längen geprüft): *abīre, adīre, adesse, exīre, redīre, addūcere, abdūcere, ēdūcere, redūcere, condūcere, dēdūcere, prōdūcere, convocāre, dēpōnere, impōnere, īnferre, accipere, recipere, excipere, incipere, efficere, prōcēdere, prōdesse, īnfēlīx, iniūria*; *petere* (aufsuchen, erstreben, bitten, angreifen), *colere* (bebauen, pflegen, verehren), *gerere* (tragen, führen, ausführen), *capere* (fassen, nehmen, fangen, erobern); Satzwörter *agricola, ager, deus, urbs, hostis, mīles, auxilium, pāx, bellum, arma, amīcitia*.
- Umfang: drin die acht Präfixe und drei bis vier mehrdeutige Verben; draußen Präfixe wie *sub, per, inter, ob, trāns* (später möglich), Suffixe (Kapitel 3), Wörterbuch (#537), Flexion (die Sätze nutzen nur Präsens 3. Person und Akkusativ, mit Übersetzungshilfe).
- Quellen: Karte `map/latein.yaml` (Stand 30.11.2026), en.wiktionary.org (Lemmata und Bedeutungen, geprüft 30.11.2026), Content-Guide der App. Nicht geprüft: Lehrpläne selbst (Strang-App).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: Muster des Content-Guides genügen) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Checkpoints bei mir wie gehabt: (a) Recherche + Plan – Recherche wird mit dem Plan gemeinsam gezeigt.

### Answers

- Kompetenzen und Stufe: (Creator) „Go für das Inkrement 7-8 (#528, Kapitel 2 „Vorsilben und Bedeutung“: `wortbildung-praefixe`, `bedeutung-im-kontext`).“
- Hürden: (Plan der ersten Version, vom Creator bestätigt) ad-/af- nicht als dasselbe Präfix erkannt; „Präfix-Verben mit Vokalschwächung nicht erkannt (facere → efficere)“; *in-* bei Verben räumlich, bei Adjektiven/Nomen oft Verneinung; erste statt passender Bedeutung.
- Umfang: zwei Seiten (Bauauftrag #528).
- Aussehen und Begriffe: unverändert (Creator: „Den Wortbaum aus Kapitel 1 weiterwachsen lassen“).

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente und keine interaktive Übung) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja – Plan und Content-Methode freigegeben. 8 Präfixe reichen, sub- weglassen. Korrektur: Mīlitēs hostēs petunt ist mehrdeutig, durch eindeutigen Satz ersetzen und alle Sätze auf Nom./Akk.-Doppeldeutigkeit prüfen.

### Content method

Muster des Content-Guides, keine neue Komponente. Seitenaufbau wie Kapitel 1: `einstieg` → Erklärung mit Baum → `uebung` → `weiter`; am Kapitelende Rückblick mit `baum-kapitel-2.svg`. Neue gemeinsame Regeln angewandt: richtige Option an wechselnden Positionen, `true-false` mit `hint`, Schreibaufgaben mit `mistakes`, bei `choice` ist `mistakes.answer` das Lückenwort, Regel- und Fehlertexte nie mit dem abgefragten Wort, römische Namen im deutschen Text deutsch, jeder lateinische Satz auf Kongruenz geprüft.

**Seite `praefixe`** (Baustein `wortbildung-praefixe`)
- Einstieg: *abīre* und *adīre* – wohin gehst du bei *adīre*? (Auswahl, Grund im `info`).
- Erklärung: Definitionen Präfix, Grundwort. Tabelle (2 Spalten) der acht Präfixe, alle Beispiele aus der Familie *dūcere* (*ab-dūcere, ad-dūcere, con-dūcere, dē-dūcere, ē-dūcere, prō-dūcere, re-dūcere*) und *īn-ferre*. Ein Satz zur Erinnerung an Assimilation und Vokalschwächung. Hinweis *in-*: bei Verben räumlich, bei Adjektiven/Substantiven oft „un-“. Beispielkasten: Die wörtliche Bedeutung ist ein Startpunkt (*adesse* „dabei sein“ → „helfen“, *incipere* „anfangen“).
- Baum: `baum-praefixe.svg`, linker Ast mit *ac-cipere, re-cipere, in-cipere*, am zweiten Baum *ē-dūcere, ad-dūcere*. Lernhandlung: Lernende sehen, dass ein Präfix ein neuer Zweig an derselben Wurzel ist, und lesen ab, welcher Kern im Zweig steckt. Die Übungen fragen keines dieser Wörter.
- Übungen: (1) Zuordnung Verb → Bedeutung (*abīre, exīre, redīre, convocāre, dēpōnere*), (2) Schreiben: zerlegen in Präfix-Grundwort (*impōnere, afferre, efficere, prōcēdere, dēpōnere*) mit `mistakes` für *im-*, *af-*, *ef-*, *-ficere*, (3) Schreiben: bauen aus Bedeutung und Grundwort (*weggehen, hinausgehen, zurückgehen* aus *īre*; *vorrücken* aus *cēdere*), `mistakes` für *reīre*, falsches Präfix, (4) Mehrfachwahl: Wo heißt *in-* „un-“? (*īnfēlīx, iniūria* gegen *īnferre, inīre*), (5) Wahr/falsch mit `hint`: Ein Präfix behält immer seine Form.

**Seite `bedeutung-im-kontext`** (Baustein `bedeutung-im-kontext`)
- Einstieg: *Rōmānī bellum gerunt* – „tragen“, „führen“ oder „fangen“? (Auswahl).
- Erklärung: Text zum Bedeutungsfächer; Baum `baum-bedeutung-im-kontext.svg` mit dem Blatt *capere* und seinen Bedeutungen (fassen · nehmen · fangen · erobern), Bildunterschrift mit *Rōmānī urbem capiunt* „Die Römer erobern die Stadt“. Lernhandlung: Ein Blatt trägt mehrere Bedeutungen; welche gilt, zeigt der Satz. `vocabulary` mit *petere, colere, gerere* (alle Bedeutungen) und den Satzwörtern. Beispielkasten „So findest du die passende Bedeutung“ in drei Schritten, Beispiel *Rōmānī deōs colunt* (verehren).
- Übungen: (1) Zuordnung Satz → Bedeutung von *petere* (angreifen, aufsuchen, bitten um, erstreben), (2) `choice` in der deutschen Übersetzung für *colere* und *gerere* (*Agricola agrum colit*, *Amīcus amīcitiam colit*, *Mīles arma gerit*), (3) Schreiben: passende Bedeutung als Grundform (*Rōmānī pācem petunt*, *Cōnsul bellum gerit*, *Agricolae deōs colunt*) mit `mistakes` (erste Bedeutung), (4) Wahr/falsch mit `hint`: immer die erste Bedeutung.
- Ende: Rückblick mit `baum-kapitel-2.svg`.

**Voraussetzungen außerhalb der App:** keine; die Seiten nennen Assimilation und Vokalschwächung in einem Satz, damit sie ohne Kapitel 1 verständlich sind.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice wortbildung-praefixe: Seite vorsilben-und-bedeutung/praefixe (Musterseite), Kapitel 2 in app.yaml, Baum mit Präfix-Zweigen; schreibe ich selbst, kein Sub-Agent (gemeinsame Dateien)
- [x] Slice bedeutung-im-kontext: Seite vorsilben-und-bedeutung/bedeutung-im-kontext mit Kapitel-Rückblick; schreibe ich selbst nach der Musterseite, kein Sub-Agent (zwei Seiten, eine Kette)
<!-- tasks: slices (2 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Musterseite praefixe: Ja, freigegeben – bedeutung-im-kontext nach diesem Muster. Alle Sätze auf Nom./Akk.-Doppeldeutigkeit prüfen; jede Bedeutung nur in einem Satz mit genau einer Lesart.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Merge liegt jetzt beim Menschen. – Der Mensch hat PR #2 am 01.12.2026 per Squash zusammengeführt (main = 35322b1).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: main nur per PR; der Plan geht über increment/retro-7-8 mit eigenem PR) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: den Listing-PR an lernapps/apps stellt der Creator über seinen Fork) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Listing-PR lernapps/apps#1065 aktualisiert, Listing-Prüfung bestanden; Merge entscheidet lernapps.net.
- [x] (skipped: main nur per PR; der Plan geht über increment/retro-7-8 mit PR #3) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints Recherche + Plan (gemeinsam, auf Wunsch des Creators), Musterseite und Veröffentlichen bestanden; veröffentlicht unter https://rdmueller.github.io/latein-wortbaum/ (main 35322b1, Squash-Merge durch den Menschen). Entry-Änderung (grades [6, 7, 8, 9], summary, keywords) an den Creator; den Listing-PR stellt der Creator.

### Creator turns after the plan

3 Nachrichten nach der Bestätigung: (1) Musterseite freigegeben, Hinweis auf eindeutige Sätze für Seite 2, (2) Hinweis Tooling-Update (war schon erledigt), (3) Entry und Regeln übernommen, „nichts mehr pushen“, Ablauf nach dem Merge.

### Where I had to guess

- Präfix-Auswahl: acht Präfixe ohne *sub, per, inter, ob, trāns* (vom Creator bestätigt).
- Übungswörter *petere, colere, gerere*, *capere* als Bildbeispiel.
- Branch `increment/7-8` statt `increment/02-praefixe-kontext` (Vorgabe des Creators); Plan-Task „git switch -c increment/<NN>-<short name>“ passt nicht wörtlich.
- Die SVG-Bilder von Kapitel 1 wurden ebenfalls angepasst (unten 50 px Rand, Legende blass/kräftig), weil die neue gemeinsame Regel alle Bilder betrifft; Texte von Kapitel 1 unverändert.
- Tooling: `lernapps update` ersetzte `.claude/skills/*` durch Symlinks (großer Diff, sonst gleich).
- Tooling: Lange Bedeutungslisten in `vocabulary` brechen bei 360 px mit breiten Abständen um; Zuordnung und Reihenfolge melden Fehler nur als „x von y“.
- Der Plan-Commit läuft nicht direkt auf main, sondern über den Branch `increment/retro-7-8` mit eigenem PR (Vorgabe des Creators).

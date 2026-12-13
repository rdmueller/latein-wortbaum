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
failedChecks: {}
---

# Increment: feedback-aussprache

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Korrektur nach dem ersten Feedback (#5): Die Ausspracheseite sagt klar, wie Lernende in diesen Apps sprechen, trennt die andere Schulaussprache sichtbar ab, erklärt die Paenultima zuerst auf Deutsch und zeigt Fall 3 der Betonungsregel an einem Wort mit vier Silben.

## Key decisions

- Kein neuer Baustein, keine neue Seite: nur `lesen-lernen-ordnen/aussprache` und die Stellen der App, die „Paenultima“ ohne deutsches Wort nennen (Creator, Issue #5).
- Aufbau Aussprache: (a) Tabelle „So sprichst du in diesen Apps“ (2 Spalten, Beispiel in Spalte 2), v wie deutsches w; (b) eigener Kasten „Eine andere Schulaussprache“ mit den Unterschieden; (c) Satz „Welche Aussprache deine Klasse nutzt, sagt dir deine Lehrkraft. Betonung und Längen sind in beiden gleich.“; (d) Randbemerkung zum englischen w außerhalb der Tabelle (Creator).
- „die vorletzte Silbe (Paenultima)“: zuerst Deutsch, Fachwort zusätzlich, überall in der App (Creator).
- Viersilbiges Beispiel für Fall 3: *fa-MI-li-a* (Wiktionary: familia, kurzes i in -li-) statt *agricola*, weil *agricola* eine Muta-cum-liquida-Grenze hat (guess).
- Kein `scope` (wie bisher).
- Branch `fix/feedback-aussprache`, PR mit „Closes #5“ (Creator).

## Notes

- Issue #5, drei Notizen des Menschen: (1) Tabelle mischt zwei Regeln, „wie spreche ich es denn nun richtig in der Schule aus?“; (2) „Was ist denn die Paenultima?“; (3) „Ich betone die drittletzte? Also die erste?“ (bei *capere*).
- Stellen mit „Paenultima“: `aussprache.yaml` (description, Definition, Regelkasten, Zuordnung, Ende), `vokabeln-lernen.yaml` (info zu *dux*), `lautgesetze.yaml` (Ablenker „Paenultima-Regel“). Die Selbsteinschätzung zeigt die Übungen dieser Seiten, ändert sich also mit.
- Einstieg (*Cicerō*): „die Römer selbst sagten k“ bleibt stimmig, weil die Seite auch in der neuen Tabelle c = k lehrt; die Option „Zizero“ verweist auf die andere Schulaussprache im Kasten.
- Wörter: *familia, familiae f.* (Wiktionary: familia<1>), Silben fa-mi-li-a, vorletzte Silbe *li* kurz → drittletzte *MI* betont.
- Umfang: keine neuen Übungen, keine neuen Bilder außer der Bildunterschrift zu *capere*.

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
- [x] (skipped: keine neue Art von Inhalt) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Checkpoints: Plan kurz an mich, dann Veröffentlichen – Recherche und Plan werden gemeinsam gezeigt.

### Answers

- Auftrag: (Creator) „Bevor Kapitel 3 kommt, gibt es einen Fix aus dem ersten Feedback des Menschen. Es steht als Issue … #5“ mit den Punkten Aussprache-Aufbau (a–d), „die vorletzte Silbe (Paenultima)“, viersilbiges Wort in Fall 3.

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
- [x] (skipped: keine neue Komponente) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zum Plan, auch zu familia statt agricola. Regeln 97–99 anwenden; übrige Seiten auf 97 prüfen, Kleines in denselben PR.

### Content method

Muster des Content-Guides, nichts Neues. Auf `aussprache`:
- Abschnitt `laute`: Satz „So sprichst du in diesen Apps:“ → Tabelle (2 Spalten: Schreibung | so sprichst du, mit Beispiel) c/ch = k, ae = ai, oe = oi, au, v = deutsches w, qu = kw, s scharf → Kasten „Eine andere Schulaussprache“ (c vor e, i, ae, oe wie z; ae wie ä; oe wie ö; ti vor Vokal wie zi) mit dem Satz zur Lehrkraft → Kasten „Wie sprachen die Römer?“ mit dem Satz zum englischen w (Randbemerkung). Definition Länge bleibt.
- Abschnitt `regel`: Definition „Paenultima: die vorletzte Silbe eines Wortes …“; Regelkasten „Die Regel der vorletzten Silbe (Paenultima-Regel)“ mit Fällen „Die vorletzte Silbe ist lang/kurz“, Fall 3 mit *DO-mi-nus* und *fa-MI-li-a* und dem Satz „Bei drei Silben ist die drittletzte zugleich die erste, bei längeren Wörtern nicht.“ Bildunterschrift *capere*: „… betonst du die drittletzte Silbe, bei diesem dreisilbigen Wort ist das die erste: KA-pe-re“.
- Übungen: Zuordnung mit „langer Vokal in der vorletzten Silbe“ usw.; Meldungen sagen „vorletzte Silbe“.
- `vokabeln-lernen` (info zu *dux*) und `lautgesetze` (Ablenker) sagen „Regel der vorletzten Silbe“.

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
- [x] Slice Feedback #5: aussprache.yaml neu gegliedert (Tabelle So sprichst du in diesen Apps, Kasten andere Schulaussprache, Randbemerkung v), vorletzte Silbe (Paenultima) überall, familia in Fall 3, Bildunterschrift capere; dazu vokabeln-lernen.yaml und lautgesetze.yaml; schreibe ich selbst
<!-- tasks: slices (1 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Checkpoints: Plan kurz an mich, dann Veröffentlichen – die Seite folgt dem bestehenden Muster und wird im Veröffentlichen-Checkpoint gezeigt.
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
      Creator: Ja, darf online gehen. Ich gebe den PR an den Menschen zum Mergen.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert: keine neuen Klassenstufen und keine neue Zusammenfassung) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: main nur per PR; der Plan geht über fix/retro-feedback-aussprache mit eigenem PR) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Eintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Katalog-Eintrag im Fork steht auf commit 5dd1f92, Listing-Prüfung bestanden; der offene PR in lernapps/apps übernimmt das automatisch. „list“ abhaken.
- [x] (skipped: main nur per PR; der Plan geht über fix/retro-feedback-aussprache mit PR #7) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints Plan (Recherche gemeinsam gezeigt) und Veröffentlichen bestanden; veröffentlicht unter https://rdmueller.github.io/latein-wortbaum/ (main 5dd1f92, Squash-Merge durch den Menschen); Issue #5 geschlossen.

### Creator turns after the plan

2 Nachrichten nach der Bestätigung: (1) Regeln 97–99, übrige Seiten auf Regel 97 prüfen, (2) Freigabe zum Veröffentlichen, Runtime-Grenzen als Tooling-Funde notieren.

### Where I had to guess

- *familia* statt *agricola* als Wort mit vier Silben (vom Creator bestätigt).
- Regel 97 auf anderen Seiten: Angleichung (Assimilation), Wechsel von s zu r (Rhotazismus), Vorsilbe (Präfix); Schulwörter wie Substantiv, Adjektiv, Wortfeld blieben.
- Um unter 350 Wörtern Lesetext zu bleiben, wurden Einstieg, Definitionen und Schluss der Seite gekürzt.
- Funde an Tooling: (a) Zuordnung und Reihenfolge melden Fehler nur als „x von y richtig“, ohne Grund pro Eintrag; (b) die Reihenfolge-Aufgabe trennt bei 360 px Wörter mitten im Wort („Nachsehe-n“); (c) die Auswahllisten der Zuordnung schneiden lange Optionen bei 360 px ab; (d) die Startreihenfolge einer Reihenfolge-Aufgabe kann fast schon richtig sein.

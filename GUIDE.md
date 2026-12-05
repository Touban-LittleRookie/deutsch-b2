# Goethe B2 – Revision Guide

Exam: Goethe-Zertifikat B2, about 19 Feb 2027 (set the real date in the app: **Mehr → Prüfungsdatum**).
Pass: **60% in each module**. Modules can be passed separately; a failed module can be retaken on its own.

| Module | Time | Trained by |
|---|---|---|
| Lesen | 65 min | Lesen Deutsch Intensiv B1/B2, weekend tests |
| Hören | 40 min | Hören und Sprechen B1/B2 units, weekend tests |
| Schreiben | 75 min | 2 texts/week with Claude correction |
| Sprechen | ~15 min | Hören und Sprechen units + Claude examiner 2×/week |

## 1. Running the app

App link: **https://deutsch-b2-three.vercel.app/**

**Phone (main device):** open the link once in Chrome (Android) or Safari (iPhone), then install it:
- Android Chrome: menu ⋮ → **Add to Home screen / Install app**
- iPhone Safari: Share → **Add to Home Screen**

It then opens like an app and works offline.

**PC:** open the same link in Chrome/Edge (Edge: ⋯ → Apps → Install). Without internet: double-click `index.html` in this folder (works too, but it keeps its own separate progress).

Progress lives on each device separately. Learn on the phone. To move progress: **Mehr → Exportieren** on one device, **Importieren** on the other. Export once a week as a backup anyway.

**Updating the cards:** edit `data.js`, then `git commit -am "cards" && git push` in this folder. Phones get the update the next time the app opens with internet. Progress is kept: cards are matched by their German text, so don't change the German side of a card you've already learned.

## 2. Where the vocabulary comes from

1. **Built-in decks (1,351 cards in 12 grand topics, 100 subtopics):** organised like the **Rückblick / Wichtige Redemittel** pages of your books:
   - **K1–K8** follow Erkundungen B2. Each Kapitel has *Basiswortschatz* plus its Rückblick subtopics (e.g. K4: Am Telefon, Termine, Besprechungen, Studium …), with the matching Begegnungen B1 Redemittel merged in.
   - **A2 Grundlagen**: the 8 Rückblick pages of Begegnungen A2, to rebuild the basics you feel you've forgotten.
   - **Unregelmäßige Verben**: Perfekt mit sein, Starke Verben A2, Regelmäßige Verben A2 (with their typical objects: ein Formular ausfüllen, Geld einzahlen …), Starke Verben B1/B2, Modalverben, Reflexive Verben.
   - **Verben mit Präpositionen**: grouped by preposition + case (an + Dativ, auf + Akkusativ …).
   - **Redemittel (Prüfung)**: Erkundungen' Anhang. Meinung äußern, Zustimmen, Widersprechen, Grafik beschreiben, Beschwerde, Vortrag, Forumsbeitrag …

   **How to use it:** in the week of a Kapitel, open that topic and learn its subtopics one by one alongside the book. Keep *Redemittel* and the two verb decks running all the time, one subtopic every few days.
2. **Your own words from the books (most important):** while doing a Hören und Sprechen / Erkundungen / Lesen unit, mark words you didn't know (yellow/red). After the unit add **max. ~10** to the app (**Wort** tab), always with article, plural, and preposition + case, plus a sentence from the book. Your own words are shown before the starter cards.

Don't add words you understood easily. The goal is the words you *missed*, not the whole book.

## 3. Daily review (20 min, every day, first thing)

- Open the app → **Lernen**. Do all due cards first, then new ones (20 new/day default).
- **Which side in front:** each topic page has a switch *Vorne: Deutsch / Englisch / Gemischt*. Redemittel and Verben mit Präpositionen start on *Englisch* (you produce the German, like in the exam); the other topics use the default from **Mehr**. Switch a Kapitel to *Englisch* or *Gemischt* once its words feel familiar (from about week 4).
- Say the answer **out loud** before revealing. Then rate honestly:
  - **Nochmal** – didn't know it (comes back in this session)
  - **Schwer** – knew it with effort · **Gut** – knew it · **Leicht** – instant
- Weeks 1–4: front = *Deutsch → Bedeutung*. From week 5: switch to *Bedeutung → Deutsch* (Mehr tab). That's what Sprechen and Schreiben need.
- 🔊 reads the word and sentence aloud. Repeat after it.
- Never skip a day. Missed days pile up; if you return to 150+ due cards, do 50 and set new cards to 0 until you're caught up.

## 4. Weekly rhythm (~90 min on workdays)

| | |
|---|---|
| Every day | Due cards (20 min) |
| Mon–Fri | The week's Kapitel: Erkundungen + its B1/B2 CORE units from your roadmap (A2 only for gaps, skip A1) |
| Mon–Fri | Grammar point of the week (Begegnungen/Erkundungen grammar section only) |
| Tue + Thu | 1 Schreiben task with Claude (Teil 1 one day, Teil 2 the other) |
| Wed + Fri | 1 Sprechen task with Claude |
| Weekend | Timed exam module (weeks 1–5), full mock exam (weeks 6–10) |

The week-by-week plan with grammar topics is in the app's **Plan** tab (current week highlighted).

## 5. Sprechen & Schreiben with Claude

Setup once (phone or PC Claude app):
1. **Projects → New project** "Goethe B2".
2. Open the app's **Sprechen** tab → **Kopieren** at *Projekt-Anweisung* → paste into the project's instructions.

Each session:
1. In the project, start a new chat. Copy a command from the Sprechen tab (e.g. `Sprechen Teil 1: Homeoffice – Zukunft der Arbeit?`) and send it.
2. Prepare like the exam: 15 min of notes, **keywords only**.
3. Answer using the **microphone/dictation button** – speak, don't type. Use a timer: Vortrag ~4 min.
4. Read the evaluation. Put every corrected phrase you got wrong into the app (**Wort** tab, deck RM or the Kapitel).
5. Keep a "Fehlerliste" note: your repeated mistakes. Read it before every mock exam.

Schreiben: write by hand or type **without help** within the exam time, then send it. Re-read your corrected texts in the last two weeks.

## 6. Mock exams

Free official practice sets: goethe.de → Deutsch lernen / Prüfungen → Goethe-Zertifikat B2 → Übungsmaterialien. Do them **timed, in one go, no phone**. Score each module; anything under 65% becomes next week's weekday focus.

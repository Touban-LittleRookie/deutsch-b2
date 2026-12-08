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

1. **Built-in decks (2,500 cards):** the **10 exam themes** from Herr Mohammed's material, in the same order as the Themenbuch (*00 DEUTSCH INTENSIV B2 NACH PRÜFUNGSTHEMEN (persönlich).pdf*): Thema 0 = *Redemittel (Prüfung)*, then T1 Arbeit und Beruf, T2 Studium, T3 Umwelt, T4 Konsum, T5 Medien, T6 Wohnen, T7 Gesundheit, T8 Reisen/Kultur/Freizeit, T9 Gesellschaft. Plus *Unregelmäßige Verben* and *Verben mit Präpositionen*. Inside each theme the subtopics run **by level**, from what you must already know up to B2:
   - **A1 · Menschen** – your Menschen summary notes, Lektionen 1–24 (mapped to the Erkundungen topic)
   - **A2 · Begegnungen A2** – your Kapitel notes (Wortschatz, Redemittel) + the book's Rückblick pages
   - **B1 · Begegnungen B1** – your B1 Kapitel notes + the book's Wichtige Redemittel; for T2 and T3 also the word lists of *Deutsch intensiv Wortschatz B1* (K5 Lernen, K9 Umwelt)
   - **B2 · Erkundungen B2** – the Rückblick subtopics, named with their old Kapitel (e.g. „Erkundungen K4 · Am Telefon“); for T1–T3 also the word lists of *Deutsch intensiv Wortschatz B2* (K7 Studium und Arbeit, K10 Umwelt und Zukunft)
   - **Basiswortschatz (Zusatz)** – extra B2 topic words written for this app, not from your books; do these last

   **How to use it:** in the week of a theme, open it and go top to bottom: close the A1/A2 gaps fast, then B1, then B2. Keep *Redemittel* and the two verb decks running all the time. In the first week, run through the A1 subtopics of every theme once (the B1/B2 books only review the level directly below, not A1).

   Your old progress, own words and per-topic settings moved over automatically from the old K1–K8 topics.

   **Learning a topic:** tap any subtopic to learn it, at any time. There's no daily limit inside a topic, and a finished subtopic simply opens again with its cards. The daily *Neue Karten pro Tag* setting only applies to the mixed **Lernen** button on the start page.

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
| Mon–Tue | The week's theme in the Themenbuch: Wortschatz B2, then B1 (A2 only for gaps) |
| Wed | That theme's exam tasks in the Mohammed-Mappe, timed |
| Thu | The Hören units listed on the theme page (Hören und Sprechen B1/B2) |
| Fri | 1 Schreiben task of the theme with Claude + the listed Schreiben units |
| Sat | Sprechen: Vortrag + Diskussion of the theme with Claude |
| Mon–Fri | Grammar point of the week (from the Plan tab) |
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

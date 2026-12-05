# Prompt for Stitch

Paste everything below the line into Stitch (Mobile, light + dark). Bring the result back (screenshots or exported HTML/CSS) and the app gets restyled to match. Only the look changes, not the features.

---

Design a mobile app called **"B2 Trainer"**: a focused flashcard and exam-prep app for one adult learner preparing for the Goethe-Zertifikat B2 German exam while working full-time. UI language: German. It should feel calm, serious and motivating, like a good paper notebook, not a game. No mascots, no confetti, no gamification clutter.

**Style: "Paper & Ink"**
- Background warm paper #F6F3EC, cards pure white, text near-black ink #16181D, secondary text #6B6A66, hairlines #E4DFD4.
- One accent: saffron #E2A11B (primary buttons, progress bars, active nav, due badges).
- Rating colours: Nochmal #C8402F, Schwer #B7791F, Gut #2F7D4F, Leicht #2C5E9E.
- German words and big numbers in a serif (Georgia / Source Serif); everything else in a clean sans (Inter / system).
- Rounded corners 16–20px, soft shadows, generous spacing, large touch targets (min 48px).
- Dark mode: background #121317, cards #1C1E24, text #F1EEE6, same saffron accent.

**Bottom navigation (5 tabs):** Lernen · Wort · Sprechen · Plan · Mehr

**Screens:**
1. **Lernen (home):** three stat tiles in a row: "77 Tage bis zur Prüfung", "34 fällig", "12 heute gelernt" (big serif numbers). A full-width saffron button "Lernen · 34 fällig · 20 neu". Section "Stapel": list of deck cards. Each has a small dark code tag (K1…K8, VB, VP, RM), a title ("Personen und Lebensläufe", "Unregelmäßige Verben", "Redemittel Prüfung"), a thin progress bar, "12/38 gesehen · 26 neu", and a saffron due-count badge.
2. **Review card:** top row with ✕ and "Personen und Lebensläufe · noch 23". A large white card filling ~half the screen with the German word centred in big serif ("der Lebenslauf, -¨e") and a hint "Antwort laut sagen, dann aufdecken". Saffron button "Aufdecken". **Revealed state:** below a short divider, the meaning in sans ("CV, résumé"), an italic serif example sentence, a speaker icon, and four equal rating buttons in a row: Nochmal / Schwer / Gut / Leicht.
3. **Wort (add word):** form with deck dropdown, "Deutsch", "Bedeutung", "Beispielsatz" (textarea), saffron "Speichern" button. Below, a list "Meine Wörter (14)" with word, meaning, deck tag and a delete icon.
4. **Sprechen:** numbered 4-step instructions for practising with an AI examiner, a card "Projekt-Anweisung" with a scrollable text preview and a "Kopieren" button. Then collapsible sections per Kapitel (K1…K8, Prüfung), each holding 5 lines of exam commands like "Sprechen Teil 1: Homeoffice – Zukunft der Arbeit?" with a small "Kopieren" button.
5. **Plan:** a card "Jeden Werktag (~90 Min.)" with 5 bullets, then a vertical timeline of 12 week cards (date range, title like "K4 Arbeit und Studium", "Grammatik: …", "Wochenende: FULL MOCK EXAM #1"). The current week has a saffron left border and "diese Woche"; past weeks are faded.
6. **Mehr (settings):** exam date picker, number input "Neue Karten pro Tag", select "Kartenseite vorne", toggle "Automatisch vorlesen", saffron "Speichern". Section "Backup" with "Exportieren" and "Importieren" buttons and a red text button "Alles zurücksetzen".
7. **Done state:** large ✓, "Fertig für jetzt", short text, button "Zur Übersicht".

Deliver all 7 screens in light mode and the Lernen + Review screens in dark mode.

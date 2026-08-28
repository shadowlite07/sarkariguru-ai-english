# SarkariGuru AI — English Trainer

A complete, offline-first English exam-prep trainer built for government exams (SSC, Bank, Railways, and more). Learn vocabulary, root words, idioms, grammar, and reading skills through **15 decks** of interactive flashcards — each card with an **English meaning, Hindi translation, and a memory trick** — backed by a **spaced-repetition revision system**. Everything runs in your browser with **no account and no backend**.

---

## ✨ Features

- **15 practice decks** covering the full English syllabus
  - Vocabulary, Synonyms, Root Words (OWS), Idioms, Fixed Prepositions
  - Spelling, Error Detection, PQRS, Fill-ups, Reading Comprehension (RC), Cloze Test
  - Active/Passive Voice (AV-PV), Sentence Improvement, Narration, Syno-Anto
- **7,000+ cards** with English meaning, Hindi translation, and memory tricks
- **Two learning modes**
  - **Learn** — browse the full table and mark cards easy / medium / hard
  - **Practice** — flip cards and test yourself
- **Spaced-repetition revision** (Days 1, 3, 7, 21) so cards resurface just before you forget them
- **Progress tracking & revision dashboard** per deck and per part
- **Done / Not-done filtering** and group theming
- **Offline-first** — once loaded, all data stays in your browser (localStorage)

---

## 🧰 Tech Stack

- **Vanilla HTML / CSS / JavaScript** — no framework, no build step
- **JSON** data files (one per part, listed in each deck's `data/index.json`)
- **localStorage** for progress, difficulty levels, and revision dates
- **Static site** — deploys anywhere that serves plain files

---

## 🗂 Project Structure

```
english/
├── index.html              # Landing page
├── decks.js                # Single source of truth for all decks
├── updates.json            # Changelog / feature notes
├── logo.svg                # Site logo & favicon
├── kade.html               # Promo / ad landing page
├── words/                  # Deck: Vocabulary
├── synonyms/               # Deck: Synonyms
├── ows/                    # Deck: Root Words
│   └── data/               #   JSON per thematic category + index.json
├── idioms/                 # Deck: Idioms
├── fixed_prepositions/     # Deck: Fixed Prepositions
├── spelling_mistakes/      # Deck: Spelling
├── spot_the_error/         # Deck: Error Detection
├── pqrs/                   # Deck: PQRS
├── fillups/                # Deck: Fill-ups
├── rc/                     # Deck: Reading Comprehension
├── cloze/                  # Deck: Cloze Test
├── av_pv/                  # Deck: Active/Passive Voice
├── sentence_improvement/   # Deck: Sentence Improvement
├── narration/              # Deck: Narration
└── syno_anto/              # Deck: Syno-Anto
```

Each deck folder contains its own `index.html` and a `data/` directory.

### Data format

Every part in a deck's `data/index.json` maps to a JSON array with one object per card:

```json
{
  "id": 1,
  "word": "Acrophobia",
  "english_meaning": "Fear of heights",
  "hindi_meaning": "ऊँचाई का डर",
  "trick": "ACRO (Crow) udta hai height par",
  "tag": "v0"
}
```

---

## 🚀 Getting Started

**Option A — Open locally**

Simply open `index.html` in a browser (a local server is recommended for clean file paths):

```bash
# from the project root
python -m http.server 8000
# then visit http://localhost:8000
```

**Option B — Run a local server**

```bash
npx serve .
```

---

## ☁️ Deploy to Cloudflare Pages

This is a fully static site, so deployment is trivial via **Cloudflare Pages**.

1. **Connect your Git repository** to Cloudflare Pages (or use Direct Upload).
2. Set the **build command** to empty / `none`.
3. Set the **build output directory** to the repository root (`.`).
4. Deploy — the site is served as static assets; no runtime required.

Alternatively, build a **[GitHub Actions workflow](https://developers.cloudflare.com/pages/get-started/git-integration/)** if you prefer CI-driven deploys.

---

## 👤 Adding or Editing Content

1. Drop your cards into `data/<part>.json` as an array of objects (see [Data format](#data-format)).
2. List the part in that deck's `data/index.json` with `id`, `name`, `icon`, `count`, and `tag`.
3. Reload the page — each part's card count is derived automatically.

> Every card should include `word`, `english_meaning`, `hindi_meaning`, and an optional `trick` for the spaced-repetition and difficulty system to work fully.

---

## 🔒 Privacy

No account, no server, no tracking. All learning progress is stored locally in your browser's `localStorage` and never leaves your device.

---

## 📄 License

This project is made available for personal and educational use. Content and assets are original to the project unless otherwise noted.

---

<p align="center">Built with care for government exam aspirants. 🇮🇳</p>

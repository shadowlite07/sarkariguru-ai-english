/* ============================================================
   decks.js — single source of truth for all 14 vocabulary decks.
   Include via <script src="decks.js"></script> (home page)
   or <script src="../decks.js"></script> (study pages).

   Exposes: window.DECKS, window.DECK_ICONS,
            window.deckNavHTML(currentFolder),
            window.deckGridHTML()
   ============================================================ */
(function () {
  "use strict";

  var DECKS = [
    { id: "words",               name: "Vocabulary",          folder: "words",               icon: "book",     count: "544 cards × 4 parts",              preview: "Core English words with Hindi meanings, tricks, and difficulty levels." },
    { id: "synonyms",            name: "Synonyms",            folder: "synonyms",            icon: "shuffle",  count: "2,992 cards × 45 parts",   preview: "Grouped synonym sets with sentences and context clues." },
    { id: "ows",                 name: "Root Words",          folder: "ows",                 icon: "sprout",   count: "2,250 cards × 28 parts",              preview: "One-word substitutions organized by 28 thematic categories." },
    { id: "idioms",              name: "Idioms",              folder: "idioms",              icon: "message",  count: "860 cards × 9 parts",             preview: "Common English idioms with meanings and Hindi explanations." },
    { id: "fixed_prepositions",  name: "Fixed Prepositions",  folder: "fixed_prepositions",  icon: "pin",      count: "500 cards × 5 parts",              preview: "Words that pair with specific prepositions — a recurring exam topic." },
    { id: "spelling_mistakes",   name: "Spelling",            folder: "spelling_mistakes",   icon: "pencil",   count: "105 cards × 2 parts",           preview: "Frequently misspelled words with options to test yourself." },
    { id: "spot_the_error",      name: "Error Detection",     folder: "spot_the_error",      icon: "search",   count: "15 cards",               preview: "Find grammatical errors in sentences — a staple of competitive exams." },
    { id: "pqrs",                name: "PQRS",                folder: "pqrs",                icon: "puzzle",   count: "25 cards",                  preview: "Paragraph, Question, Response, Statement — sentence arrangement practice." },
    { id: "fillups",             name: "Fill-ups",            folder: "fillups",             icon: "textFill", count: "70 cards × 2 parts",               preview: "Fill in the blanks with the right pair of words — context and vocabulary in one shot." },
    { id: "rc",                  name: "RC",                  folder: "rc",                  icon: "bookOpen", count: "1 card",              preview: "Reading comprehension — passage-based fill in the blanks with MCQ options and solutions." },
    { id: "cloze",               name: "Cloze Test",          folder: "cloze",               icon: "pencilSquare", count: "2 cards",           preview: "Passage-based fill in the blanks — pick the right word for each numbered blank." },
    { id: "av_pv",               name: "AV-PV",               folder: "av_pv",               icon: "refreshCw",   count: "10 cards",          preview: "Active Voice & Passive Voice — convert between voice forms with full solutions." },
    { id: "sentence_improvement", name: "Sentence Improvement", folder: "sentence_improvement", icon: "sparkles",  count: "2 cards",           preview: "Pick the best substitute for the underlined segment — grammar and usage." },
    { id: "narration",            name: "Narration",            folder: "narration",            icon: "speech",    count: "1 card",            preview: "Direct & Indirect speech — convert between narration forms with solutions." },
    { id: "syno_anto",            name: "Syno-Anto",            folder: "syno_anto",            icon: "shuffle",   count: "1 card",            preview: "Synonyms & Antonyms — every word with its friends and opposites." }
  ];

  var DECK_ICONS = {
    book:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    shuffle:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>',
    sprout:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>',
    message:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg>',
    pin:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="17" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24z"/></svg>',
    pencil:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
    search:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    puzzle:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02z"/></svg>',
    textFill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>',
    bookOpen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    pencilSquare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
    refreshCw:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    sparkles:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
    speech:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  /**
   * Build the <nav class="deck-nav"> HTML.
   * @param {string} currentFolder - folder name of the active page (e.g. "words"), or "" for none.
   * @param {string} [base=""] - prefix for hrefs (e.g. "../" from study pages).
   */
  function deckNavHTML(currentFolder, base) {
    base = base || "";
    var h = '<nav class="deck-nav" aria-label="All decks">';
    for (var i = 0; i < DECKS.length; i++) {
      var d = DECKS[i];
      var href = base + d.folder + "/index.html";
      var current = d.folder === currentFolder ? ' aria-current="page"' : "";
      h += '<a href="' + href + '"' + current + '>' + esc(d.name) + '</a>';
    }
    h += '</nav>';
    return h;
  }

  /**
   * Build the home-page deck grid HTML (deck cards + ad card at the end).
   */
  function deckGridHTML() {
    var h = "";
    for (var i = 0; i < DECKS.length; i++) {
      var d = DECKS[i];
      var icon = DECK_ICONS[d.icon] || "";
      h += '<a class="deck-card" href="' + d.folder + '/index.html">' +
        '<span class="deck-card__icon">' + icon + '</span>' +
        '<span class="deck-card__name">' + esc(d.name) + '</span>' +
        '<span class="deck-card__count">' + esc(d.count) + '</span>' +
        '<span class="deck-card__preview">' + esc(d.preview) + '</span>' +
        '</a>';
    }
    return h;
  }

  /* --- export --- */
  window.DECKS = DECKS;
  window.DECK_ICONS = DECK_ICONS;
  window.deckNavHTML = deckNavHTML;
  window.deckGridHTML = deckGridHTML;
})();

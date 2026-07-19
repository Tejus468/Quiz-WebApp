/* =====================================================================
   Quizly — Modern Knowledge Platform · application logic (vanilla JS)
   Modules:
     1. Question bank      2. Config + icons     3. State
     4. DOM cache          5. Screen router      6. Landing setup
     7. Quiz engine        8. Streak system      9. Timer
    10. Results + stats   11. Achievements      12. Analytics
    13. Review            14. Leaderboard        15. Keyboard
    16. Sound             17. Theme + prefs      18. Confetti
   ===================================================================== */

/* =====================================================================
   1. QUESTION BANK   BANK[category][difficulty] = [{ q, options, answer, explanation }]
   ===================================================================== */
const BANK = {
  web: {
    easy: [
      { q: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"],
        answer: 0, explanation: "HTML stands for HyperText Markup Language — the standard markup language for browser documents." },
      { q: "Which CSS property changes text colour?",
        options: ["font-color", "text-color", "color", "foreground"],
        answer: 2, explanation: "The `color` property sets the colour of an element's text content." },
      { q: "Which tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<nav>"],
        answer: 1, explanation: "The `<a>` (anchor) tag with its `href` attribute defines a hyperlink." },
      { q: "Where is CSS placed to apply across a whole site most efficiently?",
        options: ["Inline on each element", "In an external stylesheet", "In a <script> tag", "In the URL"],
        answer: 1, explanation: "An external stylesheet is cached and reused across pages — the most maintainable approach." },
      { q: "Which attribute makes an image accessible to screen readers?",
        options: ["title", "src", "alt", "aria"],
        answer: 2, explanation: "The `alt` attribute provides alternative text describing an image for assistive technology." },
    ],
    medium: [
      { q: "Which CSS layout system is one-dimensional (a single row or column)?",
        options: ["Grid", "Flexbox", "Float", "Table"],
        answer: 1, explanation: "Flexbox lays content along a single main axis; CSS Grid is the two-dimensional system." },
      { q: "What does `box-sizing: border-box` do?",
        options: ["Removes all borders", "Includes padding and border in the element's width", "Centres the box", "Adds a shadow"],
        answer: 1, explanation: "With `border-box`, the declared width includes padding and border, simplifying layout maths." },
      { q: "Which HTTP status code means 'Not Found'?",
        options: ["200", "301", "404", "500"],
        answer: 2, explanation: "404 indicates the server could not find the requested resource." },
      { q: "What is the purpose of a media query?",
        options: ["Play audio", "Apply styles conditionally based on device traits", "Fetch data", "Compress images"],
        answer: 1, explanation: "Media queries apply CSS only when conditions like viewport width are met — the basis of responsive design." },
      { q: "Which element is semantically correct for main navigation links?",
        options: ["<div>", "<section>", "<nav>", "<aside>"],
        answer: 2, explanation: "The `<nav>` element is the semantic landmark for major navigation blocks." },
    ],
    hard: [
      { q: "In the CSS cascade, which has the highest specificity?",
        options: ["An element selector", "A class selector", "An ID selector", "The universal selector *"],
        answer: 2, explanation: "ID selectors outrank classes and element selectors; only inline styles and !important beat them." },
      { q: "What does CORS protect against?",
        options: ["SQL injection", "Unauthorised cross-origin requests", "XSS in templates", "Slow DNS lookups"],
        answer: 1, explanation: "Cross-Origin Resource Sharing controls which origins may read responses from another origin." },
      { q: "Which `position` value fixes an element relative to the viewport?",
        options: ["relative", "absolute", "fixed", "sticky"],
        answer: 2, explanation: "`fixed` positions relative to the viewport and stays put during scroll." },
      { q: "What is the critical rendering path primarily concerned with?",
        options: ["Database indexing", "Steps the browser takes to turn HTML/CSS/JS into pixels", "Routing tables", "Caching headers only"],
        answer: 1, explanation: "It is the sequence (DOM, CSSOM, render tree, layout, paint) the browser follows to first render." },
      { q: "Which technique helps prevent layout shift from web fonts?",
        options: ["font-display: swap", "text-transform", "letter-spacing", "white-space: nowrap"],
        answer: 0, explanation: "`font-display: swap` shows fallback text immediately and swaps in the web font once loaded." },
    ],
  },

  javascript: {
    easy: [
      { q: "Which keyword declares a block-scoped variable that can be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: 1, explanation: "`let` is block-scoped and reassignable; `const` is block-scoped but not reassignable." },
      { q: "What is the result of `typeof []`?",
        options: ["'array'", "'object'", "'list'", "'undefined'"],
        answer: 1, explanation: "Arrays are objects in JavaScript, so `typeof []` returns 'object'." },
      { q: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0, explanation: "`push()` appends to the end; `pop()` removes from the end." },
      { q: "How do you write a single-line comment?",
        options: ["# comment", "// comment", "<!-- comment -->", "/* comment"],
        answer: 1, explanation: "`//` begins a single-line comment in JavaScript." },
      { q: "Which value is 'falsy'?",
        options: ["'0'", "[]", "0", "'false'"],
        answer: 2, explanation: "The number 0 is falsy. The string '0', an empty array, and the string 'false' are all truthy." },
    ],
    medium: [
      { q: "What does `'5' + 3` evaluate to?",
        options: ["8", "'53'", "53", "NaN"],
        answer: 1, explanation: "The `+` operator with a string coerces the number to a string, producing '53'." },
      { q: "What does `Array.prototype.map` return?",
        options: ["The original array", "A new array of transformed values", "undefined", "A single value"],
        answer: 1, explanation: "`map` returns a new array with the callback applied to each element; it does not mutate the original." },
      { q: "What is a closure?",
        options: ["A way to close the browser", "A function bundled with its surrounding scope", "A type of loop", "A CSS feature"],
        answer: 1, explanation: "A closure is a function that retains access to variables from the scope in which it was created." },
      { q: "What does `===` check that `==` does not?",
        options: ["Only value", "Value and type without coercion", "Reference only", "Nothing different"],
        answer: 1, explanation: "`===` is strict equality: it compares value and type without performing type coercion." },
      { q: "Which statement about `Promise` is correct?",
        options: ["It runs synchronously", "It represents a future value from an async operation", "It blocks the main thread", "It replaces variables"],
        answer: 1, explanation: "A Promise represents the eventual result (or failure) of an asynchronous operation." },
    ],
    hard: [
      { q: "What is the output of `console.log(0.1 + 0.2 === 0.3)`?",
        options: ["true", "false", "NaN", "undefined"],
        answer: 1, explanation: "Floating-point rounding makes 0.1 + 0.2 equal 0.30000000000000004, so the comparison is false." },
      { q: "Inside a plainly-called regular function (non-strict), `this` refers to…",
        options: ["The function itself", "The global object", "undefined", "The caller's parent"],
        answer: 1, explanation: "A plain call in non-strict mode binds `this` to the global object; strict mode gives undefined." },
      { q: "What does the event loop process when the call stack is empty?",
        options: ["The garbage collector", "Queued microtasks then macrotasks", "Only timers", "Nothing"],
        answer: 1, explanation: "It drains the microtask queue, then takes one macrotask, and repeats." },
      { q: "Which best describes prototypal inheritance?",
        options: ["Classes copy methods at creation", "Objects delegate to a linked prototype object", "Inheritance is impossible in JS", "Only arrays inherit"],
        answer: 1, explanation: "Objects link to a prototype; property lookups walk up the prototype chain via delegation." },
      { q: "What does `Object.freeze(obj)` guarantee?",
        options: ["Deep immutability", "Shallow immutability of the object's own properties", "Faster access", "Automatic cloning"],
        answer: 1, explanation: "It prevents adding, removing, or changing own properties, but nested objects stay mutable." },
    ],
  },

  cs: {
    easy: [
      { q: "What is the base of the binary number system?",
        options: ["2", "8", "10", "16"], answer: 0, explanation: "Binary is base-2, using only the digits 0 and 1." },
      { q: "What does CPU stand for?",
        options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Control Processing Unit"],
        answer: 1, explanation: "CPU stands for Central Processing Unit — the component that executes instructions." },
      { q: "Which data structure works on Last-In-First-Out?",
        options: ["Queue", "Stack", "Array", "Tree"], answer: 1, explanation: "A stack is LIFO: the last item pushed is the first popped." },
      { q: "What does RAM primarily provide?",
        options: ["Permanent storage", "Temporary working memory", "Network access", "Display output"],
        answer: 1, explanation: "RAM is volatile working memory used by running programs; it clears when powered off." },
      { q: "A bit can hold how many distinct values?",
        options: ["1", "2", "8", "10"], answer: 1, explanation: "A single bit holds two values, 0 or 1." },
    ],
    medium: [
      { q: "What is the time complexity of binary search on a sorted array?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answer: 1, explanation: "Binary search halves the search space each step, giving logarithmic O(log n) time." },
      { q: "Which structure is ideal for First-In-First-Out processing?",
        options: ["Stack", "Queue", "Heap", "Graph"], answer: 1, explanation: "A queue is FIFO: items leave in the same order they arrived." },
      { q: "What does an operating system primarily manage?",
        options: ["Only the keyboard", "Hardware resources and processes", "Only internet traffic", "Spreadsheets"],
        answer: 1, explanation: "The OS schedules processes and manages memory, devices, and other hardware resources." },
      { q: "In Big-O, which growth is worst for large n?",
        options: ["O(log n)", "O(n)", "O(n²)", "O(1)"], answer: 2, explanation: "O(n²) grows faster than linear or logarithmic growth as n increases." },
      { q: "What is a hash function used for in a hash table?",
        options: ["Sorting data", "Mapping keys to bucket indices", "Encrypting passwords only", "Compressing files"],
        answer: 1, explanation: "A hash function maps keys to indices, enabling average O(1) lookups." },
    ],
    hard: [
      { q: "Which algorithm finds the shortest path in a weighted graph with non-negative edges?",
        options: ["Depth-First Search", "Dijkstra's algorithm", "Bubble sort", "Binary search"],
        answer: 1, explanation: "Dijkstra's algorithm computes shortest paths from a source across non-negative weighted edges." },
      { q: "What does a deadlock describe?",
        options: ["A CPU overheating", "Processes each waiting on resources held by the others", "A full hard drive", "A syntax error"],
        answer: 1, explanation: "Deadlock occurs when processes hold resources and wait on each other, so none can proceed." },
      { q: "Which sorting algorithm has guaranteed O(n log n) worst-case time?",
        options: ["Quick sort", "Merge sort", "Insertion sort", "Bubble sort"],
        answer: 1, explanation: "Merge sort always runs in O(n log n); quicksort can degrade to O(n²) in the worst case." },
      { q: "What is the space advantage of an in-place algorithm?",
        options: ["It uses O(1) extra space", "It is always faster", "It needs more memory", "It avoids recursion"],
        answer: 0, explanation: "An in-place algorithm uses only a constant amount of extra memory beyond the input." },
      { q: "In concurrency, what does a mutex provide?",
        options: ["Faster CPU clock", "Mutual exclusion for a shared resource", "More RAM", "Network encryption"],
        answer: 1, explanation: "A mutex enforces mutual exclusion so only one thread accesses a critical section at a time." },
    ],
  },

  general: {
    easy: [
      { q: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1, explanation: "Mars appears red because of iron oxide (rust) covering its surface." },
      { q: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"], answer: 2, explanation: "There are seven continents: Africa, Antarctica, Asia, Europe, North America, Oceania, and South America." },
      { q: "What is the largest ocean?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, explanation: "The Pacific Ocean is the largest and deepest of Earth's oceans." },
      { q: "Which gas do plants primarily absorb for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], answer: 2, explanation: "Plants absorb carbon dioxide and release oxygen during photosynthesis." },
      { q: "What is the chemical symbol for water?",
        options: ["O2", "H2O", "CO2", "NaCl"], answer: 1, explanation: "Water is H₂O: two hydrogen atoms bonded to one oxygen atom." },
    ],
    medium: [
      { q: "Who painted the Mona Lisa?",
        options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], answer: 1, explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century." },
      { q: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"], answer: 2, explanation: "2 is the smallest prime, and the only even prime number." },
      { q: "Which language has the most native speakers worldwide?",
        options: ["English", "Hindi", "Spanish", "Mandarin Chinese"], answer: 3, explanation: "Mandarin Chinese has the largest number of native speakers globally." },
      { q: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], answer: 2, explanation: "Mitochondria generate most of the cell's ATP, its chemical energy." },
      { q: "Which country gifted the Statue of Liberty to the USA?",
        options: ["Britain", "France", "Spain", "Italy"], answer: 1, explanation: "France gave the Statue of Liberty to the United States in 1886." },
    ],
    hard: [
      { q: "What is the speed of light in a vacuum (approximately)?",
        options: ["300,000 km/s", "150,000 km/s", "1,080 km/h", "30,000 km/s"], answer: 0, explanation: "Light travels at roughly 299,792 km/s — about 300,000 km/s — in a vacuum." },
      { q: "Which element has the atomic number 1?",
        options: ["Helium", "Hydrogen", "Oxygen", "Carbon"], answer: 1, explanation: "Hydrogen has atomic number 1, with a single proton." },
      { q: "In which year did the first human land on the Moon?",
        options: ["1965", "1969", "1972", "1959"], answer: 1, explanation: "Apollo 11 landed humans on the Moon on 20 July 1969." },
      { q: "What is the hardest known naturally occurring material?",
        options: ["Quartz", "Steel", "Diamond", "Titanium"], answer: 2, explanation: "Diamond, a form of carbon, is the hardest known natural material." },
      { q: "Which scientist proposed the theory of general relativity?",
        options: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Galileo Galilei"], answer: 2, explanation: "Albert Einstein published the general theory of relativity in 1915." },
    ],
  },
};

/* =====================================================================
   2. CONFIG + ICONS
   ===================================================================== */
const CATEGORY_LABELS = { web: "Web Development", javascript: "JavaScript", cs: "Computer Science", general: "General Knowledge" };
const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS);
const DIFFICULTY_CONFIG = {
  easy:   { label: "Easy",   seconds: 30, base: 10 },
  medium: { label: "Medium", seconds: 25, base: 15 },
  hard:   { label: "Hard",   seconds: 20, base: 20 },
};
const OPTION_KEYS = ["A", "B", "C", "D"];
const STREAK_BONUS = 5;          // points awarded per correct answer once a streak of 2 is active
const LEADERBOARD_KEY = "quizly.leaderboard";
const HISTORY_KEY = "quizly.history";
const PREFS_KEY = "quizly.prefs";

// Inline SVG icons (stroke = currentColor). Injected into [data-icon] elements.
const ICONS = {
  web: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  javascript: '<path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/>',
  cs: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  general: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
  gauge: '<circle cx="12" cy="12" r="2"/><path d="M13.4 12.6 19 7"/><path d="M3 17a9 9 0 1 1 18 0"/>',
  star: '<path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6L12 2z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  x: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
  flame: '<path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1 .6-2 .6-2S6 11 6 14a6 6 0 0 0 12 0c0-5-6-12-6-12z"/>',
};
function svgIcon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}
function injectIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = svgIcon(el.dataset.icon); });
}

/* =====================================================================
   3. STATE
   ===================================================================== */
const state = {
  player: "", category: "web", difficulty: "easy",
  questions: [], answers: [], currentIndex: 0,
  score: 0, streak: 0, bestStreak: 0,
  quizStart: 0, soundOn: true, timerId: null, timeLeft: 0,
  lastEntry: null,
};

/* =====================================================================
   4. DOM CACHE
   ===================================================================== */
const $ = (sel) => document.querySelector(sel);
const screens = {
  landing: $("#screen-landing"), quiz: $("#screen-quiz"),
  results: $("#screen-results"), review: $("#screen-review"),
  leaderboard: $("#screen-leaderboard"),
};
let currentScreen = "landing";

/* =====================================================================
   5. SCREEN ROUTER
   ===================================================================== */
function showScreen(name) {
  currentScreen = name;
  Object.entries(screens).forEach(([key, el]) => {
    const active = key === name;
    el.hidden = !active;
    el.classList.toggle("screen--active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =====================================================================
   6. LANDING SETUP
   ===================================================================== */
function initLanding() {
  setupChipGroup("#categoryGroup", "category", "category");
  setupChipGroup("#difficultyGroup", "difficulty", "difficulty");

  $("#startBtn").addEventListener("click", startQuiz);
  $("#playerName").addEventListener("keydown", (e) => { if (e.key === "Enter") startQuiz(); });
  $("#viewLeaderboardBtn").addEventListener("click", () => { renderLeaderboard(); showScreen("leaderboard"); });
}

// Turns a set of buttons into a single-select radio group bound to state[stateKey]
function setupChipGroup(groupSel, dataAttr, stateKey) {
  const group = $(groupSel);
  group.querySelectorAll("[role='radio']").forEach((chip) => {
    chip.addEventListener("click", () => {
      group.querySelectorAll("[role='radio']").forEach((c) => c.setAttribute("aria-checked", "false"));
      chip.setAttribute("aria-checked", "true");
      state[stateKey] = chip.dataset[dataAttr];
      playSound("click");
    });
  });
}

/* =====================================================================
   7. QUIZ ENGINE
   ===================================================================== */
function startQuiz() {
  const name = $("#playerName").value.trim();
  const errorEl = $("#nameError");
  if (!name) { errorEl.textContent = "Please enter your name to begin."; $("#playerName").focus(); return; }
  errorEl.textContent = "";

  // Fresh run
  state.player = name;
  state.questions = [...BANK[state.category][state.difficulty]];
  state.answers = new Array(state.questions.length).fill(undefined);
  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.quizStart = Date.now();

  $("#quizCategory").textContent = CATEGORY_LABELS[state.category];
  $("#quizDifficulty").textContent = DIFFICULTY_CONFIG[state.difficulty].label;
  $("#questionTotal").textContent = state.questions.length;

  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const i = state.currentIndex;
  const question = state.questions[i];
  const recorded = state.answers[i];

  $("#questionNumber").textContent = i + 1;
  $("#liveScore").textContent = state.score;
  $("#progressBar").style.width = `${(i / state.questions.length) * 100}%`;
  $("#question-text").textContent = question.q;
  updateStreakPill();

  // Build options
  const list = $("#options");
  list.innerHTML = "";
  question.options.forEach((text, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.innerHTML = `<span class="option__key">${OPTION_KEYS[idx]}</span><span>${text}</span>`;
    btn.addEventListener("click", () => selectAnswer(idx));
    li.appendChild(btn);
    list.appendChild(li);
  });

  $("#feedback").textContent = "";
  $("#feedback").className = "feedback";
  $("#prevBtn").disabled = i === 0;

  if (recorded) {
    // Locked, already-answered question
    revealAnswer(recorded.selected, { lockedReplay: true });
    stopTimer();
    setRingIdle();
    enableNext();
  } else {
    $("#nextBtn").disabled = true;
    $("#nextBtn").textContent = i === state.questions.length - 1 ? "Finish →" : "Next →";
    startTimer();
  }
}

function selectAnswer(selectedIdx) {
  const i = state.currentIndex;
  if (state.answers[i]) return;        // already answered

  stopTimer();
  const cfg = DIFFICULTY_CONFIG[state.difficulty];
  const question = state.questions[i];
  const correct = selectedIdx === question.answer;
  const timeTaken = cfg.seconds - state.timeLeft;

  let earned = 0;
  if (correct) {
    earned = cfg.base + state.timeLeft;
    applyStreak();                     // updates streak + maybe adds bonus
    if (state.streak >= 3) earned += STREAK_BONUS;
    state.score += earned;
    playSound("correct");
  } else {
    resetStreak();
    playSound("wrong");
  }

  state.answers[i] = { selected: selectedIdx, correct, timeTaken, earned };
  $("#liveScore").textContent = state.score;
  revealAnswer(selectedIdx, { lockedReplay: false });
  enableNext();
}

function revealAnswer(selectedIdx, { lockedReplay }) {
  const question = state.questions[state.currentIndex];
  const buttons = $("#options").querySelectorAll(".option");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === question.answer) btn.classList.add("option--correct");
    if (idx === selectedIdx && selectedIdx !== question.answer) btn.classList.add("option--wrong");
  });

  const feedback = $("#feedback");
  if (selectedIdx === null || selectedIdx === undefined) {
    feedback.textContent = `⏱ Time's up — the answer was ${OPTION_KEYS[question.answer]}.`;
    feedback.className = "feedback feedback--bad";
  } else if (selectedIdx === question.answer) {
    feedback.textContent = lockedReplay ? "You answered this correctly." : "Correct! Nicely done.";
    feedback.className = "feedback feedback--ok";
  } else {
    feedback.textContent = `Not quite — the answer was ${OPTION_KEYS[question.answer]}.`;
    feedback.className = "feedback feedback--bad";
  }
}

function enableNext() {
  const isLast = state.currentIndex === state.questions.length - 1;
  const nextBtn = $("#nextBtn");
  nextBtn.disabled = false;
  nextBtn.textContent = isLast ? "Finish →" : "Next →";
}

function goNext() {
  if ($("#nextBtn").disabled) return;
  if (state.currentIndex === state.questions.length - 1) { finishQuiz(); return; }
  state.currentIndex += 1;
  playSound("click");
  renderQuestion();
}
function goPrev() {
  if (state.currentIndex === 0) return;
  state.currentIndex -= 1;
  playSound("click");
  renderQuestion();
}

/* =====================================================================
   8. STREAK SYSTEM
   ===================================================================== */
function applyStreak() {
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  updateStreakPill();

  // Floating feedback: "Combo Active" at 2, "+5 Bonus" from 3 onward
  if (state.streak === 2) {
    spawnFloat("🔥 Combo active", "combo");
  } else if (state.streak >= 3) {
    spawnFloat(`+${STREAK_BONUS} Bonus · 🔥 x${state.streak}`, "bonus");
  }
}
function resetStreak() { state.streak = 0; updateStreakPill(); }

function updateStreakPill() {
  const pill = $("#streakPill");
  if (state.streak >= 2) {
    $("#streakCount").textContent = `x${state.streak}`;
    pill.hidden = false;
  } else {
    pill.hidden = true;
  }
}

// Floating chip animation near the question card
function spawnFloat(text, kind) {
  const layer = $("#floatLayer");
  const card = $("#questionCard");
  const rect = card.getBoundingClientRect();
  const chip = document.createElement("div");
  chip.className = `float-chip float-chip--${kind}`;
  chip.textContent = text;
  chip.style.left = `${rect.left + rect.width / 2}px`;
  chip.style.top = `${rect.top + 56}px`;
  layer.appendChild(chip);
  setTimeout(() => chip.remove(), 1200);
}

/* =====================================================================
   9. TIMER
   ===================================================================== */
const RING_C = 2 * Math.PI * 34;     // matches r=34

function startTimer() {
  const cfg = DIFFICULTY_CONFIG[state.difficulty];
  state.timeLeft = cfg.seconds;
  updateTimerUI();
  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    updateTimerUI();
    if (state.timeLeft <= 5 && state.timeLeft > 0) playSound("tick");
    if (state.timeLeft <= 0) { stopTimer(); handleTimeout(); }
  }, 1000);
}
function stopTimer() { if (state.timerId) { clearInterval(state.timerId); state.timerId = null; } }

function updateTimerUI() {
  const cfg = DIFFICULTY_CONFIG[state.difficulty];
  const ratio = state.timeLeft / cfg.seconds;
  $("#timerProgress").style.strokeDashoffset = RING_C * (1 - ratio);
  $("#timerValue").textContent = state.timeLeft;
  $("#timer").classList.toggle("timer--low", state.timeLeft <= 5);
}
function setRingIdle() {
  $("#timerProgress").style.strokeDashoffset = 0;
  $("#timer").classList.remove("timer--low");
  $("#timerValue").textContent = "—";
}
function handleTimeout() {
  const i = state.currentIndex;
  if (state.answers[i]) return;
  const cfg = DIFFICULTY_CONFIG[state.difficulty];
  state.answers[i] = { selected: null, correct: false, timeTaken: cfg.seconds, earned: 0 };
  resetStreak();
  playSound("wrong");
  revealAnswer(null, { lockedReplay: false });
  enableNext();
}

/* =====================================================================
   10. RESULTS + STATISTICS
   ===================================================================== */
function finishQuiz() {
  stopTimer();
  playSound("click");

  const total = state.questions.length;
  const correct = state.answers.filter((a) => a && a.correct).length;
  const wrong = total - correct;
  const percent = Math.round((correct / total) * 100);
  const totalTimeSec = Math.round((Date.now() - state.quizStart) / 1000);
  const avgResponse = state.answers.reduce((sum, a) => sum + (a ? a.timeTaken : 0), 0) / total;

  // Header + hero
  $("#resultsName").textContent = state.player;
  $("#resultsMessage").textContent = motivationalMessage(percent);
  $("#resultsPercent").textContent = `${percent}%`;
  $("#heroScore").textContent = state.score;
  $("#heroStreak").textContent = state.bestStreak;
  $("#heroSummary").textContent = `${total} questions · ${DIFFICULTY_CONFIG[state.difficulty].label} · ${CATEGORY_LABELS[state.category]}`;

  // Statistics cards
  $("#statAccuracy").textContent = `${percent}%`;
  $("#statTime").textContent = formatDuration(totalTimeSec);
  $("#statCategory").textContent = CATEGORY_LABELS[state.category];
  $("#statDifficulty").textContent = DIFFICULTY_CONFIG[state.difficulty].label;
  $("#statScore").textContent = state.score;
  $("#statCorrect").textContent = correct;
  $("#statWrong").textContent = wrong;
  $("#statStreak").textContent = state.bestStreak;

  // Animate score ring (accuracy)
  const fill = $("#scoreRingFill");
  const circ = 2 * Math.PI * 76;
  fill.style.strokeDashoffset = circ;
  requestAnimationFrame(() => { fill.style.strokeDashoffset = circ * (1 - percent / 100); });
  $("#progressBar").style.width = "100%";

  // Persist run + leaderboard BEFORE computing analytics/badges so they include it
  const entry = {
    name: state.player, percent, score: state.score,
    categoryKey: state.category, category: CATEGORY_LABELS[state.category],
    difficulty: DIFFICULTY_CONFIG[state.difficulty].label,
    correct, total, avgTime: avgResponse, bestStreak: state.bestStreak, date: Date.now(),
  };
  saveScore(entry);
  saveHistory(entry);

  renderBadges({ percent, bestStreak: state.bestStreak, avgResponse });
  renderAnalytics({ avgResponse, bestStreak: state.bestStreak });

  showScreen("results");
  if (percent >= 80) { launchConfetti(); playSound("win"); }
}

function motivationalMessage(p) {
  if (p >= 90) return "Outstanding performance!";
  if (p >= 70) return "Great job!";
  if (p >= 50) return "Good effort!";
  return "Keep practising!";
}

// Formats seconds as "2m 14s" or "47s"
function formatDuration(totalSec) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

/* =====================================================================
   11. ACHIEVEMENTS
   ===================================================================== */
function renderBadges({ percent, bestStreak, avgResponse }) {
  const completedCats = distinctCategoriesPlayed();
  const defs = [
    { emoji: "🏆", name: "Quiz Master",       desc: "Score ≥ 90%",            earned: percent >= 90 },
    { emoji: "🔥", name: "Hot Streak",        desc: "5+ in a row",            earned: bestStreak >= 5 },
    { emoji: "⚡", name: "Speed Runner",      desc: "Avg under 5s",           earned: avgResponse < 5 },
    { emoji: "🎯", name: "Perfect Score",     desc: "100% accuracy",          earned: percent === 100 },
    { emoji: "🧠", name: "Knowledge Explorer", desc: "All categories played", earned: completedCats.length >= ALL_CATEGORIES.length },
  ];

  const grid = $("#badgeGrid");
  grid.innerHTML = "";
  defs.forEach((b, idx) => {
    const el = document.createElement("div");
    el.className = "badge " + (b.earned ? "badge--earned" : "badge--locked");
    if (b.earned) el.style.animationDelay = `${idx * 0.12}s`;
    el.innerHTML = `
      <span class="badge__emoji">${b.earned ? b.emoji : "🔒"}</span>
      <span class="badge__name">${b.name}</span>
      <span class="badge__desc">${b.earned ? "Unlocked" : b.desc}</span>`;
    grid.appendChild(el);
  });
}

/* =====================================================================
   12. ANALYTICS
   ===================================================================== */
function renderAnalytics({ avgResponse, bestStreak }) {
  const history = loadHistory();

  // Average accuracy per category across all stored runs
  const byCat = {};
  history.forEach((h) => {
    if (!byCat[h.categoryKey]) byCat[h.categoryKey] = { sum: 0, n: 0 };
    byCat[h.categoryKey].sum += h.percent;
    byCat[h.categoryKey].n += 1;
  });
  const ranked = Object.entries(byCat)
    .map(([key, v]) => ({ key, avg: v.sum / v.n }))
    .sort((a, b) => b.avg - a.avg);

  const strongEl = $("#anStrong");
  const weakEl = $("#anWeak");
  if (ranked.length === 0) {
    strongEl.textContent = weakEl.textContent = "—";
  } else {
    strongEl.textContent = `${CATEGORY_LABELS[ranked[0].key]} · ${Math.round(ranked[0].avg)}%`;
    if (ranked.length >= 2) {
      const last = ranked[ranked.length - 1];
      weakEl.textContent = `${CATEGORY_LABELS[last.key]} · ${Math.round(last.avg)}%`;
    } else {
      weakEl.textContent = "Play more to compare";
    }
  }

  $("#anAvgTime").textContent = `${avgResponse.toFixed(1)}s`;
  $("#anStreak").textContent = `${bestStreak} in a row`;
}

/* =====================================================================
   13. REVIEW
   ===================================================================== */
function renderReview() {
  const list = $("#reviewList");
  list.innerHTML = "";
  state.questions.forEach((question, i) => {
    const record = state.answers[i] || { selected: null, correct: false };
    const userText = (record.selected === null || record.selected === undefined)
      ? "No answer (timed out)"
      : `${OPTION_KEYS[record.selected]}. ${question.options[record.selected]}`;
    const correctText = `${OPTION_KEYS[question.answer]}. ${question.options[question.answer]}`;

    const item = document.createElement("article");
    item.className = "review-item" + (record.correct ? "" : " review-item--wrong");
    item.innerHTML = `
      <h3 class="review-item__q"><span>Q${i + 1}</span>${question.q}</h3>
      <p class="review-row ${record.correct ? "review-row--ok" : "review-row--bad"}">Your answer: <b>${escapeHtml(userText)}</b></p>
      <p class="review-row review-row--ok">Correct answer: <b>${escapeHtml(correctText)}</b></p>
      <p class="review-item__why"><b>Why:</b> ${question.explanation}</p>`;
    list.appendChild(item);
  });
  showScreen("review");
}

/* =====================================================================
   14. LEADERBOARD + HISTORY (LocalStorage)
   ===================================================================== */
function safeParse(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } }

function loadScores() { return safeParse(LEADERBOARD_KEY); }
function saveScore(entry) {
  const scores = loadScores();
  scores.push(entry);
  scores.sort((a, b) => b.score - a.score || b.percent - a.percent);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(scores.slice(0, 10)));
  state.lastEntry = entry;
}

function loadHistory() { return safeParse(HISTORY_KEY); }
function saveHistory(entry) {
  const history = loadHistory();
  history.push(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-100)));   // cap at 100 runs
}
function distinctCategoriesPlayed() {
  return [...new Set(loadHistory().map((h) => h.categoryKey))];
}

function renderLeaderboard() {
  const scores = loadScores();
  const listEl = $("#leaderboardList");
  const emptyEl = $("#leaderboardEmpty");
  listEl.innerHTML = "";

  if (scores.length === 0) { emptyEl.hidden = false; return; }
  emptyEl.hidden = true;

  scores.forEach((s, idx) => {
    const isYou = state.lastEntry && s.name === state.lastEntry.name &&
      s.score === state.lastEntry.score && s.date === state.lastEntry.date;
    const dateStr = new Date(s.date).toLocaleDateString(undefined, { month: "short", day: "numeric" });
    const li = document.createElement("li");
    li.className = "leaderboard__row" + (isYou ? " leaderboard__row--you" : "");
    li.innerHTML = `
      <span class="leaderboard__rank">${idx + 1}</span>
      <span>
        <span class="leaderboard__name">${escapeHtml(s.name)}</span><br>
        <span class="leaderboard__meta">${s.category} · ${s.difficulty} · ${dateStr}</span>
      </span>
      <span class="leaderboard__acc">${s.percent}%</span>
      <span class="leaderboard__pts">${s.score}</span>`;
    listEl.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* =====================================================================
   15. KEYBOARD ACCESSIBILITY
   ===================================================================== */
function initKeyboard() {
  document.addEventListener("keydown", (e) => {
    // Esc always closes the shortcuts modal
    if (e.key === "Escape" && !$("#shortcutsModal").hidden) { closeModal(); return; }
    // Ignore shortcuts while typing in a field
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (!$("#shortcutsModal").hidden) return;

    if (currentScreen === "quiz") {
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opts = $("#options").querySelectorAll(".option");
        if (opts[idx] && !state.answers[state.currentIndex]) { e.preventDefault(); selectAnswer(idx); }
      } else if (e.key === "Enter") {
        e.preventDefault(); goNext();
      } else if (e.key === "Backspace") {
        e.preventDefault(); goPrev();
      }
    } else if (currentScreen === "results") {
      if (e.key.toLowerCase() === "r") { stopTimer(); showScreen("landing"); }
    }
  });
}

/* =====================================================================
   16. SOUND (Web Audio API — no asset files)
   ===================================================================== */
let audioCtx = null;
function getAudioCtx() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }
function playSound(type) {
  if (!state.soundOn) return;
  try {
    const ctx = getAudioCtx();
    const presets = {
      click:   { freq: 320, dur: 0.05, wave: "sine",     gain: 0.05 },
      correct: { freq: 660, dur: 0.16, wave: "triangle", gain: 0.12, up: true },
      wrong:   { freq: 150, dur: 0.25, wave: "sawtooth", gain: 0.09 },
      tick:    { freq: 480, dur: 0.04, wave: "square",   gain: 0.035 },
      win:     { freq: 523, dur: 0.5,  wave: "triangle", gain: 0.12, up: true },
    };
    const p = presets[type] || presets.click;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = p.wave;
    osc.frequency.setValueAtTime(p.freq, ctx.currentTime);
    if (p.up) osc.frequency.exponentialRampToValueAtTime(p.freq * 1.6, ctx.currentTime + p.dur);
    gain.gain.setValueAtTime(p.gain, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + p.dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + p.dur);
  } catch { /* audio may be blocked until first gesture */ }
}

/* =====================================================================
   17. THEME + PREFERENCES + MODAL
   ===================================================================== */
function initToggles() {
  const prefs = loadPrefs();
  document.documentElement.dataset.theme = prefs.theme || "light";
  state.soundOn = prefs.soundOn !== false;
  $("#soundToggle").setAttribute("aria-pressed", String(state.soundOn));

  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    savePrefs(); playSound("click");
  });
  $("#soundToggle").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    $("#soundToggle").setAttribute("aria-pressed", String(state.soundOn));
    savePrefs(); if (state.soundOn) playSound("click");
  });

  // Shortcuts modal
  $("#helpBtn").addEventListener("click", openModal);
  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
}
function openModal() { $("#shortcutsModal").hidden = false; playSound("click"); }
function closeModal() { $("#shortcutsModal").hidden = true; }

function loadPrefs() { try { return JSON.parse(localStorage.getItem(PREFS_KEY)) || {}; } catch { return {}; } }
function savePrefs() {
  localStorage.setItem(PREFS_KEY, JSON.stringify({ theme: document.documentElement.dataset.theme, soundOn: state.soundOn }));
}

/* =====================================================================
   18. CONFETTI (lightweight canvas)
   ===================================================================== */
function launchConfetti() {
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  const colors = ["#10b981", "#14b8a6", "#f97316", "#fbbf24", "#34d399"];
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 170 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * -canvas.height,
    r: 4 + Math.random() * 6, color: colors[Math.floor(Math.random() * colors.length)],
    vx: -2 + Math.random() * 4, vy: 2 + Math.random() * 4,
    rot: Math.random() * Math.PI, vr: -0.2 + Math.random() * 0.4,
  }));

  const start = performance.now();
  const DURATION = 3500;
  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, 1 - elapsed / DURATION);
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
      ctx.restore();
    });
    if (elapsed < DURATION) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(frame);
}

/* =====================================================================
   WIRING
   ===================================================================== */
function initEvents() {
  $("#nextBtn").addEventListener("click", goNext);
  $("#prevBtn").addEventListener("click", goPrev);
  $("#reviewBtn").addEventListener("click", renderReview);
  $("#reviewBackBtn").addEventListener("click", () => showScreen("results"));
  $("#restartBtn").addEventListener("click", () => { stopTimer(); showScreen("landing"); });
  $("#leaderboardFromResultsBtn").addEventListener("click", () => { renderLeaderboard(); showScreen("leaderboard"); });
  $("#leaderboardBackBtn").addEventListener("click", () => showScreen("landing"));
  $("#clearScoresBtn").addEventListener("click", () => {
    localStorage.removeItem(LEADERBOARD_KEY);
    state.lastEntry = null; renderLeaderboard(); playSound("click");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  injectIcons();
  initToggles();
  initLanding();
  initEvents();
  initKeyboard();
});
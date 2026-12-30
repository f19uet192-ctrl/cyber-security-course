// Same words, same order and same changes as password_lab.py.
const words = [
  "password", "123456", "qwerty", "admin", "welcome",
  "pakistan", "lahore", "cricket", "iloveyou", "football",
];

function variations(word) {
  const capital = word[0].toUpperCase() + word.slice(1);
  return [word, capital, word + "1", capital + "1", word + "123", capital + "123", word + "!", capital + "!"];
}

const guesses = words.flatMap(variations);

const comments = {
  "123456": "Guess 9. Nobody even had to try.",
  "pakistan": "Guess 41. One common word.",
  "Pakistan1": "Guess 44. A capital and a 1, that's all it was.",
  "river-candle-orbit-47": "All 80 guesses used. Not found.",
};

const wall = document.getElementById("wall");
const note = document.getElementById("note");
const form = document.getElementById("form");
const own = document.getElementById("own");
const ownText = document.getElementById("own-text");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const cells = guesses.map((guess) => {
  const cell = document.createElement("li");
  cell.textContent = guess;
  wall.append(cell);
  return cell;
});

let timer = 0;

function reset() {
  clearTimeout(timer);
  for (const cell of cells) {
    cell.className = "";
    cell.querySelector("svg")?.remove();
  }
}

function circle(cell) {
  cell.className = "hit";
  cell.insertAdjacentHTML("beforeend",
    '<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M58 3C28 0 3 7 2 20c-1 13 24 18 50 17 27-1 47-7 46-19C97 7 72 1 40 5"/></svg>');
}

function finish(password, position) {
  if (position === -1) {
    note.textContent = comments[password] ?? "All 80 guesses used. Not on this list, but real lists are far longer.";
    return;
  }
  circle(cells[position]);
  note.textContent = comments[password] ?? `Guess ${position + 1}. It was on the list.`;
}

function attack(password, animate) {
  reset();
  const position = guesses.indexOf(password);
  const last = position === -1 ? guesses.length : position;

  if (!animate || calm.matches) {
    cells.slice(0, last).forEach((cell) => { cell.className = "tried"; });
    finish(password, position);
    return;
  }

  note.textContent = "Guessing...";
  let next = 0;
  (function step() {
    if (next === last) {
      finish(password, position);
      return;
    }
    cells[next].className = "tried";
    next += 1;
    timer = setTimeout(step, 45);
  })();
}

form.addEventListener("change", (event) => {
  if (event.target.name !== "who") return;
  own.hidden = event.target.value !== "own";
  if (!own.hidden) ownText.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const choice = new FormData(form).get("who");
  const password = choice === "own" ? ownText.value : choice;
  if (!password) {
    reset();
    note.textContent = "Invent a password first.";
    ownText.focus();
    return;
  }
  attack(password, true);
  // On a phone the words sit below the button, so bring them into view.
  if (note.getBoundingClientRect().top > innerHeight * 0.6) {
    note.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
  }
});

attack("Pakistan1", false);

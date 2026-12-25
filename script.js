const noteText = "You deserve happiness, beautiful memories, unexpected smiles and all the good things life has to offer.\n\nAnd someone wanted to add one more little surprise to your day.";
const noteOutput = document.querySelector("#typed-message");
const noteSection = document.querySelector("#note");
const giftSection = document.querySelector("#gift");
const wishesSection = document.querySelector("#wishes");
const giftButton = document.querySelector("#open-gift");
const giftHint = document.querySelector("#gift-hint");
const revealSection = document.querySelector("#reveal");
const guessForm = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess-input");
const guessStatus = document.querySelector("#guess-status");
const whatsappButton = document.querySelector("#whatsapp-button");
const whatsappStatus = document.querySelector("#whatsapp-status");
const whatsappDraft = document.querySelector("#whatsapp-draft");
const correctGuesses = new Set(["hima", "bindu", "hima bindu"]);

let typingStarted = false;
let opened = false;

function typeNote() {
  if (typingStarted) return;
  typingStarted = true;
  let index = 0;

  function addCharacter() {
    if (index >= noteText.length) return;
    noteOutput.textContent += noteText[index];
    index += 1;
    window.setTimeout(addCharacter, noteText[index - 1] === "\n" ? 280 : 34);
  }

  addCharacter();
}

function scrollToSection(selector) {
  const section = document.querySelector(selector);
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  if (selector === "#note") typeNote();
}

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => scrollToSection(button.dataset.scroll));
});

function observeNote() {
  const noteObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      typeNote();
      noteObserver.disconnect();
    }
  }, { threshold: 0.35 });
  noteObserver.observe(noteSection);
}

observeNote();

const giftObserver = new IntersectionObserver((entries, observer) => {
  if (entries.some((entry) => entry.intersectionRatio >= 0.4) && !opened) {
    observer.disconnect();
    openGift();
  }
}, { threshold: 0.4 });
giftObserver.observe(wishesSection);

function createConfetti() {
  const colors = ["#f4b8d0", "#d8c3f2", "#ffcfb8", "#fff0a8", "#c4dfd2"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 72; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--fall-time", `${2.2 + Math.random() * 2.2}s`);
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 900 - 450)}deg`);
    fragment.append(piece);
    window.setTimeout(() => piece.remove(), 4700);
  }

  document.body.append(fragment);
}

function createHearts() {
  const colors = ["#d28ead", "#b49bcf", "#e9a9c5", "#c994b1"];

  for (let index = 0; index < 16; index += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-pop";
    heart.textContent = index % 3 === 0 ? "✦" : "♡";
    heart.style.setProperty("--start-x", `${42 + Math.random() * 16}vw`);
    heart.style.setProperty("--start-y", `${48 + Math.random() * 20}vh`);
    heart.style.setProperty("--heart-color", colors[index % colors.length]);
    heart.style.setProperty("--heart-size", `${14 + Math.random() * 18}px`);
    heart.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    heart.style.setProperty("--spin", `${Math.round(Math.random() * 80 - 40)}deg`);
    document.body.append(heart);
    window.setTimeout(() => heart.remove(), 1900);
  }
}

function openGift() {
  if (opened) return;
  opened = true;
  giftObserver.disconnect();
  giftSection.classList.add("is-open");
  giftButton.disabled = true;
  giftButton.setAttribute("aria-expanded", "true");
  giftButton.textContent = "Surprise, just for you! ♡";
  giftHint.textContent = "A little joy, wrapped up with love.";
  createHearts();
  createConfetti();

  window.setTimeout(() => {
    revealSection.hidden = false;
    requestAnimationFrame(() => {
      revealSection.classList.add("is-visible");
      scrollToSection("#reveal");
    });
  }, 650);
}

function normalizeGuess(guess) {
  return guess.trim().toLowerCase().replace(/\s+/g, " ");
}

function buildWhatsAppMessage(guess) {
  return [
    "Hey Secret Santa! ❤️",
    "",
    "Thank you so much for the lovely New Year surprise!",
    "",
    `My guess is: ${guess}`,
    "",
    "My experience with your website: "
  ].join("\n");
}

guessForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const guess = normalizeGuess(guessInput.value);

  if (!guess) {
    guessStatus.textContent = "Please enter a name guess first.";
    whatsappButton.disabled = true;
    guessInput.focus();
    return;
  }

  const isCorrect = correctGuesses.has(guess);
  guessStatus.textContent = isCorrect
    ? "Correct guess! You figured it out! ♡"
    : "Wrong guess! Try another name. ♡";
  whatsappButton.disabled = !isCorrect;

  if (!isCorrect) {
    whatsappStatus.textContent = "Send is unlocked only after your guess is correct.";
  } else {
    whatsappStatus.textContent = "";
  }
});

guessInput.addEventListener("input", () => {
  guessStatus.textContent = "";
  whatsappStatus.textContent = "";
  whatsappDraft.textContent = "";
  whatsappDraft.hidden = true;
  whatsappButton.disabled = true;
});

whatsappButton.addEventListener("click", () => {
  const guess = normalizeGuess(guessInput.value);

  if (!guess || !correctGuesses.has(guess)) {
    whatsappStatus.textContent = "Send is unlocked only after your guess is correct.";
    whatsappButton.disabled = true;
    guessInput.focus();
    return;
  }

  const message = buildWhatsAppMessage(guessInput.value.trim());
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

giftButton.addEventListener("click", openGift);

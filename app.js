const CATEGORY_LABELS = {
  strength: "Fuerza",
  intelligence: "Inteligencia",
  constitution: "Constitución",
  wisdom: "Sabiduría",
  dexterity: "Destreza",
  charisma: "Carisma",
};

const card = document.getElementById("card");
const btn = document.getElementById("draw-btn");
const counterEl = document.getElementById("counter");
const detailsEl = document.getElementById("card-details");
const imgEl = document.getElementById("card-img");
const nameEl = document.getElementById("card-name");
const alignEl = document.getElementById("card-align");
const meaningEl = document.getElementById("card-meaning");
const badgeEl = document.getElementById("cat-badge");

let busy = false;
let lastSlug = null;
let drawCount = 0;

function pickRandomCard() {
  if (CARDS.length === 1) return CARDS[0];
  let choice;
  do {
    choice = CARDS[Math.floor(Math.random() * CARDS.length)];
  } while (choice.slug === lastSlug);
  lastSlug = choice.slug;
  return choice;
}

function renderCard(c) {
  imgEl.src = `images/${c.image}`;
  imgEl.alt = c.name;
  nameEl.textContent = c.name;
  alignEl.textContent = c.alignment;
  meaningEl.textContent = c.meaning;
  badgeEl.textContent = CATEGORY_LABELS[c.category] || c.category;
  meaningEl.scrollTop = 0;

  drawCount += 1;
  counterEl.textContent = `Cartas sacadas: ${drawCount}`;
}

function waitTransitionEnd(el, prop) {
  return new Promise((resolve) => {
    function handler(e) {
      if (e.propertyName !== prop) return;
      el.removeEventListener("transitionend", handler);
      resolve();
    }
    el.addEventListener("transitionend", handler);
  });
}

async function draw() {
  if (busy) return;
  busy = true;
  btn.disabled = true;

  if (card.classList.contains("flipped")) {
    card.classList.remove("flipped");
    await waitTransitionEnd(card, "transform");
  }

  card.classList.add("shuffling");
  await new Promise((r) => setTimeout(r, 800));
  card.classList.remove("shuffling");

  await new Promise((r) => setTimeout(r, 200));

  card.classList.add("charging");
  await new Promise((r) => setTimeout(r, 1800));
  card.classList.remove("charging");

  await new Promise((r) => setTimeout(r, 200));

  renderCard(pickRandomCard());
  detailsEl.classList.remove("hidden");

  requestAnimationFrame(() => card.classList.add("flipped"));
  await waitTransitionEnd(card, "transform");

  busy = false;
  btn.disabled = false;
}

btn.addEventListener("click", draw);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

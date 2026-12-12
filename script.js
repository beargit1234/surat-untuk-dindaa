
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const letter = document.getElementById("letter");
const celebration = document.getElementById("celebration");
const paper = document.getElementById("paper");
const hint = document.getElementById("hint");
const restartBtn = document.getElementById("restartBtn");
const floaties = document.getElementById("floaties");

const labels = [
  "🙈 Ga Mau",
  "yakinn ndutt?",
  "seriuss ndutt? 🥺",
  "pikir lagi dong ndutt...",
  "jangan gitu ndutt😭",
  "klik yang sebelah aja ❤️",
  "udah ga ada pilihan hehe😌"
];

let attempts = 0;
let floating = false;

noBtn.addEventListener("pointerenter", (e) => {
  if (e.pointerType !== "mouse" || attempts >= 6) return;
  moveButton();
});

noBtn.addEventListener("click", () => {
  if (attempts < 6) {
    moveButton();
  } else {
    noBtn.textContent = "🙈 Ga Mau";
    noBtn.style.position = "relative";
    noBtn.style.left = "auto";
    noBtn.style.top = "auto";
    floating = false;
    hint.textContent = "Makasih sudah jujur, ndutt ♡";
  }
});

noBtn.addEventListener("touchstart", (e) => {
  if (attempts < 6) {
    e.preventDefault();
    moveButton();
  }
}, { passive: false });

function moveButton() {
  if (attempts >= 6) return;

  attempts++;
  noBtn.textContent = labels[attempts];

  const pad = 18;
  const rect = noBtn.getBoundingClientRect();
  const maxX = Math.max(pad, innerWidth - rect.width - pad);
  const maxY = Math.max(pad, innerHeight - rect.height - pad);

  let x = pad + Math.random() * (maxX - pad);
  let y = pad + Math.random() * (maxY - pad);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = "99";
  floating = true;

  hint.textContent = "Eitss, tombolnya kabur dulu 😆";
}

yesBtn.addEventListener("click", () => {
  letter.classList.add("hidden");
  celebration.classList.remove("hidden");
  paper.style.transform = "rotate(0deg) scale(1.015)";
  floating = false;
  createHearts();
});

function createHearts() {
  const symbols = ["♡", "♥", "✿"];

  for (let i = 0; i < 22; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 2}s`;
    floaties.appendChild(heart);

    setTimeout(() => heart.remove(), 5500);
  }
}

restartBtn.addEventListener("click", () => {
  attempts = 0;
  floating = false;

  noBtn.textContent = labels[0];
  noBtn.style.position = "relative";
  noBtn.style.left = "auto";
  noBtn.style.top = "auto";
  noBtn.style.zIndex = "4";

  hint.textContent = "Pilih yang paling nyaman buat kamu, yaa ♡";
  celebration.classList.add("hidden");
  letter.classList.remove("hidden");
  paper.style.transform = "rotate(-.7deg)";
  floaties.replaceChildren();
});

window.addEventListener("resize", () => {
  if (!floating) return;

  const pad = 18;
  const x = Math.min(parseFloat(noBtn.style.left), innerWidth - noBtn.offsetWidth - pad);
  const y = Math.min(parseFloat(noBtn.style.top), innerHeight - noBtn.offsetHeight - pad);

  noBtn.style.left = `${Math.max(pad, x)}px`;
  noBtn.style.top = `${Math.max(pad, y)}px`;
});
    

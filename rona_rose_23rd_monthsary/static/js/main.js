const openButton = document.getElementById("openEnvelope");
const envelope = document.getElementById("envelope");
const welcome = document.getElementById("welcome");
const memories = document.getElementById("memories");
const tapHint = document.getElementById("tapHint");
const audio = document.getElementById("loveSong");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");

let opened = false;

openButton.addEventListener("click", async () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  tapHint.textContent = "A little love, just for you… ♡";
  openButton.disabled = true;

  // Try to start the selected song after the visitor's tap.
  try {
    await audio.play();
    musicToggle.textContent = "Ⅱ";
    musicStatus.textContent = "Now playing · Our song ♡";
  } catch (error) {
    musicStatus.textContent = "Tap play for our song ♡";
  }

  window.setTimeout(() => {
    welcome.classList.add("hidden");
    memories.classList.remove("hidden");
    memories.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1250);
});

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicToggle.textContent = "Ⅱ";
      musicStatus.textContent = "Now playing · Our song ♡";
    } catch (error) {
      musicStatus.textContent = "Add the MP3 file to play music";
    }
  } else {
    audio.pause();
    musicToggle.textContent = "▶";
    musicStatus.textContent = "Paused · A Thousand Years";
  }
});

document.getElementById("backToTop").addEventListener("click", () => {
  memories.classList.add("hidden");
  welcome.classList.remove("hidden");
  envelope.classList.remove("open");
  openButton.disabled = false;
  opened = false;
  tapHint.textContent = "Tap the envelope to open your surprise 💌";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Gentle floating hearts in the background.
const heartLayer = document.querySelector(".floating-hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${8 + Math.random() * 8}s`;
  heartLayer.appendChild(heart);
  window.setTimeout(() => heart.remove(), 17000);
}
for (let i = 0; i < 12; i++) window.setTimeout(makeHeart, i * 450);
window.setInterval(makeHeart, 1200);

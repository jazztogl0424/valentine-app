import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <div class="container">
    <h1>Will you be my valentine?</h1>
    <div class="buttons">
      <button id="yesBtn">Yes</button>
      <button id="noBtn">No</button>
    </div>
  </div>

  <div id="warningModal" class="warning-modal">
    <div class="warning-content">
      <img id="warningImg" src="/warning.png" alt="Warning">
      <h2>Wait! Are you sure?</h2>
      <p>Think about it one more time...</p>
      <button id="closeWarning">Okay, I'll think again</button>
    </div>
  </div>

  <div id="celebrationOverlay" class="celebration-overlay">
    <div id="celebration-overlay">
       <img id="celebrationImg" src="/celebration.png" alt="YAY!">
       <h2>I knew you'd say YES! ❤️</h2>
    </div>
  </div>

  <div id="celebrationContainer" class="celebration"></div>
`;

const yesBtn = document.querySelector<HTMLButtonElement>("#yesBtn")!;
const noBtn = document.querySelector<HTMLButtonElement>("#noBtn")!;
const warningModal = document.querySelector<HTMLDivElement>("#warningModal")!;
const closeWarning =
  document.querySelector<HTMLButtonElement>("#closeWarning")!;
const celebrationOverlay = document.querySelector<HTMLDivElement>(
  "#celebration-overlay",
)!;
const celebrationContainer = document.querySelector<HTMLDivElement>(
  "#celebrationContainer",
)!;

// Fix: Move the No button to the body so 'position: fixed' works correctly
// relative to the viewport, bypassing the container's backdrop-filter containing block.
function initNoButton() {
  const rect = noBtn.getBoundingClientRect();
  noBtn.style.position = "fixed";
  noBtn.style.left = `${rect.left}px`;
  noBtn.style.top = `${rect.top}px`;
  noBtn.style.zIndex = "100";
  noBtn.style.margin = "0"; // Remove container margins
  document.body.appendChild(noBtn);
}

// Initialize position after a short delay to ensure layout is ready
setTimeout(initNoButton, 100);

let noMoveCount = 0;
const MAX_NO_MOVES = 5;

function moveNoButton() {
  // Ensure it stays within viewport
  const padding = 20;
  const x = padding + Math.random() * (window.innerWidth - noBtn.offsetWidth - padding * 2);
  const y = padding + Math.random() * (window.innerHeight - noBtn.offsetHeight - padding * 2);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noMoveCount++;

  if (noMoveCount >= MAX_NO_MOVES) {
    showWarning();
    noMoveCount = 0; // Reset after warning
  }
}

function showWarning() {
  warningModal.style.display = "flex";
}

function startCelebration() {
  const container = document.querySelector<HTMLDivElement>(".container")!;
  container.style.display = "none";
  noBtn.style.display = "none";

  celebrationOverlay.style.display = "flex";
  celebrationContainer.style.display = "block";

  for (let i = 0; i < 50; i++) {
    createHeart();
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";
  heart.style.opacity = Math.random().toString();
  celebrationContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Logic for mouse proximity and touch
function handleProximity(clientX: number, clientY: number) {
  const rect = noBtn.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const distance = Math.sqrt(
    Math.pow(clientX - centerX, 2) + Math.pow(clientY - centerY, 2),
  );

  // Slightly smaller threshold on mobile
  const threshold = window.innerWidth < 600 ? 70 : 100;

  if (distance < threshold) {
    moveNoButton();
  }
}

document.addEventListener("mousemove", (e) => {
  handleProximity(e.clientX, e.clientY);
});

// Mobile touch support
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); // Prevent accidental clicks/scrolling
  moveNoButton();
}, { passive: false });

yesBtn.addEventListener("click", startCelebration);

closeWarning.addEventListener("click", () => {
  warningModal.style.display = "none";
  // Move it one more time so they can't easily click it after closing
  moveNoButton();
});

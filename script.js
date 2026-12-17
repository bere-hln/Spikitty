/* =========================================================
   1. CAT DATA LIST (Easy to edit!)
   To change a cat's name, rarity, description, or image name,
   just edit the matching object in the list below.
   Images must be inside the "images/" folder.
   ========================================================= */
const CATS = [
  {
    id: "smashy",
    name: "Smashy",
    rarity: "Rare",
    description: "The star of the team. An orange tabby who jumps high and smashes the ball like nobody else.",
    dayImage: "images/smashy_day.png",
    nightImage: "images/smashy_night.png"
  },
  {
    id: "setto",
    name: "Setto",
    rarity: "Common",
    description: "A white cat and the team's setter. Always ready to give the perfect pass.",
    dayImage: "images/setto_day.png",
    nightImage: "images/setto_night.png"
  },
  {
    id: "bumpy",
    name: "Bumpy",
    rarity: "Common",
    description: "A black cat who loves bumping the ball. Calm, steady and reliable.",
    dayImage: "images/bumpy_day.png",
    nightImage: "images/bumpy_night.png"
  },
  {
    id: "servy",
    name: "Servy",
    rarity: "Common",
    description: "A chocolate-brown cat with a perfect underhand serve. Focused every single time.",
    dayImage: "images/servy_day.png",
    nightImage: "images/servy_night.png"
  },
  {
    id: "oops",
    name: "Oops",
    rarity: "Common",
    description: "The clumsy one. Misses the ball more often than not, but never stops smiling.",
    dayImage: "images/oops_day.png",
    nightImage: "images/oops_night.png"
  },
  {
    id: "napster",
    name: "Napster",
    rarity: "Common",
    description: "A grey cat who naps on the bench between matches. Wake him up only if it's important.",
    dayImage: "images/napster_day.png",
    nightImage: "images/napster_night.png"
  },
  {
    id: "grumpy",
    name: "Grumpy",
    rarity: "Common",
    description: "A fluffy Persian who sulks after every lost match, arms crossed, ball abandoned.",
    dayImage: "images/grumpy_day.png",
    nightImage: "images/grumpy_night.png"
  },
  {
    id: "fanny",
    name: "Fanny",
    rarity: "Common",
    description: "A ginger and white cat and the team's biggest fan, waving her scarf from the stands.",
    dayImage: "images/fanny_day.png",
    nightImage: "images/fanny_night.png"
  },
  {
    id: "dive",
    name: "Dive",
    rarity: "Rare",
    description: "A grey tabby who throws herself on the floor to save every ball.",
    dayImage: "images/dive_day.png",
    nightImage: "images/dive_night.png"
  },
  {
    id: "coachmeow",
    name: "Coach Meow",
    rarity: "Rare",
    description: "A tuxedo cat and the team's coach. Strict, but secretly proud of everyone.",
    dayImage: "images/coachmeow_day.png",
    nightImage: "images/coachmeow_night.png"
  },
  {
    id: "tangled",
    name: "Tangled",
    rarity: "Rare",
    description: "A cream cat who got tangled in the net and decided it was a great place to play.",
    dayImage: "images/tangled_day.png",
    nightImage: "images/tangled_night.png"
  },
  {
    id: "champion",
    name: "The Champion",
    rarity: "Secret",
    description: "The golden legend of Spikitty, proudly holding the trophy.",
    dayImage: "images/champion_day.png",
    nightImage: "images/champion_night.png"
  }
];

/* =========================================================
   2. APP STATE & LOCAL STORAGE
   ========================================================= */
const STORAGE_KEY = "spikitty_collected_ids";
const THEME_KEY = "spikitty_lights_off";

// Load saved collected cat IDs from browser storage
let collectedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// Check if "lights off" mode was saved
let isLightsOff = localStorage.getItem(THEME_KEY) === "true";

// Keep track of the currently revealed cat (so we can swap its image when lights toggle)
let currentRevealedCat = null;
let currentModalCat = null;
let isDrawing = false;

/* =========================================================
   3. GET HTML ELEMENTS
   ========================================================= */
const navButtons = document.querySelectorAll(".nav-btn");
const homePage = document.getElementById("homePage");
const collectionPage = document.getElementById("collectionPage");
const logoBtn = document.getElementById("logoBtn");
const goCollectionBtn = document.getElementById("goCollectionBtn");

const lightsToggle = document.getElementById("lightsToggle");
const switchIcon = document.getElementById("switchIcon");
const switchLabel = document.getElementById("switchLabel");

const blindBox = document.getElementById("blindBox");
const openBoxBtn = document.getElementById("openBoxBtn");
const revealCard = document.getElementById("revealCard");
const revealImgWrap = document.getElementById("revealImgWrap");
const revealRarity = document.getElementById("revealRarity");
const newBadge = document.getElementById("newBadge");
const revealName = document.getElementById("revealName");
const revealDesc = document.getElementById("revealDesc");
const sparkles = document.getElementById("sparkles");

const collectionGrid = document.getElementById("collectionGrid");
const collectionCounter = document.getElementById("collectionCounter");
const navCount = document.getElementById("navCount");
const progressFill = document.getElementById("progressFill");
const resetBtn = document.getElementById("resetBtn");

const catModal = document.getElementById("catModal");
const modalClose = document.getElementById("modalClose");
const modalImgWrap = document.getElementById("modalImgWrap");
const modalRarity = document.getElementById("modalRarity");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");

/* =========================================================
   4. HELPER FUNCTIONS
   ========================================================= */

// Pick the day or night image path based on the light switch
function getCatImage(cat) {
  return isLightsOff ? cat.nightImage : cat.dayImage;
}

// Create an <img> that automatically shows a friendly placeholder if the file is missing
function createCatImageElement(cat) {
  const img = document.createElement("img");
  img.src = getCatImage(cat);
  img.alt = cat.name;

  // If the image file doesn't exist yet, replace it with a placeholder box
  img.onerror = function () {
    const placeholder = document.createElement("div");
    placeholder.className = "img-placeholder";
    placeholder.innerHTML = `
      <div class="placeholder-icon">${isLightsOff ? "🌙" : "🐱"}</div>
      <div>${cat.name}</div>
      <small>(${isLightsOff ? "night" : "day"} image missing)</small>
    `;
    if (img.parentNode) {
      img.parentNode.replaceChild(placeholder, img);
    }
  };

  return img;
}

// Save collected IDs to localStorage
function saveCollection() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collectedIds));
}

// Pick a random cat using exact odds:
// Common = 70%, Rare = 28%, Secret = 2%
function drawRandomCat() {
  const roll = Math.random() * 100; // Number from 0 to 100
  let chosenRarity = "Common";

  if (roll < 70) {
    chosenRarity = "Common";
  } else if (roll < 98) {
    chosenRarity = "Rare";
  } else {
    chosenRarity = "Secret";
  }

  // Filter the list to only cats of that rarity
  const pool = CATS.filter((cat) => cat.rarity === chosenRarity);
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

// Add golden sparkles around the reveal card for The Champion
function showSparkles(isSecret) {
  sparkles.innerHTML = "";
  if (!isSecret) return;

  const positions = [
    { top: "2%", left: "6%", symbol: "✨" },
    { top: "8%", right: "4%", symbol: "⭐" },
    { top: "45%", left: "-4%", symbol: "✨" },
    { top: "50%", right: "-4%", symbol: "✨" },
    { bottom: "6%", left: "10%", symbol: "⭐" },
    { bottom: "4%", right: "8%", symbol: "✨" }
  ];

  positions.forEach((pos, index) => {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = pos.symbol;
    if (pos.top) s.style.top = pos.top;
    if (pos.bottom) s.style.bottom = pos.bottom;
    if (pos.left) s.style.left = pos.left;
    if (pos.right) s.style.right = pos.right;
    s.style.animationDelay = `${index * 0.18}s`;
    sparkles.appendChild(s);
  });
}

/* =========================================================
   5. NAVIGATION (Home <-> Collection)
   ========================================================= */
function switchPage(pageName) {
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });

  if (pageName === "home") {
    homePage.classList.add("active");
    collectionPage.classList.remove("active");
  } else {
    collectionPage.classList.add("active");
    homePage.classList.remove("active");
    renderCollection();
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchPage(btn.dataset.page));
});

logoBtn.addEventListener("click", () => switchPage("home"));
goCollectionBtn.addEventListener("click", () => switchPage("collection"));

/* =========================================================
   6. "LIGHTS OFF" TOGGLE
   ========================================================= */
function applyTheme() {
  document.body.classList.toggle("lights-off", isLightsOff);
  lightsToggle.setAttribute("aria-checked", String(isLightsOff));
  switchIcon.textContent = isLightsOff ? "🌙" : "☀️";
  switchLabel.textContent = isLightsOff ? "Lights on" : "Lights off";

  // Refresh images on screen so they swap between day and night versions
  if (currentRevealedCat) {
    revealImgWrap.innerHTML = "";
    revealImgWrap.appendChild(createCatImageElement(currentRevealedCat));
  }

  if (currentModalCat && !catModal.classList.contains("hidden")) {
    modalImgWrap.innerHTML = "";
    modalImgWrap.appendChild(createCatImageElement(currentModalCat));
  }

  renderCollection();
}

lightsToggle.addEventListener("click", () => {
  isLightsOff = !isLightsOff;
  localStorage.setItem(THEME_KEY, String(isLightsOff));
  applyTheme();
});

/* =========================================================
   7. BLIND BOX DRAW ANIMATION
   ========================================================= */
function openBlindBox() {
  if (isDrawing) return;
  isDrawing = true;
  openBoxBtn.disabled = true;

  // Hide previous reveal and bring back the closed box
  revealCard.classList.add("hidden");
  blindBox.style.display = "block";
  blindBox.classList.remove("opening", "shaking");

  // Force reflow so the shake animation replays every time
  void blindBox.offsetWidth;
  blindBox.classList.add("shaking");

  // Step 1: Shake for 650ms, then flip lid open
  setTimeout(() => {
    blindBox.classList.add("opening");
  }, 650);

  // Step 2: Reveal the random cat after 1050ms
  setTimeout(() => {
    const drawnCat = drawRandomCat();
    const isNew = !collectedIds.includes(drawnCat.id);

    if (isNew) {
      collectedIds.push(drawnCat.id);
      saveCollection();
      updateCounters();
    }

    currentRevealedCat = drawnCat;

    // Hide the closed box and populate the reveal card
    blindBox.style.display = "none";
    revealCard.className = `reveal-card rarity-${drawnCat.rarity.toLowerCase()}`;
    revealRarity.className = `rarity-badge ${drawnCat.rarity.toLowerCase()}`;
    revealRarity.textContent = drawnCat.rarity;
    newBadge.classList.toggle("hidden", !isNew);
    revealName.textContent = drawnCat.name;
    revealDesc.textContent = drawnCat.description;

    revealImgWrap.innerHTML = "";
    revealImgWrap.appendChild(createCatImageElement(drawnCat));

    showSparkles(drawnCat.rarity === "Secret");

    openBoxBtn.textContent = "Open another blind box";
    openBoxBtn.disabled = false;
    isDrawing = false;
  }, 1050);
}

openBoxBtn.addEventListener("click", openBlindBox);
blindBox.addEventListener("click", openBlindBox);

/* =========================================================
   8. COLLECTION GRID & COUNTERS
   ========================================================= */
function updateCounters() {
  const count = collectedIds.length;
  const total = CATS.length;
  const percent = Math.round((count / total) * 100);

  collectionCounter.textContent = `${count} / ${total} collected`;
  navCount.textContent = `${count}/${total}`;
  progressFill.style.width = `${percent}%`;
}

function renderCollection() {
  updateCounters();
  collectionGrid.innerHTML = "";

  CATS.forEach((cat) => {
    const isUnlocked = collectedIds.includes(cat.id);
    const rarityClass = cat.rarity.toLowerCase();

    const card = document.createElement("div");
    card.className = isUnlocked
      ? `cat-card unlocked ${rarityClass}`
      : "cat-card locked";

    const imgBox = document.createElement("div");
    imgBox.className = "cat-img-box";

    const nameEl = document.createElement("div");
    nameEl.className = "cat-name";

    const badge = document.createElement("span");
    badge.className = `rarity-badge ${rarityClass}`;

    if (isUnlocked) {
      imgBox.appendChild(createCatImageElement(cat));
      nameEl.textContent = cat.name;
      badge.textContent = cat.rarity;

      // Click an unlocked cat to open a larger preview modal
      card.addEventListener("click", () => openModal(cat));
    } else {
      imgBox.innerHTML = `<div class="silhouette">?<span>🐾</span></div>`;
      nameEl.textContent = "???";
      badge.textContent = "Locked";
      badge.style.background = "var(--locked-bg)";
      badge.style.color = "var(--text-muted)";
    }

    card.appendChild(imgBox);
    card.appendChild(nameEl);
    card.appendChild(badge);
    collectionGrid.appendChild(card);
  });
}

// Reset collection progress
resetBtn.addEventListener("click", () => {
  const confirmed = confirm("Reset your Spikitty collection back to 0 / 12?");
  if (!confirmed) return;

  collectedIds = [];
  saveCollection();
  renderCollection();
});

/* =========================================================
   9. MODAL FOR INSPECTING A COLLECTED CAT
   ========================================================= */
function openModal(cat) {
  currentModalCat = cat;
  modalImgWrap.innerHTML = "";
  modalImgWrap.appendChild(createCatImageElement(cat));
  modalRarity.className = `rarity-badge ${cat.rarity.toLowerCase()}`;
  modalRarity.textContent = cat.rarity;
  modalName.textContent = cat.name;
  modalDesc.textContent = cat.description;
  catModal.classList.remove("hidden");
}

function closeModal() {
  catModal.classList.add("hidden");
  currentModalCat = null;
}

modalClose.addEventListener("click", closeModal);
catModal.addEventListener("click", (e) => {
  if (e.target === catModal) closeModal();
});

/* =========================================================
   10. START THE APP
   ========================================================= */
applyTheme();

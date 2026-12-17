/* =========================================================
   SPIKITTY — DATA & INTERACTIVITY
   Edit the CATS list below to change names, rarities,
   descriptions, image file names, or demo box codes.
   ========================================================= */

const CATS = [
  {
    id: "smashy",
    name: "Smashy",
    rarity: "Rare",
    description: "The star of the team. An orange tabby who jumps high and smashes the ball like nobody else.",
    dayImg: "images/smashy_day.png",
    nightImg: "images/smashy_night.png",
    code: "SPK-1042"
  },
  {
    id: "setto",
    name: "Setto",
    rarity: "Common",
    description: "A white cat and the team's setter. Always ready to give the perfect pass.",
    dayImg: "images/setto_day.png",
    nightImg: "images/setto_night.png",
    code: "SPK-2118"
  },
  {
    id: "bumpy",
    name: "Bumpy",
    rarity: "Common",
    description: "A black cat who loves bumping the ball. Calm, steady and reliable.",
    dayImg: "images/bumpy_day.png",
    nightImg: "images/bumpy_night.png",
    code: "SPK-3305"
  },
  {
    id: "servy",
    name: "Servy",
    rarity: "Common",
    description: "A chocolate-brown cat with a perfect underhand serve. Focused every single time.",
    dayImg: "images/servy_day.png",
    nightImg: "images/servy_night.png",
    code: "SPK-4079"
  },
  {
    id: "oops",
    name: "Oops",
    rarity: "Common",
    description: "The clumsy one. Misses the ball more often than not, but never stops smiling.",
    dayImg: "images/oops_day.png",
    nightImg: "images/oops_night.png",
    code: "SPK-5124"
  },
  {
    id: "napster",
    name: "Napster",
    rarity: "Common",
    description: "A grey cat who naps on the bench between matches. Wake him up only if it's important.",
    dayImg: "images/napster_day.png",
    nightImg: "images/napster_night.png",
    code: "SPK-6290"
  },
  {
    id: "grumpy",
    name: "Grumpy",
    rarity: "Common",
    description: "A fluffy Persian who sulks after every lost match, arms crossed, ball abandoned.",
    dayImg: "images/grumpy_day.png",
    nightImg: "images/grumpy_night.png",
    code: "SPK-7411"
  },
  {
    id: "fanny",
    name: "Fanny",
    rarity: "Common",
    description: "A ginger and white cat and the team's biggest fan, waving her scarf from the stands.",
    dayImg: "images/fanny_day.png",
    nightImg: "images/fanny_night.png",
    code: "SPK-8053"
  },
  {
    id: "dive",
    name: "Dive",
    rarity: "Rare",
    description: "A grey tabby who throws herself on the floor to save every ball.",
    dayImg: "images/dive_day.png",
    nightImg: "images/dive_night.png",
    code: "SPK-9187"
  },
  {
    id: "coachmeow",
    name: "Coach Meow",
    rarity: "Rare",
    description: "A tuxedo cat and the team's coach. Strict, but secretly proud of everyone.",
    dayImg: "images/coach_meow_day.png",
    nightImg: "images/coach_meow_night.png",
    code: "SPK-3826"
  },
  {
    id: "tangled",
    name: "Tangled",
    rarity: "Rare",
    description: "A cream cat who got tangled in the net and decided it was a great place to play.",
    dayImg: "images/tangled_day.png",
    nightImg: "images/tangled_night.png",
    code: "SPK-6649"
  },
  {
    id: "champion",
    name: "The Champion",
    rarity: "Secret",
    description: "The golden legend of Spikitty, proudly holding the trophy.",
    dayImg: "images/champion_day.png",
    nightImg: "images/champion_night.png",
    code: "SPK-9999"
  }
];

// LocalStorage key for saving unlocked cats
const STORAGE_KEY = "spikitty_unlocked_ids";

// App state
let lightsOff = false;
let unlockedIds = loadCollection();

// Grab HTML elements we need
const catalogGrid = document.getElementById("catalog-grid");
const myCollectionGrid = document.getElementById("my-collection-grid");
const counterText = document.getElementById("collection-counter");
const progressBarFill = document.getElementById("progress-bar-fill");
const codeForm = document.getElementById("code-form");
const codeInput = document.getElementById("code-input");
const codeMessage = document.getElementById("code-message");
const resetBtn = document.getElementById("reset-btn");
const lightsToggle = document.getElementById("lights-toggle");
const switchLabel = document.getElementById("switch-label");

const virtualBox = document.getElementById("virtual-box");
const openBoxBtn = document.getElementById("open-box-btn");
const luckResult = document.getElementById("luck-result");

const revealModal = document.getElementById("reveal-modal");
const modalCard = document.getElementById("modal-card");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalImg = document.getElementById("modal-img");
const modalDesc = document.getElementById("modal-desc");
const sparkleLayer = document.getElementById("sparkle-layer");

/* ---------------------------------------------------------
   HELPER: Missing image placeholder (SVG)
   If an image file is missing, this draws a cute placeholder
   so the site never shows a broken image icon.
   --------------------------------------------------------- */
function makePlaceholder(label, rarity = "Common") {
  const colors = {
    Common: { bg: "#e8f3ff", fg: "#4aa3ff" },
    Rare: { bg: "#ffe9f3", fg: "#ff5fa2" },
    Secret: { bg: "#fff6d6", fg: "#d9a300" }
  };
  const c = colors[rarity] || colors.Common;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
      <rect width="100%" height="100%" fill="${c.bg}" rx="28"/>
      <circle cx="200" cy="175" r="56" fill="${c.fg}" opacity="0.2"/>
      <text x="200" y="185" font-family="sans-serif" font-size="42" text-anchor="middle" fill="${c.fg}">🐾</text>
      <text x="200" y="275" font-family="sans-serif" font-weight="700" font-size="22" text-anchor="middle" fill="${c.fg}">${label}</text>
      <text x="200" y="305" font-family="sans-serif" font-size="14" text-anchor="middle" fill="${c.fg}" opacity="0.8">Image coming soon</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Apply placeholder to any static image (like box.png) if missing
document.querySelectorAll("img[data-fallback-label]").forEach((img) => {
  img.addEventListener("error", () => {
    img.src = makePlaceholder(img.dataset.fallbackLabel, "Rare");
  });
});

/* ---------------------------------------------------------
   LOCAL STORAGE (save & load progress)
   --------------------------------------------------------- */
function loadCollection() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCollection() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedIds));
}

/* ---------------------------------------------------------
   RENDER: Create a cat card element
   --------------------------------------------------------- */
function createCatCard(cat, options = {}) {
  const { hideSecret = false, locked = false, justUnlocked = false } = options;
  const rarityClass = cat.rarity.toLowerCase();

  const card = document.createElement("article");
  card.className = `cat-card rarity-${rarityClass}`;
  if (justUnlocked) card.classList.add("just-unlocked");

  // 1) Hidden Secret figurine on the Collection page
  if (hideSecret) {
    card.innerHTML = `
      <div class="cat-img-wrap">
        <div class="silhouette-box secret-silhouette">
          <span class="q-mark">?</span>
          <span>Secret figurine</span>
        </div>
      </div>
      <div class="cat-top-row">
        <h3 class="cat-name">???</h3>
        <span class="rarity-badge secret">Secret</span>
      </div>
      <p class="cat-desc">Secret figurine — open blind boxes to discover this golden legend!</p>
    `;
    return card;
  }

  // 2) Locked figurine in My Collection
  if (locked) {
    card.innerHTML = `
      <div class="cat-img-wrap">
        <div class="silhouette-box locked-silhouette">
          <span class="q-mark">?</span>
          <span>Locked</span>
        </div>
      </div>
      <div class="cat-top-row">
        <h3 class="cat-name">${cat.rarity === "Secret" ? "???" : cat.name}</h3>
        <span class="rarity-badge ${rarityClass}">${cat.rarity}</span>
      </div>
      <p class="cat-desc">Enter the code from this cat's blind box to unlock it.</p>
    `;
    return card;
  }

  // 3) Normal unlocked / visible cat card
  const imgSrc = lightsOff ? cat.nightImg : cat.dayImg;

  const imgWrap = document.createElement("div");
  imgWrap.className = "cat-img-wrap";

  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = `${cat.name} (${lightsOff ? "night" : "day"} version)`;
  img.addEventListener("error", () => {
    img.src = makePlaceholder(cat.name, cat.rarity);
  });
  imgWrap.appendChild(img);

  const topRow = document.createElement("div");
  topRow.className = "cat-top-row";
  topRow.innerHTML = `
    <h3 class="cat-name">${cat.name}</h3>
    <span class="rarity-badge ${rarityClass}">${cat.rarity}</span>
  `;

  const desc = document.createElement("p");
  desc.className = "cat-desc";
  desc.textContent = cat.description;

  card.append(imgWrap, topRow, desc);
  return card;
}

/* ---------------------------------------------------------
   RENDER BOTH GRIDS & COUNTER
   --------------------------------------------------------- */
function renderCatalog() {
  catalogGrid.innerHTML = "";
  CATS.forEach((cat) => {
    const isHiddenSecret = cat.rarity === "Secret";
    catalogGrid.appendChild(createCatCard(cat, { hideSecret: isHiddenSecret }));
  });
}

function renderMyCollection(newlyUnlockedId = null) {
  myCollectionGrid.innerHTML = "";
  CATS.forEach((cat) => {
    const isUnlocked = unlockedIds.includes(cat.id);
    myCollectionGrid.appendChild(
      createCatCard(cat, {
        locked: !isUnlocked,
        justUnlocked: cat.id === newlyUnlockedId
      })
    );
  });

  // Update counter and progress bar
  const count = unlockedIds.length;
  counterText.textContent = `${count} / ${CATS.length} collected`;
  progressBarFill.style.width = `${(count / CATS.length) * 100}%`;
}

/* ---------------------------------------------------------
   LIGHTS OFF TOGGLE
   --------------------------------------------------------- */
lightsToggle.addEventListener("click", () => {
  lightsOff = !lightsOff;
  document.body.classList.toggle("lights-off", lightsOff);
  lightsToggle.setAttribute("aria-pressed", String(lightsOff));
  switchLabel.textContent = lightsOff ? "Lights Off" : "Lights On";

  // Re-render grids so images swap between day and night versions
  renderCatalog();
  renderMyCollection();

  // If the reveal modal is open, swap its image too
  if (!revealModal.classList.contains("hidden") && modalImg.dataset.catId) {
    const cat = CATS.find((c) => c.id === modalImg.dataset.catId);
    if (cat) modalImg.src = lightsOff ? cat.nightImg : cat.dayImg;
  }
});

/* ---------------------------------------------------------
   UNLOCK CAT BY CODE
   --------------------------------------------------------- */
function setMessage(text, type) {
  codeMessage.textContent = text;
  codeMessage.className = `code-message ${type}`;
}

codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const entered = codeInput.value.trim().toUpperCase();

  const cat = CATS.find((c) => c.code.toUpperCase() === entered);

  if (!cat) {
    setMessage("Hmm, that code isn't valid. Check the card inside your box and try again.", "error");
    return;
  }

  if (unlockedIds.includes(cat.id)) {
    setMessage(`You already unlocked ${cat.name}!`, "warning");
    return;
  }

  // Unlock and save!
  unlockedIds.push(cat.id);
  saveCollection();
  codeInput.value = "";
  setMessage(`Unlocked ${cat.name} (${cat.rarity})!`, "success");
  renderMyCollection(cat.id);
  showRevealModal(cat);
});

/* ---------------------------------------------------------
   REVEAL MODAL (with gold sparkles for The Champion)
   --------------------------------------------------------- */
function showRevealModal(cat) {
  const rarityClass = cat.rarity.toLowerCase();
  modalBadge.className = `rarity-badge ${rarityClass}`;
  modalBadge.textContent = cat.rarity;
  modalTitle.textContent =
    cat.rarity === "Secret"
      ? "✨ LEGENDARY! You found The Champion!"
      : `You unlocked ${cat.name}!`;
  modalDesc.textContent = cat.description;
  modalImg.dataset.catId = cat.id;
  modalImg.src = lightsOff ? cat.nightImg : cat.dayImg;
  modalImg.onerror = () => {
    modalImg.src = makePlaceholder(cat.name, cat.rarity);
  };

  // Special gold glow & sparkles for The Champion
  sparkleLayer.innerHTML = "";
  if (cat.rarity === "Secret") {
    modalCard.classList.add("secret-reveal");
    const positions = [
      { top: "10%", left: "12%", delay: "0s" },
      { top: "14%", right: "14%", delay: "0.3s" },
      { top: "45%", left: "6%", delay: "0.6s" },
      { top: "48%", right: "8%", delay: "0.2s" },
      { bottom: "18%", left: "16%", delay: "0.5s" },
      { bottom: "16%", right: "18%", delay: "0.8s" }
    ];
    positions.forEach((pos) => {
      const sp = document.createElement("span");
      sp.className = "sparkle";
      sp.textContent = "✨";
      Object.assign(sp.style, pos);
      sp.style.animationDelay = pos.delay;
      sparkleLayer.appendChild(sp);
    });
  } else {
    modalCard.classList.remove("secret-reveal");
  }

  revealModal.classList.remove("hidden");
}

function closeRevealModal() {
  revealModal.classList.add("hidden");
}

modalClose.addEventListener("click", closeRevealModal);
modalBackdrop.addEventListener("click", closeRevealModal);

/* ---------------------------------------------------------
   RESET COLLECTION
   --------------------------------------------------------- */
resetBtn.addEventListener("click", () => {
  if (unlockedIds.length === 0) {
    setMessage("Your collection is already empty.", "warning");
    return;
  }
  const confirmed = confirm("Are you sure you want to reset your entire Spikitty collection?");
  if (!confirmed) return;

  unlockedIds = [];
  saveCollection();
  renderMyCollection();
  setMessage("Collection reset. Start entering codes to rebuild it!", "warning");
});

/* ---------------------------------------------------------
   TRY YOUR LUCK (virtual blind box with real odds)
   Common: 70% | Rare: 28% | Secret: 2%
   --------------------------------------------------------- */
function rollRandomCat() {
  const roll = Math.random() * 100;
  let chosenRarity = "Common";
  if (roll < 2) {
    chosenRarity = "Secret";
  } else if (roll < 30) {
    chosenRarity = "Rare";
  }
  const pool = CATS.filter((c) => c.rarity === chosenRarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

function openVirtualBox() {
  openBoxBtn.disabled = true;
  luckResult.classList.add("hidden");
  virtualBox.classList.remove("opened");
  virtualBox.classList.add("shaking");

  setTimeout(() => {
    virtualBox.classList.remove("shaking");
    virtualBox.classList.add("opened");

    const pulled = rollRandomCat();
    luckResult.innerHTML = "";
    luckResult.appendChild(createCatCard(pulled, { justUnlocked: true }));
    luckResult.classList.remove("hidden");
    openBoxBtn.disabled = false;
  }, 750);
}

openBoxBtn.addEventListener("click", openVirtualBox);
virtualBox.addEventListener("click", openVirtualBox);

/* ---------------------------------------------------------
   INITIALIZE PAGE
   --------------------------------------------------------- */
renderCatalog();
renderMyCollection();

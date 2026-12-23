const MENU_ITEMS = [
  { cat: "rosse", name: "Margherita / Rosse Classiche", note: "Dal foglio FURIA · taglio al peso (€/hg)", price: "€/hg (da verificare)" },
  { cat: "bianche", name: "Bianche Classiche", note: "Dal foglio FURIA · taglio al peso (€/hg)", price: "€/hg (da verificare)" },
  { cat: "pala", name: "Pizza Pala", note: "Dal foglio FURIA · taglio al peso (€/hg)", price: "€/hg (da verificare)" },
  { cat: "crostini", name: "Crostini", note: "Dal foglio FURIA · taglio al peso (€/hg)", price: "€/hg (da verificare)" },
  { cat: "crostini", name: "Pizze Baciate e Ripiene", note: "Dal foglio FURIA · taglio al peso (€/hg)", price: "€/hg (da verificare)" },
  { cat: "calzoni", name: "Calzoni", note: "Scarola, polpetta, pomodoro, prosciutto, cacciatore", price: "Da verificare al banco" },
  { cat: "fritti", name: "Supplì & Crocchette", note: "Supplì al ragù, cacio e pepe, carbonara, amatriciana, crocchette", price: "Da verificare al banco" },
  { cat: "bevande", name: "Bevande & Dolci Furia", note: "Acqua, bibite, birre, dolci della casa", price: "Da verificare al banco" }
];

// Drawer navigazione
const burgerBtn = document.getElementById("burgerBtn");
const drawerClose = document.getElementById("drawerClose");
const navDrawer = document.getElementById("navDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function setDrawer(open) {
  navDrawer.hidden = !open;
  drawerBackdrop.hidden = !open;
  navDrawer.classList.toggle("is-open", open);
  burgerBtn.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !navDrawer.hidden) {
    setDrawer(false);
  }
});

burgerBtn.addEventListener("click", () => setDrawer(true));
drawerClose.addEventListener("click", () => setDrawer(false));
drawerBackdrop.addEventListener("click", () => setDrawer(false));
navDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setDrawer(false));
});

// Rendering menù filtrabile
const menuList = document.getElementById("menuList");
const filterBar = document.getElementById("filterBar");

function renderMenu(category) {
  const rows = category === "tutte"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.cat === category);

  menuList.innerHTML = rows.map((item) => `
    <article class="menu-item">
      <div>
        <h3 class="menu-item__name">${item.name}</h3>
        <p class="menu-item__note">${item.note}</p>
      </div>
      <span class="menu-item__price">${item.price}</span>
    </article>
  `).join("");
}

filterBar.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderMenu(btn.dataset.cat);
});

renderMenu("tutte");

// Anteprime canvas pulite (senza HUD)
function drawDemoDish(canvasId, accent, title) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#1c1917");
  grad.addColorStop(1, "#0e0e12");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.22;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.45, Math.min(w, h) * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = "#f5f2eb";
  ctx.font = "700 28px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(title, w * 0.5, h * 0.5);

  ctx.fillStyle = "#b4b0a8";
  ctx.font = "500 15px Inter, sans-serif";
  ctx.fillText("ANTEPRIMA DEMO · SOSTITUIBILE", w * 0.5, h * 0.62);
}

drawDemoDish("canvasPhoto0", "#ff5b1f", "SUPPLÌ & FRITTI");
drawDemoDish("canvasPhoto1", "#f59e0b", "TEGLIE BIANCHE");
drawDemoDish("canvasPhoto2", "#dc2626", "TEGLIE ROSSE");

// Percorsi immagini locali predefiniti (sostituiscono le anteprime canvas se presenti)
const LOCAL_PHOTO_FILES = [
  "suppli.png",
  "teglie-bianche.png",
  "teglie-rosse.png"
];

function applyLocalImage(slotIdx, src) {
  const img = document.getElementById(`imgPhoto${slotIdx}`);
  const canvas = document.getElementById(`canvasPhoto${slotIdx}`);
  if (!img || !canvas) return;
  img.onload = () => {
    img.hidden = false;
    canvas.hidden = true;
  };
  img.onerror = () => {
    img.hidden = true;
    canvas.hidden = false;
  };
  img.src = src;
}

LOCAL_PHOTO_FILES.forEach((fileName, idx) => {
  applyLocalImage(idx, fileName);
});

// Upload locale per sostituire le 3 foto
const photoInput = document.getElementById("photoInput");
const resetPhotosBtn = document.getElementById("resetPhotosBtn");

photoInput.addEventListener("change", () => {
  const files = Array.from(photoInput.files || []).slice(0, 3);
  files.forEach((file, idx) => {
    const reader = new FileReader();
    reader.onload = () => {
      applyLocalImage(idx, reader.result);
    };
    reader.readAsDataURL(file);
  });
});

resetPhotosBtn.addEventListener("click", () => {
  photoInput.value = "";
  for (let i = 0; i < 3; i += 1) {
    const img = document.getElementById(`imgPhoto${i}`);
    const canvas = document.getElementById(`canvasPhoto${i}`);
    if (img) {
      img.onload = null;
      img.onerror = null;
      img.hidden = true;
      img.removeAttribute("src");
    }
    if (canvas) canvas.hidden = false;
  }
});

// Conferma inline modulo contatti
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Richiesta registrata in locale per la bozza demo (nessun invio esterno attivo).";
  inquiryForm.reset();
});

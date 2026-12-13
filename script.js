const variants = [
  {
    name: "Laranja",
    image: "camisa-laranja.jpg",
    cutout: "camisa-laranja.webp",
    swatch: "#ff7a00",
    price: 89.9,
    oldPrice: 129.9,
    theme: {
      "--bg-1": "#ff7a00",
      "--bg-2": "#7a2d00",
      "--ink": "#ffffff",
      "--muted": "rgba(255,255,255,.78)",
      "--pill-bg": "rgba(60,25,0,.35)",
      "--pill-active-bg": "#ffffff",
      "--pill-active-ink": "#3a1c00",
      "--button-bg": "#ffffff",
      "--button-ink": "#3a1c00",
      "--panel-soft": "rgba(255,255,255,.16)"
    }
  },
  {
    name: "Preta",
    image: "camisa-preta.jpg",
    cutout: "camisa-preta.webp",
    swatch: "#17191c",
    price: 89.9,
    oldPrice: 129.9,
    theme: {
      "--bg-1": "#3a3f44",
      "--bg-2": "#0e1013",
      "--ink": "#ffffff",
      "--muted": "rgba(255,255,255,.72)",
      "--pill-bg": "rgba(0,0,0,.42)",
      "--pill-active-bg": "#ffffff",
      "--pill-active-ink": "#14171a",
      "--button-bg": "#ffffff",
      "--button-ink": "#14171a",
      "--panel-soft": "rgba(255,255,255,.13)"
    }
  },
  {
    name: "Branca",
    image: "camisa-branca.jpg",
    cutout: "camisa-branca.webp",
    swatch: "#f3ede8",
    price: 84.9,
    oldPrice: 119.9,
    theme: {
      "--bg-1": "#ddd2d5",
      "--bg-2": "#a08b92",
      "--ink": "#2b2320",
      "--muted": "rgba(43,35,32,.72)",
      "--pill-bg": "rgba(255,255,255,.34)",
      "--pill-active-bg": "#2b2320",
      "--pill-active-ink": "#ffffff",
      "--button-bg": "#2b2320",
      "--button-ink": "#ffffff",
      "--panel-soft": "rgba(255,255,255,.30)"
    }
  },
  {
    name: "Vermelha",
    image: "camisa-vermelha.jpg",
    cutout: "camisa-vermelha.webp",
    swatch: "#c81e2b",
    price: 94.9,
    oldPrice: 139.9,
    theme: {
      "--bg-1": "#c81e2b",
      "--bg-2": "#570812",
      "--ink": "#ffffff",
      "--muted": "rgba(255,255,255,.78)",
      "--pill-bg": "rgba(70,4,14,.38)",
      "--pill-active-bg": "#ffffff",
      "--pill-active-ink": "#570812",
      "--button-bg": "#ffffff",
      "--button-ink": "#570812",
      "--panel-soft": "rgba(255,255,255,.15)"
    }
  }
];

const money = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

let current = 0;
let selectedSize = "P";
let autoTimer = null;
const cart = [];

const hero = document.getElementById("hero");
const images = [...document.querySelectorAll(".product-image")];
const colorName = document.getElementById("colorName");
const price = document.getElementById("price");
const oldPrice = document.getElementById("oldPrice");
const swatches = document.getElementById("swatches");
const dots = document.getElementById("dots");
const nextThumbImage = document.getElementById("nextThumbImage");
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function applyVariant(index, direction = 1) {
  const next = (index + variants.length) % variants.length;
  if (next === current && images[next].classList.contains("active")) return;

  const previous = current;
  current = next;
  const variant = variants[current];

  Object.entries(variant.theme).forEach(([key, value]) => {
    document.documentElement.style.setProperty(key, value);
  });

  images.forEach((image, i) => {
    image.classList.toggle("active", i === current);
    image.classList.toggle("leaving", i === previous && i !== current);
    if (i === current) {
      image.style.transform = "";
    }
  });
  setTimeout(() => images[previous]?.classList.remove("leaving"), 900);

  colorName.textContent = variant.name;
  price.textContent = money(variant.price);
  oldPrice.textContent = money(variant.oldPrice);
  nextThumbImage.src = variants[(current + 1) % variants.length].cutout;

  [...swatches.children].forEach((button, i) => {
    button.classList.toggle("active", i === current);
    button.setAttribute("aria-checked", String(i === current));
  });
  [...dots.children].forEach((button, i) => {
    button.classList.toggle("active", i === current);
    button.setAttribute("aria-label", `Ver camiseta ${variants[i].name}`);
  });
}

function restartAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => applyVariant(current + 1), 3600);
}

variants.forEach((variant, index) => {
  const swatch = document.createElement("button");
  swatch.type = "button";
  swatch.className = "swatch";
  swatch.style.background = variant.swatch;
  swatch.setAttribute("role", "radio");
  swatch.setAttribute("aria-label", `Camiseta ${variant.name}`);
  swatch.addEventListener("click", () => {
    applyVariant(index);
    restartAuto();
  });
  swatches.appendChild(swatch);

  const dot = document.createElement("button");
  dot.type = "button";
  dot.addEventListener("click", () => {
    applyVariant(index);
    restartAuto();
  });
  dots.appendChild(dot);
});

document.getElementById("prevColor").addEventListener("click", () => {
  applyVariant(current - 1, -1);
  restartAuto();
});
document.getElementById("nextColor").addEventListener("click", () => {
  applyVariant(current + 1);
  restartAuto();
});
document.getElementById("nextThumb").addEventListener("click", () => {
  applyVariant(current + 1);
  restartAuto();
});

hero.addEventListener("mouseenter", () => clearInterval(autoTimer));
hero.addEventListener("mouseleave", restartAuto);

let touchStartX = null;
hero.addEventListener("touchstart", (event) => {
  touchStartX = event.touches[0].clientX;
}, { passive: true });
hero.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 48) {
    applyVariant(current + (delta < 0 ? 1 : -1));
    restartAuto();
  }
  touchStartX = null;
}, { passive: true });

document.querySelectorAll(".size").forEach((button) => {
  button.addEventListener("click", () => {
    selectedSize = button.dataset.size;
    document.querySelectorAll(".size").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-checked", String(item === button));
    });
  });
});

const productGrid = document.getElementById("productGrid");
variants.forEach((variant, index) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Ver camiseta ${variant.name} no destaque`);
  card.innerHTML = `
    <img src="${variant.image}" alt="Camiseta oversized ${variant.name.toLowerCase()}">
    <div>
      <h3>Camiseta Oversized ${variant.name}</h3>
      <p>Algodão premium · P ao GG</p>
      <strong>${money(variant.price)}</strong>
    </div>`;
  const open = () => {
    applyVariant(index);
    restartAuto();
    document.getElementById("inicio").scrollIntoView({ behavior: "smooth" });
  };
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
  productGrid.appendChild(card);
});

const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {
  cartCount.textContent = String(cart.length);
  cartTotal.textContent = money(cart.reduce((sum, item) => sum + item.price, 0));

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Sua sacola está vazia.</p>';
    return;
  }

  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="">
      <div>
        <strong>Camiseta ${item.name}</strong>
        <span>Tamanho ${item.size} · ${money(item.price)}</span>
      </div>
      <button type="button" aria-label="Remover camiseta ${item.name}">Remover</button>`;
    row.querySelector("button").addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });
    cartItems.appendChild(row);
  });
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.getElementById("addToCart").addEventListener("click", () => {
  const variant = variants[current];
  cart.push({ ...variant, image: variant.cutout, size: selectedSize });
  renderCart();
  showToast(`Camiseta ${variant.name} (${selectedSize}) adicionada à sacola.`);
  openCart();
});
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("cartBackdrop").addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  const feedback = document.getElementById("checkoutFeedback");
  feedback.textContent = cart.length
    ? "Demonstração: aqui entraria o checkout de verdade."
    : "Adicione uma camiseta antes de finalizar.";
});

document.getElementById("searchButton").addEventListener("click", () => {
  document.getElementById("colecao").scrollIntoView({ behavior: "smooth" });
  showToast("Escolha uma cor na coleção abaixo.");
});

const menuButton = document.getElementById("menuButton");
const pillNav = document.querySelector(".pill-nav");
menuButton.addEventListener("click", () => {
  const open = pillNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
pillNav.addEventListener("click", () => {
  pillNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  document.getElementById("newsletterFeedback").textContent =
    `Pronto! Novidades a caminho de ${email}.`;
  event.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

applyVariant(0);
restartAuto();
renderCart();

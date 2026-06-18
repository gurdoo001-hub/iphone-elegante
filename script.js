/* ===========================================
   LUMINA — Lógica do catálogo
   Filtros + ordenação + carrinho + animações
   =========================================== */

// ============ DADOS ============
const PRODUCTS = [
  {
    id: 1,
    model: "16",
    name: "iPhone 16 Pro Max",
    color: "branco",
    storage: "256GB",
    image: "imagens/iphone-16-promax-branco.jpg",
    price: 6893.50,
    oldPrice: 7499.00,
    badge: "Novo",
    badgeType: "accent",
    condition: "Excelente",
  },
  {
    id: 2,
    model: "16",
    name: "iPhone 16 Pro Max",
    color: "natural",
    storage: "1TB",
    image: "imagens/iphone-16-promax-natural.jpg",
    price: 8499.00,
    oldPrice: 9299.00,
    badge: "Top",
    badgeType: "accent",
    condition: "Excelente",
  },
  {
    id: 3,
    model: "16",
    name: "iPhone 16 Pro Max",
    color: "preto",
    storage: "256GB",
    image: "imagens/iphone-16-promax-preto.jpg",
    price: 6893.50,
    oldPrice: null,
    badge: null,
    condition: "Excelente",
  },
  {
    id: 4,
    model: "15",
    name: "iPhone 15 Pro",
    color: "azul",
    storage: "128GB",
    image: "imagens/iphone-15-pro-azul.jpg",
    price: 4799.00,
    oldPrice: 5299.00,
    badge: "-9%",
    badgeType: "default",
    condition: "Muito bom",
  },
  {
    id: 5,
    model: "14",
    name: "iPhone 14",
    color: "roxo",
    storage: "128GB",
    image: "imagens/iphone-14-roxo.jpg",
    price: 2999.00,
    oldPrice: 3499.00,
    badge: "Oferta",
    badgeType: "default",
    condition: "Muito bom",
  },
  {
    id: 6,
    model: "13",
    name: "iPhone 13",
    color: "rosa",
    storage: "128GB",
    image: "imagens/iphone-13-rosa.jpg",
    price: 1999.00,
    oldPrice: 2399.00,
    badge: null,
    condition: "Bom",
  },
];

// ============ ESTADO ============
const state = {
  filters: { models: [], colors: [], maxPrice: 10000 },
  sort: "relevance",
  cart: 0,
};

// ============ HELPERS ============
const formatBRL = (v) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ============ RENDER ============
function renderProducts() {
  const grid = $("#grid");
  let list = [...PRODUCTS];

  // Filtros
  if (state.filters.models.length) {
    list = list.filter((p) => state.filters.models.includes(p.model));
  }
  if (state.filters.colors.length) {
    list = list.filter((p) => state.filters.colors.includes(p.color));
  }
  list = list.filter((p) => p.price <= state.filters.maxPrice);

  // Ordenação
  switch (state.sort) {
    case "price-asc":  list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "name":       list.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  // Contador
  $("#count").textContent = list.length;

  // Render
  if (!list.length) {
    grid.innerHTML = `<div class="empty">Nenhum produto encontrado<br><small style="font-family:var(--font-sans); font-size:14px;">Ajuste os filtros e tente novamente</small></div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p, i) => `
    <article class="card" style="animation-delay: ${i * 60}ms">
      ${p.badge ? `<span class="card__badge ${p.badgeType === "accent" ? "card__badge--accent" : ""}">${p.badge}</span>` : ""}
      <div class="card__image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card__body">
        <span class="card__category">Seminovo · ${p.condition}</span>
        <h3 class="card__title">${p.name}</h3>
        <p class="card__meta">${p.storage} · Cor ${p.color}</p>
        <div class="card__price">
          ${p.oldPrice ? `<span class="card__price-old">${formatBRL(p.oldPrice)}</span>` : ""}
          <span class="card__price-new">${formatBRL(p.price)}</span>
        </div>
        <p class="card__installment">ou 12x de ${formatBRL(p.price / 12)} sem juros</p>
        <button class="card__btn" data-id="${p.id}">Adicionar ao carrinho</button>
      </div>
    </article>
  `
    )
    .join("");

  // Bind dos botões "adicionar"
  $$(".card__btn").forEach((btn) =>
    btn.addEventListener("click", () => addToCart(btn.dataset.id))
  );
}

// ============ CARRINHO ============
function addToCart(id) {
  const product = PRODUCTS.find((p) => p.id === Number(id));
  state.cart++;
  $(".cart-badge").textContent = state.cart;
  showToast(`✓ ${product.name} adicionado`);
}

function showToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => toast.classList.remove("show"), 2400);
}

// ============ FILTROS ============
function bindFilters() {
  // Modelos
  $$('input[data-filter="model"]').forEach((cb) => {
    cb.addEventListener("change", () => {
      state.filters.models = [...$$('input[data-filter="model"]:checked')].map(
        (i) => i.value
      );
      renderProducts();
    });
  });

  // Cores
  $$(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      dot.classList.toggle("active");
      state.filters.colors = [...$$(".color-dot.active")].map(
        (d) => d.dataset.color
      );
      renderProducts();
    });
  });

  // Preço
  const range = $("#price-range");
  range.addEventListener("input", (e) => {
    state.filters.maxPrice = Number(e.target.value);
    $("#price-value").textContent =
      state.filters.maxPrice.toLocaleString("pt-BR");
    renderProducts();
  });

  // Limpar
  $("#clear-filters").addEventListener("click", () => {
    state.filters = { models: [], colors: [], maxPrice: 10000 };
    $$('input[type="checkbox"]').forEach((c) => (c.checked = false));
    $$(".color-dot").forEach((d) => d.classList.remove("active"));
    range.value = 10000;
    $("#price-value").textContent = "10.000";
    renderProducts();
    showToast("Filtros limpos");
  });

  // Ordenação
  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
}

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  bindFilters();
});

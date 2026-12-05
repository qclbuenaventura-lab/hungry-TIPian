const restaurants = [
  {
    id: "mang", name: "Mang Inasal", category: "Filipino", year: "Founded in 2003 • Iloilo City",
    x: 27, y: 22, image: "assets/mang-inasal.webp", tagline: "Ihaw-Sarap Filipino grill",
    history: "Mang Inasal began in Iloilo City in 2003, founded by Edgar “Injap” Sia II. It grew from a local grilled-chicken concept into a nationwide favorite, known for chicken inasal and its unli-rice dining experience.",
    bite: "Chicken Inasal • Pork BBQ • Extra Creamy Halo-Halo",
    fact: "Jollibee Group acquired a 70% stake in 2010 and full ownership in 2016.",
    source: "https://www.philstar.com/business/2010/10/19/621779/jollibee-acquires-mang-inasal-p3-billion/"
  },
  {
    id: "shakeys", name: "Shakey’s", category: "Pizza", year: "Opened in the Philippines in 1975",
    x: 50, y: 22, image: "assets/shakeys.webp", tagline: "Pizza, family, and fun",
    history: "Shakey’s first Philippine restaurant opened in 1975 along Makati Avenue. The brand became closely associated with family-style casual dining, pizza, and shareable sides such as Chicken ’N’ Mojos.",
    bite: "Thin-Crust Pizza • Chicken ’N’ Mojos • Manager’s Choice",
    fact: "The Prieto family became the Philippine master franchisor in 1987.",
    source: "https://www.shakeysgroup.ph/about"
  },
  {
    id: "kfc", name: "KFC", category: "Chicken", year: "Entered the Philippines in 1967",
    x: 73, y: 22, image: "assets/kfc.webp", tagline: "The Colonel’s fried chicken",
    history: "KFC arrived in the Philippines in 1967, bringing its internationally known fried-chicken recipe to local diners. Over the decades, the Philippine menu developed its own familiar favorites and formats.",
    bite: "Original Recipe Chicken • Zinger • Famous Bowl",
    fact: "KFC Philippines opened its 100th store in 1999 and introduced Hot Shots in 2002.",
    source: "https://corporate.kfc.com.ph/who-we-are/"
  },
  {
    id: "greenwich", name: "Greenwich", category: "Pizza", year: "Acquired by Jollibee Group in 1994",
    x: 27, y: 53, image: "assets/greenwich.webp", tagline: "Pizza and pasta, Pinoy-style",
    history: "Greenwich grew into a well-known Philippine pizza-and-pasta brand. Jollibee Group acquired Greenwich Pizza Corporation in 1994, adding the homegrown pizza chain to its growing restaurant portfolio.",
    bite: "Overload Pizza • Lasagna • Chicken",
    fact: "Greenwich is described by Jollibee Group as a leading brand in the Philippine pizza-and-pasta segment.",
    source: "https://www.jollibeegroup.com/history-milestones/"
  },
  {
    id: "mcdonalds", name: "McDonald’s", category: "Burgers", year: "Opened in the Philippines in 1981",
    x: 90, y: 53, image: "assets/mcdonalds.webp", tagline: "A global classic with local favorites",
    history: "McDonald’s entered the Philippine market in 1981 with its first restaurant in Morayta, Manila. The local business introduced Filipino-friendly menu items over time, making the brand part of the country’s fast-food landscape.",
    bite: "Big Mac • Chicken McDo • McSpaghetti",
    fact: "The Morayta opening is widely documented as the chain’s first Philippine store.",
    source: "https://pagkainpinoy.com/the-rise-of-filipino-fast-food/"
  },
  {
    id: "burgerking", name: "Burger King", category: "Burgers", year: "Philippine franchise",
    x: 72, y: 53, image: "assets/burger-king.webp", tagline: "Flame-grilled burger stop",
    history: "Burger King is an international hamburger chain recognized for flame-grilled burgers and the Whopper. Its Philippine franchise became part of the Jollibee Group portfolio when the group acquired a majority stake in the local franchise holding company in 2011.",
    bite: "Whopper • Flame-Grilled Burgers • Onion Rings",
    fact: "Jollibee Group’s 2011 acquisition covered a 54% interest in the parent company of the Philippine franchise.",
    source: "https://www.jollibeegroup.com/history-milestones/"
  },
  {
    id: "chowking", name: "Chowking", category: "Chinese", year: "Founded in 1985 • Makati",
    x: 28, y: 80, image: "assets/chowking.webp", tagline: "Chinese-Filipino comfort food",
    history: "Chowking began in 1985 with a store in Rotary Arcade, Makati. Founded by Robert F. Kuan, it set out to bring Chinese-inspired dishes into a quick-service format shaped for Filipino diners.",
    bite: "Pork Chao Fan • Siomai • Lauriat",
    fact: "Its first franchise and provincial outlet opened in Meycauayan, Bulacan, in 1989.",
    source: "https://www.chowking.ph/our-story"
  },
  {
    id: "jollibee", name: "Jollibee", category: "Chicken", year: "Became Jollibee in 1978",
    x: 72, y: 79, image: "assets/jollibee.webp", tagline: "A Filipino fast-food icon",
    history: "Jollibee’s roots trace back to a family ice-cream business started in Manila in 1975 by Tony Tan Caktiong and his family. In 1978, the business became Jollibee, growing into one of the Philippines’ best-known homegrown restaurant brands.",
    bite: "Chickenjoy • Jolly Spaghetti • Yumburger",
    fact: "The Jollibee Group timeline records the ice-cream business in 1975 and the birth of Jollibee in 1978.",
    source: "https://www.jollibeegroup.com/history-milestones/"
  }
];

const filterGroups = {
  All: restaurants.map(r => r.id),

  Burgers: [
    "mcdonalds",
    "jollibee",
    "burgerking",
    "kfc"
  ],

  Chicken: restaurants.map(r => r.id),

  Filipino: [
    "jollibee",
    "mang",
    "chowking",
    "greenwich"
  ],

  Chinese: [
    "chowking"
  ],

  Pizza: [
    "greenwich",
    "shakeys"
  ]
};

const $ = (selector) => document.querySelector(selector);
const markers = $("#markers");
const panel = $("#panel");
const panelContent = $("#panelContent");
const viewport = $("#viewport");
const world = $("#world");
const searchInput = $("#search");
const toast = $("#toast");

let activeFilter = "All";
let selectedId = null;
let scale = 0.82;
let offsetX = 0;
let offsetY = 0;
let isDragging = false;
let pointerStart = { x: 0, y: 0 };
let offsetStart = { x: 0, y: 0 };
let toastTimer;

function normalizeSearch(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’‘'`]/g, "")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function renderMarkers() {
  markers.innerHTML = "";

  restaurants.forEach((restaurant) => {
    const marker = document.createElement("button");
    marker.type = "button";
    marker.className = "marker";
    marker.dataset.id = restaurant.id;
    marker.dataset.category = restaurant.category;
    marker.style.left = `${restaurant.x}%`;
    marker.style.top = `${restaurant.y}%`;

    marker.setAttribute("aria-label", `Explore ${restaurant.name}`);

    marker.innerHTML = `
      <img src="${restaurant.image}" alt="${restaurant.name} pixel-art restaurant">
      <span>${restaurant.name}</span>
    `;

    marker.addEventListener("click", () => openRestaurant(restaurant.id));
    markers.appendChild(marker);
  });
}

function openRestaurant(id) {
  const restaurant = restaurants.find((item) => item.id === id);
  if (!restaurant) return;

  selectedId = id;

  document.querySelectorAll(".marker").forEach((marker) => {
    marker.classList.toggle("selected", marker.dataset.id === id);
  });

  panelContent.innerHTML = `
    <div class="panel-tag">${restaurant.category.toUpperCase()} FOOD SPOT</div>
    <h2 class="panel-title">${restaurant.name}</h2>

    <img class="panel-image" src="${restaurant.image}" alt="${restaurant.name} pixel-art storefront">

    <div class="year-pill">${restaurant.year}</div>

    <p class="panel-copy">${restaurant.history}</p>

    <div class="fact">
      <b>GOOD TO KNOW</b>
      ${restaurant.fact}
    </div>

    <div class="fact">
      <b>FAN-FAVORITE BITES</b>
      ${restaurant.bite}
    </div>

    <a class="source-link" href="${restaurant.source}" target="_blank" rel="noopener noreferrer">
      Read the history source ↗
    </a>

    <div class="panel-actions">
      <button class="action" id="nextSpot">Next food stop →</button>
      <button class="action secondary" id="copySpot">Copy name</button>
    </div>
  `;

  panel.classList.add("open");

  $("#nextSpot").addEventListener("click", nextRestaurant);

  $("#copySpot").addEventListener("click", () => {
    copyRestaurantName(restaurant.name);
  });
}

function closePanel() {
  panel.classList.remove("open");

  document.querySelectorAll(".marker").forEach((marker) => {
    marker.classList.remove("selected");
  });

  selectedId = null;
}

async function copyRestaurantName(name) {
  try {
    await navigator.clipboard.writeText(name);
    showToast(`${name} copied!`);
  } catch {
    showToast(`Food stop: ${name}`);
  }
}

function applyFilters() {
  const query = normalizeSearch(searchInput.value);
  const allowedRestaurants = filterGroups[activeFilter] || filterGroups.All;

  let visibleCount = 0;

  document.querySelectorAll(".marker").forEach((marker) => {
    const restaurant = restaurants.find(
      (item) => item.id === marker.dataset.id
    );

    const filterMatch = allowedRestaurants.includes(restaurant.id);

    const searchableText = normalizeSearch([
      restaurant.name,
      restaurant.category,
      restaurant.tagline,
      restaurant.history,
      restaurant.bite,
      restaurant.year,
      restaurant.fact
    ].join(" "));

    const visible =
      filterMatch &&
      (!query || searchableText.includes(query));

    marker.classList.toggle("hidden", !visible);

    if (visible) visibleCount++;
  });

  $("#spotCount").textContent = visibleCount;
  $("#footerCount").textContent = visibleCount;

  if (selectedId) {
    const selectedMarker = document.querySelector(
      `.marker[data-id="${selectedId}"]`
    );

    if (!selectedMarker || selectedMarker.classList.contains("hidden")) {
      closePanel();
    }
  }
}

function setFilter(filter) {
  activeFilter = filter;

  document.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.filter === filter
    );
  });

  applyFilters();
}

function nextRestaurant() {
  const allowedRestaurants = filterGroups[activeFilter] || filterGroups.All;

  const available = restaurants.filter((restaurant) => {
    if (!allowedRestaurants.includes(restaurant.id)) return false;

    const marker = document.querySelector(
      `.marker[data-id="${restaurant.id}"]`
    );

    return marker && !marker.classList.contains("hidden");
  });

  if (!available.length) return;

  const currentIndex = available.findIndex(
    (restaurant) => restaurant.id === selectedId
  );

  const next = available[(currentIndex + 1) % available.length];

  openRestaurant(next.id);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function updateTransform() {
  world.style.transform =
    `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) scale(${scale})`;
}

function zoomMap(amount) {
  scale = Math.min(1.18, Math.max(0.48, scale + amount));
  updateTransform();
}

function resetMap() {
  scale = window.matchMedia("(max-width: 760px)").matches
    ? 0.45
    : 0.82;

  offsetX = 0;
  offsetY = 0;

  updateTransform();
  closePanel();
  showToast("Map view reset");
}

function onPointerDown(event) {
  if (
    event.target.closest(
      "button, a, input, .detail-panel, .filters, .map-controls"
    )
  ) return;

  isDragging = true;

  pointerStart = {
    x: event.clientX,
    y: event.clientY
  };

  offsetStart = {
    x: offsetX,
    y: offsetY
  };

  viewport.classList.add("dragging");
  viewport.setPointerCapture(event.pointerId);
}

function onPointerMove(event) {
  if (!isDragging) return;

  offsetX = offsetStart.x + (event.clientX - pointerStart.x);
  offsetY = offsetStart.y + (event.clientY - pointerStart.y);

  updateTransform();
}

function onPointerUp() {
  isDragging = false;
  viewport.classList.remove("dragging");
}

function bindEvents() {
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      setFilter(button.dataset.filter);
    });
  });

  searchInput.addEventListener("input", applyFilters);

  $("#zoomIn").addEventListener("click", () => zoomMap(0.1));
  $("#zoomOut").addEventListener("click", () => zoomMap(-0.1));
  $("#resetMap").addEventListener("click", resetMap);
  $("#closePanel").addEventListener("click", closePanel);

  viewport.addEventListener("pointerdown", onPointerDown);
  viewport.addEventListener("pointermove", onPointerMove);
  viewport.addEventListener("pointerup", onPointerUp);
  viewport.addEventListener("pointercancel", onPointerUp);

  viewport.addEventListener("wheel", (event) => {
    event.preventDefault();
    zoomMap(event.deltaY < 0 ? 0.07 : -0.07);
  }, { passive: false });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePanel();

    if (
      event.key === "/" &&
      document.activeElement !== searchInput
    ) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (
      window.matchMedia("(max-width: 760px)").matches &&
      scale > 0.6
    ) {
      scale = 0.45;
      updateTransform();
    }
  });
}

function init() {
  renderMarkers();
  bindEvents();
  resetMap();

  $("#spotCount").textContent = restaurants.length;
  $("#footerCount").textContent = restaurants.length;
}

init();

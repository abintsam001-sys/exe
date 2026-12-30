/* ============================================================
   ICONS — small inline SVGs, one string per name
   ============================================================ */
const ICONS = {
  grid: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M12 2v20M4 6.5l8 4.5 8-4.5M4 17.5l8-4.5 8 4.5"/></svg>',
  sparkle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 11l8-7 8 7"/><path d="M6 10v10a1 1 0 001 1h4v-6h2v6h4a1 1 0 001-1V10"/></svg>',
  code: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3"/><path d="M13 15h4"/></svg>',
  shirt: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="4.3" r="1.2"/><path d="M12 5.5v1.8"/><path d="M12 7.3c-5 0-9.2 3-9.2 5.3 0 .5.5.9 1 .7L12 10l8.2 3.3c.5.2 1-.2 1-.7 0-2.3-4.2-5.3-9.2-5.3z"/><path d="M6 14.5v3.7a1 1 0 001 1h10a1 1 0 001-1v-3.7"/></svg>',
  wrench: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 3.3a1 1 0 011.6.4l.6 1.6 1.6.6a1 1 0 01.4 1.6l-1.2 1.2a5.6 5.6 0 01.1 1v.2l1.4 1.4a1 1 0 010 1.4l-1.1 1.1a1 1 0 01-1.4 0l-1.4-1.4h-.2a5.6 5.6 0 01-1 0l-1.2 1.2a1 1 0 01-1.6-.4l-.6-1.6-1.6-.6a1 1 0 01-.4-1.6l1.2-1.2a5.6 5.6 0 01-.1-1v-.2L7.9 5.5a1 1 0 010-1.4l1.1-1.1a1 1 0 011.4 0l1.4 1.4h.2c.3 0 .6 0 1 .1z"/><circle cx="12" cy="9.5" r="1.7"/></svg>',
  car: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 4.8v4M7.2 15.2l3.4-2M16.8 15.2l-3.4-2"/></svg>',
  dollar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 1-3 2.3c0 3 6 1.4 6 4.4 0 1.4-1.3 2.3-3 2.3s-3-1-3-2.5"/></svg>',
  star: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.8L21 9.6l-4.6 4.2L17.6 21 12 17.7 6.4 21l1.2-7.2L3 9.6l6.4-0.8z"/></svg>',
  download: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>',
  calendar: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  bookmark: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>',
  play: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8V4z"/></svg>',
  arrow: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chevL: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>',
  chevR: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18l6-6-6-6"/></svg>',
  boost: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L14.5 9H22L16 13.5L18.5 21L12 16.5L5.5 21L8 13.5L2 9H9.5L12 2Z"/></svg>',
  graphics: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  software: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 6L2 12l6 6M16 6l6 6-6 6"/></svg>'
};

/* ============================================================
   PROMO POPUP AD — edit everything in this block
   ============================================================ */
const PROMO_AD = {
  enabled: false,          // set true to show a popup banner
  media: "",               // .png, .jpg, .gif or .mp4 link
  link: "#",
  buttonText: "Visit now",
  delay: 2000
};

/* ============================================================
   HERO PROMO CARD — edit the slides here. Leave image "" to show
   the logo. badge is optional (e.g. "-50%").
   ============================================================ */
const ADS = [
  { kicker: "Community", title: "Join the Discord", text: "Request resources, report issues and talk with other server owners.", link: "https://discord.gg/2DFjaC7YBQ", image: "", badge: "" },
  { kicker: "Creators", title: "Share your resource", text: "Open a ticket to get your script, MLO or vehicle listed here.", link: "https://exe-21t.pages.dev/#ticket", image: "", badge: "" },
  { kicker: "Support", title: "Boost the server", text: "Boosters unlock exclusive resources and early releases.", link: "https://discord.gg/DUUzFHn2x5", image: "", badge: "" }
];

/* ============================================================
   STATE
   ============================================================ */
const state = {
  search: "",
  category: "all",
  pricing: "all",
  sort: "newest",
  pageSize: 20,
  page: 1
};

/* ============================================================
   HELPERS
   ============================================================ */
function fmtNumber(n) {
  return Number(n).toLocaleString("en-US");
}
function fmtCompact(n) {
  n = Number(n);
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "k";
  return String(n);
}
function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
// normalizes a category string for loose matching: lowercase, trailing "s" trimmed
function normalizeCat(str) {
  let s = String(str || "").toLowerCase().trim();
  if (s.endsWith("s")) s = s.slice(0, -1);
  return s;
}
function categoryMeta(resourceCategory) {
  const norm = normalizeCat(resourceCategory);
  return CATEGORIES.find((c) => c.id !== "all" && normalizeCat(c.id) === norm) || CATEGORIES[0];
}
function titleCase(str) {
  str = String(str || "");
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
function isFreePrice(price) {
  return String(price || "").toUpperCase() === "FREE";
}

/* ============================================================
   STATS STRIP
   ============================================================ */
function renderStats() {
  document.getElementById("stat-resources").textContent = fmtNumber(RESOURCES.length);
  document.getElementById("stat-downloads").textContent = fmtNumber(SITE_STATS.totalDownloads);
  document.getElementById("stat-users").textContent = fmtNumber(SITE_STATS.totalUsers);
}

/* ============================================================
   SIDEBAR FILTERS
   ============================================================ */
function renderCategoryFilters() {
  const el = document.getElementById("category-filters");
  el.innerHTML = CATEGORIES.map(
    (c) => `<button class="filter-option ${c.id === state.category ? "is-active" : ""}" data-category="${c.id}">${ICONS[c.icon]}<span>${c.label}</span></button>`
  ).join("");
  el.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      state.page = 1;
      renderCategoryFilters();
      renderGrid();
    });
  });
}

function renderPricingFilters() {
  const options = [
    { id: "all", label: "All", icon: "dollar" },
    { id: "free", label: "Free Only", icon: "dollar" },
    { id: "booster", label: "Booster Exclusive", icon: "boost" }
  ];
  const el = document.getElementById("pricing-filters");
  el.innerHTML = options.map(
    (o) => `<button class="filter-option ${o.id === state.pricing ? "is-active" : ""}" data-pricing="${o.id}">${ICONS[o.icon]}<span>${o.label}</span></button>`
  ).join("");
  el.querySelectorAll("[data-pricing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.pricing = btn.dataset.pricing;
      state.page = 1;
      renderPricingFilters();
      renderGrid();
    });
  });
}

/* ============================================================
   FILTER + SORT
   ============================================================ */
function getFilteredResources() {
  let list = RESOURCES.slice();

  if (state.category !== "all") {
    list = list.filter((r) => normalizeCat(r.category) === normalizeCat(state.category));
  }
  if (state.pricing === "free") list = list.filter((r) => isFreePrice(r.price));
  if (state.pricing === "booster") list = list.filter((r) => !isFreePrice(r.price));

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        String(r.category).toLowerCase().includes(q) ||
        String(r.tagline).toLowerCase().includes(q)
    );
  }

  switch (state.sort) {
    case "downloads":
      list.sort((a, b) => b.stats.downloads - a.stats.downloads);
      break;
    case "rating":
      list.sort((a, b) => b.stats.stars - a.stats.stars);
      break;
    case "name":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      list.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  return list;
}

/* ============================================================
   CARD MARKUP
   ============================================================ */
function badgeClass(badge) {
  const b = String(badge || "").toLowerCase();
  if (b === "new") return "badge-new";
  if (b === "updated") return "badge-updated";
  return "badge-generic";
}

function cardArtStyle(image) {
  return `background-image: linear-gradient(180deg, rgba(10,10,15,0.1), rgba(10,10,15,0.6)), url('${image}'); background-size: cover; background-position: center;`;
}

function buildCard(r) {
  const badge = r.badge ? `<span class="badge-tag ${badgeClass(r.badge)}">${r.badge}</span>` : "";
  const free = isFreePrice(r.price);
  const price = free ? `<span class="price-free">FREE</span>` : `<span class="price-paid">${r.price}</span>`;
  const chips = (r.frameworks || []).filter(Boolean).map((f) => `<span class="tag-chip">${f}</span>`).join("");
  const art = r.image
    ? `<div class="card-art" style="background-image:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.35)),url('${r.image}')">${badge}</div>`
    : `<div class="card-art is-empty"><img src="assets/logo.png" alt="">${badge}</div>`;
  return `
  <article class="card">
    ${art}
    <div class="card-body">
      <span class="card-name">${r.name}</span>
      <div class="card-chips">${chips}</div>
      <div class="card-foot">
        <div class="card-price-row">${price}<span>${ICONS.download}${fmtCompact(r.stats.downloads)}</span></div>
        <button class="get-btn" data-open="${r.id}">View &amp; download</button>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   GRID + PAGINATION RENDER
   ============================================================ */
function renderGrid() {
  const grid = document.getElementById("resource-grid");
  const filtered = getFilteredResources();

  document.getElementById("results-total").textContent = fmtNumber(filtered.length);

  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * state.pageSize;
  const pageItems = filtered.slice(start, start + state.pageSize);

  if (pageItems.length === 0) {
    grid.innerHTML = `<div class="empty-state"><strong>No resources match those filters</strong>Try a different category, price filter, or search term.</div>`;
  } else {
    grid.innerHTML = pageItems.map(buildCard).join("");
  }

  grid.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });
  grid.querySelectorAll("[data-preview]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const r = RESOURCES.find((x) => x.id === btn.dataset.preview);
      if (r && r.preview && r.preview !== "#") window.open(r.preview, "_blank");
    });
  });
  grid.querySelectorAll("[data-bookmark]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      btn.classList.toggle("is-saved");
      
    });
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const el = document.getElementById("pagination");
  if (totalPages <= 1) {
    el.innerHTML = "";
    return;
  }
  const pages = [];
  const cur = state.page;
  pages.push(1);
  for (let p = cur - 1; p <= cur + 1; p++) {
    if (p > 1 && p < totalPages) pages.push(p);
  }
  if (totalPages > 1) pages.push(totalPages);
  const unique = [...new Set(pages)].sort((a, b) => a - b);

  let html = `<button class="page-btn" data-page="${cur - 1}" ${cur === 1 ? "disabled" : ""}>${ICONS.chevL}</button>`;
  let prev = 0;
  unique.forEach((p) => {
    if (p - prev > 1) html += `<span class="page-ellipsis">…</span>`;
    html += `<button class="page-btn ${p === cur ? "is-active" : ""}" data-page="${p}">${p}</button>`;
    prev = p;
  });
  html += `<button class="page-btn" data-page="${cur + 1}" ${cur === totalPages ? "disabled" : ""}>${ICONS.chevR}</button>`;

  el.innerHTML = html;
  el.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.page = Number(btn.dataset.page);
      renderGrid();
      document.getElementById("browse").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* ============================================================
   SHOW-COUNT BUTTONS
   ============================================================ */
function wireShowButtons() {
  const buttons = document.querySelectorAll(".show-btn");
  buttons.forEach((btn) => {
    if (Number(btn.dataset.show) === state.pageSize) btn.classList.add("is-active");
    btn.addEventListener("click", () => {
      state.pageSize = Number(btn.dataset.show);
      state.page = 1;
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderGrid();
    });
  });
}

/* ============================================================
   SEARCH INPUTS (hero + sidebar stay in sync)
   ============================================================ */
function wireSearch() {
  const hero = document.getElementById("hero-search-input");
  const sidebar = document.getElementById("sidebar-search");

  function applySearch(value) {
    state.search = value;
    state.page = 1;
    renderGrid();
  }

  hero.addEventListener("input", () => {
    sidebar.value = hero.value;
    applySearch(hero.value);
  });
  document.getElementById("hero-search-btn").addEventListener("click", () => {
    document.getElementById("browse").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  sidebar.addEventListener("input", () => {
    hero.value = sidebar.value;
    applySearch(sidebar.value);
  });
}

/* ============================================================
   MODAL MEDIA — YouTube video + photo gallery support
   ============================================================
   Add these OPTIONAL fields to any resource in your RESOURCES list
   (data.js) to enable the video/gallery view in the download popup:
     video:   "https://www.youtube.com/watch?v=XXXXXXXXXXX"  (any
              youtube.com/watch, youtu.be, or /shorts link works)
     gallery: ["img1.jpg", "img2.jpg", "img3.jpg"]            (2-3
              extra screenshots, shown alongside the main image)
   If neither is set, the popup just falls back to the single
   r.image like before — nothing breaks for resources without them.
   ============================================================ */
function youTubeId(url) {
  if (!url) return null;
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

function buildModalMediaItems(r) {
  const items = [];
  const ytId = youTubeId(r.video);
  if (ytId) {
    items.push({ type: "video", id: ytId, thumb: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` });
  }
  if (r.image) items.push({ type: "image", src: r.image });
  if (Array.isArray(r.gallery)) {
    r.gallery.forEach((src) => { if (src) items.push({ type: "image", src }); });
  }
  if (!items.length) items.push({ type: "image", src: r.image || "" });
  return items;
}

function renderModalMediaMain(item) {
  if (item.type === "video") {
    return `<iframe class="modal-media-frame" src="https://www.youtube.com/embed/${item.id}?autoplay=1&rel=0" title="Preview video" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }
  return `<div class="modal-media-frame" style="background-image:url('${item.src}'); background-size:cover; background-position:center;"></div>`;
}

function wireModalMedia(mediaItems) {
  if (mediaItems.length <= 1) return;
  let idx = 0;
  const mainEl = document.getElementById("modal-media-main");
  const thumbs = Array.from(document.querySelectorAll(".modal-media-thumb"));

  function showIdx(i) {
    idx = (i + mediaItems.length) % mediaItems.length;
    mainEl.innerHTML = renderModalMediaMain(mediaItems[idx]);
    thumbs.forEach((t, ti) => t.classList.toggle("is-active", ti === idx));
  }

  document.getElementById("media-prev").addEventListener("click", () => showIdx(idx - 1));
  document.getElementById("media-next").addEventListener("click", () => showIdx(idx + 1));
  thumbs.forEach((t) => t.addEventListener("click", () => showIdx(Number(t.dataset.idx))));
}

/* ============================================================
   MODAL
   ============================================================ */
function openModal(id) {
  const r = RESOURCES.find((x) => x.id === id);
  if (!r) return;
  const overlay = document.getElementById("modal-overlay");
  const modal = document.getElementById("modal");
  const free = isFreePrice(r.price);
  const frameworksHtml = (r.frameworks || []).filter(Boolean).map((f) => `<span class="tag-chip">${f}</span>`).join("");
  const mediaItems = buildModalMediaItems(r).filter((it) => it.type === "video" || it.src);
  const hasMedia = mediaItems.length > 0;
  const hasMultiple = mediaItems.length > 1;
  const words = String(r.name).trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : "";
  const titleHtml = last ? `${words.join(" ")} <em>${last}</em>` : r.name;
  const versionText = r.version ? ` · v${String(r.version).replace(/^v/i, "")}` : "";

  modal.innerHTML = `
    <div class="detail">
      <button class="modal-close" id="modal-close" aria-label="Close">${ICONS.close}</button>
      <div class="detail-info">
        <span class="detail-cat">${titleCase(r.category)}${versionText}</span>
        <h2 class="detail-title">${titleHtml}</h2>
        <p class="detail-desc">${r.tagline || ""}</p>
        <div class="tag-list">${frameworksHtml}</div>
        <div class="buy-box">
          <div class="buy-row">
            <span class="buy-price">${free ? "Free" : r.price}</span>
            <div class="buy-meta"><span>${ICONS.download}${fmtCompact(r.stats.downloads)}</span><span>${ICONS.calendar}${fmtDate(r.date)}</span></div>
          </div>
          <button type="button" class="btn btn-violet btn-block" id="get-script-btn">${ICONS.download} Download</button>
          <p class="buy-note">Opens a download page for this resource.</p>
        </div>
      </div>
      <div class="detail-media">
        ${hasMedia ? `
        <div class="modal-media">
          <div class="modal-media-main" id="modal-media-main">${renderModalMediaMain(mediaItems[0])}</div>
          ${hasMultiple ? `<button class="media-nav media-nav-prev" id="media-prev" aria-label="Previous">${ICONS.chevL}</button><button class="media-nav media-nav-next" id="media-next" aria-label="Next">${ICONS.chevR}</button>` : ""}
        </div>
        ${hasMultiple ? `<div class="modal-media-thumbs" id="modal-media-thumbs">${mediaItems.map((it, i) => `<button class="modal-media-thumb ${i === 0 ? "is-active" : ""}" data-idx="${i}" style="background-image:url('${it.thumb || it.src}')">${it.type === "video" ? `<span class="thumb-play">${ICONS.play}</span>` : ""}</button>`).join("")}</div>` : ""}
        ` : `<div class="modal-media" style="display:grid;place-items:center"><img src="assets/logo.png" alt="" style="height:80px;opacity:.4"></div>`}
      </div>
    </div>`;

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("get-script-btn").addEventListener("click", () => openDownloadGate(r));
  if (hasMedia) wireModalMedia(mediaItems);
}

/* ============================================================
   DOWNLOAD GATE
   ------------------------------------------------------------
   Instead of "Get Script" linking straight out to the real
   Mediafire / Mega.nz / etc. URL, it now swaps the modal into
   this intermediate screen — showing the script name + file
   info first, with its own "Download File" button that is the
   ONLY thing that actually opens r.link.
   ============================================================ */
function openDownloadGate(r) {
  const modal = document.getElementById("modal");
  const typeText = (r.fileType || "zip").toUpperCase();
  const sizeText = r.fileSize || "";

  modal.innerHTML = `
    <button class="modal-close" id="modal-close" aria-label="Close">${ICONS.close}</button>
    <div class="gate-body">
      <div class="gate-brand">
        <img src="assets/wordmark.png" alt="EXE VAULT" style="height:22px;width:auto">
      </div>

      <div class="gate-card">
        <button type="button" class="gate-back" id="gate-back">${ICONS.chevL} Back</button>

        <div class="gate-file-row">
          <div class="gate-file-icon">${ICONS.download}</div>
          <div class="gate-file-info">
            <div class="gate-file-name">${r.name}</div>
            <div class="gate-file-meta">
              <span class="tag-chip">${typeText}</span>
              ${sizeText ? `<span class="tag-chip">${sizeText}</span>` : ""}
            </div>
          </div>
        </div>

        <div class="gate-status"><span class="gate-status-dot"></span> Ready to download</div>

        <a href="${r.link}" target="_blank" rel="noopener" class="btn btn-violet btn-block gate-download-btn" id="gate-download-btn">
          ${ICONS.download} Download File
        </a>

        <div class="gate-footer">
          <span>Secure download</span>
          ${sizeText ? `<span>${sizeText}</span>` : ""}
        </div>
      </div>
    </div>
  `;

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("gate-back").addEventListener("click", () => openModal(r.id));
  document.getElementById("gate-download-btn").addEventListener("click", () => {
    r.stats.downloads = (r.stats.downloads || 0) + 1;
    SITE_STATS.totalDownloads = (SITE_STATS.totalDownloads || 0) + 1;
    renderStats();
    closeModal();
  });
}

function closeModal() {
  document.getElementById("modal-overlay").hidden = true;
  document.body.style.overflow = "";
  document.getElementById("modal").innerHTML = ""; // stops any video that was still playing
}

/* ============================================================
   ABOUT MODAL
   ============================================================ */
function openAboutModal() {
  const overlay = document.getElementById("modal-overlay");
  const modal = document.getElementById("modal");

  // ---- EDIT YOUR ABOUT TEXT HERE ----
  modal.innerHTML = `
    <div class="modal-body" style="padding-top: 24px;">
      <div class="modal-head">
        <div>
          <div class="modal-title">About EXE VAULT</div>
        </div>
        <button class="modal-close" id="modal-close" aria-label="Close">${ICONS.close}</button>
      </div>
      <div class="modal-desc">
        EXE VAULT is a free library of FiveM resources: scripts, MLOs, vehicles, clothing and more. Every listing is shared by its creator or published with the author’s permission.
      </div>

      <div class="modal-section">
        <h4>Why do we do this?</h4>
        <div class="modal-desc">
          We want good FiveM resources to be easy to find and free to try. Creators can list their work here and keep full credit for it.
        </div>
      </div>

      <div class="modal-section">
        <h4>Get in touch</h4>
        <div class="modal-desc">
          Join our Discord to submit your own resource, report issues, or just hang out with the community.
        </div>
      </div>
    </div>
  `;

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").addEventListener("click", closeModal);
}

/* ============================================================
   RULES MODAL
   ============================================================ */
function openRulesModal() {
  const overlay = document.getElementById("modal-overlay");
  const modal = document.getElementById("modal");

  // ---- EDIT YOUR RULES TEXT HERE ----
  modal.innerHTML = `
    <div class="modal-body" style="padding-top: 24px;">
      <div class="modal-head">
        <div>
          <div class="modal-title">EXE VAULT community policy</div>
        </div>
        <button class="modal-close" id="modal-close" aria-label="Close">${ICONS.close}</button>
      </div>
      <div class="modal-desc">
        By using this website, you agree to follow all applicable laws, along with Discord’s Terms of Service and Community Guidelines. You are fully responsible for your actions while accessing or sharing content.
      </div>

      <div class="modal-section">
        <h4>Our Commitment</h4>
        <div class="modal-desc">
          Only resources that their creator has shared, or that are licensed for free redistribution, may be listed. Scams, malicious code and copyright abuse are not allowed, and we remove content that breaks these rules.

        </div>
      </div>

      <div class="modal-section">
        <h4>Hosting and licenses</h4>
        <div class="modal-desc">
          Downloads may link to files hosted by the creator or a third party. Check each resource’s license before using it on your server.
        </div>
      </div>

      <div class="modal-section">
        <h4>Copyright</h4>
        <div class="modal-desc">
          We respect intellectual property rights. If you believe your content has been shared without permission, you may request its removal. Verified claims will result in removal of related content from our platform.
        </div>
      </div>

      <div class="modal-section">
        <h4>Contact</h4>
        <div class="modal-desc">
          To report an issue, please provide:
• Content name
• Direct link
• Proof of ownership
• Supporting details
        </div>
      </div>

      <div class="modal-section">
        <h4>We may take action without prior notice.</h4>
        <div class="modal-desc">
          Thank you for helping keep EXE VAULT safe and compliant.
        </div>
      </div>
    </div>
  `;

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").addEventListener("click", closeModal);
}

function wireRulesLink() {
  const link = document.getElementById("rules-link");
  if (link) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openRulesModal();
    });
  }
  document.querySelectorAll(".js-rules-link").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openRulesModal();
    });
  });
}

function wireModalOverlay() {
  const overlay = document.getElementById("modal-overlay");
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function wireAboutLink() {
  document.getElementById("about-link").addEventListener("click", (e) => {
    e.preventDefault();
    openAboutModal();
  });
  document.querySelectorAll(".js-about-link").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openAboutModal();
    });
  });
}

/* ============================================================
   PROMO POPUP AD
   ============================================================ */
const PROMO_DONT_SHOW_KEY = "promoAdDontShow";

// figures out whether the media link is a video or an image/gif and
// returns the right tag to drop into the popup
function buildPromoMediaEl(url) {
  const clean = String(url || "").split("?")[0].toLowerCase();
  if (clean.endsWith(".mp4") || clean.endsWith(".webm")) {
    return `<video class="promo-media" src="${url}" autoplay loop muted playsinline></video>`;
  }
  return `<img class="promo-media" src="${url}" alt="">`;
}

function openPromoAd() {
  const overlay = document.getElementById("promo-overlay");
  document.getElementById("promo-media-wrap").innerHTML = buildPromoMediaEl(PROMO_AD.media);
  document.getElementById("promo-banner-link").href = PROMO_AD.link;
  const cta = document.getElementById("promo-cta");
  cta.href = PROMO_AD.link;
  cta.textContent = PROMO_AD.buttonText;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePromoAd() {
  document.getElementById("promo-overlay").hidden = true;
  document.body.style.overflow = "";
}

function initPromoAd() {
  if (!PROMO_AD.enabled) return;
  if (localStorage.getItem(PROMO_DONT_SHOW_KEY) === "1") return;

  setTimeout(openPromoAd, PROMO_AD.delay || 0);

  document.getElementById("promo-close").addEventListener("click", () => {
    if (document.getElementById("promo-dont-show").checked) {
      localStorage.setItem(PROMO_DONT_SHOW_KEY, "1");
    }
    closePromoAd();
  });

  document.getElementById("promo-overlay").addEventListener("click", (e) => {
    if (e.target.id === "promo-overlay") {
      if (document.getElementById("promo-dont-show").checked) {
        localStorage.setItem(PROMO_DONT_SHOW_KEY, "1");
      }
      closePromoAd();
    }
  });
}

/* ============================================================
   SORT SELECT
   ============================================================ */
function wireSort() {
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    renderGrid();
  });
}


/* ============================================================
   HERO PROMO CARD (rotates every 6s)
   ============================================================ */
function initAds() {
  const card = document.getElementById("ad-card");
  const dashes = document.getElementById("ad-dashes");
  if (!card || !ADS.length) return;
  let i = 0, timer;
  function show(n, animate) {
    i = n % ADS.length;
    const a = ADS[i];
    card.href = a.link || "#";
    card.innerHTML = `
      <div class="ad-art" ${a.image ? `style="background-image:url('${a.image}')"` : ""}>${a.image ? "" : `<img src="assets/logo.png" alt="">`}${a.badge ? `<span class="ad-badge">${a.badge}</span>` : ""}</div>
      <div><div class="ad-kicker">${a.kicker}</div><div class="ad-title">${a.title}</div><div class="ad-text">${a.text}</div></div>
      <span class="ad-go">${ICONS.chevR}</span>`;
    if (animate) { card.classList.remove("is-swap"); void card.offsetWidth; card.classList.add("is-swap"); }
    dashes.querySelectorAll(".ad-dash").forEach((d, di) => d.classList.toggle("is-active", di === i));
  }
  dashes.innerHTML = ADS.map((_, n) => `<button class="ad-dash" data-n="${n}" aria-label="Show promo ${n + 1}"></button>`).join("");
  dashes.querySelectorAll(".ad-dash").forEach((d) => d.addEventListener("click", () => { show(Number(d.dataset.n), true); restart(); }));
  function restart() { clearInterval(timer); timer = setInterval(() => show(i + 1, true), 6000); }
  show(0, false);
  restart();
}

/* ============================================================
   LOADING SCREEN — fades out once the page has loaded
   ============================================================ */
function initLoader() {
  const el = document.getElementById("loader");
  if (!el) return;
  const t0 = performance.now();
  const hide = () => setTimeout(() => el.classList.add("is-done"), Math.max(0, 900 - (performance.now() - t0)));
  if (document.readyState === "complete") hide(); else window.addEventListener("load", hide);
  setTimeout(() => el.classList.add("is-done"), 4000);
}


/* ============================================================
   TICKET FORM — sends to your Cloudflare Worker, which posts to Discord.
   Paste your Worker URL below (see TICKET-SETUP.md).
   ============================================================ */
const TICKET_API_URL = "https://exevault-tickets.abintsam001.workers.dev";   // e.g. "https://exevault-tickets.yourname.workers.dev"
const TICKET_TYPES = ["Resource request", "Bug report", "Submit my resource", "Other"];

function openTicketForm() {
  const overlay = document.getElementById("modal-overlay");
  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <div class="ticket">
      <button class="modal-close" id="modal-close" aria-label="Close">${ICONS.close}</button>
      <h2 class="ticket-title">Create a ticket</h2>
      <p class="ticket-sub">Tell us what you need. Our team will contact you on Discord.</p>
      <form id="ticket-form" novalidate>
        <label class="field"><span>Discord username</span><input name="discord" maxlength="40" placeholder="e.g. yourname" autocomplete="off" required></label>
        <label class="field"><span>Ticket type</span><select name="type" class="select">${TICKET_TYPES.map((t) => `<option>${t}</option>`).join("")}</select></label>
        <label class="field"><span>Subject <em>(optional)</em></span><input name="subject" maxlength="100" placeholder="Short summary"></label>
        <label class="field"><span>Message</span><textarea name="message" rows="5" maxlength="1500" placeholder="Describe your request, including links if you have them." required></textarea></label>
        <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="ticket-msg" id="ticket-msg" role="status"></p>
        <button type="submit" class="btn btn-violet btn-block" id="ticket-submit">Send ticket</button>
      </form>
    </div>`;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").addEventListener("click", closeModal);
  const form = document.getElementById("ticket-form");
  const msg = document.getElementById("ticket-msg");
  const btn = document.getElementById("ticket-submit");
  const say = (t, ok) => { msg.textContent = t; msg.className = "ticket-msg " + (t ? (ok ? "is-ok" : "is-err") : ""); };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    d.discord = d.discord.trim(); d.message = d.message.trim();
    if (d.discord.length < 2) return say("Enter your Discord username.", false);
    if (d.message.length < 10) return say("Please write at least a few words in the message.", false);
    if (!TICKET_API_URL) return say("Tickets aren’t set up yet. Please use the Discord link in the footer.", false);
    let last = 0;
    try { last = Number(localStorage.getItem("ev_ticket_ts") || 0); } catch (_) {}
    if (Date.now() - last < 60000) return say("Please wait a minute before sending another ticket.", false);
    btn.disabled = true; btn.textContent = "Sending…"; say("", true);
    try {
      const res = await fetch(TICKET_API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || "Something went wrong.");
      try { localStorage.setItem("ev_ticket_ts", String(Date.now())); } catch (_) {}
      form.innerHTML = `<div class="ticket-done"><div class="ticket-id">${out.id}</div><p>Ticket sent. Keep this ID in case you need to follow up.</p><p class="ticket-sub">Make sure your Discord DMs are open so we can reach you.</p><button type="button" class="btn btn-ghost btn-block" id="ticket-close">Close</button></div>`;
      document.getElementById("ticket-close").addEventListener("click", closeModal);
    } catch (err) {
      btn.disabled = false; btn.textContent = "Send ticket";
      say(err.message || "Could not send. Try again or use our Discord.", false);
    }
  });
  form.elements.discord.focus();
}

function initTickets() {
  document.querySelectorAll(".js-ticket-link").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openTicketForm(); }));
  if (location.hash === "#ticket") openTicketForm();
}

/* ============================================================
   INIT
   ============================================================ */
function init() {
  renderStats();
  renderCategoryFilters();
  renderPricingFilters();
  wireShowButtons();
  wireSearch();
  wireSort();
  wireModalOverlay();
  wireAboutLink();
  wireRulesLink();
  renderGrid();
  initPromoAd();
  initAds();
  initTickets();
  initLoader();
}

document.addEventListener("DOMContentLoaded", init);

/* ===== NEW YEAR 2027 props (delete this block to remove) ===== */
(() => {
  const box = document.querySelector('.hero .wrap > div');
  if (box) {
    box.insertAdjacentHTML('afterbegin',
      '<div class="ny-balloons" aria-label="2027"><span>2</span><span>0</span><span>2</span><span>7</span></div><p class="ny-countdown" id="ny-countdown"></p>');
    const out = document.getElementById('ny-countdown');
    const target = new Date(2027, 0, 1).getTime();
    const tick = () => {
      const s = Math.floor((target - Date.now()) / 1000);
      if (s <= 0) { out.textContent = '🎉 Happy New Year 2027! 🥂'; return; }
      const d = Math.floor(s / 86400), p = n => String(n).padStart(2, '0');
      out.textContent = '🎆 2027 starts in ' + (d ? d + 'd ' : '') +
        p(Math.floor(s / 3600) % 24) + 'h ' + p(Math.floor(s / 60) % 60) + 'm ' + p(s % 60) + 's';
      setTimeout(tick, 1000);
    };
    tick();
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.id = 'ny-sky';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const x = cv.getContext('2d');
  const colors = ['#ffd76a', '#ffffff', '#ff7ab0', '#7ac8ff'];
  const pick = () => colors[Math.random() * colors.length | 0];
  let w, h, sparks = [], last = 0;
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  size();
  addEventListener('resize', size);
  const confetti = Array.from({ length: 35 }, () =>
    ({ x: Math.random() * w, y: Math.random() * h, v: .4 + Math.random(), a: Math.random() * 6, c: pick() }));
  const frame = t => {
    x.clearRect(0, 0, w, h);
    if (t - last > 1800) {
      last = t;
      const bx = w * (.1 + Math.random() * .8), by = h * (.1 + Math.random() * .35), c = pick();
      for (let i = 0; i < 40; i++) {
        const a = i / 40 * Math.PI * 2, v = 1 + Math.random() * 2;
        sparks.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c });
      }
    }
    sparks = sparks.filter(p => p.life > 0);
    for (const p of sparks) {
      p.x += p.vx; p.y += p.vy; p.vy += .025; p.life -= .014;
      x.globalAlpha = Math.max(p.life, 0); x.fillStyle = p.c;
      x.fillRect(p.x, p.y, 2.5, 2.5);
    }
    x.globalAlpha = .6;
    for (const f of confetti) {
      f.y += f.v; f.a += .04; f.x += Math.sin(f.a) * .5;
      if (f.y > h) { f.y = -10; f.x = Math.random() * w; }
      x.fillStyle = f.c;
      x.fillRect(f.x, f.y, 6 * Math.abs(Math.cos(f.a)) + 1, 8);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

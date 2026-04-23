import {
  SLOT_ORDER,
  countUploadedPhotos,
  getUploadLabel,
  loadSession,
  requireFront,
  saveSession,
  setNodeText
} from "./common.js";
import { STYLE_CATEGORIES, STYLE_OPTIONS, getStyleById } from "./data.js";
import { setButtonDisabled, showToast } from "./ui.js";

const uploadedThumbs = document.getElementById("uploadedThumbs");
const uploadedCountText = document.getElementById("uploadedCountText");
const filteredCountText = document.getElementById("filteredCountText");
const categoryChips = document.getElementById("categoryChips");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const favoriteOnlyInput = document.getElementById("favoriteOnlyInput");
const hairGrid = document.getElementById("hairGrid");
const selectedSummary = document.getElementById("selectedSummary");
const recommendationText = document.getElementById("recommendationText");
const favoritesList = document.getElementById("favoritesList");

const chooseError = document.getElementById("chooseError");
const toUploadBtn = document.getElementById("toUploadBtn") || document.getElementById("toUploadBtnFooter");
const toResultBtn = document.getElementById("toResultBtn") || document.getElementById("toResultBtnFooter");
const randomBtn = document.getElementById("randomBtn");

const session = loadSession();

if (!requireFront(session)) {
  window.location.href = "./upload.html";
}

syncFilterInputs();
bindEvents();
renderAll();

function bindEvents() {
  toUploadBtn?.addEventListener("click", () => {
    window.location.href = "./upload.html";
  });

  toResultBtn?.addEventListener("click", () => {
    if (!session.selectedStyleId) {
      setError("请先选择一个发型再继续。");
      showToast("请先选择发型", "error");
      return;
    }
    saveSession(session);
    window.location.href = "./result.html";
  });

  randomBtn?.addEventListener("click", () => {
    const candidates = getFilteredStyles();
    const pool = candidates.length > 0 ? candidates : STYLE_OPTIONS;
    const style = pool[Math.floor(Math.random() * pool.length)];
    session.selectedStyleId = style.id;
    saveSession(session);
    setError("");
    renderAll();
    showToast(`已推荐：${style.name}`, "success");
  });

  searchInput?.addEventListener("input", () => {
    session.styleFilters.query = searchInput.value.trim();
    saveSession(session);
    renderHairGrid();
  });

  sortSelect?.addEventListener("change", () => {
    session.styleFilters.sortBy = sortSelect.value;
    saveSession(session);
    renderHairGrid();
  });

  favoriteOnlyInput?.addEventListener("change", () => {
    session.styleFilters.favoriteOnly = Boolean(favoriteOnlyInput.checked);
    saveSession(session);
    renderHairGrid();
  });
}

function renderAll() {
  renderUploadedThumbs();
  renderCategoryChips();
  renderHairGrid();
  renderSelectedSummary();
  renderFavoritesList();
  setButtonDisabled(toResultBtn, !session.selectedStyleId);
}

function renderUploadedThumbs() {
  uploadedThumbs.innerHTML = "";
  setNodeText(uploadedCountText, `已上传 ${countUploadedPhotos(session)} / 3 张`);

  SLOT_ORDER.forEach((slot) => {
    const photo = session.uploads[slot];
    if (!photo) return;
    const item = document.createElement("article");
    item.className = "thumb modern";
    item.innerHTML = `
      <img src="${photo.url}" alt="${photo.name || getUploadLabel(slot)}">
      <div class="thumb-caption">
        <strong>${getUploadLabel(slot)}</strong>
        <span>${photo.name || "未命名图片"}</span>
      </div>
    `;
    uploadedThumbs.appendChild(item);
  });
}

function renderCategoryChips() {
  categoryChips.innerHTML = "";
  STYLE_CATEGORIES.forEach((category) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    if (session.styleFilters.category === category.id) {
      chip.classList.add("active");
    }
    chip.textContent = category.label;
    chip.addEventListener("click", () => {
      session.styleFilters.category = category.id;
      saveSession(session);
      renderCategoryChips();
      renderHairGrid();
    });
    categoryChips.appendChild(chip);
  });
}

function getFilteredStyles() {
  const query = session.styleFilters.query.toLowerCase();
  const category = session.styleFilters.category;
  const sortBy = session.styleFilters.sortBy;
  const favoriteOnly = Boolean(session.styleFilters.favoriteOnly);

  let result = STYLE_OPTIONS.filter((item) => {
    const matchCategory = category === "all" ? true : item.category === category;
    const keywordText = `${item.name} ${item.description} ${item.tags.join(" ")} ${item.fitFace}`.toLowerCase();
    const matchQuery = query ? keywordText.includes(query) : true;
    const matchFavorite = favoriteOnly ? session.favorites.includes(item.id) : true;
    return matchCategory && matchQuery && matchFavorite;
  });

  if (sortBy === "heat") {
    result = result.sort((a, b) => b.heatScore - a.heatScore);
  } else if (sortBy === "price" || sortBy === "budget") {
    result = result.sort((a, b) => a.price - b.price);
  } else {
    result = result.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
  }
  return result;
}

function renderHairGrid() {
  hairGrid.innerHTML = "";
  const list = getFilteredStyles();
  setNodeText(filteredCountText, `匹配到 ${list.length} 款发型`);

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-grid";
    empty.textContent = "没有匹配结果，请调整关键词或筛选条件。";
    hairGrid.appendChild(empty);
    return;
  }

  list.forEach((style) => {
    const selected = session.selectedStyleId === style.id;
    const favorite = session.favorites.includes(style.id);

    const card = document.createElement("article");
    card.className = `hair-card pro${selected ? " selected" : ""}`;
    card.innerHTML = `
      <div class="hair-visual">
        <img src="${style.preview}" alt="${style.name}">
        <span class="heat-tag">热度 ${style.heatScore}</span>
      </div>
      <div class="hair-body">
        <div class="hair-title-row">
          <h3>${style.name}</h3>
          <div class="title-actions">
            <span class="category-tag">${style.categoryLabel}</span>
            <button type="button" class="favorite-btn${favorite ? " active" : ""}" data-style="${style.id}">
              ${favorite ? "★" : "☆"}
            </button>
          </div>
        </div>
        <p>${style.description}</p>
        <div class="tag-row">
          ${style.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <div class="hair-metrics">
          <small>适配脸型：${style.fitFace}</small>
          <small>价格：¥${style.price}</small>
          <small>公司：${style.companyAbbr}</small>
          <small>编号：${style.productCode}</small>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      session.selectedStyleId = style.id;
      saveSession(session);
      setError("");
      renderAll();
      showToast(`已选择发型：${style.name}`, "success");
    });

    const favoriteBtn = card.querySelector(".favorite-btn");
    favoriteBtn?.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(style.id);
    });

    hairGrid.appendChild(card);
  });
}

function renderSelectedSummary() {
  const style = getStyleById(session.selectedStyleId);
  if (!style) {
    selectedSummary.className = "selected-summary empty";
    selectedSummary.textContent = "暂未选择发型";
    setNodeText(recommendationText, "上传前视图后，系统会优先推荐高热度且适配面型的发型。");
    return;
  }

  selectedSummary.className = "selected-summary";
  selectedSummary.innerHTML = `
    <img src="${style.preview}" alt="${style.name}">
    <div>
      <h3>${style.name}</h3>
      <p>${style.description}</p>
      <p>适配脸型：${style.fitFace}</p>
      <p>价格：¥${style.price} · 热度 ${style.heatScore}</p>
      <p>公司：${style.companyAbbr}</p>
      <p>编号：${style.productCode}</p>
    </div>
  `;
  setNodeText(recommendationText, `推荐理由：${style.tags.slice(0, 2).join(" + ")}，且更适配「${style.fitFace}」。`);
}

function renderFavoritesList() {
  const favorites = session.favorites
    .map((id) => getStyleById(id))
    .filter(Boolean);

  if (favorites.length === 0) {
    favoritesList.className = "favorites-list empty";
    favoritesList.textContent = "暂无收藏";
    return;
  }

  favoritesList.className = "favorites-list";
  favoritesList.innerHTML = favorites
    .map((item) => `<button class="fav-item" data-style="${item.id}" type="button">${item.name}</button>`)
    .join("");

  favoritesList.querySelectorAll(".fav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const styleId = btn.dataset.style;
      session.selectedStyleId = styleId;
      saveSession(session);
      renderAll();
    });
  });
}

function toggleFavorite(styleId) {
  const exists = session.favorites.includes(styleId);
  if (exists) {
    session.favorites = session.favorites.filter((id) => id !== styleId);
    showToast("已取消收藏", "info");
  } else {
    session.favorites = [styleId, ...session.favorites];
    showToast("已加入收藏", "success");
  }
  saveSession(session);
  renderAll();
}

function syncFilterInputs() {
  searchInput.value = session.styleFilters.query || "";
  const sortBy = session.styleFilters.sortBy || "heat";
  sortSelect.value = sortBy === "budget" ? "price" : sortBy;
  favoriteOnlyInput.checked = Boolean(session.styleFilters.favoriteOnly);
}

function setError(message) {
  if (chooseError) chooseError.textContent = message;
}

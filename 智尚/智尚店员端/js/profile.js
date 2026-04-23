import { SLOT_ORDER, countUploadedPhotos, loadSession, setNodeText } from "./common.js";
import { getStyleById } from "./data.js";

const favoriteCount = document.getElementById("favoriteCount");
const savedLookCount = document.getElementById("savedLookCount");
const uploadCount = document.getElementById("uploadCount");
const profileUpdatedAt = document.getElementById("profileUpdatedAt");
const profileFavorites = document.getElementById("profileFavorites");
const profileLooks = document.getElementById("profileLooks");

const session = loadSession();
render();

function render() {
  setNodeText(favoriteCount, String((session.favorites || []).length));
  setNodeText(savedLookCount, String((session.savedLooks || []).length));
  setNodeText(uploadCount, String(countUploadedPhotos(session)));
  setNodeText(profileUpdatedAt, new Date().toLocaleString("zh-CN"));

  renderFavorites();
  renderLooks();
}

function renderFavorites() {
  const list = (session.favorites || []).map((id) => getStyleById(id)).filter(Boolean);
  if (!list.length) {
    profileFavorites.className = "favorites-list empty";
    profileFavorites.textContent = "暂无收藏";
    return;
  }

  profileFavorites.className = "favorites-list";
  profileFavorites.innerHTML = list
    .map((item) => `<div class="fav-item">${item.name} · ${item.categoryLabel}</div>`)
    .join("");
}

function renderLooks() {
  const looks = session.savedLooks || [];
  if (!looks.length) {
    profileLooks.className = "saved-looks empty";
    profileLooks.textContent = "暂无保存方案";
    return;
  }

  profileLooks.className = "saved-looks";
  profileLooks.innerHTML = looks
    .map((item) => `<div class="saved-look-item"><div class="apply-look-btn">${item.name}</div></div>`)
    .join("");
}


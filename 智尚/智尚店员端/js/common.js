export const SESSION_KEY = "wig_try_on_session_v2";
export const MAX_FILE_MB = 8;

export const DEFAULT_TRY_ON_CONFIG = {
  offsetX: 0,
  offsetY: -20,
  scale: 100,
  opacity: 90,
  colorPreset: "natural-black",
  customColor: "#2a1f1a",
  aiPreset: "smart",
  aiStrength: 60,
  divider: 50,
  wigVisible: true
};

const BASE_SESSION = {
  uploads: {
    front: null,
    side: null,
    top: null
  },
  selectedStyleId: null,
  favorites: [],
  savedLooks: [],
  styleFilters: {
    query: "",
    category: "all",
    sortBy: "heat",
    favoriteOnly: false
  },
  tryOnConfig: structuredClone(DEFAULT_TRY_ON_CONFIG)
};

export const SLOT_ORDER = ["front", "side", "top"];

export function loadSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return structuredClone(BASE_SESSION);

  try {
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(BASE_SESSION),
      ...parsed,
      uploads: {
        ...BASE_SESSION.uploads,
        ...(parsed.uploads || {})
      },
      styleFilters: {
        ...BASE_SESSION.styleFilters,
        ...(parsed.styleFilters || {})
      },
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      savedLooks: Array.isArray(parsed.savedLooks) ? parsed.savedLooks.slice(0, 8) : [],
      tryOnConfig: {
        ...DEFAULT_TRY_ON_CONFIG,
        ...(parsed.tryOnConfig || {})
      }
    };
  } catch {
    return structuredClone(BASE_SESSION);
  }
}

export function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function resetTryOnConfig(session) {
  session.tryOnConfig = structuredClone(DEFAULT_TRY_ON_CONFIG);
}

export function countUploadedPhotos(session) {
  return SLOT_ORDER.filter((slot) => Boolean(session.uploads[slot])).length;
}

export function requireFront(session) {
  return Boolean(session.uploads?.front);
}

export function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("读取图片失败"));
    reader.readAsDataURL(file);
  });
}

export function formatFileSize(sizeBytes) {
  const mb = sizeBytes / 1024 / 1024;
  if (mb >= 1) return `${mb.toFixed(2)}MB`;
  return `${(sizeBytes / 1024).toFixed(0)}KB`;
}

export function getUploadLabel(slot) {
  if (slot === "front") return "前视图";
  if (slot === "side") return "侧视图";
  return "顶部图";
}

export function setNodeText(node, text) {
  if (node) node.textContent = text;
}

export function upsertSavedLook(session, look) {
  const list = Array.isArray(session.savedLooks) ? session.savedLooks : [];
  const next = [look, ...list.filter((item) => item.id !== look.id)].slice(0, 8);
  session.savedLooks = next;
}

export function removeSavedLook(session, lookId) {
  session.savedLooks = (session.savedLooks || []).filter((item) => item.id !== lookId);
}

export function renderImagePreview(container, photo) {
  if (!container) return;
  container.innerHTML = "";
  if (!photo) {
    container.textContent = "点击或拖拽上传";
    return;
  }
  const img = document.createElement("img");
  img.src = photo.url;
  img.alt = photo.name || "上传图";
  container.appendChild(img);
}

export function getImageDimensions(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error("读取图片尺寸失败"));
    image.src = url;
  });
}

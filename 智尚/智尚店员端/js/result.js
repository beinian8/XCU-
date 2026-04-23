import {
  DEFAULT_TRY_ON_CONFIG,
  clearSession,
  loadSession,
  removeSavedLook,
  requireFront,
  resetTryOnConfig,
  saveSession,
  setNodeText,
  upsertSavedLook
} from "./common.js";
import { getStyleById } from "./data.js";
import { showToast } from "./ui.js";

const BASE_WIG_TRANSFORM = {
  offsetX: 0,
  offsetY: -20,
  scale: 100,
  opacity: 90
};

const compareStage = document.getElementById("compareStage");
const compareBefore = document.getElementById("compareBefore");
const compareAfterBase = document.getElementById("compareAfterBase");
const afterClip = document.getElementById("afterClip");
const wigOverlay = document.getElementById("wigOverlay");
const compareDivider = document.getElementById("compareDivider");
const dividerRange = document.getElementById("dividerRange");

const colorSwatchGrid = document.getElementById("colorSwatchGrid");
const customColorInput = document.getElementById("customColorInput");
const aiPresetGrid = document.getElementById("aiPresetGrid");
const aiStrengthInput = document.getElementById("aiStrength");
const aiStrengthValue = document.getElementById("aiStrengthValue");

const styleInfo = document.getElementById("styleInfo");
const savedLooks = document.getElementById("savedLooks");
const matchScore = document.getElementById("matchScore");
const matchScoreFill = document.getElementById("matchScoreFill");
const matchLabel = document.getElementById("matchLabel");

const toggleWigBtn = document.getElementById("toggleWigBtn");
const saveLookBtn = document.getElementById("saveLookBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resetConfigBtn = document.getElementById("resetConfigBtn");
const toChooseBtn = document.getElementById("toChooseBtn");
const restartBtn = document.getElementById("restartBtn");

const session = loadSession();

if (!requireFront(session)) {
  window.location.href = "./upload.html";
}
if (!session.selectedStyleId) {
  window.location.href = "./choose.html";
}

const selectedStyle = getStyleById(session.selectedStyleId);
if (!selectedStyle) {
  window.location.href = "./choose.html";
}

let beforeImageLoaded = null;
let wigImageLoaded = null;

bindEvents();
renderBase();
syncInputsFromConfig();
renderStyleInfo();
renderSavedLooks();
applyAll();

function bindEvents() {
  dividerRange?.addEventListener("input", () => {
    session.tryOnConfig.divider = Number(dividerRange.value);
    saveSession(session);
    applyDividerPosition();
  });

  compareDivider?.addEventListener("pointerdown", onDividerDragStart);

  colorSwatchGrid?.querySelectorAll(".color-swatch").forEach((button) => {
    button.addEventListener("click", () => {
      session.tryOnConfig.colorPreset = button.dataset.preset || "natural-black";
      if (button.dataset.color) {
        session.tryOnConfig.customColor = button.dataset.color;
      }
      saveSession(session);
      syncColorSelection();
      applyOverlayStyle();
      renderMatchScore();
    });
  });

  customColorInput?.addEventListener("input", () => {
    session.tryOnConfig.colorPreset = "custom";
    session.tryOnConfig.customColor = customColorInput.value;
    saveSession(session);
    syncColorSelection();
    applyOverlayStyle();
    renderMatchScore();
  });

  aiPresetGrid?.querySelectorAll(".ai-preset").forEach((button) => {
    button.addEventListener("click", () => {
      session.tryOnConfig.aiPreset = button.dataset.ai || "smart";
      saveSession(session);
      syncAIPresetSelection();
      applyAIEnhancement();
      renderMatchScore();
    });
  });

  aiStrengthInput?.addEventListener("input", () => {
    session.tryOnConfig.aiStrength = Number(aiStrengthInput.value);
    saveSession(session);
    applyAIEnhancement();
    syncAIValue();
    renderMatchScore();
  });

  toggleWigBtn?.addEventListener("click", () => {
    session.tryOnConfig.wigVisible = !session.tryOnConfig.wigVisible;
    saveSession(session);
    applyOverlayStyle();
    syncToggleLabel();
    renderMatchScore();
  });

  saveLookBtn?.addEventListener("click", () => {
    const look = {
      id: `look_${Date.now()}`,
      name: `${selectedStyle.name} · ${new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`,
      styleId: selectedStyle.id,
      config: { ...session.tryOnConfig }
    };
    upsertSavedLook(session, look);
    saveSession(session);
    renderSavedLooks();
    showToast("已保存当前方案", "success");
  });

  downloadBtn?.addEventListener("click", async () => {
    try {
      await exportResultImage();
      showToast("已导出效果图", "success");
    } catch {
      showToast("导出失败，请重试", "error");
    }
  });

  resetConfigBtn?.addEventListener("click", () => {
    resetTryOnConfig(session);
    saveSession(session);
    syncInputsFromConfig();
    applyAll();
    showToast("已恢复默认参数", "info");
  });

  toChooseBtn?.addEventListener("click", () => {
    window.location.href = "./choose.html";
  });

  restartBtn?.addEventListener("click", () => {
    clearSession();
    window.location.href = "./upload.html";
  });
}

function renderBase() {
  const front = session.uploads.front;
  compareBefore.src = front.url;
  compareAfterBase.src = front.url;
  wigOverlay.src = selectedStyle.overlay;

  beforeImageLoaded = loadImage(front.url);
  wigImageLoaded = loadImage(selectedStyle.overlay);
}

function syncInputsFromConfig() {
  const cfg = session.tryOnConfig;
  dividerRange.value = String(cfg.divider ?? DEFAULT_TRY_ON_CONFIG.divider);
  customColorInput.value = cfg.customColor ?? DEFAULT_TRY_ON_CONFIG.customColor;
  aiStrengthInput.value = String(cfg.aiStrength ?? DEFAULT_TRY_ON_CONFIG.aiStrength);
  syncColorSelection();
  syncAIPresetSelection();
  syncAIValue();
  syncToggleLabel();
}

function syncColorSelection() {
  const cfg = session.tryOnConfig;
  colorSwatchGrid?.querySelectorAll(".color-swatch").forEach((button) => {
    const active = button.dataset.preset === cfg.colorPreset;
    button.classList.toggle("active", active);
  });
  if (cfg.colorPreset === "custom") {
    colorSwatchGrid?.querySelectorAll(".color-swatch").forEach((button) => {
      button.classList.remove("active");
    });
  }
}

function syncAIPresetSelection() {
  const preset = session.tryOnConfig.aiPreset || "smart";
  aiPresetGrid?.querySelectorAll(".ai-preset").forEach((button) => {
    button.classList.toggle("active", button.dataset.ai === preset);
  });
}

function syncAIValue() {
  setNodeText(aiStrengthValue, `${session.tryOnConfig.aiStrength}%`);
}

function syncToggleLabel() {
  toggleWigBtn.textContent = session.tryOnConfig.wigVisible ? "隐藏假发" : "显示假发";
}

function applyAll() {
  applyDividerPosition();
  applyOverlayStyle();
  applyAIEnhancement();
  renderMatchScore();
}

function applyDividerPosition() {
  const divider = session.tryOnConfig.divider;
  afterClip.style.width = `${divider}%`;
  compareDivider.style.left = `${divider}%`;
}

function applyOverlayStyle() {
  const cfg = session.tryOnConfig;
  wigOverlay.style.display = cfg.wigVisible ? "block" : "none";
  wigOverlay.style.transform = `translate(${BASE_WIG_TRANSFORM.offsetX}px, ${BASE_WIG_TRANSFORM.offsetY}px) scale(${BASE_WIG_TRANSFORM.scale / 100})`;
  wigOverlay.style.opacity = String(BASE_WIG_TRANSFORM.opacity / 100);
  wigOverlay.style.filter = getColorFilter(cfg.colorPreset, cfg.customColor);
}

function applyAIEnhancement() {
  const preset = session.tryOnConfig.aiPreset || "smart";
  const strength = (session.tryOnConfig.aiStrength || 0) / 100;
  afterClip.style.filter = getAIFilter(preset, strength);
}

function renderStyleInfo() {
  styleInfo.innerHTML = `
    <h3>${selectedStyle.name}</h3>
    <p>商品编号：${selectedStyle.productCode}</p>
    <p>${selectedStyle.description}</p>
    <p>分类：${selectedStyle.categoryLabel}</p>
    <p>适配脸型：${selectedStyle.fitFace}</p>
    <p>价格：¥${selectedStyle.price}</p>
    <p>公司：${selectedStyle.companyAbbr}</p>
    <p>热度：${selectedStyle.heatScore}</p>
  `;
}

function renderSavedLooks() {
  const list = session.savedLooks || [];
  if (!list.length) {
    savedLooks.className = "saved-looks empty";
    savedLooks.textContent = "暂无保存方案";
    return;
  }

  savedLooks.className = "saved-looks";
  savedLooks.innerHTML = list
    .map((item) => `
      <div class="saved-look-item">
        <button type="button" class="apply-look-btn" data-look-id="${item.id}">${item.name}</button>
        <button type="button" class="remove-look-btn" data-look-id="${item.id}">删除</button>
      </div>
    `)
    .join("");

  savedLooks.querySelectorAll(".apply-look-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const lookId = button.dataset.lookId;
      const look = list.find((item) => item.id === lookId);
      if (!look) return;
      if (look.styleId !== selectedStyle.id) {
        showToast("该方案属于其他发型，请先切换发型", "error");
        return;
      }
      session.tryOnConfig = { ...session.tryOnConfig, ...look.config };
      saveSession(session);
      syncInputsFromConfig();
      applyAll();
      showToast("已应用方案参数", "success");
    });
  });

  savedLooks.querySelectorAll(".remove-look-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const lookId = button.dataset.lookId;
      removeSavedLook(session, lookId);
      saveSession(session);
      renderSavedLooks();
      showToast("已删除方案", "info");
    });
  });
}

function renderMatchScore() {
  const cfg = session.tryOnConfig;
  let score = 72;
  if (cfg.wigVisible) score += 10;
  if (cfg.colorPreset === "custom") score += 4;
  if (cfg.aiPreset === "smart") score += 10;
  if (cfg.aiPreset === "portrait") score += 8;
  if (cfg.aiPreset === "studio") score += 6;
  if (cfg.aiPreset === "off") score -= 8;
  score += Math.round((cfg.aiStrength - 50) * 0.12);
  score = Math.max(0, Math.min(100, score));

  matchScoreFill.style.width = `${score}%`;
  setNodeText(matchScore, String(score));

  let label = "可继续优化";
  if (score >= 88) label = "效果优秀，可直接展示";
  else if (score >= 75) label = "效果良好，建议微调发色";
  else if (score >= 60) label = "建议开启智能增强";
  setNodeText(matchLabel, label);
}

function getColorFilter(preset, customColor) {
  if (preset === "custom") {
    const { h, s, l } = hexToHsl(customColor || "#2a1f1a");
    return `sepia(0.85) saturate(${1 + s / 70}) hue-rotate(${h - 20}deg) brightness(${0.75 + l / 200}) contrast(1.1)`;
  }

  switch (preset) {
    case "chocolate":
      return "sepia(0.55) saturate(1.2) hue-rotate(-12deg) brightness(0.87)";
    case "ash-brown":
      return "sepia(0.35) saturate(0.85) hue-rotate(8deg) brightness(0.95)";
    case "wine-red":
      return "sepia(0.7) saturate(1.6) hue-rotate(300deg) brightness(0.9)";
    case "natural-black":
    default:
      return "brightness(0.75) contrast(1.12)";
  }
}

function getAIFilter(preset, strength) {
  if (preset === "off") return "none";
  if (preset === "portrait") {
    return `brightness(${1 + 0.12 * strength}) contrast(${1 + 0.18 * strength}) saturate(${1 + 0.15 * strength})`;
  }
  if (preset === "studio") {
    return `brightness(${1 + 0.1 * strength}) contrast(${1 + 0.28 * strength}) saturate(${1 + 0.08 * strength})`;
  }
  return `brightness(${1 + 0.08 * strength}) contrast(${1 + 0.16 * strength}) saturate(${1 + 0.12 * strength})`;
}

function onDividerDragStart(event) {
  event.preventDefault();
  compareDivider.setPointerCapture(event.pointerId);
  compareDivider.addEventListener("pointermove", onDividerDragging);
  compareDivider.addEventListener("pointerup", onDividerDragEnd, { once: true });
}

function onDividerDragging(event) {
  const rect = compareStage.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const ratio = (x / rect.width) * 100;
  const next = Math.max(5, Math.min(95, Math.round(ratio)));
  session.tryOnConfig.divider = next;
  dividerRange.value = String(next);
  saveSession(session);
  applyDividerPosition();
}

function onDividerDragEnd(event) {
  compareDivider.releasePointerCapture(event.pointerId);
  compareDivider.removeEventListener("pointermove", onDividerDragging);
}

async function exportResultImage() {
  const [frontImage, wigImage] = await Promise.all([beforeImageLoaded, wigImageLoaded]);
  const canvas = document.createElement("canvas");
  canvas.width = frontImage.naturalWidth || 800;
  canvas.height = frontImage.naturalHeight || 1000;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas-not-supported");

  const aiFilter = getAIFilter(session.tryOnConfig.aiPreset, (session.tryOnConfig.aiStrength || 0) / 100);
  ctx.filter = aiFilter;
  ctx.drawImage(frontImage, 0, 0, canvas.width, canvas.height);

  if (session.tryOnConfig.wigVisible) {
    ctx.save();
    ctx.filter = `${aiFilter} ${getColorFilter(session.tryOnConfig.colorPreset, session.tryOnConfig.customColor)}`;
    ctx.globalAlpha = BASE_WIG_TRANSFORM.opacity / 100;
    const scale = BASE_WIG_TRANSFORM.scale / 100;
    ctx.drawImage(
      wigImage,
      BASE_WIG_TRANSFORM.offsetX,
      BASE_WIG_TRANSFORM.offsetY,
      canvas.width * scale,
      canvas.height * scale
    );
    ctx.restore();
  }

  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = `wig-preview-${Date.now()}.png`;
  link.click();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("image-load-failed"));
    image.src = src;
  });
}

function hexToHsl(hex) {
  const safeHex = hex.replace("#", "");
  const r = Number.parseInt(safeHex.slice(0, 2), 16) / 255;
  const g = Number.parseInt(safeHex.slice(2, 4), 16) / 255;
  const b = Number.parseInt(safeHex.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  const d = max - min;
  let s = 0;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }

  return {
    h: Math.round(h * 60 < 0 ? h * 60 + 360 : h * 60),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

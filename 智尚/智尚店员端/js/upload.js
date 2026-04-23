import {
  MAX_FILE_MB,
  clearSession,
  countUploadedPhotos,
  fileToDataURL,
  formatFileSize,
  getImageDimensions,
  getUploadLabel,
  loadSession,
  renderImagePreview,
  requireFront,
  saveSession,
  setNodeText
} from "./common.js";
import { SAMPLE_UPLOADS } from "./data.js";
import { setButtonDisabled, showToast } from "./ui.js";

const SLOT_CONFIG = {
  front: {
    input: document.getElementById("frontInput"),
    preview: document.getElementById("frontPreview"),
    dropzone: document.getElementById("frontDropZone"),
    state: document.getElementById("frontState"),
    hint: document.getElementById("frontHint"),
    clearBtn: document.getElementById("frontClearBtn"),
    required: true
  },
  side: {
    input: document.getElementById("sideInput"),
    preview: document.getElementById("sidePreview"),
    dropzone: document.getElementById("sideDropZone"),
    state: document.getElementById("sideState"),
    hint: document.getElementById("sideHint"),
    clearBtn: document.getElementById("sideClearBtn"),
    required: false
  },
  top: {
    input: document.getElementById("topInput"),
    preview: document.getElementById("topPreview"),
    dropzone: document.getElementById("topDropZone"),
    state: document.getElementById("topState"),
    hint: document.getElementById("topHint"),
    clearBtn: document.getElementById("topClearBtn"),
    required: false
  }
};

const uploadError = document.getElementById("uploadError");
const uploadProgressFill = document.getElementById("uploadProgressFill");
const uploadProgressText = document.getElementById("uploadProgressText");
const qualityScore = document.getElementById("qualityScore");
const qualityScoreFill = document.getElementById("qualityScoreFill");
const qualityLevel = document.getElementById("qualityLevel");
const checkFront = document.getElementById("checkFront");
const checkSide = document.getElementById("checkSide");
const checkTop = document.getElementById("checkTop");
const checkResolution = document.getElementById("checkResolution");

const useSampleBtn = document.getElementById("useSampleBtn");
const resetBtn = document.getElementById("resetBtn");
const toChooseBtn = document.getElementById("toChooseBtn");

let session = loadSession();

bindEvents();
renderAll();

function bindEvents() {
  Object.entries(SLOT_CONFIG).forEach(([slot, refs]) => {
    refs.input?.addEventListener("change", () => {
      const file = refs.input.files?.[0];
      if (file) handleUpload(slot, file);
    });

    refs.clearBtn?.addEventListener("click", () => clearSlot(slot));

    refs.dropzone?.addEventListener("dragover", (event) => {
      event.preventDefault();
      refs.dropzone.classList.add("dragging");
    });

    refs.dropzone?.addEventListener("dragleave", () => {
      refs.dropzone.classList.remove("dragging");
    });

    refs.dropzone?.addEventListener("drop", (event) => {
      event.preventDefault();
      refs.dropzone.classList.remove("dragging");
      const file = event.dataTransfer?.files?.[0];
      if (file) handleUpload(slot, file);
    });
  });

  useSampleBtn?.addEventListener("click", () => {
    session.uploads = structuredClone(SAMPLE_UPLOADS);
    session.selectedStyleId = null;
    saveSession(session);
    setError("");
    renderAll();
    showToast("已加载官方示例素材", "success");
  });

  resetBtn?.addEventListener("click", () => {
    clearSession();
    session = loadSession();
    Object.values(SLOT_CONFIG).forEach((refs) => {
      if (refs.input) refs.input.value = "";
    });
    setError("");
    renderAll();
    showToast("已重置上传数据", "info");
  });

  toChooseBtn?.addEventListener("click", () => {
    if (!requireFront(session)) {
      setError("前视图是必传项，请先上传前视图。");
      showToast("缺少前视图，无法进入下一步", "error");
      return;
    }
    saveSession(session);
    window.location.href = "./choose.html";
  });
}

async function handleUpload(slot, file) {
  setError("");
  if (!file.type.startsWith("image/")) {
    setError(`「${getUploadLabel(slot)}」仅支持图片格式。`);
    showToast("仅支持图片格式", "error");
    return;
  }

  const sizeMb = file.size / 1024 / 1024;
  if (sizeMb > MAX_FILE_MB) {
    setError(`「${getUploadLabel(slot)}」超出大小限制，单张不能超过 ${MAX_FILE_MB}MB。`);
    showToast("图片过大，请压缩后重试", "error");
    return;
  }

  try {
    const url = await fileToDataURL(file);
    const dimensions = await getImageDimensions(url);
    session.uploads[slot] = {
      name: file.name,
      url,
      type: "upload",
      size: file.size,
      width: dimensions.width,
      height: dimensions.height
    };
    saveSession(session);
    renderAll();
    showToast(`${getUploadLabel(slot)}上传成功`, "success");
  } catch {
    setError(`「${getUploadLabel(slot)}」读取失败，请重试。`);
    showToast("读取图片失败", "error");
  }
}

function clearSlot(slot) {
  session.uploads[slot] = null;
  const refs = SLOT_CONFIG[slot];
  if (refs?.input) refs.input.value = "";
  saveSession(session);
  setError("");
  renderAll();
}

function renderAll() {
  Object.entries(SLOT_CONFIG).forEach(([slot, refs]) => {
    const current = session.uploads[slot];
    renderImagePreview(refs.preview, current);
    renderSlotState(slot, current);
  });
  renderProgress();
  renderQuality();
  setButtonDisabled(toChooseBtn, !requireFront(session));
}

function renderSlotState(slot, photo) {
  const refs = SLOT_CONFIG[slot];
  if (!refs) return;

  if (photo) {
    refs.state.className = "slot-badge done";
    refs.state.textContent = "已上传";
    const resolution = photo.width && photo.height ? ` · ${photo.width}x${photo.height}` : "";
    refs.hint.textContent = `${photo.name} · ${formatFileSize(photo.size || 0)}${resolution}`;
    return;
  }

  refs.state.className = `slot-badge ${refs.required ? "required" : "optional"}`;
  refs.state.textContent = refs.required ? "必填" : "选填";
  if (slot === "front") refs.hint.textContent = "用于最终试戴主画面";
  if (slot === "side") refs.hint.textContent = "辅助评估侧边发际线";
  if (slot === "top") refs.hint.textContent = "辅助评估发旋与覆盖范围";
}

function renderProgress() {
  const uploaded = countUploadedPhotos(session);
  const percent = Math.round((uploaded / 3) * 100);
  uploadProgressFill.style.width = `${percent}%`;
  setNodeText(uploadProgressText, `当前完成：${uploaded} / 3 张`);
}

function renderQuality() {
  const front = session.uploads.front;
  const side = session.uploads.side;
  const top = session.uploads.top;

  let score = 0;
  if (front) score += 55;
  if (side) score += 20;
  if (top) score += 15;
  const isHighRes = Boolean(front?.width >= 700 && front?.height >= 900);
  if (isHighRes) score += 10;
  score = Math.min(100, score);

  qualityScoreFill.style.width = `${score}%`;
  setNodeText(qualityScore, String(score));
  setNodeText(checkFront, `前视图：${front ? "已完成" : "未完成"}`);
  setNodeText(checkSide, `侧视图：${side ? "已完成" : "未完成"}`);
  setNodeText(checkTop, `顶部图：${top ? "已完成" : "未完成"}`);
  const resolutionText = front?.width && front?.height ? `${front.width}x${front.height}` : "待检测";
  setNodeText(checkResolution, `前视分辨率：${resolutionText}`);

  let label = "待上传前视图";
  if (score >= 90) label = "质量优秀，可直接进入发型匹配";
  else if (score >= 70) label = "质量良好，建议补充顶部图";
  else if (score >= 55) label = "基础可用，建议补充多角度素材";
  else if (score > 0) label = "采集不足，建议至少上传前视高分辨率图";
  setNodeText(qualityLevel, label);
}

function setError(message) {
  if (uploadError) uploadError.textContent = message;
}

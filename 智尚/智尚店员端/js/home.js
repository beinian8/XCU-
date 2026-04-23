import { loadSession, saveSession } from "./common.js";
import { SAMPLE_UPLOADS } from "./data.js";
import { showToast } from "./ui.js";

const homeUploadBtn = document.getElementById("homeUploadBtn");
const useSampleDirectBtn = document.getElementById("useSampleDirectBtn");
const templateButtons = Array.from(document.querySelectorAll(".template-tile"));

homeUploadBtn?.addEventListener("click", () => {
  window.location.href = "./upload.html";
});

useSampleDirectBtn?.addEventListener("click", () => {
  const session = loadSession();
  session.uploads = structuredClone(SAMPLE_UPLOADS);
  session.selectedStyleId = null;
  saveSession(session);
  showToast("已准备示例素材，继续选择发型", "success");
  window.setTimeout(() => {
    window.location.href = "./choose.html";
  }, 240);
});

templateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const styleId = button.dataset.style;
    const session = loadSession();
    session.uploads = structuredClone(SAMPLE_UPLOADS);
    session.selectedStyleId = styleId || null;
    saveSession(session);
    showToast("已加载模板，进入试戴流程", "success");
    window.setTimeout(() => {
      if (styleId) window.location.href = "./result.html";
      else window.location.href = "./choose.html";
    }, 240);
  });
});

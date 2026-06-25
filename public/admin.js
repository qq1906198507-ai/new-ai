const adminState = {
  token: "",
  editingId: null,
  dashboardPeriod: "day",
  lastDashboard: null,
  lastReport: null,
  settings: null,
  liveLogTimer: null,
  user: null,
  editingAdminUserId: null
};

const LLM_PRESETS = [
  { value: "deepseek-chat", label: "DeepSeek Chat",       provider: "openai-compatible", baseUrl: "https://api.deepseek.com/v1",  model: "deepseek-chat" },
  { value: "gpt-4o",        label: "OpenAI GPT-4o",       provider: "openai-compatible", baseUrl: "https://api.openai.com/v1",    model: "gpt-4o" },
  { value: "gpt-4o-mini",   label: "OpenAI GPT-4o-mini",  provider: "openai-compatible", baseUrl: "https://api.openai.com/v1",    model: "gpt-4o-mini" },
  { value: "gpt-4.1",       label: "OpenAI GPT-4.1",      provider: "openai-compatible", baseUrl: "https://api.openai.com/v1",    model: "gpt-4.1" },
  { value: "gpt-4.1-mini",  label: "OpenAI GPT-4.1-mini", provider: "openai-compatible", baseUrl: "https://api.openai.com/v1",    model: "gpt-4.1-mini" },
  { value: "gpt-4.1-nano",  label: "OpenAI GPT-4.1-nano", provider: "openai-compatible", baseUrl: "https://api.openai.com/v1",    model: "gpt-4.1-nano" },
  { value: "claude-sonnet", label: "Claude (OpenRouter)",  provider: "openai-compatible", baseUrl: "https://openrouter.ai/api/v1", model: "anthropic/claude-sonnet-4-20250514" },
  { value: "__custom__",    label: "自定义（手动输入）",    provider: "",                  baseUrl: "",                           model: "" },
];

const STORAGE_KEYS = {
  adminToken: "scenic_admin_token",
  adminUser: "scenic_admin_user"
};

const pageTitles = {
  dashboard: "数据感知看板",
  knowledge: "知识库与注入",
  config: "数字人配置"
};

const loginPanelEl = document.getElementById("loginPanel");
const adminWorkspaceEl = document.getElementById("adminWorkspace");
const loginFormEl = document.getElementById("loginForm");
const loginStatusEl = document.getElementById("loginStatus");
const operatorNameEl = document.getElementById("operatorName");
const operatorMetaEl = document.getElementById("operatorMeta");
const pageTitleEl = document.getElementById("pageTitle");
const systemBadgeTextEl = document.getElementById("systemBadgeText");
const logStreamEl = document.getElementById("logStream");
const topicProgressEl = document.getElementById("topicProgress");
const dashboardCardsEl = document.getElementById("dashboardCards");
const topQuestionsEl = document.getElementById("topQuestions");
const trendChartEl = document.getElementById("trendChart");
const topicListEl = document.getElementById("topicList");
const suggestionListEl = document.getElementById("suggestionList");
const knowledgeFormEl = document.getElementById("knowledgeForm");
const knowledgeSubmitBtnEl = document.getElementById("knowledgeSubmitBtn");
const resetKnowledgeBtnEl = document.getElementById("resetKnowledgeBtn");
const knowledgeListEl = document.getElementById("knowledgeList");
const knowledgeStatusEl = document.getElementById("knowledgeStatus");
const knowledgeTitleEl = document.getElementById("knowledgeTitle");
const knowledgeCategoryEl = document.getElementById("knowledgeCategory");
const knowledgeContentEl = document.getElementById("knowledgeContent");
const uploadFormEl = document.getElementById("uploadForm");
const uploadZoneEl = document.getElementById("uploadZone");
const uploadFileInputEl = document.getElementById("uploadFileInput");
const uploadStatusEl = document.getElementById("uploadStatus");
const selectedFileTextEl = document.getElementById("selectedFileText");
const parsingPanelEl = document.getElementById("parsingPanel");
const parseFillEl = document.getElementById("parseFill");
const parseLogEl = document.getElementById("parseLog");
const documentTableBodyEl = document.getElementById("documentTableBody");
const avatarListEl = document.getElementById("avatarList");
const sideAvatarListEl = document.getElementById("sideAvatarList");
const configFormEl = document.getElementById("configForm");
const configStatusEl = document.getElementById("configStatus");
const quickQuestionPreviewEl = document.getElementById("quickQuestionPreview");
const configQuickQuestionsEl = document.getElementById("configQuickQuestions");
const assistantNameEl = document.getElementById("assistantName");
const welcomeMessageEl = document.getElementById("welcomeMessage");
const systemPromptEl = document.getElementById("systemPrompt");
const llmProviderEl = document.getElementById("llmProvider");
const llmBaseUrlEl = document.getElementById("llmBaseUrl");
const llmModelEl = document.getElementById("llmModel");
const llmApiKeyEl = document.getElementById("llmApiKey");
const llmTimeoutMsEl = document.getElementById("llmTimeoutMs");
const llmEnabledEl = document.getElementById("llmEnabled");
const llmApiStatusEl = document.getElementById("llmApiStatus");
const llmPresetSelectEl = document.getElementById("llmPresetSelect");
const llmActiveModelEl = document.getElementById("llmActiveModel");
const exportReportBtnEl = document.getElementById("exportReportBtn");
const dashTileGridEl = document.getElementById("dashTileGrid");
const dashDetailEl = document.getElementById("dashDetail");
const dashDetailBackEl = document.getElementById("dashDetailBack");
const dashDetailTitleEl = document.getElementById("dashDetailTitle");
const dashDetailBodyEl = document.getElementById("dashDetailBody");
const dashCardSourcesEl = document.getElementById("dashCardSources");
const viewDashboardEl = document.getElementById("view-dashboard");
const adminUserFormEl = document.getElementById("adminUserForm");
const adminUserIdEl = document.getElementById("adminUserId");
const adminUsernameEl = document.getElementById("adminUsername");
const adminDisplayNameEl = document.getElementById("adminDisplayName");
const adminRoleEl = document.getElementById("adminRole");
const adminAccountPasswordEl = document.getElementById("adminAccountPassword");
const adminUserSubmitBtnEl = document.getElementById("adminUserSubmitBtn");
const adminUserResetBtnEl = document.getElementById("adminUserResetBtn");
const adminUserStatusEl = document.getElementById("adminUserStatus");
const adminUserListEl = document.getElementById("adminUserList");
const visitorUserListEl = document.getElementById("visitorUserList");
const visitorUserStatusEl = document.getElementById("visitorUserStatus");

/* ════════════════════════════════════════════════════════════
 *  数字人 3D 预览系统（管理端）
 *  共享一份 GLTF 模型 + 单个 RAF 循环驱动所有预览
 * ════════════════════════════════════════════════════════════ */
const AvatarPreviewSystem = (function () {
  let sharedGltf = null;       // 共享的原始 gltf（含场景+动画）
  let loading = false;
  let loadFailed = false;
  const waiters = [];          // 等待模型加载的预览实例
  const previews = [];         // 所有活跃预览
  let rafId = null;
  const clock = new THREE.Clock();

  function loadModel() {
    if (loading || sharedGltf || loadFailed) return;
    if (typeof THREE === "undefined" || typeof THREE.GLTFLoader === "undefined") {
      loadFailed = true;
      waiters.forEach((w) => w.onError());
      return;
    }
    loading = true;
    const loader = new THREE.GLTFLoader();
    loader.load(
      "/models/Michelle.glb",
      (gltf) => {
        sharedGltf = gltf;
        loading = false;
        waiters.splice(0).forEach((w) => w.onReady());
        startLoop();
      },
      undefined,
      (err) => {
        console.warn("[AvatarPreview] 模型加载失败:", err);
        loadFailed = true;
        loading = false;
        waiters.splice(0).forEach((w) => w.onError());
      }
    );
  }

  function startLoop() {
    if (rafId !== null) return;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.1);
      previews.forEach((p) => p.render(dt));
    };
    tick();
  }

  function register(preview) {
    previews.push(preview);
    if (sharedGltf) {
      preview.onModelReady(sharedGltf);
      startLoop();
    } else if (loadFailed) {
      preview.onError();
    } else {
      waiters.push({
        onReady: () => preview.onModelReady(sharedGltf),
        onError: () => preview.onError()
      });
      loadModel();
    }
  }

  function unregister(preview) {
    const i = previews.indexOf(preview);
    if (i >= 0) previews.splice(i, 1);
    preview.dispose();
    if (previews.length === 0 && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  return { register, unregister };
})();

/* 单个 3D 预览实例 */
class AvatarPreview {
  constructor(canvas, accentColor) {
    this.canvas = canvas;
    this.accentColor = accentColor || "#00dc82";
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.model = null;
    this.mixer = null;
    this.yaw = 0;
    this.targetYaw = 0;
    this.autoRotate = true;
    this.dragging = false;
    this.lastX = 0;
    this.visible = true;
    this._init();
  }

  _init() {
    const w = this.canvas.clientWidth || 140;
    const h = this.canvas.clientHeight || 140;
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas, alpha: true, antialias: true
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setSize(w, h, false);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
    } catch (e) {
      this._showFallback();
      return;
    }

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 50);
    this.camera.position.set(0, 1.2, 2.9);
    this.camera.lookAt(0, 1.0, 0);

    // 光照（呼应主题色）
    this.scene.add(new THREE.HemisphereLight(0xbcd4ff, 0x202030, 0.6));
    const key = new THREE.DirectionalLight(0xfff0e0, 1.4);
    key.position.set(2, 3, 2);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(this.accentColor, 1.1);
    rim.position.set(0, 1.2, -3);
    this.scene.add(rim);

    // 拖拽交互
    this._bindDrag();

    // 注册到系统，等模型
    AvatarPreviewSystem.register(this);
  }

  _bindDrag() {
    const c = this.canvas;
    c.style.cursor = "grab";
    const onDown = (x) => {
      this.dragging = true;
      this.lastX = x;
      this.autoRotate = false;
      c.style.cursor = "grabbing";
    };
    const onMove = (x) => {
      if (!this.dragging) return;
      this.targetYaw += (x - this.lastX) * 0.01;
      this.targetYaw = Math.max(-1.1, Math.min(1.1, this.targetYaw));
      this.lastX = x;
    };
    const onUp = () => {
      this.dragging = false;
      c.style.cursor = "grab";
    };
    c.addEventListener("mousedown", (e) => { onDown(e.clientX); e.preventDefault(); });
    window.addEventListener("mousemove", (e) => onMove(e.clientX));
    window.addEventListener("mouseup", onUp);
    c.addEventListener("touchstart", (e) => { if (e.touches[0]) onDown(e.touches[0].clientX); }, { passive: true });
    c.addEventListener("touchmove", (e) => { if (e.touches[0]) { onMove(e.touches[0].clientX); e.preventDefault(); } }, { passive: false });
    c.addEventListener("touchend", onUp);
    this._onWinMouseMove = (e) => onMove(e.clientX);
    this._onWinMouseUp = onUp;
  }

  onModelReady(gltf) {
    // 克隆场景（共享几何体/材质，省内存）
    this.model = gltf.scene.clone(true);
    this.model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
        if (child.isSkinnedMesh) {
          // 克隆的 SkinnedMesh 需要重新绑定 skeleton
          const src = this._findSrcMesh(gltf.scene, child);
          if (src && src.skeleton) child.bind(src.skeleton.clone(), child.matrixWorld);
        }
      }
    });

    // 居中缩放
    const bbox = new THREE.Box3().setFromObject(this.model);
    const size = bbox.getSize(new THREE.Vector3());
    const center = bbox.getCenter(new THREE.Vector3());
    const s = 2.2 / (size.y || 1);
    this.model.scale.set(s, s, s);
    this.model.position.set(-center.x * s, -bbox.min.y * s, -center.z * s);
    this.scene.add(this.model);

    // 重置为基础站姿（手臂自然下垂，避免 T-pose）
    const boneMap = {};
    this.model.traverse((child) => {
      if (child.isSkinnedMesh && child.skeleton && child.skeleton.bones) {
        child.skeleton.bones.forEach((b) => { boneMap[b.name] = b; });
      }
    });
    const findB = (names) => {
      for (const n of names) {
        if (boneMap[n]) return boneMap[n];
        if (boneMap["mixamorig:" + n]) return boneMap["mixamorig:" + n];
      }
      const key = names[0].toLowerCase();
      for (const k of Object.keys(boneMap)) {
        if (k.toLowerCase().includes(key)) return boneMap[k];
      }
      return null;
    };
    const lArm = findB(["LeftArm", "LeftUpperArm"]);
    const rArm = findB(["RightArm", "RightUpperArm"]);
    const lFore = findB(["LeftForeArm"]);
    const rFore = findB(["RightForeArm"]);
    if (lArm) lArm.rotation.z = 0.38;
    if (rArm) rArm.rotation.z = -0.38;
    if (lFore) lFore.rotation.x = -0.15;
    if (rFore) rFore.rotation.x = -0.15;

    // 动画：仅用 idle/walk 类，过滤掉舞蹈/T-pose
    const clips = gltf.animations || [];
    let suitableClip = null;
    for (const c of clips) {
      const n = c.name.toLowerCase();
      if (n.includes("idle") || n.includes("walk") || n.includes("stand") || n.includes("breath")) {
        suitableClip = c; break;
      }
    }
    if (suitableClip) {
      this.mixer = new THREE.AnimationMixer(this.model);
      const action = this.mixer.clipAction(suitableClip);
      action.timeScale = 0.05;
      action.play();
    }
  }

  _findSrcMesh(root, target) {
    let found = null;
    root.traverse((child) => {
      if (!found && child.isSkinnedMesh && child.name === target.name) found = child;
    });
    return found;
  }

  onError() {
    this._showFallback();
  }

  _showFallback() {
    if (this.renderer) {
      try { this.renderer.dispose(); } catch (e) {}
      this.renderer = null;
    }
    // 显示一个占位图标
    const parent = this.canvas.parentElement;
    if (parent) {
      parent.classList.add("avatar-preview-fallback");
      parent.innerHTML = '<div class="avatar-preview-icon">🧑‍💼</div>';
    }
  }

  render(dt) {
    if (!this.renderer || !this.scene) return;
    // 可见性检测（不在当前视图则跳过）
    const section = this.canvas.closest(".view-section");
    if (section && !section.classList.contains("active")) return;

    if (this.mixer) this.mixer.update(dt);

    if (this.autoRotate) {
      this.targetYaw += dt * 0.25;
    }
    this.yaw += (this.targetYaw - this.yaw) * Math.min(dt * 6, 1);

    if (this.model) {
      this.model.rotation.y = this.yaw;
    }

    // 自适应尺寸
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (w > 0 && h > 0 && (this.canvas.width !== w * this.renderer.getPixelRatio() || this.canvas.height !== h * this.renderer.getPixelRatio())) {
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this._onWinMouseMove) window.removeEventListener("mousemove", this._onWinMouseMove);
    if (this._onWinMouseUp) window.removeEventListener("mouseup", this._onWinMouseUp);
    if (this.mixer) { try { this.mixer.stopAllAction(); } catch (e) {} }
    if (this.renderer) {
      try { this.renderer.dispose(); } catch (e) {}
      this.renderer = null;
    }
    this.model = null;
    this.scene = null;
  }
}

window.AvatarPreview = AvatarPreview;
let _activeAvatarPreviews = [];

bindEvents();
bootstrapAdmin();

function bindEvents() {
  loginFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus(loginStatusEl, "正在验证管理员身份...");
    try {
      const formData = new FormData(loginFormEl);
      const data = await fetchJson("/api/v1/admin/login", {
        method: "POST",
        body: {
          username: formData.get("username"),
          password: formData.get("password")
        }
      });

      adminState.token = data.token;
      adminState.user = data.user;
      persistAdminSession();
      operatorNameEl.textContent = data.user.displayName || data.user.username;
      operatorMetaEl.textContent = `${data.user.role} / 本地离线引擎`;
      loginPanelEl.classList.add("hidden");
      adminWorkspaceEl.classList.remove("hidden");
      setStatus(loginStatusEl, "");
      await refreshAll();
    } catch (error) {
      setStatus(loginStatusEl, error.message, "error");
    }
  });

  document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  document.querySelectorAll(".seg-btn[data-period]").forEach((button) => {
    button.addEventListener("click", async () => {
      document.querySelectorAll(".seg-btn[data-period]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      adminState.dashboardPeriod = button.dataset.period;
      if (adminState.token) {
        await Promise.all([loadDashboard(), loadReport()]);
      }
    });
  });

  // ── (Legacy) tile → detail panel bindings — new layout has no tiles ──
  document.querySelectorAll("#dashTileGrid .dash-tile").forEach((tile) => {
    tile.addEventListener("click", () => openTileDetail("dashboard", tile.dataset.key));
  });
  if (dashDetailBackEl) dashDetailBackEl.addEventListener("click", () => closeTileDetail("dashboard"));

  document.querySelectorAll("#knowledgeTileGrid .dash-tile").forEach((tile) => {
    tile.addEventListener("click", () => openTileDetail("knowledge", tile.dataset.key));
  });
  document.querySelectorAll("[data-back='knowledge']").forEach((btn) => {
    btn.addEventListener("click", () => closeTileDetail("knowledge"));
  });

  document.querySelectorAll("#configTileGrid .dash-tile").forEach((tile) => {
    tile.addEventListener("click", () => openTileDetail("config", tile.dataset.key));
  });
  document.querySelectorAll("[data-back='config']").forEach((btn) => {
    btn.addEventListener("click", () => closeTileDetail("config"));
  });

  // ── Logout ──
  const logoutBtnEl = document.getElementById("logoutBtn");
  if (logoutBtnEl) {
    logoutBtnEl.addEventListener("click", () => {
      clearAdminSession();
      adminState.token = "";
      adminState.user = null;
      if (adminState.liveLogTimer) {
        clearInterval(adminState.liveLogTimer);
        adminState.liveLogTimer = null;
      }
      loginPanelEl.classList.remove("hidden");
      adminWorkspaceEl.classList.add("hidden");
      setStatus(loginStatusEl, "已退出登录", "success");
    });
  }

  // ── Knowledge search & filter ──
  const kbSearchInput = document.getElementById("kbSearchInput");
  const kbCategoryFilter = document.getElementById("kbCategoryFilter");
  if (kbSearchInput) {
    kbSearchInput.addEventListener("input", () => renderKnowledgeList(_allKnowledgeItems));
  }
  if (kbCategoryFilter) {
    kbCategoryFilter.addEventListener("change", () => renderKnowledgeList(_allKnowledgeItems));
  }

  // ── FAQ form handlers ──
  const faqFormEl = document.getElementById("faqForm");
  const faqListEl = document.getElementById("faqList");
  const faqStatusEl = document.getElementById("faqStatus");
  const faqQuestionEl = document.getElementById("faqQuestion");
  const faqAnswerEl = document.getElementById("faqAnswer");
  const faqFormIdEl = document.getElementById("faqFormId");
  const faqSubmitBtnEl = document.getElementById("faqSubmitBtn");
  const faqResetBtnEl = document.getElementById("faqResetBtn");

  if (faqFormEl) {
    faqFormEl.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(faqFormEl);
      const payload = {
        question: formData.get("question"),
        answer: formData.get("answer")
      };
      try {
        setStatus(faqStatusEl, faqFormIdEl.value ? "正在更新..." : "正在新增...");
        if (faqFormIdEl.value) {
          await adminFetch(`/api/v1/faq/item/${faqFormIdEl.value}`, {
            method: "PUT",
            body: payload
          });
        } else {
          await adminFetch("/api/v1/faq/item", {
            method: "POST",
            body: payload
          });
        }
        faqFormEl.reset();
        faqFormIdEl.value = "";
        faqSubmitBtnEl.textContent = "新增";
        setStatus(faqStatusEl, "已保存。", "success");
        await loadFaqItems();
      } catch (error) {
        setStatus(faqStatusEl, error.message, "error");
      }
    });

    faqResetBtnEl.addEventListener("click", () => {
      faqFormEl.reset();
      faqFormIdEl.value = "";
      faqSubmitBtnEl.textContent = "新增";
      setStatus(faqStatusEl, "");
    });
  }

  // ── Route form handlers ──
  const routeFormEl = document.getElementById("routeForm");
  const routeListEl = document.getElementById("routeList");
  const routeStatusEl = document.getElementById("routeStatus");
  const routeTitleEl = document.getElementById("routeTitle");
  const routeStopsEl = document.getElementById("routeStops");
  const routeDurationEl = document.getElementById("routeDuration");
  const routeInterestsEl = document.getElementById("routeInterests");
  const routeDescEl = document.getElementById("routeDesc");
  const routeHighlightEl = document.getElementById("routeHighlight");
  const routeFormIdEl = document.getElementById("routeFormId");
  const routeSubmitBtnEl = document.getElementById("routeSubmitBtn");
  const routeResetBtnEl = document.getElementById("routeResetBtn");

  if (routeFormEl) {
    routeFormEl.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(routeFormEl);
      const payload = {
        title: formData.get("title"),
        stops: String(formData.get("stops") || "").split(/[,，、]/).map(s => s.trim()).filter(Boolean),
        durationMinutes: Number(formData.get("durationMinutes") || 180),
        interests: String(formData.get("interests") || "").split(/[,，、]/).map(s => s.trim()).filter(Boolean),
        description: formData.get("description"),
        highlight: formData.get("highlight")
      };
      try {
        setStatus(routeStatusEl, routeFormIdEl.value ? "正在更新..." : "正在新增...");
        if (routeFormIdEl.value) {
          await adminFetch(`/api/v1/route/${routeFormIdEl.value}`, {
            method: "PUT",
            body: payload
          });
        } else {
          await adminFetch("/api/v1/route", {
            method: "POST",
            body: payload
          });
        }
        routeFormEl.reset();
        routeFormIdEl.value = "";
        routeSubmitBtnEl.textContent = "新增";
        setStatus(routeStatusEl, "已保存。", "success");
        await loadRoutes();
      } catch (error) {
        setStatus(routeStatusEl, error.message, "error");
      }
    });

    routeResetBtnEl.addEventListener("click", () => {
      routeFormEl.reset();
      routeFormIdEl.value = "";
      routeSubmitBtnEl.textContent = "新增";
      setStatus(routeStatusEl, "");
    });
  }

  knowledgeFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(knowledgeFormEl);
    const payload = {
      title: formData.get("title"),
      category: formData.get("category"),
      content: formData.get("content")
    };

    try {
      setStatus(knowledgeStatusEl, adminState.editingId ? "正在更新条目..." : "正在新增条目...");
      if (adminState.editingId) {
        await adminFetch(`/api/v1/knowledge/item/${adminState.editingId}`, {
          method: "PUT",
          body: payload
        });
      } else {
        await adminFetch("/api/v1/knowledge/item", {
          method: "POST",
          body: payload
        });
      }

      resetKnowledgeForm();
      setStatus(knowledgeStatusEl, "知识条目已保存。", "success");
      await Promise.all([loadKnowledge(), loadDashboard()]);
    } catch (error) {
      setStatus(knowledgeStatusEl, error.message, "error");
    }
  });

  resetKnowledgeBtnEl.addEventListener("click", () => {
    resetKnowledgeForm();
    setStatus(knowledgeStatusEl, "已清空编辑内容。");
  });

  uploadZoneEl.addEventListener("click", () => uploadFileInputEl.click());
  uploadZoneEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      uploadFileInputEl.click();
    }
  });

  uploadFileInputEl.addEventListener("change", () => {
    const file = uploadFileInputEl.files && uploadFileInputEl.files[0];
    selectedFileTextEl.textContent = file ? `已选择：${file.name}` : "尚未选择文件";
  });

  uploadFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const file = uploadFileInputEl.files && uploadFileInputEl.files[0];
    if (!file) {
      setStatus(uploadStatusEl, "请先选择一个资料文件。", "error");
      return;
    }

    const formData = new FormData(uploadFormEl);
    formData.set("file", file);
    toggleParsing(true);
    setStatus(uploadStatusEl, "正在上传并解析文档...");

    try {
      animateParsing(28, "开始上传资料包...");
      const response = await fetch("/api/v1/knowledge/document/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${adminState.token}`
        },
        body: formData
      });
      animateParsing(72, "正在切分文档并注入知识库...");
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.message || "上传失败");
      }

      animateParsing(100, `注入完成，生成 ${payload.data.chunk_count} 个知识分块。`);
      uploadFormEl.reset();
      selectedFileTextEl.textContent = "尚未选择文件";
      setStatus(uploadStatusEl, "文档上传完成。", "success");
      await Promise.all([loadDocuments(), loadKnowledge(), loadDashboard()]);
    } catch (error) {
      animateParsing(100, `上传中断：${error.message}`);
      setStatus(uploadStatusEl, error.message, "error");
    } finally {
      window.setTimeout(() => toggleParsing(false), 1200);
    }
  });

  configQuickQuestionsEl.addEventListener("input", renderQuickQuestionPreview);

  configFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      setStatus(configStatusEl, "正在保存配置...");
      const formData = new FormData(configFormEl);
      const data = await adminFetch("/api/v1/admin/settings", {
        method: "PUT",
        body: {
          assistantName: formData.get("assistantName"),
          welcomeMessage: formData.get("welcomeMessage"),
          systemPrompt: formData.get("systemPrompt"),
          llmConfig: {
            provider: formData.get("llmProvider"),
            baseUrl: formData.get("llmBaseUrl"),
            model: formData.get("llmModel"),
            apiKey: formData.get("llmApiKey"),
            timeoutMs: Number(formData.get("llmTimeoutMs") || 15000),
            enabled: formData.get("llmEnabled") === "true"
          },
          quickQuestions: parseQuickQuestionText(formData.get("configQuickQuestions"))
        }
      });
      adminState.settings = data;
      populateConfig(data);
      setStatus(configStatusEl, "配置已保存，游客端刷新后生效。", "success");
    } catch (error) {
      setStatus(configStatusEl, error.message, "error");
    }
  });

  llmPresetSelectEl.addEventListener("change", () => {
    const preset = LLM_PRESETS.find(p => p.value === llmPresetSelectEl.value);
    if (!preset || preset.value === "__custom__") return;
    llmProviderEl.value = preset.provider;
    llmBaseUrlEl.value = preset.baseUrl;
    llmModelEl.value = preset.model;
    llmActiveModelEl.textContent = `当前模型：${preset.label}`;
  });

  adminUserFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(adminUserFormEl);
    const payload = {
      username: formData.get("adminUsername"),
      displayName: formData.get("adminDisplayName"),
      role: formData.get("adminRole"),
      password: formData.get("adminAccountPassword")
    };

    try {
      setStatus(adminUserStatusEl, adminState.editingAdminUserId ? "正在更新管理员账号..." : "正在新增管理员账号...");
      if (adminState.editingAdminUserId) {
        await adminFetch(`/api/v1/admin/users/${adminState.editingAdminUserId}`, {
          method: "PUT",
          body: payload
        });
      } else {
        await adminFetch("/api/v1/admin/users", {
          method: "POST",
          body: payload
        });
      }
      resetAdminUserForm();
      setStatus(adminUserStatusEl, "管理员账户已保存。", "success");
      await loadAdminUsers();
    } catch (error) {
      setStatus(adminUserStatusEl, error.message, "error");
    }
  });

  adminUserResetBtnEl.addEventListener("click", resetAdminUserForm);

  exportReportBtnEl.addEventListener("click", () => {
    if (!adminState.lastReport) {
      return;
    }

    const blob = new Blob([JSON.stringify(adminState.lastReport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `sentiment-report-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  });
}

async function bootstrapAdmin() {
  const storedToken = sessionStorage.getItem(STORAGE_KEYS.adminToken);
  const storedUser = safeParse(sessionStorage.getItem(STORAGE_KEYS.adminUser), null);
  if (!storedToken || !storedUser) {
    return;
  }

  adminState.token = storedToken;
  adminState.user = storedUser;
  operatorNameEl.textContent = storedUser.displayName || storedUser.username;
  operatorMetaEl.textContent = `${storedUser.role} / 本地离线引擎`;
  loginPanelEl.classList.add("hidden");
  adminWorkspaceEl.classList.remove("hidden");

  try {
    await refreshAll();
  } catch {
    clearAdminSession();
    adminState.token = "";
    adminState.user = null;
    loginPanelEl.classList.remove("hidden");
    adminWorkspaceEl.classList.add("hidden");
  }
}

async function refreshAll() {
  await Promise.all([
    loadSettings(),
    loadKnowledge(),
    loadDocuments(),
    loadAvatars(),
    loadDashboard(),
    loadReport(),
    loadAdminUsers(),
    loadVisitorUsers(),
    loadFaqItems(),
    loadRoutes(),
    loadAnnouncements()
  ]);
  startLiveLogs();
}

const viewTileGridMap = {
  dashboard: document.getElementById("dashTileGrid"),
  knowledge: document.getElementById("knowledgeTileGrid"),
  config: document.getElementById("configTileGrid")
};

function switchView(view) {
  document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  document.querySelectorAll(".view-section").forEach((section) => {
    section.classList.toggle("active", section.id === `view-${view}`);
  });
  pageTitleEl.textContent = pageTitles[view] || "后台管理";

  // legacy: toggle tile grids (no-op in new layout — elements removed)
  Object.values(viewTileGridMap).forEach((grid) => {
    if (grid) grid.classList.remove("active");
  });
  if (viewTileGridMap[view]) {
    viewTileGridMap[view].classList.add("active");
  }

  // legacy: close detail panels (no-op in new layout)
  Object.keys(tilePageConfig).forEach((page) => {
    const cfg = tilePageConfig[page];
    if (!cfg) return;
    const detailEl = document.getElementById(cfg.detailId);
    const sectionEl = document.getElementById(cfg.sectionId);
    if (detailEl) detailEl.classList.remove("active");
    if (sectionEl) sectionEl.classList.remove("detail-open");
  });

  // 进入配置视图时确保公告已加载
  if (view === "config" && adminState.token) {
    loadAnnouncements().catch(() => {});
  }
}

const tilePageConfig = {
  dashboard: {
    gridId: "dashTileGrid",
    detailId: "dashDetail",
    detailTitleId: "dashDetailTitle",
    detailBodyId: "dashDetailBody",
    sourcesId: "dashCardSources",
    sectionId: "view-dashboard"
  },
  knowledge: {
    gridId: "knowledgeTileGrid",
    detailId: "knowledgeDetail",
    detailTitleId: "knowledgeDetailTitle",
    detailBodyId: "knowledgeDetailBody",
    sourcesId: "knowledgeCardSources",
    sectionId: "view-knowledge"
  },
  config: {
    gridId: "configTileGrid",
    detailId: "configDetail",
    detailTitleId: "configDetailTitle",
    detailBodyId: "configDetailBody",
    sourcesId: "configCardSources",
    sectionId: "view-config"
  }
};

function openTileDetail(page, key) {
  const cfg = tilePageConfig[page];
  if (!cfg) return;

  const sourcesEl = document.getElementById(cfg.sourcesId);
  const gridEl = viewTileGridMap[page];
  const detailEl = document.getElementById(cfg.detailId);
  const titleEl = document.getElementById(cfg.detailTitleId);
  const bodyEl = document.getElementById(cfg.detailBodyId);
  const sectionEl = document.getElementById(cfg.sectionId);
  if (!sourcesEl || !detailEl) return;

  const sourceCard = sourcesEl.querySelector(`.glass-card[data-key="${key}"]`);
  if (!sourceCard) return;

  const title = sourceCard.querySelector(".card-header h2")?.textContent || "";
  titleEl.textContent = title;

  bodyEl.innerHTML = "";
  const clone = sourceCard.cloneNode(true);
  clone.setAttribute("data-key", key);
  bodyEl.appendChild(clone);

  // re-bind export button for dashboard rank card
  if (page === "dashboard" && key === "rank") {
    const exportBtn = bodyEl.querySelector("#exportReportBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        if (adminState.lastReport) {
          const blob = new Blob([JSON.stringify(adminState.lastReport, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "analytics-report.json";
          a.click();
          URL.revokeObjectURL(url);
        }
      });
    }
  }

  if (gridEl) gridEl.classList.remove("active");
  detailEl.classList.add("active");
  if (sectionEl) sectionEl.classList.add("detail-open");

  // Make detail panel fill viewport height minus header
  requestAnimationFrame(() => {
    detailEl.style.minHeight = "";
    detailEl.style.maxHeight = "";
  });

  // Dynamically resize upload zone to fill remaining space
  setTimeout(() => resizeUploadZone(), 100);
  setTimeout(() => resizeUploadZone(), 500);
}

function resizeUploadZone() {
  // upload zone now uses CSS flex to fill available space
  // no JS height calculation needed
}

function closeTileDetail(page) {
  const cfg = tilePageConfig[page];
  if (!cfg) return;

  const gridEl = viewTileGridMap[page];
  const detailEl = document.getElementById(cfg.detailId);
  const sectionEl = document.getElementById(cfg.sectionId);
  if (!detailEl) return;

  detailEl.classList.remove("active");
  if (gridEl) gridEl.classList.add("active");
  if (sectionEl) sectionEl.classList.remove("detail-open");
}

async function loadSettings() {
  const data = await adminFetch("/api/v1/admin/settings");
  adminState.settings = data;
  populateConfig(data);
}

function populateConfig(data) {
  assistantNameEl.value = data.assistantName || "";
  welcomeMessageEl.value = data.welcomeMessage || "";
  systemPromptEl.value = data.systemPrompt || "";
  llmProviderEl.value = data.llmConfig?.provider || "";
  llmBaseUrlEl.value = data.llmConfig?.baseUrl || "";
  llmModelEl.value = data.llmConfig?.model || "";
  llmApiKeyEl.value = "";
  llmTimeoutMsEl.value = data.llmConfig?.timeoutMs || 15000;
  llmEnabledEl.value = String(Boolean(data.llmConfig?.enabled));
  llmApiStatusEl.textContent = data.llmConfig?.hasApiKey
    ? `已配置 API Key：${data.llmConfig.apiKeyHint || "已隐藏"}`
    : "当前未配置 API Key";
  configQuickQuestionsEl.value = Array.isArray(data.quickQuestions) ? data.quickQuestions.join("\n") : "";
  renderQuickQuestionPreview();

  const cfg = data.llmConfig || {};
  const matched = LLM_PRESETS.find(p =>
    p.value !== "__custom__" &&
    p.provider === cfg.provider &&
    p.baseUrl === cfg.baseUrl &&
    p.model === cfg.model
  );
  llmPresetSelectEl.value = matched ? matched.value : "__custom__";

  if (matched) {
    llmActiveModelEl.textContent = `当前模型：${matched.label}`;
  } else if (cfg.provider && cfg.model) {
    llmActiveModelEl.textContent = `当前模型：${cfg.provider} / ${cfg.model}`;
  } else {
    llmActiveModelEl.textContent = "未配置 LLM 模型";
  }
}

async function loadAdminUsers() {
  const items = await adminFetch("/api/v1/admin/users");
  adminUserListEl.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(item.username)}</strong></td>
      <td>${escapeHtml(item.displayName || "")}</td>
      <td><span class="chip">${escapeHtml(item.role || "")}</span></td>
      <td><span class="chip">${escapeHtml(item.status || "active")}</span></td>
      <td>
        <div class="table-actions">
          <button class="action-link" data-action="edit" type="button">编辑</button>
          <button class="action-link danger" data-action="toggle" type="button">${item.status === "disabled" ? "启用" : "停用"}</button>
        </div>
      </td>
    `;

    row.querySelector('[data-action="edit"]').addEventListener("click", () => {
      adminState.editingAdminUserId = item.id;
      adminUserIdEl.value = item.id;
      adminUsernameEl.value = item.username || "";
      adminDisplayNameEl.value = item.displayName || "";
      adminRoleEl.value = item.role || "editor";
      adminUsernameEl.disabled = true;
      adminAccountPasswordEl.value = "";
      adminUserSubmitBtnEl.textContent = "更新管理员";
      setStatus(adminUserStatusEl, `正在编辑：${item.username}`);
      switchView("config");
    });

    row.querySelector('[data-action="toggle"]').addEventListener("click", async () => {
      try {
        await adminFetch(`/api/v1/admin/users/${item.id}`, {
          method: "PUT",
          body: {
            displayName: item.displayName,
            role: item.role,
            status: item.status === "disabled" ? "active" : "disabled"
          }
        });
        setStatus(adminUserStatusEl, "管理员账户状态已更新。", "success");
        await loadAdminUsers();
      } catch (error) {
        setStatus(adminUserStatusEl, error.message, "error");
      }
    });

    adminUserListEl.appendChild(row);
  });
}

async function loadVisitorUsers() {
  const items = await adminFetch("/api/v1/admin/visitor-users");
  visitorUserListEl.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(item.account)}</strong></td>
      <td>${escapeHtml(item.name || "")}</td>
      <td>${escapeHtml(item.phone || "-")}</td>
      <td><span class="chip">${escapeHtml(item.status || "active")}</span></td>
      <td>${escapeHtml(item.lastLoginAt ? String(item.lastLoginAt).slice(0, 16).replace("T", " ") : "-")}</td>
      <td>
        <div class="table-actions">
          <button class="action-link danger" data-action="toggle" type="button">${item.status === "disabled" ? "启用" : "停用"}</button>
        </div>
      </td>
    `;

    row.querySelector('[data-action="toggle"]').addEventListener("click", async () => {
      try {
        await adminFetch(`/api/v1/admin/visitor-users/${item.id}`, {
          method: "PUT",
          body: {
            name: item.name,
            phone: item.phone,
            status: item.status === "disabled" ? "active" : "disabled"
          }
        });
        setStatus(visitorUserStatusEl, "游客账户状态已更新。", "success");
        await loadVisitorUsers();
      } catch (error) {
        setStatus(visitorUserStatusEl, error.message, "error");
      }
    });

    visitorUserListEl.appendChild(row);
  });
}

function resetAdminUserForm() {
  adminState.editingAdminUserId = null;
  adminUserFormEl.reset();
  adminUserIdEl.value = "";
  adminUsernameEl.disabled = false;
  adminRoleEl.value = "super-admin";
  adminUserSubmitBtnEl.textContent = "新增管理员";
}

function renderQuickQuestionPreview() {
  const questions = parseQuickQuestionText(configQuickQuestionsEl.value);
  quickQuestionPreviewEl.innerHTML = "";
  if (!questions.length) {
    quickQuestionPreviewEl.innerHTML = '<span class="hint-line">暂无快捷问法，将沿用默认推荐。</span>';
    return;
  }

  questions.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = item;
    quickQuestionPreviewEl.appendChild(chip);
  });
}

let _allKnowledgeItems = [];

async function loadKnowledge() {
  const data = await adminFetch("/api/v1/knowledge/items?page=1&size=200");
  _allKnowledgeItems = data.items || [];
  adminState.lastKnowledgeCount = data.total || _allKnowledgeItems.length;
  renderKnowledgeList(_allKnowledgeItems);
}

function renderKnowledgeList(items) {
  knowledgeListEl.innerHTML = "";
  const searchText = (document.getElementById("kbSearchInput")?.value || "").toLowerCase();
  const categoryFilter = document.getElementById("kbCategoryFilter")?.value || "";

  let filtered = items;
  if (searchText) {
    filtered = filtered.filter(item =>
      (item.title || "").toLowerCase().includes(searchText) ||
      (item.content || "").toLowerCase().includes(searchText)
    );
  }
  if (categoryFilter) {
    filtered = filtered.filter(item => item.category === categoryFilter);
  }

  if (!filtered.length) {
    knowledgeListEl.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">暂无匹配的知识条目</td></tr>';
    return;
  }

  filtered.slice(0, 100).forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(item.title)}</strong></td>
      <td><span class="chip">${escapeHtml(item.category)}</span></td>
      <td>${escapeHtml(String(item.content || "").slice(0, 78))}</td>
      <td>
        <div class="table-actions">
          <button class="action-link" data-action="edit" type="button">编辑</button>
          <button class="action-link danger" data-action="delete" type="button">删除</button>
        </div>
      </td>
    `;

    row.querySelector('[data-action="edit"]').addEventListener("click", () => {
      adminState.editingId = item.id;
      knowledgeTitleEl.value = item.title;
      knowledgeCategoryEl.value = item.category;
      knowledgeContentEl.value = item.content;
      knowledgeSubmitBtnEl.textContent = "更新条目";
      switchView("knowledge");
      setStatus(knowledgeStatusEl, `正在编辑：${item.title}`);
    });

    row.querySelector('[data-action="delete"]').addEventListener("click", async () => {
      try {
        await adminFetch(`/api/v1/knowledge/item/${item.id}`, { method: "DELETE" });
        if (adminState.editingId === item.id) {
          resetKnowledgeForm();
        }
        setStatus(knowledgeStatusEl, "条目已删除。", "success");
        await Promise.all([loadKnowledge(), loadDashboard()]);
      } catch (error) {
        setStatus(knowledgeStatusEl, error.message, "error");
      }
    });

    knowledgeListEl.appendChild(row);
  });
}

async function loadDocuments() {
  const items = await adminFetch("/api/v1/knowledge/documents");
  documentTableBodyEl.innerHTML = "";

  if (!items.length) {
    documentTableBodyEl.innerHTML = `
      <tr>
        <td colspan="4" class="hint-line">暂无上传文档。</td>
      </tr>
    `;
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(item.filename)}</strong></td>
      <td>${escapeHtml(item.category)}</td>
      <td><span class="chip">${escapeHtml(item.status)}</span></td>
      <td>${escapeHtml(item.parseNote || "已完成上传")}</td>
    `;
    documentTableBodyEl.appendChild(row);
  });
}

async function loadAvatars() {
  const items = await adminFetch("/api/v1/avatar/presets");

  // 清理旧的 3D 预览实例
  _activeAvatarPreviews.forEach((p) => AvatarPreviewSystem.unregister(p));
  _activeAvatarPreviews = [];
  avatarListEl.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = `avatar-card ${item.isActive ? "active" : ""}`;
    card.dataset.accent = item.accentColor || "#00dc82";
    card.innerHTML = `
      <div class="avatar-preview-wrap" style="--accent:${escapeHtml(item.accentColor || "#00dc82")}">
        <canvas class="avatar-preview"></canvas>
        <div class="avatar-char-badge">${getCharacterIcon(item.characterId || "elegant", escapeHtml(item.accentColor || "#00dc82"))}</div>
      </div>
      <div class="avatar-meta">
        <strong>${escapeHtml(item.name)}</strong>
        <span>语气 · ${escapeHtml(item.tone)}</span>
        <span>音色 · ${escapeHtml(item.voiceStyle)}</span>
        <span>服装 · ${escapeHtml(item.outfit)}</span>
      </div>
      <div class="form-actions">
        <span class="chip ${item.isActive ? "chip-active" : ""}">${item.isActive ? "● 当前启用" : "可切换"}</span>
        <button class="${item.isActive ? "btn-ghost btn-sm" : "btn-secondary btn-sm"}" type="button">
          ${item.isActive ? "已生效" : "设为启用"}
        </button>
      </div>
    `;

    // 初始化 3D 预览
    const canvas = card.querySelector(".avatar-preview");
    if (canvas && typeof THREE !== "undefined") {
      try {
        const preview = new AvatarPreview(canvas, item.accentColor);
        _activeAvatarPreviews.push(preview);
      } catch (e) {
        console.warn("[AvatarPreview] 初始化失败:", e);
      }
    }

    card.querySelector("button").addEventListener("click", async () => {
      if (item.isActive) return;
      try {
        setStatus(configStatusEl, `正在切换数字人：${item.name}...`);
        await adminFetch("/api/v1/avatar/active", {
          method: "PUT",
          body: { id: item.id }
        });
        await loadAvatars();
        setStatus(configStatusEl, `${item.name} 已设为当前启用形象。`, "success");
      } catch (error) {
        setStatus(configStatusEl, error.message, "error");
      }
    });

    avatarListEl.appendChild(card);
  });
  renderSidebarAvatars();
}

/* ── Character avatar icon helpers ── */
function getCharacterIcon(charId, accent) {
  const c = accent || "#00dc82";
  switch(charId) {
    case "elegant":
      return `<svg viewBox="0 0 40 40" width="20" height="20" style="flex-shrink:0;border-radius:50%"><circle cx="20" cy="20" r="20" fill="${c}" opacity="0.15"/><circle cx="20" cy="18" r="10" fill="${c}" opacity="0.5"/><path d="M14 15 Q17 19 20 15" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M20 15 Q23 19 26 15" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M16 23 Q20 27 24 23" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="14" cy="21" r="2.5" fill="${c}" opacity="0.3"/><circle cx="26" cy="21" r="2.5" fill="${c}" opacity="0.3"/></svg>`;
    case "scholar":
      return `<svg viewBox="0 0 40 40" width="20" height="20" style="flex-shrink:0;border-radius:50%"><circle cx="20" cy="20" r="20" fill="${c}" opacity="0.15"/><circle cx="20" cy="18" r="10" fill="${c}" opacity="0.5"/><rect x="10" y="13" rx="3" width="8" height="6" fill="none" stroke="${c}" stroke-width="1.2"/><rect x="22" y="13" rx="3" width="8" height="6" fill="none" stroke="${c}" stroke-width="1.2"/><circle cx="14" cy="16" r="0.8" fill="${c}"/><circle cx="26" cy="16" r="0.8" fill="${c}"/><line x1="18" y1="16" x2="22" y2="16" stroke="${c}" stroke-width="0.8"/><path d="M14 24 Q20 27 26 24" stroke="${c}" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>`;
    case "energetic":
      return `<svg viewBox="0 0 40 40" width="20" height="20" style="flex-shrink:0;border-radius:50%"><circle cx="20" cy="20" r="20" fill="${c}" opacity="0.15"/><circle cx="20" cy="18" r="10" fill="${c}" opacity="0.5"/><circle cx="14" cy="16" r="2" fill="${c}"/><circle cx="26" cy="16" r="2" fill="${c}"/><path d="M13 22 Q20 28 27 22" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`;
    default:
      return `<svg viewBox="0 0 40 40" width="20" height="20" style="flex-shrink:0;border-radius:50%"><circle cx="20" cy="20" r="20" fill="${c}" opacity="0.15"/><circle cx="20" cy="18" r="10" fill="${c}" opacity="0.5"/><circle cx="20" cy="21" r="2" fill="${c}" opacity="0.4"/></svg>`;
  }
}

async function renderSidebarAvatars() {
  if (!sideAvatarListEl) return;
  let items;
  try {
    items = await adminFetch("/api/v1/avatar/presets");
  } catch { return; }
  sideAvatarListEl.innerHTML = "";
  items.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = `side-avatar-item ${item.isActive ? "active" : ""}`;
    btn.type = "button";
    const accent = escapeHtml(item.accentColor || "#00dc82");
    const icon = getCharacterIcon(item.characterId || "elegant", accent);
    btn.innerHTML = `
      ${icon}
      <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(item.name)}</span>
      ${item.isActive ? '<span style="font-size:10px;color:var(--primary)">●</span>' : ""}
    `;
    btn.addEventListener("click", async () => {
      if (item.isActive) return;
      try {
        await adminFetch("/api/v1/avatar/active", {
          method: "PUT",
          body: { id: item.id }
        });
        await loadAvatars();
        setStatus(configStatusEl, `${item.name} 已设为当前启用形象。`, "success");
      } catch (error) {
        setStatus(configStatusEl, error.message, "error");
      }
    });
    sideAvatarListEl.appendChild(btn);
  });
}

async function loadFaqItems() {
  if (!faqListEl) return;
  const items = await adminFetch("/api/v1/faq/items");
  faqListEl.innerHTML = "";

  if (!items.length) {
    faqListEl.innerHTML = '<tr><td colspan="2" class="hint-line">暂无 FAQ 条目。</td></tr>';
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(item.question)}</td>
      <td>
        <div class="table-actions">
          <button class="action-link" data-action="edit-faq" data-id="${item.id}" type="button">编辑</button>
          <button class="action-link danger" data-action="delete-faq" data-id="${item.id}" type="button">删除</button>
        </div>
      </td>
    `;

    row.querySelector('[data-action="edit-faq"]').addEventListener("click", () => {
      faqFormIdEl.value = item.id;
      faqQuestionEl.value = item.question || "";
      faqAnswerEl.value = item.answer || "";
      faqSubmitBtnEl.textContent = "更新";
      setStatus(faqStatusEl, `正在编辑：${item.question}`);
    });

    row.querySelector('[data-action="delete-faq"]').addEventListener("click", async () => {
      try {
        await adminFetch(`/api/v1/faq/item/${item.id}`, { method: "DELETE" });
        if (faqFormIdEl.value === item.id) {
          faqFormEl.reset();
          faqFormIdEl.value = "";
          faqSubmitBtnEl.textContent = "新增";
        }
        setStatus(faqStatusEl, "已删除。", "success");
        await loadFaqItems();
      } catch (error) {
        setStatus(faqStatusEl, error.message, "error");
      }
    });

    faqListEl.appendChild(row);
  });
}

async function loadRoutes() {
  if (!routeListEl) return;
  const items = await adminFetch("/api/v1/routes");
  routeListEl.innerHTML = "";

  if (!items.length) {
    routeListEl.innerHTML = '<tr><td colspan="4" class="hint-line">暂无路线。</td></tr>';
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${escapeHtml(item.title)}</strong></td>
      <td>${escapeHtml(String(item.durationMinutes))} 分钟</td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml((item.stops || []).join("、"))}</td>
      <td>
        <div class="table-actions">
          <button class="action-link" data-action="edit-route" data-id="${item.id}" type="button">编辑</button>
          <button class="action-link danger" data-action="delete-route" data-id="${item.id}" type="button">删除</button>
        </div>
      </td>
    `;

    row.querySelector('[data-action="edit-route"]').addEventListener("click", () => {
      routeFormIdEl.value = item.id;
      routeTitleEl.value = item.title || "";
      routeStopsEl.value = (item.stops || []).join("、");
      routeDurationEl.value = item.durationMinutes || 180;
      routeInterestsEl.value = (item.interests || []).join("、");
      routeDescEl.value = item.description || "";
      routeHighlightEl.value = item.highlight || "";
      routeSubmitBtnEl.textContent = "更新";
      setStatus(routeStatusEl, `正在编辑：${item.title}`);
    });

    row.querySelector('[data-action="delete-route"]').addEventListener("click", async () => {
      try {
        await adminFetch(`/api/v1/route/${item.id}`, { method: "DELETE" });
        if (routeFormIdEl.value === item.id) {
          routeFormEl.reset();
          routeFormIdEl.value = "";
          routeSubmitBtnEl.textContent = "新增";
        }
        setStatus(routeStatusEl, "已删除。", "success");
        await loadRoutes();
      } catch (error) {
        setStatus(routeStatusEl, error.message, "error");
      }
    });

    routeListEl.appendChild(row);
  });
}

async function loadDashboard() {
  const data = await adminFetch(`/api/v1/analytics/dashboard?period=${adminState.dashboardPeriod}`);
  adminState.lastDashboard = data;

  // 旧版 KPI 卡片区（新布局已移除，兼容处理）
  if (dashboardCardsEl) {
    dashboardCardsEl.innerHTML = "";
  }

  // 新版顶部 KPI 概览
  const setKpi = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val ?? 0);
  };
  const findKpi = (label) => (data.kpi_cards || []).find((k) => (k.label || "").includes(label));
  setKpi("kpiVisitors", data.total_visitors);
  setKpi("kpiMessages", data.active_sessions);
  const ratingKpi = findKpi("满意") || findKpi("评分");
  setKpi("kpiRating", ratingKpi ? ratingKpi.value : "—");
  const kbKpi = findKpi("知识");
  setKpi("kpiKnowledge", kbKpi ? kbKpi.value : (adminState.lastKnowledgeCount || 0));

  topQuestionsEl.innerHTML = "";
  if (!data.top_questions.length) {
    topQuestionsEl.innerHTML = '<div class="hint-line">暂无问答数据。</div>';
  } else {
    data.top_questions.forEach((item) => {
      const div = document.createElement("div");
      div.className = "rank-item";
      div.innerHTML = `
        <strong>${escapeHtml(item.question)}</strong>
        <div class="hint-line">提问次数：${escapeHtml(String(item.count))}</div>
      `;
      topQuestionsEl.appendChild(div);
    });
  }

  trendChartEl.innerHTML = "";
  if (!data.satisfaction_trend.length) {
    trendChartEl.innerHTML = '<div class="hint-line">暂无满意度趋势数据。</div>';
  } else {
    data.satisfaction_trend.forEach((item) => {
      const total = item.positive + item.neutral + item.negative;
      const positiveRate = total ? Math.round((item.positive / total) * 100) : 0;
      const div = document.createElement("div");
      div.className = "rank-item";
      div.innerHTML = `
        <strong>${escapeHtml(item.date)}</strong>
        <div class="hint-line">正向 ${item.positive} / 中性 ${item.neutral} / 负向 ${item.negative}</div>
        <div class="hint-line">正向占比 ${positiveRate}%</div>
      `;
      trendChartEl.appendChild(div);
    });
  }

  systemBadgeTextEl.textContent = `RAG 引擎在线 / ${adminState.dashboardPeriod} 维度统计`;
}

async function loadReport() {
  const data = await adminFetch("/api/v1/analytics/sentiment-report");
  adminState.lastReport = data;
  renderTopicProgress(data.top_topics);

  topicListEl.innerHTML = "";
  if (!data.top_topics.length) {
    topicListEl.innerHTML = '<div class="hint-line">暂无主题排行。</div>';
  } else {
    data.top_topics.forEach((item) => {
      const div = document.createElement("div");
      div.className = "rank-item";
      div.innerHTML = `
        <strong>${escapeHtml(item.topic)}</strong>
        <div class="hint-line">问题量：${escapeHtml(String(item.count))}</div>
      `;
      topicListEl.appendChild(div);
    });
  }

  suggestionListEl.innerHTML = "";
  data.suggestions.forEach((item) => {
    const div = document.createElement("div");
    div.className = "suggestion-item";
    div.textContent = item;
    suggestionListEl.appendChild(div);
  });
}

function renderTopicProgress(items) {
  topicProgressEl.innerHTML = "";
  if (!items.length) {
    topicProgressEl.innerHTML = '<div class="hint-line">暂无热点主题数据。</div>';
    return;
  }

  const total = items.reduce((sum, item) => sum + item.count, 0) || 1;
  items.slice(0, 5).forEach((item, index) => {
    const percent = Math.max(8, Math.round((item.count / total) * 100));
    const div = document.createElement("div");
    div.className = "progress-row";
    div.innerHTML = `
      <div class="progress-info">
        <span>${escapeHtml(item.topic)}</span>
        <span>${percent}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${percent}%;${index === 1 ? "background: var(--secondary);" : index === 2 ? "background: var(--warning);" : ""}"></div>
      </div>
    `;
    topicProgressEl.appendChild(div);
  });
}

function resetKnowledgeForm() {
  adminState.editingId = null;
  knowledgeFormEl.reset();
  knowledgeSubmitBtnEl.textContent = "新增条目";
}

function toggleParsing(visible) {
  parsingPanelEl.classList.toggle("active", visible);
  if (!visible) {
    parseFillEl.style.width = "0%";
    parseLogEl.textContent = "等待上传...";
  }
}

function animateParsing(progress, text) {
  parseFillEl.style.width = `${progress}%`;
  parseLogEl.textContent = text;
}

function startLiveLogs() {
  const dashboard = adminState.lastDashboard;
  const report = adminState.lastReport;
  if (!dashboard || !report) {
    return;
  }

  const messages = [
    `当前活跃会话 ${dashboard.active_sessions} 个，累计游客 ${dashboard.total_visitors} 人次。`,
    `知识库已加载 ${extractMetricValue("知识条目")} 条记录。`,
    `文档资产 ${extractMetricValue("文档上传")} 份，支持增量注入。`,
    report.top_topics[0]
      ? `热点主题聚焦 ${report.top_topics[0].topic}，问题量 ${report.top_topics[0].count}。`
      : "等待新的交互主题进入统计。",
    `满意度趋势已按 ${adminState.dashboardPeriod} 维度刷新。`
  ];

  clearInterval(adminState.liveLogTimer);
  logStreamEl.innerHTML = "";
  let index = 0;

  const pushLog = () => {
    const line = document.createElement("div");
    line.className = "log-line";
    line.innerHTML = `
      <span class="log-time">${new Date().toLocaleTimeString("zh-CN", { hour12: false })}</span>
      <span class="log-type">SYSTEM</span>
      <span class="log-accent">${escapeHtml(messages[index % messages.length])}</span>
    `;
    logStreamEl.prepend(line);
    while (logStreamEl.children.length > 12) {
      logStreamEl.removeChild(logStreamEl.lastChild);
    }
    index += 1;
  };

  pushLog();
  adminState.liveLogTimer = window.setInterval(pushLog, 5000);
}

function extractMetricValue(label) {
  const match = (adminState.lastDashboard?.kpi_cards || []).find((item) => item.label === label);
  return match ? match.value : "--";
}

async function adminFetch(url, options = {}) {
  const response = await fetch(url, {
    method: options.method || "GET",
    headers: {
      Authorization: `Bearer ${adminState.token}`,
      ...(options.body ? { "Content-Type": "application/json" } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) {
    if (response.status === 401) {
      clearAdminSession();
      adminState.token = "";
      adminWorkspaceEl.classList.add("hidden");
      loginPanelEl.classList.remove("hidden");
    }
    throw new Error(payload.message || "请求失败");
  }
  return payload.data;
}

function persistAdminSession() {
  sessionStorage.setItem(STORAGE_KEYS.adminToken, adminState.token);
  sessionStorage.setItem(STORAGE_KEYS.adminUser, JSON.stringify(adminState.user));
}

function clearAdminSession() {
  sessionStorage.removeItem(STORAGE_KEYS.adminToken);
  sessionStorage.removeItem(STORAGE_KEYS.adminUser);
}

function safeParse(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json"
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "请求失败");
  }
  return payload.data;
}

function parseQuickQuestionText(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean).slice(0, 8);
  }

  return String(value || "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function setStatus(element, message, type = "") {
  element.textContent = message || "";
  element.className = `status-line ${type}`.trim();
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Re-calculate upload zone on window resize
window.addEventListener("resize", () => {
  const uploadZone = document.getElementById("uploadZone");
  if (uploadZone && uploadZone.offsetParent !== null) {
    resizeUploadZone();
  }
});

// ── Announcements Management ──
const announcementFormEl = document.getElementById("announcementForm");
const announcementListEl = document.getElementById("announcementList");
const annStatusEl = document.getElementById("annStatus");
const annTitleEl = document.getElementById("annTitle");
const annContentEl = document.getElementById("annContent");
const annPriorityEl = document.getElementById("annPriority");

if (announcementFormEl) {
  announcementFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = annTitleEl.value.trim();
    const content = annContentEl.value.trim();
    if (!title || !content) {
      setStatus(annStatusEl, "请填写标题和内容", "error");
      return;
    }
    try {
      await adminFetch("/api/v1/admin/announcement", {
        method: "POST",
        body: { title, content, priority: annPriorityEl.value, active: true }
      });
      annTitleEl.value = "";
      annContentEl.value = "";
      annPriorityEl.value = "normal";
      setStatus(annStatusEl, "公告发布成功", "success");
      loadAnnouncements();
    } catch (err) {
      setStatus(annStatusEl, err.message, "error");
    }
  });
}

async function loadAnnouncements() {
  if (!announcementListEl) return;
  try {
    const announcements = await adminFetch("/api/v1/admin/announcements");
    announcementListEl.innerHTML = announcements.length ? announcements.map(ann => `
      <tr>
        <td>${escapeHtml(ann.title)}</td>
        <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(ann.content)}</td>
        <td><span class="tag ${ann.active ? 'tag-active' : 'tag-muted'}">${ann.active ? '已发布' : '已停用'}</span>
            <span class="tag ${ann.priority === 'high' ? 'tag-urgent' : 'tag-normal'}" style="margin-left:4px;">${ann.priority === 'high' ? '紧急' : '普通'}</span></td>
        <td>
          <button class="btn-sm" onclick="toggleAnnouncement('${ann.id}', ${!ann.active})">${ann.active ? '停用' : '启用'}</button>
          <button class="btn-sm btn-danger" onclick="deleteAnnouncement('${ann.id}')">删除</button>
        </td>
      </tr>
    `).join("") : '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">暂无公告</td></tr>';
  } catch (err) {
    announcementListEl.innerHTML = `<tr><td colspan="4" style="color:var(--danger);">加载失败: ${escapeHtml(err.message)}</td></tr>`;
  }
}

async function toggleAnnouncement(id, active) {
  try {
    await adminFetch(`/api/v1/admin/announcement/${id}`, {
      method: "PUT",
      body: { active }
    });
    loadAnnouncements();
  } catch (err) {
    alert(err.message);
  }
}

async function deleteAnnouncement(id) {
  if (!confirm("确定删除该公告？")) return;
  try {
    await adminFetch(`/api/v1/admin/announcement/${id}`, { method: "DELETE" });
    loadAnnouncements();
  } catch (err) {
    alert(err.message);
  }
}

// Load announcements when config view is opened
const origOpenTileDetail = openTileDetail;
// Hook into tile open to load announcements
const configTileGrid = document.getElementById("configTileGrid");
if (configTileGrid) {
  configTileGrid.addEventListener("click", () => {
    setTimeout(() => loadAnnouncements(), 200);
  });
}

// ── CSV Export ──
async function exportCSV(type) {
  try {
    const token = adminState.token;
    const response = await fetch(`/api/v1/admin/export/${type}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error("导出失败");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (err) {
    alert("导出失败：" + err.message);
  }
}

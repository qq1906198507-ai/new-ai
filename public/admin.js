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

  // ── Dashboard tile → detail panel ──
  document.querySelectorAll("#dashTileGrid .dash-tile").forEach((tile) => {
    tile.addEventListener("click", () => openTileDetail("dashboard", tile.dataset.key));
  });

  dashDetailBackEl.addEventListener("click", () => closeTileDetail("dashboard"));

  // ── Knowledge tile → detail panel ──
  document.querySelectorAll("#knowledgeTileGrid .dash-tile").forEach((tile) => {
    tile.addEventListener("click", () => openTileDetail("knowledge", tile.dataset.key));
  });

  document.querySelectorAll("[data-back='knowledge']").forEach((btn) => {
    btn.addEventListener("click", () => closeTileDetail("knowledge"));
  });

  // ── Config tile → detail panel ──
  document.querySelectorAll("#configTileGrid .dash-tile").forEach((tile) => {
    tile.addEventListener("click", () => openTileDetail("config", tile.dataset.key));
  });

  document.querySelectorAll("[data-back='config']").forEach((btn) => {
    btn.addEventListener("click", () => closeTileDetail("config"));
  });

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
    loadVisitorUsers()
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

  // toggle tile grids
  Object.values(viewTileGridMap).forEach((grid) => {
    if (grid) grid.classList.remove("active");
  });
  if (viewTileGridMap[view]) {
    viewTileGridMap[view].classList.add("active");
  }

  // close detail panels without re-activating tile grids
  Object.keys(tilePageConfig).forEach((page) => {
    const cfg = tilePageConfig[page];
    if (!cfg) return;
    const detailEl = document.getElementById(cfg.detailId);
    const sectionEl = document.getElementById(cfg.sectionId);
    if (detailEl) detailEl.classList.remove("active");
    if (sectionEl) sectionEl.classList.remove("detail-open");
  });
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
  clone.removeAttribute("data-key");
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

async function loadKnowledge() {
  const data = await adminFetch("/api/v1/knowledge/items?page=1&size=100");
  knowledgeListEl.innerHTML = "";

  data.items.forEach((item) => {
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
  avatarListEl.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = `avatar-card ${item.isActive ? "active" : ""}`;
    card.innerHTML = `
      <h3>${escapeHtml(item.name)}</h3>
      <div class="avatar-meta">
        <span>语气：${escapeHtml(item.tone)}</span>
        <span>音色：${escapeHtml(item.voiceStyle)}</span>
        <span>服装：${escapeHtml(item.outfit)}</span>
      </div>
      <div class="form-actions">
        <span class="chip">${item.isActive ? "当前启用" : "可切换"}</span>
        <button class="${item.isActive ? "btn-ghost" : "btn-secondary"}" type="button">
          ${item.isActive ? "已生效" : "设为启用"}
        </button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", async () => {
      if (item.isActive) {
        return;
      }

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
}

async function loadDashboard() {
  const data = await adminFetch(`/api/v1/analytics/dashboard?period=${adminState.dashboardPeriod}`);
  adminState.lastDashboard = data;
  dashboardCardsEl.innerHTML = "";

  const cards = [
    { label: "累计交互人次", value: data.total_visitors, note: "访客创建总数" },
    { label: "当前活跃会话", value: data.active_sessions, note: "未结束的会话数" },
    ...data.kpi_cards
  ].slice(0, 4);

  cards.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "glass-card kpi-card";
    article.innerHTML = `
      <div class="kpi-label">${escapeHtml(item.label)}</div>
      <div class="kpi-value" style="${index === 1 ? "color: var(--secondary)" : index === 2 ? "color: var(--primary)" : ""}">
        ${escapeHtml(String(item.value))}
      </div>
      <div class="sub-copy">${escapeHtml(item.note)}</div>
    `;
    dashboardCardsEl.appendChild(article);
  });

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

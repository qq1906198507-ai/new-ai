const STORAGE_KEYS = {
  visitorToken: "scenic_visitor_token",
  visitorProfile: "scenic_visitor_profile",
  authMode: "scenic_auth_mode",
  adminToken: "scenic_admin_token",
  adminUser: "scenic_admin_user"
};

const state = {
  sessionId: "",
  scenicArea: null,
  activeAvatar: null,
  visitorToken: "",
  visitorProfile: null,
  authMode: "visitor-login",
  interests: ["历史文化"],
  plannedDuration: 180,
  recognition: null,
  speaking: false,
  started: false,
  uiBound: false
};

const appEl = document.getElementById("visitorApp");
const entryOverlayEl = document.getElementById("entryOverlay");
const visitorEntryFormEl = document.getElementById("visitorEntryForm");
const adminEntryFormEl = document.getElementById("adminEntryForm");
const entryPanelTitleEl = document.getElementById("entryPanelTitle");
const entryPanelCopyEl = document.getElementById("entryPanelCopy");
const switchToRegisterBtnEl = document.getElementById("switchToRegisterBtn");
const switchToAdminBtnEl = document.getElementById("switchToAdminBtn");
const switchToLoginBtnEl = document.getElementById("switchToLoginBtn");
const visitorAccountInputEl = document.getElementById("visitorAccountInput");
const visitorPasswordInputEl = document.getElementById("visitorPasswordInput");
const visitorNameFieldEl = document.getElementById("visitorNameField");
const visitorNameInputEl = document.getElementById("visitorNameInput");
const visitorConfirmPasswordFieldEl = document.getElementById("visitorConfirmPasswordField");
const visitorConfirmPasswordInputEl = document.getElementById("visitorConfirmPasswordInput");
const visitorPhoneFieldEl = document.getElementById("visitorPhoneField");
const visitorPhoneInputEl = document.getElementById("visitorPhoneInput");
const visitorLoginMetaEl = document.getElementById("visitorLoginMeta");
const visitorEntryHintEl = document.getElementById("visitorEntryHint");
const visitorEntrySubmitBtnEl = document.getElementById("visitorEntrySubmitBtn");
const visitorEntryStatusEl = document.getElementById("visitorEntryStatus");
const adminEntryStatusEl = document.getElementById("adminEntryStatus");
const switchEntryBtnEl = document.getElementById("switchEntryBtn");

const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");
const avatarBox = document.getElementById("avatarBox");
const orbCore = document.getElementById("orbCore");
const statusText = document.getElementById("statusText");
const btnVoice = document.getElementById("btnVoice");
const btnStop = document.getElementById("btnStop");
const sendBtn = document.getElementById("sendBtn");
const scenicNameEl = document.getElementById("scenicName");
const scenicDescEl = document.getElementById("scenicDesc");
const engineStatusEl = document.getElementById("engineStatus");
const quickChipsEl = document.getElementById("quickChips");
const interestChipsEl = document.getElementById("interestChips");
const durationChipsEl = document.getElementById("durationChips");
const sessionTextEl = document.getElementById("sessionText");
const avatarInfoTextEl = document.getElementById("avatarInfoText");
const avatarSectionEl = document.getElementById("avatarSection");
const routeMapPanelEl = document.getElementById("routeMapPanel");
const routeMapContainerEl = document.getElementById("routeMapContainer");
const mapCloseBtnEl = document.getElementById("mapCloseBtn");
const navExitBtnEl = document.getElementById("navExitBtn");
const navRouteNameEl = document.getElementById("navRouteName");
const navRouteTagEl = document.getElementById("navRouteTag");
const navNextCardEl = document.getElementById("navNextCard");
const navArrowIconEl = document.getElementById("navArrowIcon");
const navNextActionEl = document.getElementById("navNextAction");
const navNextDestEl = document.getElementById("navNextDest");
const navNextDistEl = document.getElementById("navNextDist");
const navStepsPanelEl = document.getElementById("navStepsPanel");
const navTotalStopsEl = document.getElementById("navTotalStops");
const navTotalDistEl = document.getElementById("navTotalDist");
const navTotalTimeEl = document.getElementById("navTotalTime");

// AR spot view DOM refs
const arSpotViewEl = document.getElementById("arSpotView");
const arBackBtnEl = document.getElementById("arBackBtn");
const arSpotCategoryEl = document.getElementById("arSpotCategory");
const arSpotEraEl = document.getElementById("arSpotEra");
const arSpotVisitTimeEl = document.getElementById("arSpotVisitTime");
const arSpotSeasonEl = document.getElementById("arSpotSeason");
const arSpotDescEl = document.getElementById("arSpotDesc");
const arSpotHighlightsEl = document.getElementById("arSpotHighlights");
const arDetailSeasonEl = document.getElementById("arDetailSeason");
const arDetailTimeEl = document.getElementById("arDetailTime");
const arDetailCategoryEl = document.getElementById("arDetailCategory");
const arDetailEraEl = document.getElementById("arDetailEra");
// Street-level nav DOM refs
const arDirTextEl = document.getElementById("arDirText");
const arDirSubEl = document.getElementById("arDirSub");
const arDirArrowIconEl = document.getElementById("arDirArrowIcon");
const arDirBannerEl = document.getElementById("arDirBanner");
const arVanishLabelEl = document.getElementById("arVanishLabel");
const arMiniPinEl = document.getElementById("arMiniPin");
const arMiniDestEl = document.getElementById("arMiniDest");
const arMiniDirTextEl = document.getElementById("arMiniDirText");
const arMiniBadgeEl = document.getElementById("arMiniBadge");
const arMiniStreetEl = document.getElementById("arMiniStreet");
const arMiniDistEl = document.getElementById("arMiniDist");
const arMiniTimeEl = document.getElementById("arMiniTime");

// ── West Lake scenic spot coordinates (approximate) ──
const SPOT_COORDS = {
  "断桥残雪":   { lat: 30.2605, lng: 120.1530 },
  "白堤":       { lat: 30.2580, lng: 120.1490 },
  "平湖秋月":   { lat: 30.2548, lng: 120.1458 },
  "苏堤春晓":   { lat: 30.2460, lng: 120.1400 },
  "苏堤":       { lat: 30.2460, lng: 120.1400 },
  "雷峰塔":     { lat: 30.2318, lng: 120.1486 },
  "曲院风荷":   { lat: 30.2560, lng: 120.1350 },
  "杨公堤":     { lat: 30.2485, lng: 120.1335 },
  "花港观鱼":   { lat: 30.2385, lng: 120.1380 },
  "茅家埠":     { lat: 30.2500, lng: 120.1280 },
  "岳王庙":     { lat: 30.2575, lng: 120.1395 },
  "净慈寺":     { lat: 30.2325, lng: 120.1510 },
  "湖滨":       { lat: 30.2520, lng: 120.1610 },
  "音乐喷泉周边": { lat: 30.2510, lng: 120.1600 },
  "游船码头":   { lat: 30.2490, lng: 120.1580 }
};

let routeMap = null;
let routeMapLayers = [];

// ── Scenic spot detail data ──
const SPOT_DETAILS = {
  "断桥残雪": {
    category: "自然景观",
    era: "唐代",
    desc: "断桥位于白堤东端，是西湖十景之一。冬日雪后，桥面残雪未消，远望似断非断，故名'断桥残雪'。这里是白娘子与许仙相会之处的传说发源地。",
    highlights: ["冬日雪景最佳", "白蛇传传说起源地", "摄影打卡必到"],
    bestSeason: "冬季",
    visitTime: "约30分钟"
  },
  "白堤": {
    category: "人文景观",
    era: "唐代",
    desc: "白堤原名'白沙堤'，因白居易诗句'最爱湖东行不足，绿杨阴里白沙堤'而得名。堤上桃柳相间，春天'间株杨柳间株桃'，景色迷人。",
    highlights: ["春日桃柳夹道", "白居易诗境", "连接断桥与孤山"],
    bestSeason: "春季",
    visitTime: "约40分钟"
  },
  "平湖秋月": {
    category: "自然景观",
    era: "南宋",
    desc: "平湖秋月位于白堤西端，是西湖十景之一。每逢秋月之夜，皓月当空，湖面波光粼粼，月影、塔影、山影交相辉映，构成一幅绝美画卷。",
    highlights: ["秋夜赏月胜地", "康熙御碑", "临湖观景平台"],
    bestSeason: "秋季",
    visitTime: "约25分钟"
  },
  "苏堤春晓": {
    category: "人文景观",
    era: "北宋",
    desc: "苏堤由苏轼任杭州知州时主持修建，全长2.8公里，横跨西湖南北。堤上六座拱桥串联，春日拂柳映水，是西湖十景之首。",
    highlights: ["六桥烟柳", "苏轼治湖遗迹", "全程2.8公里漫步"],
    bestSeason: "春季",
    visitTime: "约60分钟"
  },
  "苏堤": {
    category: "人文景观",
    era: "北宋",
    desc: "苏堤由苏轼任杭州知州时主持修建，全长2.8公里，横跨西湖南北。堤上六座拱桥串联，是杭州最具代表性的湖上长堤。",
    highlights: ["六桥烟柳", "苏轼治湖遗迹", "横跨西湖南"],
    bestSeason: "四季皆宜",
    visitTime: "约60分钟"
  },
  "雷峰塔": {
    category: "建筑古迹",
    era: "北宋（重建）",
    desc: "雷峰塔始建于公元977年，因白蛇传说闻名天下。2002年重建后的新塔保留了古塔地宫遗址，登顶可俯瞰西湖全景，夕照时分尤为壮观。",
    highlights: ["白蛇传核心场景", "登顶俯瞰西湖", "雷峰夕照"],
    bestSeason: "四季皆宜",
    visitTime: "约50分钟"
  },
  "曲院风荷": {
    category: "自然景观",
    era: "南宋",
    desc: "曲院风荷是西湖十景之一，以夏日荷花盛景著称。'接天莲叶无穷碧，映日荷花别样红'正是此处的写照。园区内曲桥蜿蜒，荷香四溢。",
    highlights: ["夏日荷花盛景", "杨万里诗境", "曲桥赏荷"],
    bestSeason: "夏季",
    visitTime: "约40分钟"
  },
  "杨公堤": {
    category: "人文景观",
    era: "明代",
    desc: "杨公堤由明代杭州知府杨孟瑛主持修筑，与白堤、苏堤并称'西湖三堤'。堤上林木葱郁，环境清幽，沿途可欣赏多处园林和水域景观。",
    highlights: ["西湖三堤之一", "幽静林荫道", "沿途园林群"],
    bestSeason: "春夏",
    visitTime: "约35分钟"
  },
  "花港观鱼": {
    category: "自然景观",
    era: "南宋",
    desc: "花港观鱼是西湖十景之一，位于苏堤南端西侧。园内花木繁茂，鱼池中金鳞红鲤成群游弋，游客可投饵赏鱼，是亲子游的理想去处。",
    highlights: ["红鲤观鱼", "牡丹花园", "亲子互动体验"],
    bestSeason: "春季",
    visitTime: "约30分钟"
  },
  "茅家埠": {
    category: "自然景观",
    era: "清代",
    desc: "茅家埠是西湖西线的一处隐逸景区，保留了原生态的湿地风貌。芦苇摇曳、水鸟栖息，是远离喧嚣、享受自然野趣的绝佳之地。",
    highlights: ["原生态湿地", "芦苇荡", "水鸟栖息地"],
    bestSeason: "秋季",
    visitTime: "约30分钟"
  },
  "岳王庙": {
    category: "历史古迹",
    era: "南宋",
    desc: "岳王庙是为纪念南宋抗金名将岳飞而建，始建于1221年。庙内有岳飞墓、岳云墓及历代碑刻，是爱国主义教育基地，也是杭州最重要的历史文化遗存之一。",
    highlights: ["岳飞墓", "历代碑刻", "忠义文化"],
    bestSeason: "四季皆宜",
    visitTime: "约45分钟"
  },
  "净慈寺": {
    category: "佛教名刹",
    era: "五代",
    desc: "净慈寺始建于公元954年，是西湖四大丛林之一。'南屏晚钟'为西湖十景之一，傍晚钟声悠扬回荡于南屏山间，意境深远。",
    highlights: ["南屏晚钟", "千年古刹", "济公传说"],
    bestSeason: "四季皆宜",
    visitTime: "约35分钟"
  },
  "湖滨": {
    category: "城市景观",
    era: "现代",
    desc: "湖滨步行街位于西湖南岸，是杭州最繁华的商业区之一。沿湖一侧绿树成荫，可近距离欣赏西湖湖景，也是观看音乐喷泉的最佳位置。",
    highlights: ["湖滨步行街", "音乐喷泉", "城市与湖景交融"],
    bestSeason: "四季皆宜",
    visitTime: "约30分钟"
  },
  "音乐喷泉周边": {
    category: "城市景观",
    era: "现代",
    desc: "西湖音乐喷泉位于湖滨三公园附近湖面上，每晚定时表演。水柱伴随音乐起舞，灯光变幻，是杭州夜游的热门看点。",
    highlights: ["夜间灯光水舞秀", "免费观赏", "湖滨核心区"],
    bestSeason: "夏季夜晚",
    visitTime: "约20分钟"
  },
  "游船码头": {
    category: "服务设施",
    era: "现代",
    desc: "西湖游船码头分布在湖滨、中山公园和花港等处，提供手划船、画舫和电动船等多种选择。乘船游湖可近距离欣赏三潭印月、湖心亭等湖中景点。",
    highlights: ["多种船型可选", "湖心游览", "三潭印月"],
    bestSeason: "四季皆宜",
    visitTime: "约60分钟"
  }
};

const interestOptions = ["历史文化", "自然风光", "建筑艺术", "美食民俗"];
const durationOptions = [
  { label: "2小时", value: 120 },
  { label: "3小时", value: 180 },
  { label: "4小时", value: 240 },
  { label: "深度游", value: 300 }
];

const authModeConfig = {
  "visitor-login": {
    title: "游客登录",
    copy: "使用已注册的游客账号进入导览系统，继续提问景点讲解、路线推荐和服务信息。"
  },
  "visitor-register": {
    title: "游客注册",
    copy: "首次使用请先创建游客账号，注册完成后会直接进入导览界面。"
  },
  admin: {
    title: "管理端登录",
    copy: "输入管理员账号后进入运营后台，维护知识库、数字人配置和数据看板。"
  }
};

init();

function init() {
  bindEntryEvents();
  bindAppEvents();
  hydrateVisitorState();
  setAuthMode(sessionStorage.getItem(STORAGE_KEYS.authMode) || "visitor-login");
}

function bindEntryEvents() {
  switchToRegisterBtnEl.addEventListener("click", () => setAuthMode("visitor-register"));
  switchToAdminBtnEl.addEventListener("click", () => setAuthMode("admin"));
  switchToLoginBtnEl.addEventListener("click", () => setAuthMode("visitor-login"));

  visitorEntryFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (state.authMode === "visitor-register") {
      await handleVisitorRegister();
      return;
    }
    await handleVisitorLogin();
  });

  adminEntryFormEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    setEntryStatus(adminEntryStatusEl, "正在验证管理员身份...");
    try {
      const formData = new FormData(adminEntryFormEl);
      const data = await fetchJson("/api/v1/admin/login", {
        method: "POST",
        body: {
          username: formData.get("adminUsername"),
          password: formData.get("adminPassword")
        }
      });

      sessionStorage.setItem(STORAGE_KEYS.adminToken, data.token);
      sessionStorage.setItem(STORAGE_KEYS.adminUser, JSON.stringify(data.user));
      setEntryStatus(adminEntryStatusEl, "登录成功，正在跳转后台...", "success");
      window.location.href = "/admin";
    } catch (error) {
      setEntryStatus(adminEntryStatusEl, error.message, "error");
    }
  });

  switchEntryBtnEl.addEventListener("click", () => {
    entryOverlayEl.classList.remove("hidden");
  });

  // ── Forgot Password Modal ──
  const resetModalOverlayEl = document.getElementById("resetModalOverlay");
  const resetPasswordFormEl = document.getElementById("resetPasswordForm");
  const resetModalCancelBtnEl = document.getElementById("resetModalCancelBtn");
  const resetStatusEl = document.getElementById("resetStatus");
  const resetAccountInputEl = document.getElementById("resetAccountInput");
  const resetPhoneInputEl = document.getElementById("resetPhoneInput");
  const resetNewPasswordInputEl = document.getElementById("resetNewPasswordInput");
  const resetConfirmPasswordInputEl = document.getElementById("resetConfirmPasswordInput");
  const forgotPasswordLinkEl = document.querySelector(".entry-link");

  function openResetModal() {
    resetAccountInputEl.value = visitorAccountInputEl.value || "";
    resetPhoneInputEl.value = "";
    resetNewPasswordInputEl.value = "";
    resetConfirmPasswordInputEl.value = "";
    resetStatusEl.textContent = "";
    resetStatusEl.className = "reset-status";
    resetModalOverlayEl.classList.add("active");
  }

  function closeResetModal() {
    resetModalOverlayEl.classList.remove("active");
  }

  forgotPasswordLinkEl.addEventListener("click", (e) => {
    e.preventDefault();
    openResetModal();
  });

  resetModalCancelBtnEl.addEventListener("click", closeResetModal);

  resetModalOverlayEl.addEventListener("click", (e) => {
    if (e.target === resetModalOverlayEl) {
      closeResetModal();
    }
  });

  resetPasswordFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const account = resetAccountInputEl.value.trim();
    const phone = resetPhoneInputEl.value.trim();
    const newPassword = resetNewPasswordInputEl.value;
    const confirmPassword = resetConfirmPasswordInputEl.value;

    if (!account || !phone) {
      resetStatusEl.textContent = "请输入游客账号和手机号。";
      resetStatusEl.className = "reset-status error";
      return;
    }
    if (!newPassword || newPassword.length < 4) {
      resetStatusEl.textContent = "新密码至少 4 位。";
      resetStatusEl.className = "reset-status error";
      return;
    }
    if (newPassword !== confirmPassword) {
      resetStatusEl.textContent = "两次输入的密码不一致。";
      resetStatusEl.className = "reset-status error";
      return;
    }

    resetStatusEl.textContent = "正在验证身份并重置密码...";
    resetStatusEl.className = "reset-status";

    try {
      await fetchJson("/api/v1/visitor/reset-password", {
        method: "POST",
        body: { account, phone, newPassword }
      });
      resetStatusEl.textContent = "密码重置成功，请使用新密码登录。";
      resetStatusEl.className = "reset-status success";
      setTimeout(() => {
        closeResetModal();
        setEntryStatus(visitorEntryStatusEl, "密码已重置，请使用新密码登录。", "success");
      }, 1200);
    } catch (error) {
      resetStatusEl.textContent = error.message;
      resetStatusEl.className = "reset-status error";
    }
  });
}

function bindAppEvents() {
  if (state.uiBound) {
    return;
  }

  sendBtn.addEventListener("click", () => submitTextMessage().catch(handleActionError));
  btnStop.addEventListener("click", stopSpeaking);
  btnVoice.addEventListener("click", () => toggleVoiceInput().catch(handleActionError));
  mapCloseBtnEl.addEventListener("click", closeRouteMap);
  navExitBtnEl.addEventListener("click", closeRouteMap);
  arBackBtnEl.addEventListener("click", closeArSpotView);
  userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitTextMessage().catch(handleActionError);
    }
  });

  state.uiBound = true;
}

function hydrateVisitorState() {
  const savedToken = sessionStorage.getItem(STORAGE_KEYS.visitorToken) || "";
  const savedProfile = safeParse(sessionStorage.getItem(STORAGE_KEYS.visitorProfile), null);
  if (!savedProfile || !savedToken) {
    return;
  }

  state.visitorToken = savedToken;
  state.visitorProfile = savedProfile;
  visitorAccountInputEl.value = savedProfile.account || "";
  visitorNameInputEl.value = savedProfile.name || "";
  visitorPhoneInputEl.value = savedProfile.phone || "";
}

function setAuthMode(mode) {
  state.authMode = authModeConfig[mode] ? mode : "visitor-login";
  sessionStorage.setItem(STORAGE_KEYS.authMode, state.authMode);

  const config = authModeConfig[state.authMode];
  entryPanelTitleEl.textContent = config.title;
  entryPanelCopyEl.textContent = config.copy;

  const isAdmin = state.authMode === "admin";
  const isRegister = state.authMode === "visitor-register";

  visitorEntryFormEl.classList.toggle("hidden", isAdmin);
  adminEntryFormEl.classList.toggle("hidden", !isAdmin);
  switchToRegisterBtnEl.classList.toggle("hidden", state.authMode === "visitor-register");
  switchToAdminBtnEl.classList.toggle("hidden", state.authMode === "admin");
  switchToLoginBtnEl.classList.toggle("hidden", state.authMode === "visitor-login");

  visitorNameFieldEl.classList.toggle("hidden", !isRegister);
  visitorConfirmPasswordFieldEl.classList.toggle("hidden", !isRegister);
  visitorPhoneFieldEl.classList.toggle("hidden", !isRegister);
  visitorLoginMetaEl.classList.toggle("hidden", isRegister);

  visitorPasswordInputEl.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
  visitorEntrySubmitBtnEl.textContent = isRegister ? "注册并进入导览" : "登录进入导览";
  visitorEntryHintEl.textContent = isRegister
    ? "注册信息仅保存在当前浏览器本地，用于演示游客账号体系。"
    : "已有游客账号可直接登录，没有账号请切换到“游客注册”。";

  setEntryStatus(visitorEntryStatusEl, "");
  setEntryStatus(adminEntryStatusEl, "");
}

async function handleVisitorRegister() {
  const profile = readVisitorForm();
  if (!profile.account || !profile.password || !profile.name) {
    setEntryStatus(visitorEntryStatusEl, "请完整填写账号、密码和游客姓名。", "error");
    return;
  }
  if (profile.password.length < 4) {
    setEntryStatus(visitorEntryStatusEl, "游客密码至少 4 位。", "error");
    return;
  }
  if (profile.password !== profile.confirmPassword) {
    setEntryStatus(visitorEntryStatusEl, "两次输入的密码不一致。", "error");
    return;
  }

  const accounts = getVisitorAccounts();
  if (accounts.some((item) => item.account === profile.account)) {
    setEntryStatus(visitorEntryStatusEl, "该游客账号已存在，请直接登录。", "error");
    return;
  }

  accounts.push({
    account: profile.account,
    password: profile.password,
    name: profile.name,
    phone: profile.phone,
    createdAt: new Date().toISOString()
  });
  saveVisitorAccounts(accounts);

  const activeProfile = {
    account: profile.account,
    name: profile.name,
    phone: profile.phone
  };
  state.visitorProfile = activeProfile;
  sessionStorage.setItem(STORAGE_KEYS.visitorProfile, JSON.stringify(activeProfile));
  setEntryStatus(visitorEntryStatusEl, "注册成功，正在进入导览服务...", "success");
  hideEntryOverlay();
  await launchVisitorExperience(activeProfile, true);
}

async function handleVisitorLogin() {
  const profile = readVisitorForm();
  if (!profile.account || !profile.password) {
    setEntryStatus(visitorEntryStatusEl, "请输入游客账号和密码。", "error");
    return;
  }

  const account = getVisitorAccounts().find(
    (item) => item.account === profile.account && item.password === profile.password
  );
  if (!account) {
    setEntryStatus(visitorEntryStatusEl, "游客账号或密码错误。", "error");
    return;
  }

  const activeProfile = {
    account: account.account,
    name: account.name,
    phone: account.phone || ""
  };
  state.visitorProfile = activeProfile;
  sessionStorage.setItem(STORAGE_KEYS.visitorProfile, JSON.stringify(activeProfile));
  visitorNameInputEl.value = account.name;
  visitorPhoneInputEl.value = account.phone || "";
  setEntryStatus(visitorEntryStatusEl, "登录成功，正在进入导览服务...", "success");
  hideEntryOverlay();
  await launchVisitorExperience(activeProfile, false);
}

async function launchVisitorExperience(profile, resetSession) {
  if (resetSession) {
    state.sessionId = "";
  }

  if (!state.started) {
    await startVisitorExperience();
    return;
  }

  if (resetSession) {
    await createSession();
  } else {
    updateSessionBadge();
  }
  appendMessage("system", `已切换游客身份：${profile.name}`, { label: "系统" });
}

function readVisitorForm() {
  return {
    account: visitorAccountInputEl.value.trim(),
    password: visitorPasswordInputEl.value.trim(),
    confirmPassword: visitorConfirmPasswordInputEl.value.trim(),
    name: visitorNameInputEl.value.trim(),
    phone: visitorPhoneInputEl.value.trim()
  };
}

function getVisitorAccounts() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.visitorAccounts), []) || [];
}

function saveVisitorAccounts(accounts) {
  localStorage.setItem(STORAGE_KEYS.visitorAccounts, JSON.stringify(accounts));
}

function persistVisitorSession(token, profile) {
  state.visitorToken = token;
  state.visitorProfile = profile;
  sessionStorage.setItem(STORAGE_KEYS.visitorToken, token);
  sessionStorage.setItem(STORAGE_KEYS.visitorProfile, JSON.stringify(profile));
}

async function handleVisitorRegister() {
  const profile = readVisitorForm();
  if (!profile.account || !profile.password || !profile.name) {
    setEntryStatus(visitorEntryStatusEl, "请完整填写账号、密码和游客姓名。", "error");
    return;
  }
  if (profile.password.length < 4) {
    setEntryStatus(visitorEntryStatusEl, "游客密码至少 4 位。", "error");
    return;
  }
  if (profile.password !== profile.confirmPassword) {
    setEntryStatus(visitorEntryStatusEl, "两次输入的密码不一致。", "error");
    return;
  }

  try {
    const data = await fetchJson("/api/v1/visitor/register", {
      method: "POST",
      body: {
        account: profile.account,
        password: profile.password,
        name: profile.name,
        phone: profile.phone
      }
    });
    const activeProfile = {
      id: data.user.id,
      account: data.user.account,
      name: data.user.name,
      phone: data.user.phone || ""
    };
    persistVisitorSession(data.token, activeProfile);
    setEntryStatus(visitorEntryStatusEl, "注册成功，正在进入导览服务...", "success");
    hideEntryOverlay();
    await launchVisitorExperience(activeProfile, true);
  } catch (error) {
    setEntryStatus(visitorEntryStatusEl, error.message, "error");
  }
}

async function handleVisitorLogin() {
  const profile = readVisitorForm();
  if (!profile.account || !profile.password) {
    setEntryStatus(visitorEntryStatusEl, "请输入游客账号和密码。", "error");
    return;
  }

  try {
    const data = await fetchJson("/api/v1/visitor/login", {
      method: "POST",
      body: {
        account: profile.account,
        password: profile.password
      }
    });
    const activeProfile = {
      id: data.user.id,
      account: data.user.account,
      name: data.user.name,
      phone: data.user.phone || ""
    };
    persistVisitorSession(data.token, activeProfile);
    visitorNameInputEl.value = activeProfile.name;
    visitorPhoneInputEl.value = activeProfile.phone || "";
    setEntryStatus(visitorEntryStatusEl, "登录成功，正在进入导览服务...", "success");
    hideEntryOverlay();
    await launchVisitorExperience(activeProfile, false);
  } catch (error) {
    setEntryStatus(visitorEntryStatusEl, error.message, "error");
  }
}

async function startVisitorExperience() {
  state.started = true;
  appEl.classList.remove("hidden");
  renderInterestChips();
  renderDurationChips();
  appendMessage("ai", "欢迎进入智能景区导览系统，正在连接景区知识库与数字人引擎...", { label: "系统" });

  try {
    const meta = await fetchJson("/api/v1/meta");
    state.scenicArea = meta.scenicArea;
    state.activeAvatar = meta.activeAvatar;

    const guideName = meta.adminSettings?.assistantName || meta.activeAvatar.name;
    const welcomeMessage =
      meta.adminSettings?.welcomeMessage ||
      `欢迎来到${meta.scenicArea.name}。我是${guideName}，可以为您讲解景点、回答服务信息，也可以根据您的偏好推荐游览路线。`;

    scenicNameEl.textContent = meta.scenicArea.name;
    scenicDescEl.textContent = meta.scenicArea.description;
    avatarInfoTextEl.textContent = `${guideName} · ${meta.activeAvatar.tone}`;
    engineStatusEl.textContent = `${meta.scenicArea.tagline} (离线演示)`;

    renderQuickChips(meta.quickQuestions || []);
    await createSession();
    setupRecognition();
    appendMessage("ai", welcomeMessage, { label: "导览员" });
  } catch (error) {
    sessionTextEl.textContent = "会话初始化失败";
    engineStatusEl.textContent = "引擎连接异常";
    appendMessage("system", `初始化失败：${error.message}`, { label: "系统警报" });
  }
}

function hideEntryOverlay() {
  entryOverlayEl.classList.add("hidden");
}

function setEntryStatus(element, message, type = "") {
  element.textContent = message || "";
  element.className = `entry-status ${type}`.trim();
}

function renderQuickChips(items) {
  quickChipsEl.innerHTML = "";
  items.forEach((item) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = item;
    chip.addEventListener("click", () => {
      userInput.value = item;
      submitTextMessage().catch(handleActionError);
    });
    quickChipsEl.appendChild(chip);
  });
}

function renderInterestChips() {
  interestChipsEl.innerHTML = "";
  interestOptions.forEach((item) => {
    const chip = document.createElement("button");
    chip.className = `tag-chip ${state.interests.includes(item) ? "active" : ""}`;
    chip.textContent = item;
    chip.addEventListener("click", async () => {
      if (state.interests.includes(item)) {
        state.interests = state.interests.filter((entry) => entry !== item);
      } else {
        state.interests = [...state.interests, item];
      }

      if (!state.interests.length) {
        state.interests = [item];
      }

      renderInterestChips();
      await syncPreferences();
    });
    interestChipsEl.appendChild(chip);
  });
}

function renderDurationChips() {
  durationChipsEl.innerHTML = "";
  durationOptions.forEach((item) => {
    const chip = document.createElement("button");
    chip.className = `tag-chip ${state.plannedDuration === item.value ? "active" : ""}`;
    chip.textContent = item.label;
    chip.addEventListener("click", async () => {
      state.plannedDuration = item.value;
      renderDurationChips();
      await syncPreferences();
    });
    durationChipsEl.appendChild(chip);
  });
}

async function createSession() {
  const data = await fetchJson("/api/v1/visitor/session", {
    method: "POST",
    body: {
      interests: state.interests,
      plannedDuration: state.plannedDuration
    }
  });
  state.sessionId = data.session_id;
  updateSessionBadge();
}

function updateSessionBadge() {
  const visitorName = state.visitorProfile?.name || "游客";
  const sessionPart = state.sessionId ? `会话 ${state.sessionId}` : "会话未建立";
  sessionTextEl.textContent = `${visitorName} · ${sessionPart}`;
}

async function syncPreferences() {
  if (!state.sessionId) {
    return;
  }

  await fetchJson("/api/v1/visitor/preferences", {
    method: "POST",
    body: {
      session_id: state.sessionId,
      interests: state.interests,
      plannedDuration: state.plannedDuration
    }
  });
}

async function submitTextMessage() {
  const text = userInput.value.trim();
  if (!text || !state.sessionId) {
    return;
  }

  userInput.value = "";
  appendMessage("user", text, { label: state.visitorProfile?.name || "游客" });
  statusText.textContent = "THINKING...";
  orbCore.textContent = "◌";

  const data = await fetchJson("/api/v1/interaction/text", {
    method: "POST",
    body: {
      text,
      session_id: state.sessionId,
      interests: state.interests,
      plannedDuration: state.plannedDuration
    }
  });

  await handleBotResponse(data);
}

function setupRecognition() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    btnVoice.style.display = "none";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "zh-CN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    btnVoice.classList.add("recording");
    userInput.placeholder = "正在聆听...";
    statusText.textContent = "LISTENING...";
    orbCore.textContent = "🎙";
    window.speechSynthesis?.cancel();
    avatarBox.classList.remove("speaking");
  };

  recognition.onresult = async (event) => {
    try {
      const transcript = event.results[0][0].transcript;
      appendMessage("user", transcript, { label: "语音提问" });
      statusText.textContent = "VOICE INPUT";
      const data = await fetchJson("/api/v1/interaction/voice", {
        method: "POST",
        body: {
          asr_text: transcript,
          session_id: state.sessionId,
          interests: state.interests,
          plannedDuration: state.plannedDuration
        }
      });
      await handleBotResponse(data);
    } catch (error) {
      handleActionError(error);
    }
  };

  recognition.onerror = () => {
    resetVoiceState();
  };

  recognition.onend = () => {
    resetVoiceState();
  };

  state.recognition = recognition;
}

async function toggleVoiceInput() {
  if (!state.recognition) {
    handleActionError(new Error("当前浏览器不支持语音识别"));
    return;
  }

  if (btnVoice.classList.contains("recording")) {
    state.recognition.stop();
  } else {
    try {
      state.recognition.start();
    } catch {
      // ignore duplicate starts
    }
  }
}

function resetVoiceState() {
  btnVoice.classList.remove("recording");
  userInput.placeholder = "输入您的问题...";
  if (statusText.textContent === "LISTENING...") {
    statusText.textContent = "AWAITING INPUT";
    orbCore.textContent = "◎";
  }
}

// ── Route Navigation Functions ──

function initRouteMap() {
  if (routeMap) return;
  routeMap = L.map("routeMapContainer", {
    center: [30.2480, 120.1450],
    zoom: 14,
    zoomControl: false,
    attributionControl: false
  });

  // Dark-style tile layer
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 18,
    subdomains: "abcd"
  }).addTo(routeMap);

  // Add zoom control to bottom-right
  L.control.zoom({ position: "bottomright" }).addTo(routeMap);

  setTimeout(() => routeMap.invalidateSize(), 200);
}

function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function calcBearing(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLng = toRad(lng2 - lng1);
  const y = Math.sin(dLng) * Math.cos(toRad(lat2));
  const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function bearingToDirection(bearing) {
  if (bearing >= 337.5 || bearing < 22.5) return "北";
  if (bearing < 67.5) return "东北";
  if (bearing < 112.5) return "东";
  if (bearing < 157.5) return "东南";
  if (bearing < 202.5) return "南";
  if (bearing < 247.5) return "西南";
  if (bearing < 292.5) return "西";
  return "西北";
}

function bearingToArrowSvg(bearing) {
  return `<svg viewBox="0 0 24 24" style="transform:rotate(${bearing}deg)"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
}

function showRouteMap(route) {
  if (!route || !route.stops || !route.stops.length) return;

  avatarSectionEl.classList.add("map-active");
  initRouteMap();

  // Clear previous layers
  routeMapLayers.forEach((layer) => routeMap.removeLayer(layer));
  routeMapLayers = [];

  // Header
  navRouteNameEl.textContent = route.title || "路线导航";
  navRouteTagEl.textContent = route.highlight || route.description || "";

  // Collect valid stop coords
  const validStops = [];
  route.stops.forEach((stopName, index) => {
    const spot = SPOT_COORDS[stopName];
    if (spot) {
      validStops.push({ name: stopName, lat: spot.lat, lng: spot.lng, index });
    }
  });

  if (!validStops.length) return;

  // ── Render map markers & polyline ──
  const polylineCoords = [];
  validStops.forEach((stop, i) => {
    polylineCoords.push([stop.lat, stop.lng]);

    // Pulsing marker for each stop
    const marker = L.circleMarker([stop.lat, stop.lng], {
      radius: 10,
      fillColor: i === validStops.length - 1 ? "#10b981" : "#3b82f6",
      color: "#0a0e18",
      weight: 3,
      fillOpacity: 0.9
    }).addTo(routeMap);

    marker.bindPopup(
      `<div class="spot-index">第 ${i + 1} 站</div><div class="spot-name">${stop.name}</div>`
    );
    marker.on("click", () => showArSpotView(stop.name, i, validStops.length, buildRouteContext(validStops, i)));
    routeMapLayers.push(marker);

    // Number label
    const label = L.marker([stop.lat, stop.lng], {
      icon: L.divIcon({
        className: "spot-number-icon",
        html: `<div style="
          background:${i === validStops.length - 1 ? '#10b981' : '#3b82f6'};
          color:#fff;width:26px;height:26px;border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          font-weight:700;font-size:12px;border:2px solid #0a0e18;
          box-shadow:0 0 12px ${i === validStops.length - 1 ? 'rgba(16,185,129,0.5)' : 'rgba(59,130,246,0.5)'};
        ">${i + 1}</div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      })
    }).addTo(routeMap);
    label.on("click", () => showArSpotView(stop.name, i, validStops.length, buildRouteContext(validStops, i)));
    routeMapLayers.push(label);
  });

  // Animated polyline
  if (polylineCoords.length > 1) {
    // Outer glow line
    const glowLine = L.polyline(polylineCoords, {
      color: "#3b82f6",
      weight: 8,
      opacity: 0.2,
      lineCap: "round"
    }).addTo(routeMap);
    routeMapLayers.push(glowLine);

    // Main route line
    const polyline = L.polyline(polylineCoords, {
      color: "#60a5fa",
      weight: 4,
      opacity: 0.85,
      dashArray: "10, 8",
      lineCap: "round",
      lineJoin: "round"
    }).addTo(routeMap);
    routeMapLayers.push(polyline);

    // Direction arrows at midpoints
    for (let i = 0; i < polylineCoords.length - 1; i++) {
      const midLat = (polylineCoords[i][0] + polylineCoords[i + 1][0]) / 2;
      const midLng = (polylineCoords[i][1] + polylineCoords[i + 1][1]) / 2;
      const bearing = calcBearing(polylineCoords[i][1], polylineCoords[i][0], polylineCoords[i + 1][1], polylineCoords[i + 1][0]);

      const arrow = L.marker([midLat, midLng], {
        icon: L.divIcon({
          className: "route-arrow-icon",
          html: `<div style="
            color:#93c5fd;font-size:20px;font-weight:bold;
            transform:rotate(${bearing - 90}deg);
            text-shadow:0 0 10px rgba(59,130,246,0.6);
            filter:drop-shadow(0 1px 3px rgba(0,0,0,0.5));
          ">➤</div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11]
        })
      }).addTo(routeMap);
      routeMapLayers.push(arrow);
    }

    routeMap.fitBounds(polyline.getBounds(), { padding: [50, 50] });
  } else {
    routeMap.setView(polylineCoords[0], 15);
  }

  // ── Floating direction card (first leg) ──
  if (validStops.length >= 2) {
    const s0 = validStops[0];
    const s1 = validStops[1];
    const dist = haversineDistance(s0.lat, s0.lng, s1.lat, s1.lng);
    const bearing = calcBearing(s0.lat, s0.lng, s1.lat, s1.lng);
    const dir = bearingToDirection(bearing);

    navArrowIconEl.innerHTML = bearingToArrowSvg(bearing);
    navNextActionEl.textContent = `向${dir}出发`;
    navNextDestEl.textContent = `前往 ${s1.name}`;
    navNextDistEl.textContent = dist >= 1000 ? `${(dist / 1000).toFixed(1)} km` : `${dist} m`;
  } else {
    navNextActionEl.textContent = "已到达";
    navNextDestEl.textContent = validStops[0].name;
    navNextDistEl.textContent = "";
  }

  // ── Step list ──
  let stepsHtml = "";
  let totalDist = 0;
  validStops.forEach((stop, i) => {
    let dirHtml = "";
    let distText = "";
    if (i < validStops.length - 1) {
      const next = validStops[i + 1];
      const dist = haversineDistance(stop.lat, stop.lng, next.lat, next.lng);
      totalDist += dist;
      const bearing = calcBearing(stop.lat, stop.lng, next.lat, next.lng);
      const dir = bearingToDirection(bearing);
      const distStr = dist >= 1000 ? `${(dist / 1000).toFixed(1)} km` : `${dist} m`;
      dirHtml = `<div class="nav-step-dir"><svg viewBox="0 0 24 24" style="transform:rotate(${bearing - 90}deg)"><path d="M5 12h14M12 5l7 7-7 7"/></svg>向${dir}步行 ${distStr}</div>`;
      distText = distStr;
    } else {
      dirHtml = `<div class="nav-step-dir"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>终点站</div>`;
    }

    stepsHtml += `
      <div class="nav-step-item">
        <div class="nav-step-num">${i + 1}</div>
        <div class="nav-step-info">
          <div class="nav-step-name">${stop.name}</div>
          ${dirHtml}
        </div>
        <div class="nav-step-dist">${distText}</div>
      </div>
    `;

    if (i < validStops.length - 1) {
      stepsHtml += `<div class="nav-step-connector"></div>`;
    }
  });
  navStepsPanelEl.innerHTML = stepsHtml;

  // Add click handlers to step items
  navStepsPanelEl.querySelectorAll(".nav-step-item").forEach((item, i) => {
    item.style.cursor = "pointer";
    item.addEventListener("click", () => {
      const stop = validStops[i];
      if (stop) showArSpotView(stop.name, i, validStops.length, buildRouteContext(validStops, i));
    });
  });

  // ── Bottom summary ──
  navTotalStopsEl.textContent = validStops.length;
  navTotalDistEl.textContent = totalDist >= 1000 ? `${(totalDist / 1000).toFixed(1)} km` : `${totalDist} m`;
  navTotalTimeEl.textContent = route.durationMinutes ? `约${route.durationMinutes}分钟` : "--";

  setTimeout(() => routeMap.invalidateSize(), 300);
}

function closeRouteMap() {
  closeArSpotView();
  avatarSectionEl.classList.remove("map-active");
  if (routeMap) {
    setTimeout(() => routeMap.invalidateSize(), 100);
  }
}

function showArSpotView(spotName, stopIndex, totalStops, routeContext) {
  const coords = SPOT_COORDS[spotName];
  const details = SPOT_DETAILS[spotName];

  if (!coords) return;

  // Populate floating cards
  arSpotCategoryEl.textContent = details ? details.category : "--";
  arSpotEraEl.textContent = details ? details.era : "--";
  arSpotVisitTimeEl.textContent = details ? details.visitTime : "--";
  arSpotSeasonEl.textContent = details ? `最佳：${details.bestSeason}` : "--";

  // Populate detail panel
  arSpotDescEl.textContent = details ? details.desc : "暂无详细描述。";
  arDetailSeasonEl.textContent = details ? details.bestSeason : "--";
  arDetailTimeEl.textContent = details ? details.visitTime : "--";
  arDetailCategoryEl.textContent = details ? details.category : "--";
  arDetailEraEl.textContent = details ? details.era : "--";

  // Highlights tags
  if (details && details.highlights) {
    arSpotHighlightsEl.innerHTML = details.highlights
      .map((h) => `<span class="ar-highlight-tag">${h}</span>`)
      .join("");
  } else {
    arSpotHighlightsEl.innerHTML = "";
  }

  // ── Street-level navigation ──
  const rc = routeContext || {};
  const nextStop = rc.nextStop || null;
  const prevStop = rc.prevStop || null;
  const distToNext = rc.distToNext || 0;
  const bearingToNext = rc.bearingToNext || 0;

  // Direction banner
  if (nextStop) {
    const dir = bearingToDirection(bearingToNext);
    const distStr = distToNext >= 1000 ? `${(distToNext / 1000).toFixed(1)} km` : `${distToNext} m`;
    arDirTextEl.textContent = `向${dir} ${distStr}`;
    arDirSubEl.textContent = `前往 ${nextStop.name}`;
    arDirArrowIconEl.innerHTML = `<svg viewBox="0 0 24 24" style="transform:rotate(${bearingToNext}deg)"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    arDirBannerEl.style.display = "flex";
  } else {
    arDirTextEl.textContent = "已到达";
    arDirSubEl.textContent = spotName;
    arDirArrowIconEl.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>`;
    arDirBannerEl.style.display = "flex";
  }

  // Vanishing point marker
  arVanishLabelEl.textContent = nextStop ? nextStop.name : spotName;

  // Bottom mini nav
  arMiniPinEl.textContent = stopIndex != null ? (stopIndex + 1) : "?";
  arMiniDestEl.textContent = spotName;

  if (nextStop) {
    const dir = bearingToDirection(bearingToNext);
    const distStr = distToNext >= 1000 ? `${(distToNext / 1000).toFixed(1)} km` : `${distToNext} m`;
    arMiniDirTextEl.textContent = `向${dir}步行前往 ${nextStop.name}`;
    arMiniBadgeEl.textContent = distStr;
    arMiniDistEl.textContent = distStr;
  } else {
    arMiniDirTextEl.textContent = "终点站";
    arMiniBadgeEl.textContent = "到达";
    arMiniDistEl.textContent = "--";
  }
  arMiniStreetEl.textContent = details ? `${details.era} · ${details.category}` : "西湖景区";
  arMiniTimeEl.textContent = details ? details.visitTime : "--";

  // Show AR view
  arSpotViewEl.classList.add("active");
}

function closeArSpotView() {
  arSpotViewEl.classList.remove("active");
}

function buildRouteContext(validStops, currentIndex) {
  const ctx = { nextStop: null, prevStop: null, distToNext: 0, bearingToNext: 0 };
  if (currentIndex < validStops.length - 1) {
    const cur = validStops[currentIndex];
    const next = validStops[currentIndex + 1];
    ctx.nextStop = next;
    ctx.distToNext = haversineDistance(cur.lat, cur.lng, next.lat, next.lng);
    ctx.bearingToNext = calcBearing(cur.lat, cur.lng, next.lat, next.lng);
  }
  if (currentIndex > 0) {
    ctx.prevStop = validStops[currentIndex - 1];
  }
  return ctx;
}

async function handleBotResponse(data) {
  const symbol = data.route_recommendation ? "🗺" : data.expression === "surprised" ? "✦" : "🤍";
  const status = data.route_recommendation ? "GENERATING ROUTE" : "ANSWERING";

  statusText.textContent = status;
  orbCore.textContent = symbol;

  playAvatarBehavior(data.answer_text, symbol);
  await appendMessage("ai", data.answer_text, {
    label: "数字人",
    route: data.route_recommendation,
    retrieval: data.retrieval
  });

  // Show route map when a route recommendation is returned
  if (data.route_recommendation) {
    showRouteMap(data.route_recommendation);
  }
}

function playAvatarBehavior(text, symbol) {
  avatarBox.classList.add("speaking");

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 1.08;
    utterance.pitch = state.activeAvatar?.voiceStyle?.includes("bright") ? 1.15 : 1.05;
    utterance.onstart = () => {
      state.speaking = true;
    };
    utterance.onend = () => {
      finishAvatarBehavior();
    };
    utterance.onerror = () => {
      finishAvatarBehavior();
    };

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find((voice) => voice.lang.toLowerCase().includes("zh"));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    window.speechSynthesis.speak(utterance);
  } else {
    state.speaking = true;
    setTimeout(() => {
      finishAvatarBehavior();
    }, Math.max(1800, text.length * 100));
  }

  orbCore.textContent = symbol;
}

function finishAvatarBehavior() {
  avatarBox.classList.remove("speaking");
  orbCore.textContent = "◎";
  statusText.textContent = "AWAITING INPUT";
  state.speaking = false;
}

function stopSpeaking() {
  window.speechSynthesis?.cancel();
  finishAvatarBehavior();
}

async function appendMessage(role, content, options = {}) {
  const msgDiv = document.createElement("div");
  const roleClass = role === "system" ? "msg-system" : `msg-${role}`;
  msgDiv.className = `message ${roleClass}`;
  const label = options.label ? `<span class="msg-label">${escapeHtml(options.label)}</span>` : "";
  chatWindow.appendChild(msgDiv);

  if (role === "user" || role === "system") {
    msgDiv.innerHTML = `${label}${escapeHtml(content)}`;
    scrollToBottom();
    return;
  }

  let current = "";
  for (const char of content) {
    current += char;
    msgDiv.innerHTML = `${label}${escapeHtml(current)}<span style="opacity:0.5">|</span>`;
    scrollToBottom();
    await sleep(16);
  }

  msgDiv.innerHTML = `${label}${escapeHtml(content)}`;

  if (options.route) {
    msgDiv.innerHTML += buildRouteCard(options.route);
  }
  if (options.retrieval?.length) {
    const sourceText = options.retrieval.map((item) => `${item.title} (${item.category})`).join("，");
    msgDiv.innerHTML += `<div class="retrieve-note">命中知识：${escapeHtml(sourceText)}</div>`;
  }
  scrollToBottom();
}

function buildRouteCard(route) {
  const steps = route.stops
    .map(
      (step, index) => `
        <div class="route-step">
          <div class="step-num">${index + 1}</div>
          <div>${escapeHtml(step)}</div>
        </div>
      `
    )
    .join("");

  return `
    <div class="route-card">
      <h4>${escapeHtml(route.title)}</h4>
      <div class="route-steps">${steps}</div>
      <div class="retrieve-note">${escapeHtml(route.description)}</div>
    </div>
  `;
}

function scrollToBottom() {
  chatWindow.scrollTo({ top: chatWindow.scrollHeight, behavior: "smooth" });
}

function handleActionError(error) {
  appendMessage("system", `操作失败：${error.message}`, { label: "系统警报" });
  finishAvatarBehavior();
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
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
      "Content-Type": "application/json",
      ...(state.visitorToken ? { Authorization: `Bearer ${state.visitorToken}` } : {}),
      ...(options.headers || {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "请求失败");
  }
  return payload.data;
}

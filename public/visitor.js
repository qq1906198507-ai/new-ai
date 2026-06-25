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
  uiBound: false,
  weather: null,
  messageCount: 0,
  lastRatedAt: 0
};

/* ── Digital Human Character SVG Definitions ── */
function buildCharacterSvg(avatar) {
  const charId = (avatar && avatar.characterId) || "elegant";
  const base = {
    elegant: {
      hair: "#1a5a4a", skin0: "#f5fcf7", skin1: "#d4edda",
      line: "#2e7d32", blush: "#81c784",
      bg: "31,138,112", bgAlpha: "0.12"
    },
    scholar: {
      hair: "#4e342e", skin0: "#faf6f2", skin1: "#d7ccc8",
      line: "#4e342e", blush: "#a1887f",
      bg: "125,90,80", bgAlpha: "0.12"
    },
    energetic: {
      hair: "#bf360c", skin0: "#fff8f0", skin1: "#ffccbc",
      line: "#bf360c", blush: "#ff8a65",
      bg: "217,130,43", bgAlpha: "0.14"
    }
  };
  const c = base[charId] || base.elegant;
  // Each character has unique SVG structure — build full string
  const isElegant = charId === "elegant";
  const isScholar = charId === "scholar";
  const isEnergetic = !isElegant && !isScholar;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
<defs><radialGradient id="cs_aura"><stop offset="0%" stop-color="rgba(${c.bg},${c.bgAlpha})"/><stop offset="100%" stop-color="rgba(${c.bg},0)"/></radialGradient>
<radialGradient id="cs_skin" cx="40%" cy="35%" r="65%"><stop offset="0%" stop-color="${c.skin0}"/><stop offset="100%" stop-color="${c.skin1}"/></radialGradient></defs>
<circle cx="100" cy="100" r="92" fill="url(#cs_aura)"/>
<circle cx="100" cy="88" r="50" fill="url(#cs_skin)"/>
${isElegant ? `<ellipse cx="100" cy="48" rx="44" ry="22" fill="${c.hair}"/><ellipse cx="100" cy="42" rx="32" ry="18" fill="${c.hair}"/>
<path d="M120 34 Q128 26 124 18 Q118 24 112 22 Q116 30 120 34Z" fill="#fff" opacity="0.85"/><path d="M126 32 Q132 26 130 18 Q126 24 120 22 Q124 28 126 32Z" fill="#fff" opacity="0.65" transform="translate(1,-1)"/>
<path d="M68 84 Q78 94 88 84" fill="none" stroke="${c.line}" stroke-width="3" stroke-linecap="round"/><path d="M112 84 Q122 94 132 84" fill="none" stroke="${c.line}" stroke-width="3" stroke-linecap="round"/>
<path d="M84 100 Q100 118 116 100 Q100 110 84 100Z" class="mouth-cavity" fill="#14523d" opacity="0.55"/>
<path d="M84 100 Q100 114 116 100 Q100 108 84 100Z" class="mouth-line" fill="none" stroke="${c.line}" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="62" cy="96" rx="11" ry="6" fill="${c.blush}" opacity="0.4"/><ellipse cx="138" cy="96" rx="11" ry="6" fill="${c.blush}" opacity="0.4"/>` : ""}
${isScholar ? `<ellipse cx="100" cy="50" rx="40" ry="14" fill="${c.hair}"/><path d="M58 44 Q80 28 120 28 Q142 44 142 50 Q142 44 120 36 Q80 36 58 44Z" fill="${c.hair}"/>
<rect x="64" y="76" rx="6" width="28" height="16" fill="none" stroke="${c.line}" stroke-width="2.5" opacity="0.7"/><rect x="108" y="76" rx="6" width="28" height="16" fill="none" stroke="${c.line}" stroke-width="2.5" opacity="0.7"/><line x1="92" y1="84" x2="108" y2="84" stroke="${c.line}" stroke-width="2" opacity="0.5"/>
<circle cx="67" cy="78" r="3" class="eye-pupil" fill="${c.line}" opacity="0.6"/><circle cx="91" cy="78" r="3" class="eye-pupil" fill="${c.line}" opacity="0.6"/><circle cx="109" cy="78" r="3" class="eye-pupil" fill="${c.line}" opacity="0.6"/><circle cx="133" cy="78" r="3" class="eye-pupil" fill="${c.line}" opacity="0.6"/>
<path d="M86 98 Q100 116 114 98 Q100 106 86 98Z" class="mouth-cavity" fill="#3e2723" opacity="0.45"/>
<path d="M86 98 Q100 108 114 98 Q100 104 86 98Z" class="mouth-line" fill="none" stroke="${c.line}" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="60" cy="96" rx="10" ry="8" fill="${c.blush}" opacity="0.3"/><ellipse cx="140" cy="96" rx="10" ry="8" fill="${c.blush}" opacity="0.3"/>` : ""}
${isEnergetic ? `<ellipse cx="100" cy="48" rx="42" ry="20" fill="${c.hair}"/><ellipse cx="100" cy="42" rx="22" ry="16" fill="${c.hair}"/><path d="M124 32 Q140 24 146 16 Q140 26 130 28Z" fill="${c.hair}" opacity="0.8"/><path d="M148 14 L152 18 L148 22 L144 18Z" fill="#ffd54f"/>
<ellipse cx="72" cy="84" rx="8" ry="9" class="eye-white" fill="#fff"/><ellipse cx="128" cy="84" rx="8" ry="9" class="eye-white" fill="#fff"/>
<circle cx="74" cy="82" r="4" class="eye-pupil" fill="${c.line}"/><circle cx="130" cy="82" r="4" class="eye-pupil" fill="${c.line}"/>
<path d="M82 102 Q100 124 118 102 Q100 114 82 102Z" class="mouth-cavity" fill="#993d00" opacity="0.4"/>
<path d="M82 102 Q100 118 118 102 Q100 112 82 102Z" class="mouth-line" fill="none" stroke="${c.line}" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="60" cy="96" rx="12" ry="8" fill="#ffab91" opacity="0.4"/><ellipse cx="140" cy="96" rx="12" ry="8" fill="#ffab91" opacity="0.4"/>` : ""}
<path d="M58 132 Q78 118 100 114 Q122 118 142 132 L146 160 Q122 172 100 174 Q78 172 54 160Z" fill="rgba(${c.bg},0.1)" stroke="rgba(${c.bg},0.2)" stroke-width="1.5"/></svg>`;
}

function getGlowRgb(hex) {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return "245,172,197";
  return parseInt(hex.slice(1,3),16)+","+parseInt(hex.slice(3,5),16)+","+parseInt(hex.slice(5,7),16);
}

function renderAvatarCharacter(avatar) {
  const container = document.getElementById("avatar2d");
  if (!container) return;
  container.innerHTML = buildCharacterSvg(avatar);
  const color = (avatar && avatar.accentColor) || "#1f8a70";
  const rgb = getGlowRgb(color);
  const frame = document.getElementById("avatarFrame");
  const orbBox = document.getElementById("avatarBox");
  if (frame) {
    frame.style.setProperty("--glow-color", `rgba(${rgb},0.42)`);
    frame.style.setProperty("--glow-color-2", `rgba(${rgb},0.2)`);
    frame.style.setProperty("--speak-glow-1", `rgba(${rgb},0.34)`);
    frame.style.setProperty("--speak-glow-2", `rgba(${rgb},0.16)`);
    frame.style.setProperty("--speak-border", `rgba(${rgb},0.72)`);
  }
  if (orbBox) {
    orbBox.style.setProperty("--wave-gradient", `linear-gradient(to top, rgba(${rgb},0.53), rgba(${rgb},0.27))`);
  }
}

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
const btnVision = document.getElementById("btnVision");
const sendBtn = document.getElementById("sendBtn");

// Drawer elements
const chatDrawer = document.getElementById("chatDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const chatTriggerBtn = document.getElementById("chatTriggerBtn");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");
const exportChatBtn = document.getElementById("exportChatBtn");
const arFavBtn = document.getElementById("arFavBtn");
const unreadBadge = document.getElementById("unreadBadge");
let drawerOpen = false;
let unreadCount = 0;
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
  if (btnVision) btnVision.addEventListener("click", () => openVisionCamera().catch(handleActionError));
  mapCloseBtnEl.addEventListener("click", closeRouteMap);
  navExitBtnEl.addEventListener("click", closeRouteMap);
  arBackBtnEl.addEventListener("click", closeArSpotView);
  userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitTextMessage().catch(handleActionError);
    }
  });

  // ── Drawer events ──
  chatTriggerBtn.addEventListener("click", openDrawer);
  drawerOverlay.addEventListener("click", closeDrawerWithConfirm);
  drawerCloseBtn.addEventListener("click", closeDrawerWithConfirm);
  exportChatBtn.addEventListener("click", exportChat);

  // Keyboard shortcut: Escape to close drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawerOpen) {
      closeDrawerWithConfirm();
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
  appendMessage("system", `${t("switchVisitor")}${profile.name}`, { label: t("msgSystem") });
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
  appendMessage("ai", t("initConnecting"), { label: t("msgSystem") });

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
    renderAvatarCharacter(meta.activeAvatar);
    engineStatusEl.textContent = `${meta.scenicArea.tagline} (离线演示)`;

    renderQuickChips(meta.quickQuestions || []);
    await createSession();
    setupRecognition();

    // Feature 1: Fetch weather
    fetchWeatherData();

    // Feature: Fetch announcements
    fetchAnnouncements();

    appendMessage("ai", welcomeMessage, { label: t("msgGuide") });
    setTimeout(() => {
      if (window.avatar3D) {
        window.avatar3D.setMode("happy", 2600);
        window.avatar3D.triggerGesture("wave", 2400);
      }
    }, 260);
    // Auto-open drawer to show welcome message
    setTimeout(() => openDrawer(), 600);
  } catch (error) {
    sessionTextEl.textContent = t("initFailedHint");
    engineStatusEl.textContent = t("engineError");
    appendMessage("system", `${t("initFailed")}：${error.message}`, { label: t("msgSystemAlert") });
  }
}

function hideEntryOverlay() {
  entryOverlayEl.classList.add("hidden");
}

async function fetchAnnouncements() {
  try {
    const announcements = await fetchJson("/api/v1/announcements");
    if (!announcements || !announcements.length) return;
    const banner = document.getElementById("announcementBanner");
    if (!banner) return;
    const ann = announcements[0];
    banner.className = `announcement-banner visible${ann.priority === "high" ? " high-priority" : ""}`;
    banner.innerHTML = `
      <span class="ann-icon">📢</span>
      <div class="ann-content">
        <span class="ann-title">${escapeHtml(ann.title)}</span>
        <span class="ann-text">${escapeHtml(ann.content)}</span>
      </div>
      <button class="ann-close" onclick="this.parentElement.classList.remove('visible')">✕</button>
    `;
  } catch {
    // silent
  }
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
  appendMessage("user", text, { label: state.visitorProfile?.name || t("msgVisitor") });
  statusText.textContent = t("statusThinking");
  if (orbCore) orbCore.textContent = "◌";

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
    userInput.placeholder = t("chatPlaceholder");
    statusText.textContent = t("statusListening");
    if (orbCore) orbCore.textContent = "🎙";
    window.speechSynthesis?.cancel();
    avatarBox.classList.remove("speaking");
  };

  recognition.onresult = async (event) => {
    try {
      const transcript = event.results[0][0].transcript;
      appendMessage("user", transcript, { label: t("msgVisitor") });
      statusText.textContent = t("statusVoiceInput");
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
    if (orbCore) orbCore.textContent = "◎";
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

  // Start GPS navigation tracking with avatar on map
  startNavigationTracking(validStops);

  // Feature 6: Fetch crowd density for route stops
  if (route && route.stops) {
    fetchAndShowCrowdDensity(route.stops);
  }
}

function closeRouteMap() {
  stopNavigationTracking();
  closeArSpotView();
  avatarSectionEl.classList.remove("map-active");
  if (routeMap) {
    setTimeout(() => routeMap.invalidateSize(), 100);
  }
}

function showArSpotView(spotName, stopIndex, totalStops, routeContext) {
  const coords = SPOT_COORDS[spotName];
  const details = SPOT_DETAILS[spotName];
  currentArSpotName = spotName;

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

  // Feature 5: Show check-in and history buttons when AR view opens
  document.getElementById("arCheckinBtn").style.display = "block";
  document.getElementById("arHistoryBtn").style.display = "block";
  document.getElementById("arFavBtn").style.display = "block";
  document.getElementById("arFavListBtn").style.display = "block";
  updateFavBtnState();

  // Show AR view
  arSpotViewEl.classList.add("active");
}

function closeArSpotView() {
  arSpotViewEl.classList.remove("active");
  // Hide check-in buttons when AR view closes
  const cBtn = document.getElementById("arCheckinBtn");
  const hBtn = document.getElementById("arHistoryBtn");
  if (cBtn) cBtn.style.display = "none";
  if (hBtn) hBtn.style.display = "none";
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

// ── Navigation GPS Tracking Module ──
let navWatchId = null;
let navAvatarMarker = null;
let navLocationMarker = null;
let navCurrentPos = null;
let navRouteStops = [];
let navReachedStops = new Set();
let navIsWalking = false;
let navGpsBadge = null;
let navLastMoveTime = 0;
let navWalkingTimer = null;

function createAvatarMarkerHtml() {
  return `
    <div class="map-avatar-wrapper" id="mapAvatarEl">
      <div class="map-avatar-ring"></div>
      <div class="map-avatar-circle">
        <div class="map-avatar-figure">
          <div class="mf-ear mf-ear-l"></div>
          <div class="mf-ear mf-ear-r"></div>
          <div class="mf-head"></div>
          <div class="mf-face"></div>
          <div class="mf-eye mf-eye-l"></div>
          <div class="mf-eye mf-eye-r"></div>
          <div class="mf-mouth"></div>
          <div class="mf-cheek mf-cheek-l"></div>
          <div class="mf-cheek mf-cheek-r"></div>
          <div class="mf-body"></div>
        </div>
      </div>
      <div class="map-avatar-legs">
        <div class="map-avatar-leg"></div>
        <div class="map-avatar-leg"></div>
      </div>
      <div class="map-avatar-arrow"></div>
    </div>
`
}

function startNavigationTracking(stops) {
  navRouteStops = stops || [];
  navReachedStops = new Set();
  navCurrentPos = null;
  navIsWalking = false;

  // Create avatar marker icon
  const avatarIcon = L.divIcon({
    className: "",
    html: createAvatarMarkerHtml(),
    iconSize: [52, 64],
    iconAnchor: [26, 50]
  });

  // Place avatar at first stop initially
  const startPos = navRouteStops.length > 0
    ? [navRouteStops[0].lat, navRouteStops[0].lng]
    : [30.2480, 120.1450];

  navAvatarMarker = L.marker(startPos, {
    icon: avatarIcon,
    zIndexOffset: 1000,
    interactive: false
  }).addTo(routeMap);

  // User location dot (separate marker)
  const locIcon = L.divIcon({
    className: "",
    html: '<div class="user-location-dot no-gps" id="userLocDot"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
  navLocationMarker = L.marker(startPos, {
    icon: locIcon,
    zIndexOffset: 900,
    interactive: false
  }).addTo(routeMap);

  // Add GPS status badge
  addGpsBadge();

  // Start GPS tracking
  if (navigator.geolocation) {
    updateGpsBadge("tracking", "定位中...");
    navWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, heading, speed, accuracy } = pos.coords;
        updateGpsBadge("tracking", `精度 ${Math.round(accuracy)}m`);

        // Activate location dot
        const locDot = document.getElementById("userLocDot");
        if (locDot) locDot.classList.remove("no-gps");

        const oldPos = navCurrentPos;
        navCurrentPos = { lat: latitude, lng: longitude, heading, speed, accuracy };

        // Update location marker
        navLocationMarker.setLatLng([latitude, longitude]);

        // Calculate movement
        const moved = oldPos ? haversineDistance(oldPos.lat, oldPos.lng, latitude, longitude) : 0;
        const isMoving = (speed && speed > 0.3) || moved > 3;

        // Update walking state
        setAvatarWalking(isMoving);

        // Move avatar — snap to route or follow user
        if (isMoving || moved > 1) {
          const snappedPoint = snapToRoute(latitude, longitude);
          if (snappedPoint) {
            navAvatarMarker.setLatLng(snappedPoint);
          } else {
            navAvatarMarker.setLatLng([latitude, longitude]);
          }
          // Pan map to keep avatar visible
          routeMap.panTo([latitude, longitude], { animate: true, duration: 0.5 });
        }

        // Check waypoint arrivals
        checkWaypointArrivals(latitude, longitude);

        // Auto-stop walking after inactivity
        clearTimeout(navWalkingTimer);
        navWalkingTimer = setTimeout(() => setAvatarWalking(false), 5000);
      },
      (err) => {
        console.warn("GPS error:", err.message);
        updateGpsBadge("error", "定位受限");
        // Fallback: simulate walking along route
        startRouteSimulation();
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 10000
      }
    );
  } else {
    updateGpsBadge("error", "无GPS");
    startRouteSimulation();
  }
}

function stopNavigationTracking() {
  if (navWatchId != null) {
    navigator.geolocation.clearWatch(navWatchId);
    navWatchId = null;
  }
  if (navAvatarMarker) {
    routeMap.removeLayer(navAvatarMarker);
    navAvatarMarker = null;
  }
  if (navLocationMarker) {
    routeMap.removeLayer(navLocationMarker);
    navLocationMarker = null;
  }
  removeGpsBadge();
  clearTimeout(navWalkingTimer);
  if (navSimTimer) { clearInterval(navSimTimer); navSimTimer = null; }
  navCurrentPos = null;
  navRouteStops = [];
  navReachedStops = new Set();
}

function setAvatarWalking(walking) {
  if (navIsWalking === walking) return;
  navIsWalking = walking;
  const el = document.getElementById("mapAvatarEl");
  if (!el) return;
  const ring = el.querySelector(".map-avatar-ring");
  if (walking) {
    el.classList.add("walking");
    if (ring) ring.classList.add("walking");
  } else {
    el.classList.remove("walking");
    if (ring) ring.classList.remove("walking");
  }
}

function snapToRoute(lat, lng) {
  // Find the nearest point on the route polyline segments
  if (!navRouteStops || navRouteStops.length < 2) return null;

  let bestDist = Infinity;
  let bestPoint = null;

  for (let i = 0; i < navRouteStops.length - 1; i++) {
    const a = navRouteStops[i];
    const b = navRouteStops[i + 1];
    const point = nearestPointOnSegment(lat, lng, a.lat, a.lng, b.lat, b.lng);
    const dist = haversineDistance(lat, lng, point.lat, point.lng);
    if (dist < bestDist) {
      bestDist = dist;
      bestPoint = point;
    }
  }

  // Only snap if within reasonable distance (200m)
  return bestDist < 200 ? bestPoint : null;
}

function nearestPointOnSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { lat: ax, lng: ay };

  let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));

  return { lat: ax + t * dx, lng: ay + t * dy };
}

function checkWaypointArrivals(lat, lng) {
  const arrivalThreshold = 30; // meters
  navRouteStops.forEach((stop) => {
    if (navReachedStops.has(stop.name)) return;
    const dist = haversineDistance(lat, lng, stop.lat, stop.lng);
    if (dist < arrivalThreshold) {
      navReachedStops.add(stop.name);
      onWaypointArrival(stop);
    }
  });
}

function onWaypointArrival(stop) {
  // Visual feedback on the avatar
  const el = document.getElementById("mapAvatarEl");
  if (el) {
    el.classList.add("arrived");
    setTimeout(() => el.classList.remove("arrived"), 1500);
  }

  // Mark the stop as reached on the map (change marker color)
  routeMapLayers.forEach((layer) => {
    if (layer.setStyle && layer._latlng) {
      const d = haversineDistance(
        navCurrentPos.lat, navCurrentPos.lng,
        layer._latlng.lat, layer._latlng.lng
      );
      if (d < 50) {
        layer.setStyle({ fillColor: "#10b981", fillOpacity: 0.6 });
      }
    }
  });

  // Announce arrival
  appendMessage("system", `已到达「${stop.name}」`, { label: "导航" });
}

function addGpsBadge() {
  const navMapArea = document.getElementById("navMapArea");
  if (!navMapArea) return;
  navGpsBadge = document.createElement("div");
  navGpsBadge.className = "gps-status-badge";
  navGpsBadge.innerHTML = '<div class="gps-dot"></div><span>等待定位</span>';
  navMapArea.appendChild(navGpsBadge);
}

function updateGpsBadge(state, text) {
  if (!navGpsBadge) return;
  navGpsBadge.className = `gps-status-badge ${state}`;
  navGpsBadge.querySelector("span").textContent = text;
}

function removeGpsBadge() {
  if (navGpsBadge && navGpsBadge.parentNode) {
    navGpsBadge.parentNode.removeChild(navGpsBadge);
  }
  navGpsBadge = null;
}

// ── Route Simulation (fallback when no GPS) ──
let navSimTimer = null;
function startRouteSimulation() {
  if (!navRouteStops || navRouteStops.length < 2) return;
  let segIdx = 0;
  let progress = 0;
  const step = 0.008; // ~0.8% per tick

  updateGpsBadge("error", "模拟行走");

  navSimTimer = setInterval(() => {
    if (segIdx >= navRouteStops.length - 1) {
      clearInterval(navSimTimer);
      navSimTimer = null;
      setAvatarWalking(false);
      return;
    }

    const a = navRouteStops[segIdx];
    const b = navRouteStops[segIdx + 1];
    const lat = a.lat + (b.lat - a.lat) * progress;
    const lng = a.lng + (b.lng - a.lng) * progress;

    setAvatarWalking(true);
    navAvatarMarker.setLatLng([lat, lng]);
    navLocationMarker.setLatLng([lat, lng]);
    routeMap.panTo([lat, lng], { animate: true, duration: 0.3 });

    // Check arrivals during simulation
    navRouteStops.forEach((stop) => {
      if (navReachedStops.has(stop.name)) return;
      const dist = haversineDistance(lat, lng, stop.lat, stop.lng);
      if (dist < 30) {
        navReachedStops.add(stop.name);
        onWaypointArrival(stop);
      }
    });

    progress += step;
    if (progress >= 1) {
      progress = 0;
      segIdx++;
    }
  }, 120);
}

// ── Drawer Control Functions ──
function openDrawer() {
  chatDrawer.classList.add("drawer-open");
  drawerOverlay.classList.add("active");
  chatTriggerBtn.classList.add("active");
  drawerOpen = true;
  unreadCount = 0;
  updateUnreadBadge();
  // Focus input after drawer opens
  setTimeout(() => userInput.focus(), 400);
}

function closeDrawer() {
  chatDrawer.classList.remove("drawer-open");
  drawerOverlay.classList.remove("active");
  chatTriggerBtn.classList.remove("active");
  drawerOpen = false;
}

function closeDrawerWithConfirm() {
  // Simple close — no confirmation dialog needed for the chat drawer
  closeDrawer();
}

function updateUnreadBadge() {
  if (!unreadBadge) return;
  if (unreadCount > 0 && !drawerOpen) {
    unreadBadge.textContent = unreadCount > 9 ? "9+" : unreadCount;
    unreadBadge.classList.add("visible");
  } else {
    unreadBadge.classList.remove("visible");
  }
}

async function handleBotResponse(data) {
  const symbol = data.route_recommendation ? "🗺" : data.expression === "surprised" ? "✦" : "🤍";
  const status = data.route_recommendation ? "GENERATING ROUTE" : "ANSWERING";

  statusText.textContent = status;
  if (orbCore) orbCore.textContent = symbol;

  playAvatarBehavior(data.answer_text, symbol, resolveAvatarMode(data.answer_text, data));
  await appendMessage("ai", data.answer_text, {
    label: "数字人",
    route: data.route_recommendation,
    retrieval: data.retrieval
  });

  // Show route map when a route recommendation is returned
  if (data.route_recommendation) {
    showRouteMap(data.route_recommendation);
  }

  // Feature 4: Show rating prompt periodically
  state.messageCount = (state.messageCount || 0) + 1;
  setTimeout(() => showRatingPrompt(), 800);
}

function resolveAvatarMode(text, data = {}) {
  const content = String(text || "");
  if (data.route_recommendation) return "explaining";
  if (data.expression === "surprised") return "happy";
  if (/[欢迎你好很高兴见到你]/.test(content)) return "wave";
  if (/[开心高兴太好了真棒喜欢满意没问题]/.test(content)) return "happy";
  if (/[抱歉稍等注意可能建议小心拥挤紧张排队错误失败]/.test(content)) return "nervous";
  return "explaining";
}

function playAvatarBehavior(text, symbol, mode = "explaining") {
  avatarBox.classList.add("speaking");
  if (window.avatar3D) {
    window.avatar3D.setSpeaking(true);
    window.avatar3D.setExpression(symbol);
    if (mode === "wave") {
      window.avatar3D.setMode("happy", 2200);
      window.avatar3D.triggerGesture("wave", 2200);
    } else {
      window.avatar3D.setMode(mode, 2600);
    }
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 1.05;
    utterance.pitch = 0.85; // Deeper voice for Iron Man JARVIS style
    utterance.volume = 1.0;
    utterance.onstart = () => {
      state.speaking = true;
    };
    utterance.onend = () => {
      finishAvatarBehavior();
    };
    utterance.onerror = () => {
      finishAvatarBehavior();
    };

    // Feature 3: Enhanced voice selection - prefer male Chinese voice for Iron Man
    loadTTSVoice((voices) => {
      if (!voices || voices.length === 0) return;
      // Priority: zh-CN male > zh male > zh-CN any > zh any > first available
      const zhMale = voices.find(v => v.lang === "zh-CN" && /male|man|guy/i.test(v.name));
      const zhCN = voices.find(v => v.lang === "zh-CN");
      const zhAny = voices.find(v => v.lang.startsWith("zh"));
      const voice = zhMale || zhCN || zhAny || voices[0];
      if (voice) utterance.voice = voice;
    });

    window.speechSynthesis.speak(utterance);
  } else {
    state.speaking = true;
    setTimeout(() => {
      finishAvatarBehavior();
    }, Math.max(1800, text.length * 100));
  }

  if (orbCore) orbCore.textContent = symbol;
}

function finishAvatarBehavior() {
  avatarBox.classList.remove("speaking");
  if (window.avatar3D) { window.avatar3D.setSpeaking(false); window.avatar3D.setMode("idle"); }
  if (orbCore) orbCore.textContent = "◎";
  statusText.textContent = "AWAITING INPUT";
  state.speaking = false;
}

function stopSpeaking() {
  window.speechSynthesis?.cancel();
  if (window.avatar3D) { window.avatar3D.setSpeaking(false); window.avatar3D.setMode("idle"); }
  finishAvatarBehavior();
}

async function appendMessage(role, content, options = {}) {
  // Update unread badge if drawer is closed and it's an AI message
  if (role === "ai" && !drawerOpen) {
    unreadCount++;
    updateUnreadBadge();
  }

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

// ── Favorites System ──
let currentArSpotName = "";

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem("scenic_favorites") || "[]");
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem("scenic_favorites", JSON.stringify(list));
}

function isFavorited(spotName) {
  return getFavorites().some(f => f.name === spotName);
}

function toggleFavorite() {
  if (!currentArSpotName) return;
  const list = getFavorites();
  const idx = list.findIndex(f => f.name === currentArSpotName);
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    const details = SPOT_DETAILS[currentArSpotName] || {};
    list.push({
      name: currentArSpotName,
      category: details.category || "",
      era: details.era || "",
      desc: details.desc || "",
      addedAt: new Date().toISOString()
    });
  }
  saveFavorites(list);
  updateFavBtnState();
  if (idx >= 0) {
    appendMessage("system", `已取消收藏「${currentArSpotName}」`, { label: t("msgSystem") });
  } else {
    appendMessage("system", `已收藏「${currentArSpotName}」⭐`, { label: t("msgSystem") });
  }
}

function updateFavBtnState() {
  if (!arFavBtn) return;
  const fav = isFavorited(currentArSpotName);
  arFavBtn.classList.toggle("active", fav);
  arFavBtn.innerHTML = fav ? "⭐ 已收藏" : "☆ 收藏";
}

function showFavorites() {
  const list = getFavorites();
  let html = "";
  if (!list.length) {
    html = `<div style="text-align:center;color:#94a3b8;padding:40px 20px;">${t("favoritesEmpty")}</div>`;
  } else {
    html = list.map(f => `
      <div class="fav-item">
        <div class="fav-item-head">
          <span class="fav-item-name">${escapeHtml(f.name)}</span>
          <span class="fav-item-cat">${escapeHtml(f.category)}</span>
        </div>
        <div class="fav-item-desc">${escapeHtml(f.desc || t("arNoDesc"))}</div>
        <div class="fav-item-actions">
          <button class="fav-locate-btn" onclick="locateFavorite('${escapeHtml(f.name)}')">📍 定位</button>
          <button class="fav-remove-btn" onclick="removeFavorite('${escapeHtml(f.name)}')">✕ 移除</button>
        </div>
      </div>
    `).join("");
  }

  let overlay = document.getElementById("favOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "favOverlay";
    overlay.className = "fav-overlay";
    overlay.innerHTML = `
      <div class="fav-panel">
        <div class="fav-panel-header">
          <span class="fav-panel-title">${t("favoritesTitle")}</span>
          <button class="fav-panel-close" onclick="closeFavorites()">✕</button>
        </div>
        <div class="fav-panel-body" id="favPanelBody"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) closeFavorites(); });
  }
  document.getElementById("favPanelBody").innerHTML = html;
  overlay.classList.add("active");
}

function closeFavorites() {
  const overlay = document.getElementById("favOverlay");
  if (overlay) overlay.classList.remove("active");
}

function locateFavorite(name) {
  const coords = SPOT_COORDS[name];
  if (!coords || !routeMap) return;
  closeFavorites();
  routeMap.setView([coords.lat, coords.lng], 16, { animate: true });
}

function removeFavorite(name) {
  const list = getFavorites().filter(f => f.name !== name);
  saveFavorites(list);
  showFavorites();
  appendMessage("system", `已移除收藏「${name}」`, { label: t("msgSystem") });
}

// ── Feedback System ──
function openFeedback() {
  document.getElementById("feedbackOverlay").classList.add("active");
}

function closeFeedback() {
  document.getElementById("feedbackOverlay").classList.remove("active");
  document.getElementById("feedbackStatus").textContent = "";
}

const feedbackFormEl = document.getElementById("feedbackForm");
if (feedbackFormEl) {
  feedbackFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const category = document.getElementById("feedbackCategory").value;
    const content = document.getElementById("feedbackContent").value.trim();
    const contactInfo = document.getElementById("feedbackContact").value.trim();
    const tags = Array.from(document.querySelectorAll("#feedbackTags input:checked")).map(cb => cb.value);

    if (!content) {
      document.getElementById("feedbackStatus").textContent = "请填写反馈内容";
      document.getElementById("feedbackStatus").className = "reset-status error";
      return;
    }

    try {
      await fetchJson("/api/v1/feedback", {
        method: "POST",
        headers: { Authorization: `Bearer ${state.visitorToken}` },
        body: { sessionId: state.sessionId, category, tags, content, contactInfo }
      });
      document.getElementById("feedbackStatus").textContent = "反馈已提交，感谢您的建议！";
      document.getElementById("feedbackStatus").className = "reset-status success";
      setTimeout(() => closeFeedback(), 1500);
    } catch (err) {
      document.getElementById("feedbackStatus").textContent = "提交失败：" + err.message;
      document.getElementById("feedbackStatus").className = "reset-status error";
    }
  });
}

// ── Tour Report ──
let tourReportData = null;

async function endTour() {
  if (!state.sessionId) return;
  if (!confirm("确定结束当前导览？将生成游览报告。")) return;
  try {
    await fetchJson("/api/v1/session/end", {
      method: "POST",
      body: { session_id: state.sessionId }
    });
    const report = await fetchJson(`/api/v1/tour-report/${state.sessionId}`);
    tourReportData = report;
    renderTourReport(report);
    document.getElementById("tourReportOverlay").classList.add("active");
  } catch (err) {
    appendMessage("system", `结束导览失败：${err.message}`, { label: t("msgSystemAlert") });
  }
}

function renderTourReport(data) {
  const body = document.getElementById("tourReportBody");
  if (!body || !data) return;

  const d = data;
  const emotionTotal = (d.emotionSummary?.positive || 0) + (d.emotionSummary?.neutral || 0) + (d.emotionSummary?.negative || 0);
  const posRate = emotionTotal ? Math.round((d.emotionSummary.positive / emotionTotal) * 100) : 0;

  body.innerHTML = `
    <div class="tour-report-section">
      <h4>基本信息</h4>
      <div class="tour-report-row"><span class="label">景区</span><span class="value">${escapeHtml(d.scenicName)}</span></div>
      <div class="tour-report-row"><span class="label">开始时间</span><span class="value">${formatTime(d.startTime)}</span></div>
      <div class="tour-report-row"><span class="label">结束时间</span><span class="value">${formatTime(d.endTime)}</span></div>
      <div class="tour-report-row"><span class="label">游览时长</span><span class="value">${d.durationMinutes} 分钟</span></div>
    </div>
    <div class="tour-report-section">
      <h4>交互统计</h4>
      <div class="tour-report-row"><span class="label">提问次数</span><span class="value">${d.totalQuestions}</span></div>
      <div class="tour-report-row"><span class="label">回复次数</span><span class="value">${d.totalReplies}</span></div>
      <div class="tour-report-row"><span class="label">打卡景点</span><span class="value">${d.checkinCount} 个</span></div>
      <div class="tour-report-row"><span class="label">正面情绪占比</span><span class="value" style="color:${posRate >= 60 ? '#51cf66' : posRate >= 40 ? '#fbbf24' : '#ff6b6b'}">${posRate}%</span></div>
      ${d.satisfactionRate ? `<div class="tour-report-row"><span class="label">满意度评分</span><span class="value">${d.satisfactionRate} / 5</span></div>` : ""}
    </div>
    ${d.topTopics?.length ? `
    <div class="tour-report-section">
      <h4>关注主题</h4>
      <div class="tour-report-tags">
        ${d.topTopics.map(t => `<span class="tour-report-tag topic">${escapeHtml(t.topic)} (${t.count})</span>`).join("")}
      </div>
    </div>` : ""}
    ${d.interests?.length ? `
    <div class="tour-report-section">
      <h4>兴趣偏好</h4>
      <div class="tour-report-tags">
        ${d.interests.map(i => `<span class="tour-report-tag">${escapeHtml(i)}</span>`).join("")}
      </div>
    </div>` : ""}
    ${d.spotsVisited?.length ? `
    <div class="tour-report-section">
      <h4>打卡足迹</h4>
      <div class="tour-report-tags">
        ${d.spotsVisited.map(s => `<span class="tour-report-tag">${escapeHtml(s)}</span>`).join("")}
      </div>
    </div>` : ""}
    ${d.questions?.length ? `
    <div class="tour-report-section">
      <h4>提问记录</h4>
      <ul class="tour-report-questions">
        ${d.questions.map(q => `<li>${escapeHtml(q)}</li>`).join("")}
      </ul>
    </div>` : ""}
    <div class="tour-report-section" style="text-align:center;color:var(--text-muted);font-size:12px;margin-top:20px;">
      由 AI 数字人导览系统自动生成
    </div>
  `;
}

function formatTime(iso) {
  if (!iso) return "--";
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
}

function closeTourReport() {
  document.getElementById("tourReportOverlay").classList.remove("active");
}

function downloadTourReport() {
  if (!tourReportData) return;
  const d = tourReportData;
  const lines = [];
  lines.push(`${"═".repeat(48)}`);
  lines.push(`  ${d.scenicName} · 游览报告`);
  lines.push(`${"═".repeat(48)}`);
  lines.push("");
  lines.push(`开始时间：${formatTime(d.startTime)}`);
  lines.push(`结束时间：${formatTime(d.endTime)}`);
  lines.push(`游览时长：${d.durationMinutes} 分钟`);
  lines.push(`提问次数：${d.totalQuestions}`);
  lines.push(`打卡景点：${d.checkinCount} 个`);
  if (d.satisfactionRate) lines.push(`满意度：${d.satisfactionRate} / 5`);
  lines.push("");
  if (d.topTopics?.length) {
    lines.push(`关注主题：${d.topTopics.map(t => `${t.topic}(${t.count})`).join("、")}`);
  }
  if (d.interests?.length) {
    lines.push(`兴趣偏好：${d.interests.join("、")}`);
  }
  if (d.spotsVisited?.length) {
    lines.push(`打卡足迹：${d.spotsVisited.join("、")}`);
  }
  if (d.questions?.length) {
    lines.push("");
    lines.push("提问记录：");
    d.questions.forEach((q, i) => lines.push(`  Q${i+1}: ${q}`));
  }
  lines.push("");
  lines.push(`${"─".repeat(48)}`);
  lines.push(`  由 AI 数字人导览系统自动生成`);

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `游览报告_${d.scenicName}_${new Date().toISOString().slice(0,10)}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportChat() {
  const messages = chatWindow.querySelectorAll(".message");
  if (!messages.length) return;

  const lines = [];
  const scenicName = state.scenicArea?.name || "景区";
  const visitorName = state.visitorProfile?.name || "游客";
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;

  lines.push(`═`.repeat(48));
  lines.push(`  ${scenicName} · AI导览对话记录`);
  lines.push(`═`.repeat(48));
  lines.push(`游客：${visitorName}`);
  lines.push(`时间：${dateStr}`);
  lines.push(`─`.repeat(48));
  lines.push("");

  messages.forEach((msg) => {
    const label = msg.querySelector(".msg-label");
    const labelText = label ? label.textContent.trim() : "";
    const fullText = msg.textContent.replace(labelText, "").trim();
    if (!fullText) return;

    if (msg.classList.contains("msg-system")) {
      lines.push(`  [${labelText || t("msgSystem")}] ${fullText}`);
    } else if (msg.classList.contains("msg-user")) {
      lines.push(`[${labelText || visitorName}] ${fullText}`);
    } else if (msg.classList.contains("msg-ai")) {
      lines.push(`[${labelText || t("msgGuide")}] ${fullText}`);
    }
    lines.push("");
  });

  lines.push(`─`.repeat(48));
  lines.push(`  由 AI 数字人导览系统生成 · ${dateStr}`);
  lines.push(`═`.repeat(48));

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `导览对话_${visitorName}_${now.getFullYear()}${String(now.getMonth()+1).padStart(2,"0")}${String(now.getDate()).padStart(2,"0")}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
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

/* ═══════════════════════════════════════════════════════════
   Feature 1: Weather Panel
   ═══════════════════════════════════════════════════════════ */
const WEATHER_ICONS = {
  "sunny": "☀️", "partly-cloudy": "⛅", "cloudy": "☁️",
  "rainy": "🌧️", "snowy": "❄️", "thunderstorm": "⛈️",
  "foggy": "🌫️", "question": "❓"
};

async function fetchWeatherData() {
  try {
    const weather = await fetchJson("/api/v1/weather");
    state.weather = weather;
    renderWeatherCard(weather);
  } catch (err) {
    console.warn("[weather] fetch failed:", err.message);
  }
}

function renderWeatherCard(w) {
  // Remove old weather card if exists
  const old = document.getElementById("weatherCard");
  if (old) old.remove();

  if (!w || w.temp === "--") return;

  const icon = WEATHER_ICONS[w.icon] || "⛅";
  const hourlyHtml = (w.hourly || []).slice(0, 6).map(h => {
    const hi = WEATHER_ICONS[h.icon] || "⛅";
    const timeStr = String(h.time).padStart(4, "0");
    return `<div class="weather-hourly-item">
      <span class="weather-hourly-time">${timeStr.slice(0,2)}:00</span>
      <span class="weather-hourly-icon">${hi}</span>
      <span class="weather-hourly-temp">${h.temp}°</span>
    </div>`;
  }).join("");

  const card = document.createElement("div");
  card.id = "weatherCard";
  card.className = "weather-card";
  card.innerHTML = `
    <div class="weather-main">
      <div class="weather-temp-group">
        <span class="weather-icon">${icon}</span>
        <span class="weather-temp">${w.temp}°C</span>
      </div>
      <div class="weather-info">
        <div class="weather-city">${w.city} · ${w.weather}</div>
        <div class="weather-detail">体感 ${w.feelsLike}°C | ${w.humidity}%湿度 | ${w.windSpeed}km/h ${w.windDir}</div>
        <div class="weather-range">${w.minTemp}° ~ ${w.maxTemp}°C</div>
      </div>
    </div>
    <div class="weather-hourly">${hourlyHtml}</div>
  `;

  // Insert after scenic description area (before interest chips)
  const refEl = document.getElementById("interestChips");
  if (refEl && refEl.parentNode) {
    refEl.parentNode.insertBefore(card, refEl);
  }
}

/* ═══════════════════════════════════════════════════════════
   Feature 4: Satisfaction Rating
   ═══════════════════════════════════════════════════════════ */
function showRatingPrompt() {
  // Show rating every 5 messages, but not more than once per 60 seconds
  if (state.messageCount < 5) return;
  if (Date.now() - state.lastRatedAt < 60000) return;

  const existing = document.querySelector(".rating-prompt");
  if (existing) return;

  const prompt = document.createElement("div");
  prompt.className = "rating-prompt";
  prompt.innerHTML = `
    <div class="rating-text">您对导览服务满意吗？</div>
    <div class="rating-stars" id="ratingStars">
      ${[1,2,3,4,5].map(n => `<button class="rating-star" data-score="${n}" title="${n}星">★</button>`).join("")}
    </div>
    <button class="rating-close" id="ratingClose">稍后</button>
  `;

  const chatWin = document.getElementById("chatWindow");
  if (chatWin) chatWin.appendChild(prompt);

  prompt.querySelectorAll(".rating-star").forEach(btn => {
    btn.addEventListener("click", () => {
      const score = Number(btn.dataset.score);
      submitRating(score);
      prompt.querySelectorAll(".rating-star").forEach((b, i) => {
        b.classList.toggle("active", i < score);
        b.disabled = true;
      });
      const labels = ["", "很不满意", "不太满意", "一般", "比较满意", "非常满意"];
      prompt.querySelector(".rating-text").textContent = `感谢您的评价：${labels[score] || ""} (${score}/5)`;
      prompt.querySelector("#ratingClose").textContent = "关闭";
      state.lastRatedAt = Date.now();
    });
  });

  const closeBtn = prompt.querySelector("#ratingClose");
  closeBtn.addEventListener("click", () => {
    prompt.remove();
    state.lastRatedAt = Date.now();
  });

  scrollToBottom();
}

async function submitRating(score) {
  try {
    await fetchJson("/api/v1/rating", {
      method: "POST",
      body: { sessionId: state.sessionId, score: score, comment: "" }
    });
  } catch (err) {
    console.warn("[rating] submit failed:", err.message);
  }
}

/* ═══════════════════════════════════════════════════════════
   Feature 3: Enhanced TTS with Iron Man voice
   ═══════════════════════════════════════════════════════════ */
let _ttsVoiceLoaded = false;
function loadTTSVoice(callback) {
  if (!("speechSynthesis" in window)) { callback(null); return; }
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) { callback(voices); return; }
  window.speechSynthesis.onvoiceschanged = () => {
    callback(window.speechSynthesis.getVoices());
  };
  // Fallback timeout
  setTimeout(() => callback(window.speechSynthesis.getVoices()), 1000);
}

/* ═══════════════════════════════════════════════════════════
   Feature 5: AR Check-in System
   ═══════════════════════════════════════════════════════════ */
let _checkinCameraStream = null;

function openCheckinCamera(spotName) {
  // Show camera overlay
  let overlay = document.getElementById("checkinOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "checkinOverlay";
    overlay.className = "checkin-overlay";
    overlay.innerHTML = `
      <div class="checkin-camera-box">
        <video id="checkinVideo" autoplay playsinline></video>
        <canvas id="checkinCanvas" style="display:none"></canvas>
        <div class="checkin-watermark" id="checkinWatermark">
          <span class="checkin-watermark-icon">📍</span>
          <span class="checkin-watermark-name" id="checkinWatermarkName">${spotName}</span>
          <span class="checkin-watermark-date" id="checkinWatermarkDate"></span>
          <span class="checkin-watermark-brand">AI数字人导览 · 西湖</span>
        </div>
        <div class="checkin-controls">
          <button class="checkin-btn checkin-capture" id="checkinCaptureBtn">📸 打卡拍照</button>
          <button class="checkin-btn checkin-close" id="checkinCloseBtn">取消</button>
        </div>
      </div>
      <div class="checkin-preview" id="checkinPreview" style="display:none">
        <img id="checkinPreviewImg" />
        <div class="checkin-preview-controls">
          <input type="text" class="checkin-comment-input" id="checkinCommentInput" placeholder="写点什么..." maxlength="100" />
          <div class="checkin-preview-btns">
            <button class="checkin-btn checkin-share" id="checkinShareBtn">📤 分享海报</button>
            <button class="checkin-btn checkin-submit" id="checkinSubmitBtn">✅ 提交打卡</button>
            <button class="checkin-btn checkin-retake" id="checkinRetakeBtn">重拍</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }
  overlay.style.display = "flex";

  // Update watermark
  const now = new Date();
  document.getElementById("checkinWatermarkName").textContent = spotName;
  const dateEl = document.getElementById("checkinWatermarkDate");
  if (dateEl) dateEl.textContent = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,"0")}.${String(now.getDate()).padStart(2,"0")}`;

  // Start camera
  const video = document.getElementById("checkinVideo");
  navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: 1280, height: 720 } })
    .then(stream => {
      _checkinCameraStream = stream;
      video.srcObject = stream;
      video.style.display = "block";
      document.getElementById("checkinPreview").style.display = "none";
    })
    .catch(err => {
      alert("无法访问摄像头: " + err.message);
      closeCheckinCamera();
    });

  // Bind buttons
  document.getElementById("checkinCaptureBtn").onclick = captureCheckinPhoto;
  document.getElementById("checkinCloseBtn").onclick = closeCheckinCamera;
  document.getElementById("checkinSubmitBtn").onclick = () => submitCheckin(spotName);
  document.getElementById("checkinShareBtn").onclick = generateSharePoster;
  document.getElementById("checkinRetakeBtn").onclick = retakeCheckinPhoto;

  // Store current spot name for later use
  overlay.dataset.spotName = spotName;
}

function captureCheckinPhoto() {
  const video = document.getElementById("checkinVideo");
  const canvas = document.getElementById("checkinCanvas");
  const ctx = canvas.getContext("2d");
  
  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 720;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Draw watermark on canvas
  const spotName = document.getElementById("checkinWatermarkName").textContent;
  const dateStr = document.getElementById("checkinWatermarkDate").textContent;
  
  // Semi-transparent banner at bottom
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fillRect(0, canvas.height - 100, canvas.width, 100);
  
  ctx.fillStyle = "#00d4ff";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText(`📍 ${spotName}`, 20, canvas.height - 55);
  
  ctx.fillStyle = "#ffffff";
  ctx.font = "18px sans-serif";
  ctx.fillText(`${dateStr} · AI数字人导览 · 西湖`, 20, canvas.height - 20);

  const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
  
  // Show preview
  document.getElementById("checkinPreviewImg").src = dataUrl;
  document.getElementById("checkinPreview").style.display = "flex";
  document.getElementById("checkinVideo").style.display = "none";
}

function retakeCheckinPhoto() {
  document.getElementById("checkinPreview").style.display = "none";
  document.getElementById("checkinVideo").style.display = "block";
}

function closeCheckinCamera() {
  if (_checkinCameraStream) {
    _checkinCameraStream.getTracks().forEach(t => t.stop());
    _checkinCameraStream = null;
  }
  const overlay = document.getElementById("checkinOverlay");
  if (overlay) overlay.style.display = "none";
}

/* ═══════════════════════════════════════════════════════════
   Feature: Photo Spot Recognition (Vision AI)
   ═══════════════════════════════════════════════════════════ */
let _visionCameraStream = null;

async function openVisionCamera() {
  let overlay = document.getElementById("visionOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "visionOverlay";
    overlay.className = "checkin-overlay";
    overlay.innerHTML = `
      <div class="checkin-camera-box">
        <div class="vision-header">
          <span class="vision-title">📷 拍照识景</span>
          <button class="checkin-btn checkin-close" id="visionCloseBtn">✕</button>
        </div>
        <video id="visionVideo" autoplay playsinline></video>
        <canvas id="visionCanvas" style="display:none"></canvas>
        <div class="vision-hint" id="visionHint">将景点放在画面中央，光线充足时识别更准确</div>
        <div class="checkin-controls">
          <button class="checkin-btn checkin-capture" id="visionCaptureBtn">📸 拍照识别</button>
          <label class="checkin-btn checkin-album">
            🖼 从相册选择
            <input type="file" id="visionFileInput" accept="image/*" style="display:none">
          </label>
        </div>
      </div>
      <div class="vision-loading" id="visionLoading" style="display:none">
        <div class="vision-spinner"></div>
        <div class="vision-loading-text">AI 正在识别景点，请稍候...</div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.getElementById("visionCloseBtn").onclick = closeVisionCamera;
    document.getElementById("visionCaptureBtn").onclick = captureVisionPhoto;
    document.getElementById("visionFileInput").onchange = handleVisionFileSelect;
  }

  overlay.style.display = "flex";
  document.getElementById("visionLoading").style.display = "none";
  document.getElementById("visionVideo").style.display = "block";
  document.getElementById("visionCaptureBtn").style.display = "inline-block";
  document.getElementById("visionHint").style.display = "block";
  document.getElementById("visionHint").textContent = "将景点放在画面中央，光线充足时识别更准确";

  const video = document.getElementById("visionVideo");
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: 1280, height: 720 } });
    _visionCameraStream = stream;
    video.srcObject = stream;
  } catch (err) {
    video.style.display = "none";
    document.getElementById("visionCaptureBtn").style.display = "none";
    document.getElementById("visionHint").textContent = "摄像头不可用，请点击「从相册选择」上传图片识别";
  }
}

function captureVisionPhoto() {
  const video = document.getElementById("visionVideo");
  const canvas = document.getElementById("visionCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 720;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
  uploadVisionImage(dataUrl);
}

function handleVisionFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    alert("图片过大，请选择 8MB 以内的图片。");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => uploadVisionImage(e.target.result);
  reader.readAsDataURL(file);
  event.target.value = "";
}

async function uploadVisionImage(dataUrl) {
  document.getElementById("visionVideo").style.display = "none";
  document.getElementById("visionHint").style.display = "none";
  const controls = document.querySelector("#visionOverlay .checkin-controls");
  if (controls) controls.style.display = "none";
  document.getElementById("visionLoading").style.display = "flex";

  if (_visionCameraStream) {
    _visionCameraStream.getTracks().forEach((t) => t.stop());
    _visionCameraStream = null;
  }

  let result;
  try {
    result = await fetchJson("/api/v1/vision/recognize", {
      method: "POST",
      body: {
        photoData: dataUrl,
        sessionId: state.sessionId
      }
    });
  } catch (err) {
    closeVisionCamera();
    appendMessage("system", "📷 识别失败：" + err.message, { label: "识景" });
    return;
  }

  closeVisionCamera();

  await appendMessage("user", "📷 [拍照识景] 这是什么景点？", { label: state.visitorProfile?.name || "游客" });

  const description = result?.description || "未能识别该景点。";
  const matchedSpot = Object.keys(SPOT_DETAILS).find((name) => description.includes(name));
  const retrieval = matchedSpot
    ? [{ title: matchedSpot, category: SPOT_DETAILS[matchedSpot].category || "景点讲解" }]
    : [];

  statusText.textContent = "ANSWERING";
  if (orbCore) orbCore.textContent = "📷";
  playAvatarBehavior(description, "📷");
  await appendMessage("ai", description, {
    label: "数字人",
    retrieval
  });

  if (matchedSpot && SPOT_COORDS[matchedSpot]) {
    appendMessage("system", `已识别到「${matchedSpot}」，可在地图查看位置。`, { label: "识景" });
  }

  statusText.textContent = "AWAITING INPUT";
  if (orbCore) orbCore.textContent = "◎";
}

function closeVisionCamera() {
  if (_visionCameraStream) {
    _visionCameraStream.getTracks().forEach((t) => t.stop());
    _visionCameraStream = null;
  }
  const overlay = document.getElementById("visionOverlay");
  if (overlay) overlay.style.display = "none";
}

async function submitCheckin(spotName) {
  const img = document.getElementById("checkinPreviewImg");
  const comment = document.getElementById("checkinCommentInput").value.trim();
  
  try {
    await fetchJson("/api/v1/checkin", {
      method: "POST",
      body: {
        spotName: spotName,
        visitorName: state.visitorProfile?.name || "游客",
        photoData: img.src,
        comment: comment,
        sessionId: state.sessionId
      }
    });
    closeCheckinCamera();
    appendMessage("system", `✅ 成功打卡「${spotName}」！${comment ? '感想：' + comment : ''}`, { label: "打卡" });
  } catch (err) {
    alert("打卡失败: " + err.message);
  }
}

function generateSharePoster() {
  const img = document.getElementById("checkinPreviewImg");
  const spotName = document.getElementById("checkinWatermarkName").textContent;
  const comment = document.getElementById("checkinCommentInput").value.trim();
  
  // Create poster canvas
  const canvas = document.createElement("canvas");
  canvas.width = 750;
  canvas.height = 1334;
  const ctx = canvas.getContext("2d");
  
  // Background
  ctx.fillStyle = "#0a0e17";
  ctx.fillRect(0, 0, 750, 1334);
  
  // Photo
  const photo = new Image();
  photo.onload = () => {
    const scale = Math.min(750 / photo.width, 750 / photo.height);
    const w = photo.width * scale;
    const h = photo.height * scale;
    ctx.drawImage(photo, 0, 80, w, h);
    
    // Branding area
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, h + 80, 750, 1334 - h - 80);
    
    // Title
    ctx.fillStyle = "#00d4ff";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(`📍 ${spotName}`, 40, h + 140);
    
    // Comment
    if (comment) {
      ctx.fillStyle = "#c8dce8";
      ctx.font = "24px sans-serif";
      ctx.fillText(`"${comment}"`, 40, h + 190);
    }
    
    // Bottom branding
    ctx.fillStyle = "#6b9ab8";
    ctx.font = "20px sans-serif";
    ctx.fillText("AI数字人导览 · 杭州西湖", 40, 1280);
    ctx.fillStyle = "#3a6080";
    ctx.font = "16px sans-serif";
    ctx.fillText("扫码体验智能导览", 40, 1310);
    
    // Download
    const link = document.createElement("a");
    link.download = `打卡_${spotName}_${Date.now()}.jpg`;
    link.href = canvas.toDataURL("image/jpeg", 0.9);
    link.click();
  };
  photo.src = img.src;
}

function showCheckinHistory() {
  const overlay = document.createElement("div");
  overlay.className = "checkin-history-overlay";
  overlay.innerHTML = `
    <div class="checkin-history-panel">
      <div class="checkin-history-header">
        <h3>📍 我的打卡足迹</h3>
        <button class="checkin-history-close" id="checkinHistoryClose">✕</button>
      </div>
      <div class="checkin-history-list" id="checkinHistoryList">
        <div class="checkin-loading">加载中...</div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  
  document.getElementById("checkinHistoryClose").onclick = () => overlay.remove();
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
  
  fetchJson(`/api/v1/checkins?visitorId=${encodeURIComponent(state.visitorProfile?.account || "")}`)
    .then(checkins => {
      const list = document.getElementById("checkinHistoryList");
      if (!checkins || checkins.length === 0) {
        list.innerHTML = '<div class="checkin-empty">还没有打卡记录<br>快去景点打卡吧！</div>';
        return;
      }
      list.innerHTML = checkins.reverse().map(c => `
        <div class="checkin-history-item" onclick="loadCheckinDetail('${c.id}')">
          <div class="checkin-history-spot">📍 ${c.spotName}</div>
          <div class="checkin-history-meta">${c.visitorName} · ${new Date(c.createdAt).toLocaleString('zh-CN')}</div>
          ${c.comment ? `<div class="checkin-history-comment">"${c.comment}"</div>` : ""}
          ${c.hasPhoto ? '<div class="checkin-history-photo-badge">📷</div>' : ''}
        </div>
      `).join("");
    })
    .catch(err => {
      document.getElementById("checkinHistoryList").innerHTML = `<div class="checkin-empty">加载失败：${err.message}</div>`;
    });
}

function loadCheckinDetail(id) {
  window.open(`/api/v1/checkin/${id}`, "_blank");
}

/* ═══════════════════════════════════════════════════════════
   Feature 6: Crowd Density Display
   ═══════════════════════════════════════════════════════════ */
async function fetchAndShowCrowdDensity(spots) {
  try {
    const densityData = await fetchJson("/api/v1/crowd-density", {
      method: "POST",
      body: { spots }
    });
    const density = densityData.density || {};

    const routeStepList = document.getElementById("routeStepList");
    if (routeStepList) {
      const steps = routeStepList.querySelectorAll(".route-step");
      steps.forEach(step => {
        const nameEl = step.querySelector(".step-name");
        if (!nameEl) return;
        const name = nameEl.textContent.replace(/^\d+\.\s*/, "");
        const info = density[name];
        if (info) {
          const badge = document.createElement("span");
          badge.className = `crowd-badge crowd-${info.level}`;
          badge.textContent = `${info.label}`;
          badge.title = info.description;
          nameEl.appendChild(badge);
        }
      });
    }
  } catch (err) {
    console.warn("[crowd] fetch failed:", err.message);
  }
}

function openCheckinFromAR() {
  const banner = document.querySelector(".ar-spot-banner .ar-banner-name");
  const spotName = banner ? banner.textContent : "未知景点";
  closeArSpotView();
  openCheckinCamera(spotName);
}

/* ═══════════════════════════════════════════════════════════
   Feature 7: Multi-language Support (i18n) — now uses global i18n.js
   ═══════════════════════════════════════════════════════════ */

function updateLangToggle() {
  const btn = document.getElementById("langToggleBtn");
  if (!btn) return;
  const lang = getCurrentLang();
  if (lang === "zh") { btn.textContent = "EN"; btn.title = "Switch to English"; }
  else if (lang === "en") { btn.textContent = "JA"; btn.title = "日本語に切替"; }
  else { btn.textContent = "中"; btn.title = "切换到中文"; }
}

function applyLanguage() {
  applyI18n();
  if (userInput) userInput.placeholder = t("chatPlaceholder");
  if (sendBtn) sendBtn.querySelector("span").textContent = t("send");
  if (statusText) {
    const cur = statusText.textContent;
    if (cur === "AWAITING INPUT" || cur === t("statusAwaiting", {}) || cur === "等待输入") {
      statusText.textContent = t("statusAwaiting");
    }
  }

  const interestMap = [
    { key: "interestHistory", value: "历史文化" },
    { key: "interestNature", value: "自然风光" },
    { key: "interestArchitecture", value: "建筑艺术" },
    { key: "interestFood", value: "美食民俗" }
  ];
  document.querySelectorAll(".tag-chip").forEach((chip) => {
    const matched = interestMap.find((item) => chip.dataset.interest === item.value || chip.textContent === item.value || chip.textContent === t(item.key));
    if (matched) chip.textContent = t(matched.key);
  });

  const durationMap = [
    { key: "duration2h", value: 120 },
    { key: "duration3h", value: 180 },
    { key: "duration4h", value: 240 },
    { key: "durationFull", value: 300 }
  ];
  document.querySelectorAll(".tag-chip").forEach((chip) => {
    const matched = durationMap.find((item) => chip.dataset.duration == item.value);
    if (matched) chip.textContent = t(matched.key);
  });

  const panelTitles = document.querySelectorAll(".panel-title");
  if (panelTitles[0]) panelTitles[0].textContent = t("interestLabel");
  if (panelTitles[1]) panelTitles[1].textContent = t("durationLabel");
}

function toggleLanguage() {
  const lang = getCurrentLang();
  if (lang === "zh") setLanguage("en");
  else if (lang === "en") setLanguage("ja");
  else setLanguage("zh");
  updateLangToggle();
  applyLanguage();
  renderInterestChips();
  renderDurationChips();
}

// Listen for language changes from i18n.js
onLanguageChange(() => {
  updateLangToggle();
  applyLanguage();
});

// Auto-apply language on page load
setTimeout(() => {
  updateLangToggle();
  applyLanguage();
}, 100);

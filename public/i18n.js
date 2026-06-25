/* ═══════════════════════════════════════════════════════════
   i18n — Multi-language Support (zh / en / ja)
   ═══════════════════════════════════════════════════════════ */
const I18N_LOCALES = {
  "zh": {
    // ── General ──
    appName: "智能景区导览",
    tagline: "AI数字人导览演示系统",
    welcome: "欢迎",
    loading: "加载中...",
    error: "错误",
    confirm: "确认",
    cancel: "取消",
    save: "保存",
    delete: "删除",
    edit: "编辑",
    close: "关闭",
    back: "返回",
    submit: "提交",
    retry: "重试",
    noData: "暂无数据",
    // ── Auth ──
    login: "登录",
    register: "注册",
    logout: "退出",
    account: "账号",
    password: "密码",
    name: "姓名",
    phone: "手机号",
    confirmPassword: "确认密码",
    forgotPassword: "忘记密码？",
    loginTitle: "游客登录",
    loginCopy: "使用已注册的游客账号进入导览系统，继续提问景点讲解、路线推荐和服务信息。",
    registerTitle: "游客注册",
    registerCopy: "首次使用请先创建游客账号，注册完成后会直接进入导览界面。",
    adminLoginTitle: "管理端登录",
    adminLoginCopy: "输入管理员账号后进入运营后台，维护知识库、数字人配置和数据看板。",
    loginBtn: "登录进入导览",
    registerBtn: "注册并进入导览",
    registerHint: "注册信息仅保存在当前浏览器本地，用于演示游客账号体系。",
    loginHint: "已有游客账号可直接登录，没有账号请切换到「游客注册」。",
    adminLogin: "管理入口",
    accountExists: "该游客账号已存在，请直接登录。",
    accountNotFound: "该游客账号不存在，请检查后重试。",
    passwordError: "游客账号或密码错误。",
    passwordMinLength: "游客密码至少 4 位。",
    passwordMismatch: "两次输入的密码不一致。",
    phoneMismatch: "手机号不匹配，无法重置密码。",
    loginSuccess: "登录成功，正在进入导览服务...",
    registerSuccess: "注册成功，正在进入导览服务...",
    resetPasswordTitle: "重置密码",
    resetPasswordDesc: "请输入注册时使用的游客账号和手机号进行身份验证，验证通过后可设置新密码。",
    resetPasswordBtn: "确认重置",
    resetPasswordSuccess: "密码重置成功，请使用新密码重新登录。",
    // ── Reset Password Modal ──
    resetAccountLabel: "游客账号",
    resetAccountPlaceholder: "请输入游客账号",
    resetPhoneLabel: "注册手机号",
    resetPhonePlaceholder: "请输入注册时填写的手机号",
    resetNewPasswordLabel: "新密码",
    resetNewPasswordPlaceholder: "至少 4 位",
    resetConfirmLabel: "确认新密码",
    resetConfirmPlaceholder: "请再次输入新密码",
    // ── Chat Drawer ──
    chatTitle: "智能导览对话",
    chatPlaceholder: "输入您的问题...",
    send: "发送",
    voice: "🎙",
    stop: "■",
    sessionNotEstablished: "会话未建立",
    guideStandby: "导览员待命中",
    openChat: "打开对话",
    closeChat: "关闭",
    // ── Drawer Direction ──
    dirRTL: "从右滑出",
    dirLTR: "从左滑出",
    dirTTB: "从上滑出",
    dirBTT: "从下滑出",
    // ── Status ──
    statusThinking: "THINKING...",
    statusListening: "LISTENING...",
    statusVoiceInput: "VOICE INPUT",
    statusAwaiting: "等待输入",
    statusGeneratingRoute: "GENERATING ROUTE",
    statusAnswering: "ANSWERING",
    // ── Avatar Section ──
    interestLabel: "兴趣偏好",
    durationLabel: "游览时长",
    // ── Interests ──
    interestHistory: "历史文化",
    interestNature: "自然风光",
    interestArchitecture: "建筑艺术",
    interestFood: "美食民俗",
    // ── Duration ──
    duration2h: "2小时",
    duration3h: "3小时",
    duration4h: "4小时",
    durationFull: "深度游",
    // ── Messages ──
    msgSystem: "系统",
    msgGuide: "导览员",
    msgAI: "数字人",
    msgVisitor: "游客",
    msgNavigation: "导航",
    msgCheckin: "打卡",
    msgSystemAlert: "系统警报",
    initConnecting: "欢迎进入智能景区导览系统，正在连接景区知识库与数字人引擎...",
    initFailed: "初始化失败",
    initFailedHint: "会话初始化失败",
    engineError: "引擎连接异常",
    switchVisitor: "已切换游客身份：",
    sessionGone: "当前会话不存在，请刷新页面重新开始导览。",
    notHeard: "我还没有听清问题，你可以重新说一次，或者直接输入文字。",
    operationFailed: "操作失败：",
    requestFailed: "请求失败",
    // ── Route ──
    routeNavTitle: "路线导航",
    routePlanning: "正在规划路线...",
    routeStops: "景点",
    routeDistance: "预估距离",
    routeDuration: "游览时长",
    routeExit: "退出导航",
    routeDepart: "出发",
    routeToFirst: "前往第一个景点",
    routeReached: "已到达",
    routeArrived: "已到达「{name}」",
    routeSuggestion: "按照你当前的兴趣偏好，我建议走「{title}」。这条路线大约 {duration} 分钟，重点经过 {stops}。{desc}",
    // ── AR View ──
    arCheckin: "📸 打卡",
    arHistory: "📍 足迹",
    arSuggestedVisit: "建议游览",
    arSpotType: "景点类型",
    arBestSeason: "最佳季节",
    arSuggestedDuration: "建议时长",
    arHistoryEra: "历史年代",
    arBackToMap: "返回地图",
    arNoDesc: "暂无详细描述。",
    arDirection: "向{dir}步行 {dist}",
    arNextDest: "前往 {name}",
    arGoStraight: "直行",
    arNextSpot: "前往下一个景点",
    arDestination: "目的地",
    // ── Weather ──
    weatherFeelsLike: "体感",
    weatherHumidity: "湿度",
    weatherWind: "风速",
    weatherRange: "温度范围",
    // ── Rating ──
    ratingPrompt: "您对导览服务满意吗？",
    ratingLater: "稍后",
    ratingThanks: "感谢您的评价：",
    ratingLabels: ["", "很不满意", "不太满意", "一般", "比较满意", "非常满意"],
    // ── Check-in ──
    checkinTitle: "📍 我的打卡足迹",
    checkinCapture: "📸 打卡拍照",
    checkinClose: "取消",
    checkinShare: "📤 分享海报",
    checkinSubmit: "✅ 提交打卡",
    checkinRetake: "重拍",
    checkinEmpty: "还没有打卡记录\n快去景点打卡吧！",
    checkinWrite: "写点什么...",
    checkinSuccess: "✅ 成功打卡「{name}」！",
    checkinFailed: "打卡失败",
    checkinLoading: "加载中...",
    checkinBrand: "AI数字人导览 · 西湖",
    checkinDownload: "扫码体验智能导览",
    // ── Knowledge ──
    hitKnowledge: "命中知识：",
    // ── Export ──
    exportChat: "导出对话",
    // ── Favorites ──
    arFavorite: "⭐ 收藏",
    favoritesTitle: "⭐ 我的收藏",
    favoritesEmpty: "还没有收藏景点\n在景点详情页点击「收藏」按钮",
    arFavoritesList: "📋 收藏夹",
    // ── Announcements ──
    adminAnnouncements: "公告管理",
    annNew: "发布公告",
    annTitle: "标题",
    annContent: "内容",
    annActive: "启用",
    annInactive: "停用",
    annPriorityHigh: "紧急",
    annPriorityNormal: "普通",
    annPublished: "已发布",
    annUnpublished: "已停用",
    // ── Tour Report ──
    tourReportTitle: "游览报告",
    tourReportDownload: "下载报告",
    endTour: "结束导览",
    // ── Feedback ──
    feedbackBtn: "反馈",
    feedbackTitle: "游客反馈",
    feedbackDesc: "您的反馈将帮助我们改进导览服务。",
    feedbackCategory: "反馈类型",
    feedbackTags: "问题标签",
    feedbackContent: "详细描述",
    feedbackContentPlaceholder: "请描述您遇到的问题或建议...",
    feedbackContact: "联系方式（选填）",
    feedbackContactPlaceholder: "邮箱或手机号，方便我们联系您",
    feedbackSubmit: "提交反馈",
    // ── Language Toggle ──
    langSwitchEN: "EN",
    langSwitchJA: "JA",
    langSwitchZH: "中",
    // ── Admin ──
    adminTitle: "管理后台",
    adminKnowledge: "知识库管理",
    adminFAQ: "FAQ管理",
    adminRoutes: "路线管理",
    adminUsers: "管理员管理",
    adminVisitorUsers: "游客管理",
    adminSettings: "系统设置",
    adminDashboard: "数据看板",
    adminAvatar: "数字人形象",
    adminDocuments: "文档管理",
    // ── Time ──
    today: "今天",
    yesterday: "昨天",
    daysAgo: "{n}天前",
    // ── Misc ──
    noGPS: "无GPS",
    waitingGPS: "等待定位",
    trackingGPS: "定位中...",
    accuracyGPS: "精度 {n}m",
    simulatedWalk: "模拟行走",
    locationRestricted: "定位受限",
    cannotAccessCamera: "无法访问摄像头",
    cameraError: "无法访问摄像头: "
  },
  "en": {
    // ── General ──
    appName: "Smart Scenic Guide",
    tagline: "AI Digital Human Guide System",
    welcome: "Welcome",
    loading: "Loading...",
    error: "Error",
    confirm: "Confirm",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    close: "Close",
    back: "Back",
    submit: "Submit",
    retry: "Retry",
    noData: "No data",
    // ── Auth ──
    login: "Login",
    register: "Register",
    logout: "Logout",
    account: "Account",
    password: "Password",
    name: "Name",
    phone: "Phone",
    confirmPassword: "Confirm Password",
    forgotPassword: "Forgot Password?",
    loginTitle: "Visitor Login",
    loginCopy: "Use your registered visitor account to enter the guide system and ask about attractions, routes, and services.",
    registerTitle: "Visitor Registration",
    registerCopy: "Create a visitor account to get started. After registration, you'll enter the guide directly.",
    adminLoginTitle: "Admin Login",
    adminLoginCopy: "Enter admin credentials to access the management dashboard.",
    loginBtn: "Login to Guide",
    registerBtn: "Register & Enter Guide",
    registerHint: "Registration info is stored locally in your browser for demo purposes.",
    loginHint: "Already have an account? Login directly. No account? Switch to registration.",
    adminLogin: "Admin",
    accountExists: "Account already exists. Please login directly.",
    accountNotFound: "Account not found. Please check and try again.",
    passwordError: "Invalid account or password.",
    passwordMinLength: "Password must be at least 4 characters.",
    passwordMismatch: "Passwords do not match.",
    phoneMismatch: "Phone number does not match.",
    loginSuccess: "Login successful, entering guide...",
    registerSuccess: "Registration successful, entering guide...",
    resetPasswordTitle: "Reset Password",
    resetPasswordDesc: "Enter your account and phone number to verify identity, then set a new password.",
    resetPasswordBtn: "Confirm Reset",
    resetPasswordSuccess: "Password reset successfully. Please login with your new password.",
    // ── Reset Password Modal ──
    resetAccountLabel: "Account",
    resetAccountPlaceholder: "Enter your account",
    resetPhoneLabel: "Phone Number",
    resetPhonePlaceholder: "Enter registered phone number",
    resetNewPasswordLabel: "New Password",
    resetNewPasswordPlaceholder: "At least 4 characters",
    resetConfirmLabel: "Confirm New Password",
    resetConfirmPlaceholder: "Re-enter new password",
    // ── Chat Drawer ──
    chatTitle: "Smart Guide Chat",
    chatPlaceholder: "Ask a question...",
    send: "Send",
    voice: "🎙",
    stop: "■",
    sessionNotEstablished: "Session not established",
    guideStandby: "Guide standing by",
    openChat: "Open chat",
    closeChat: "Close",
    // ── Drawer Direction ──
    dirRTL: "Slide from right",
    dirLTR: "Slide from left",
    dirTTB: "Slide from top",
    dirBTT: "Slide from bottom",
    // ── Status ──
    statusThinking: "THINKING...",
    statusListening: "LISTENING...",
    statusVoiceInput: "VOICE INPUT",
    statusAwaiting: "AWAITING INPUT",
    statusGeneratingRoute: "GENERATING ROUTE",
    statusAnswering: "ANSWERING",
    // ── Avatar Section ──
    interestLabel: "Interests",
    durationLabel: "Duration",
    // ── Interests ──
    interestHistory: "History",
    interestNature: "Nature",
    interestArchitecture: "Architecture",
    interestFood: "Food & Culture",
    // ── Duration ──
    duration2h: "2h",
    duration3h: "3h",
    duration4h: "4h",
    durationFull: "Full Day",
    // ── Messages ──
    msgSystem: "System",
    msgGuide: "Guide",
    msgAI: "Digital Human",
    msgVisitor: "Visitor",
    msgNavigation: "Navigation",
    msgCheckin: "Check-in",
    msgSystemAlert: "System Alert",
    initConnecting: "Welcome to the Smart Scenic Guide. Connecting to knowledge base and AI engine...",
    initFailed: "Initialization failed",
    initFailedHint: "Session initialization failed",
    engineError: "Engine connection error",
    switchVisitor: "Switched visitor: ",
    sessionGone: "Session not found. Please refresh and start again.",
    notHeard: "I didn't catch that. Please try again or type your question.",
    operationFailed: "Operation failed: ",
    requestFailed: "Request failed",
    // ── Route ──
    routeNavTitle: "Route Navigation",
    routePlanning: "Planning route...",
    routeStops: "Spots",
    routeDistance: "Distance",
    routeDuration: "Duration",
    routeExit: "Exit Navigation",
    routeDepart: "Depart",
    routeToFirst: "Go to first spot",
    routeReached: "Arrived",
    routeArrived: "Arrived at \"{name}\"",
    routeSuggestion: "Based on your interests, I suggest \"{title}\". This route takes about {duration} minutes, visiting {stops}. {desc}",
    // ── AR View ──
    arCheckin: "📸 Check In",
    arHistory: "📍 My Trips",
    arSuggestedVisit: "Suggested Visit",
    arSpotType: "Spot Type",
    arBestSeason: "Best Season",
    arSuggestedDuration: "Duration",
    arHistoryEra: "Historical Era",
    arBackToMap: "Back to Map",
    arNoDesc: "No detailed description available.",
    arDirection: "Go {dir} for {dist}",
    arNextDest: "To {name}",
    arGoStraight: "Go straight",
    arNextSpot: "Next spot",
    arDestination: "Destination",
    // ── Weather ──
    weatherFeelsLike: "Feels like",
    weatherHumidity: "Humidity",
    weatherWind: "Wind",
    weatherRange: "Range",
    // ── Rating ──
    ratingPrompt: "Are you satisfied with the guide?",
    ratingLater: "Later",
    ratingThanks: "Thanks for your rating: ",
    ratingLabels: ["", "Very Dissatisfied", "Dissatisfied", "Average", "Satisfied", "Very Satisfied"],
    // ── Check-in ──
    checkinTitle: "📍 My Check-ins",
    checkinCapture: "📸 Check In",
    checkinClose: "Cancel",
    checkinShare: "📤 Share",
    checkinSubmit: "✅ Submit",
    checkinRetake: "Retake",
    checkinEmpty: "No check-ins yet\nStart exploring!",
    checkinWrite: "Write something...",
    checkinSuccess: "✅ Checked in at \"{name}\"!",
    checkinFailed: "Check-in failed",
    checkinLoading: "Loading...",
    checkinBrand: "AI Guide · West Lake",
    checkinDownload: "Scan to experience smart guide",
    // ── Knowledge ──
    hitKnowledge: "Sources: ",
    // ── Export ──
    exportChat: "Export Chat",
    // ── Favorites ──
    arFavorite: "⭐ Favorite",
    favoritesTitle: "⭐ My Favorites",
    favoritesEmpty: "No favorites yet\nTap the star on any spot to save it",
    arFavoritesList: "📋 Favorites",
    // ── Announcements ──
    adminAnnouncements: "Announcements",
    annNew: "New Announcement",
    annTitle: "Title",
    annContent: "Content",
    annActive: "Active",
    annInactive: "Inactive",
    annPriorityHigh: "Urgent",
    annPriorityNormal: "Normal",
    annPublished: "Published",
    annUnpublished: "Unpublished",
    // ── Tour Report ──
    tourReportTitle: "Tour Report",
    tourReportDownload: "Download Report",
    endTour: "End Tour",
    // ── Feedback ──
    feedbackBtn: "Feedback",
    feedbackTitle: "Visitor Feedback",
    feedbackDesc: "Your feedback helps us improve the guide service.",
    feedbackCategory: "Category",
    feedbackTags: "Tags",
    feedbackContent: "Description",
    feedbackContentPlaceholder: "Describe your issue or suggestion...",
    feedbackContact: "Contact (optional)",
    feedbackContactPlaceholder: "Email or phone for follow-up",
    feedbackSubmit: "Submit Feedback",
    // ── Language Toggle ──
    langSwitchEN: "EN",
    langSwitchJA: "JA",
    langSwitchZH: "中",
    // ── Admin ──
    adminTitle: "Admin Dashboard",
    adminKnowledge: "Knowledge Base",
    adminFAQ: "FAQ Management",
    adminRoutes: "Route Management",
    adminUsers: "Admin Management",
    adminVisitorUsers: "Visitor Management",
    adminSettings: "System Settings",
    adminDashboard: "Analytics Dashboard",
    adminAvatar: "Digital Human Avatars",
    adminDocuments: "Document Management",
    // ── Time ──
    today: "Today",
    yesterday: "Yesterday",
    daysAgo: "{n} days ago",
    // ── Misc ──
    noGPS: "No GPS",
    waitingGPS: "Waiting for GPS",
    trackingGPS: "Tracking...",
    accuracyGPS: "Accuracy {n}m",
    simulatedWalk: "Simulated Walk",
    locationRestricted: "Location restricted",
    cannotAccessCamera: "Cannot access camera",
    cameraError: "Cannot access camera: "
  },
  "ja": {
    // ── General ──
    appName: "スマート観光ガイド",
    tagline: "AIデジタルヒューマンガイドシステム",
    welcome: "ようこそ",
    loading: "読み込み中...",
    error: "エラー",
    confirm: "確認",
    cancel: "キャンセル",
    save: "保存",
    delete: "削除",
    edit: "編集",
    close: "閉じる",
    back: "戻る",
    submit: "送信",
    retry: "再試行",
    noData: "データなし",
    // ── Auth ──
    login: "ログイン",
    register: "登録",
    logout: "ログアウト",
    account: "アカウント",
    password: "パスワード",
    name: "氏名",
    phone: "電話番号",
    confirmPassword: "パスワード確認",
    forgotPassword: "パスワードをお忘れですか？",
    loginTitle: "ビジターログイン",
    loginCopy: "登録済みのアカウントでガイドシステムにアクセスし、観光案内、おすすめルート、サービス情報を確認できます。",
    registerTitle: "ビジター登録",
    registerCopy: "初めての方はアカウントを作成してください。登録後、ガイド画面に入ります。",
    adminLoginTitle: "管理者ログイン",
    adminLoginCopy: "管理者アカウントでダッシュボードにアクセスし、ナレッジベースと設定を管理します。",
    loginBtn: "ログインしてガイド開始",
    registerBtn: "登録してガイド開始",
    registerHint: "登録情報はブラウザに保存され、デモ用のアカウント体系です。",
    loginHint: "アカウントがある方は直接ログイン。没有的话切换到登録。",
    adminLogin: "管理者入口",
    accountExists: "このアカウントは既に存在します。ログインしてください。",
    accountNotFound: "アカウントが見つかりません。確認してください。",
    passwordError: "アカウントまたはパスワードが正しくありません。",
    passwordMinLength: "パスワードは4文字以上にしてください。",
    passwordMismatch: "パスワードが一致しません。",
    phoneMismatch: "電話番号が一致しません。",
    loginSuccess: "ログイン成功、ガイドを開始します...",
    registerSuccess: "登録成功、ガイドを開始します...",
    resetPasswordTitle: "パスワードリセット",
    resetPasswordDesc: "登録時のアカウントと電話番号で本人確認を行い、新しいパスワードを設定してください。",
    resetPasswordBtn: "リセット確認",
    resetPasswordSuccess: "パスワードがリセットされました。新しいパスワードでログインしてください。",
    // ── Reset Password Modal ──
    resetAccountLabel: "アカウント",
    resetAccountPlaceholder: "アカウントを入力",
    resetPhoneLabel: "電話番号",
    resetPhonePlaceholder: "登録済みの電話番号を入力",
    resetNewPasswordLabel: "新しいパスワード",
    resetNewPasswordPlaceholder: "4文字以上",
    resetConfirmLabel: "パスワード確認",
    resetConfirmPlaceholder: "新しいパスワードを再入力",
    // ── Chat Drawer ──
    chatTitle: "スマートガイドチャット",
    chatPlaceholder: "質問を入力...",
    send: "送信",
    voice: "🎙",
    stop: "■",
    sessionNotEstablished: "セッション未確立",
    guideStandby: "ガイド待機中",
    openChat: "チャットを開く",
    closeChat: "閉じる",
    // ── Drawer Direction ──
    dirRTL: "右からスライド",
    dirLTR: "左からスライド",
    dirTTB: "上からスライド",
    dirBTT: "下からスライド",
    // ── Status ──
    statusThinking: "思考中...",
    statusListening: "聴取中...",
    statusVoiceInput: "音声入力",
    statusAwaiting: "入力待ち",
    statusGeneratingRoute: "ルート生成中",
    statusAnswering: "回答中",
    // ── Avatar Section ──
    interestLabel: "興味分野",
    durationLabel: "観光時間",
    // ── Interests ──
    interestHistory: "歴史文化",
    interestNature: "自然风光",
    interestArchitecture: "建築芸術",
    interestFood: "グルメ文化",
    // ── Duration ──
    duration2h: "2時間",
    duration3h: "3時間",
    duration4h: "4時間",
    durationFull: "終日",
    // ── Messages ──
    msgSystem: "システム",
    msgGuide: "ガイド",
    msgAI: "デジタルヒューマン",
    msgVisitor: "ビジター",
    msgNavigation: "ナビ",
    msgCheckin: "チェックイン",
    msgSystemAlert: "システム警報",
    initConnecting: "スマート観光ガイドへようこそ。ナレッジベースとAIエンジンに接続中...",
    initFailed: "初期化失敗",
    initFailedHint: "セッションの初期化に失敗しました",
    engineError: "エンジン接続エラー",
    switchVisitor: "ビジター切替：",
    sessionGone: "セッションが見つかりません。ページを更新して再開してください。",
    notHeard: "聞き取れませんでした。もう一度お試しください。",
    operationFailed: "操作失敗：",
    requestFailed: "リクエスト失敗",
    // ── Route ──
    routeNavTitle: "ルートナビ",
    routePlanning: "ルート計画中...",
    routeStops: "スポット",
    routeDistance: "距離",
    routeDuration: "所要時間",
    routeExit: "ナビ終了",
    routeDepart: "出発",
    routeToFirst: "最初のスポットへ",
    routeReached: "到着",
    routeArrived: "「{name}」に到着",
    routeSuggestion: "あなたの興味に基づき、「{title}」をお勧めします。約{duration}分で、{stops}を巡ります。{desc}",
    // ── AR View ──
    arCheckin: "📸 チェックイン",
    arHistory: "📍 旅の記録",
    arSuggestedVisit: "推奨時間",
    arSpotType: "スポットタイプ",
    arBestSeason: "ベストシーズン",
    arSuggestedDuration: "推奨時間",
    arHistoryEra: "歴史的時代",
    arBackToMap: "地図に戻る",
    arNoDesc: "詳細な説明はありません。",
    arDirection: "{dir}へ {dist}",
    arNextDest: "{name}へ",
    arGoStraight: "直進",
    arNextSpot: "次のスポット",
    arDestination: "目的地",
    // ── Weather ──
    weatherFeelsLike: "体感",
    weatherHumidity: "湿度",
    weatherWind: "風速",
    weatherRange: "気温",
    // ── Rating ──
    ratingPrompt: "ガイドサービスに満足しましたか？",
    ratingLater: "後で",
    ratingThanks: "評価ありがとうございます：",
    ratingLabels: ["", "大変不満", "不満", "普通", "満足", "大変満足"],
    // ── Check-in ──
    checkinTitle: "📍 私のチェックイン",
    checkinCapture: "📸 チェックイン",
    checkinClose: "キャンセル",
    checkinShare: "📤 共有",
    checkinSubmit: "✅ 送信",
    checkinRetake: "撮り直し",
    checkinEmpty: "チェックイン記録がありません\nスポットを探索しましょう！",
    checkinWrite: "コメントを書く...",
    checkinSuccess: "✅ 「{name}」でチェックイン成功！",
    checkinFailed: "チェックイン失敗",
    checkinLoading: "読み込み中...",
    checkinBrand: "AIガイド・西湖",
    checkinDownload: "QRコードでスマートガイドを体験",
    // ── Knowledge ──
    hitKnowledge: "参照情報：",
    // ── Export ──
    exportChat: "チャットを保存",
    // ── Favorites ──
    arFavorite: "⭐ お気に入り",
    favoritesTitle: "⭐ お気に入り",
    favoritesEmpty: "お気に入りはまだありません\nスポット詳細のお気に入りボタンをタップ",
    arFavoritesList: "📋 お気に入りリスト",
    // ── Announcements ──
    adminAnnouncements: "お知らせ管理",
    annNew: "新しいお知らせ",
    annTitle: "タイトル",
    annContent: "内容",
    annActive: "有効",
    annInactive: "無効",
    annPriorityHigh: "緊急",
    annPriorityNormal: "通常",
    annPublished: "公開中",
    annUnpublished: "非公開",
    // ── Tour Report ──
    tourReportTitle: "ツアー報告",
    tourReportDownload: "レポートを保存",
    endTour: "ツアー終了",
    // ── Feedback ──
    feedbackBtn: "フィードバック",
    feedbackTitle: "ビジターフィードバック",
    feedbackDesc: "お客様のフィードバックはサービス改善に役立ちます。",
    feedbackCategory: "カテゴリ",
    feedbackTags: "タグ",
    feedbackContent: "詳細な説明",
    feedbackContentPlaceholder: "問題や提案を記述してください...",
    feedbackContact: "連絡先（任意）",
    feedbackContactPlaceholder: "メールまたは電話番号",
    feedbackSubmit: "送信",
    // ── Language Toggle ──
    langSwitchEN: "EN",
    langSwitchJA: "JA",
    langSwitchZH: "中",
    // ── Admin ──
    adminTitle: "管理ダッシュボード",
    adminKnowledge: "ナレッジベース",
    adminFAQ: "FAQ管理",
    adminRoutes: "ルート管理",
    adminUsers: "管理者管理",
    adminVisitorUsers: "ビジター管理",
    adminSettings: "システム設定",
    adminDashboard: "分析ダッシュボード",
    adminAvatar: "デジタルヒューマン",
    adminDocuments: "ドキュメント管理",
    // ── Time ──
    today: "今日",
    yesterday: "昨日",
    daysAgo: "{n}日前",
    // ── Misc ──
    noGPS: "GPSなし",
    waitingGPS: "GPS待ち",
    trackingGPS: "追跡中...",
    accuracyGPS: "精度 {n}m",
    simulatedWalk: "シミュレーション",
    locationRestricted: "位置情報制限",
    cannotAccessCamera: "カメラにアクセスできません",
    cameraError: "カメラアクセスエラー: "
  }
};

let currentLang = localStorage.getItem("scenic_lang") || "zh";
const langListeners = [];

function t(key, params) {
  const dict = I18N_LOCALES[currentLang] || I18N_LOCALES["zh"];
  let value = dict[key] || I18N_LOCALES["zh"][key] || key;
  if (params && typeof value === "string") {
    Object.keys(params).forEach((k) => {
      value = value.replace(new RegExp(`\\{${k}\\}`, "g"), params[k]);
    });
  }
  return value;
}

function setLanguage(lang) {
  if (!I18N_LOCALES[lang]) lang = "zh";
  currentLang = lang;
  localStorage.setItem("scenic_lang", lang);
  applyI18n();
  updateLangToggle();
  langListeners.forEach((fn) => fn(lang));
}

function onLanguageChange(fn) {
  langListeners.push(fn);
}

function getCurrentLang() {
  return currentLang;
}

function updateLangToggle() {
  const btn = document.getElementById("langToggleBtn");
  if (!btn) return;
  if (currentLang === "zh") {
    btn.textContent = "EN";
    btn.title = "Switch to English";
  } else if (currentLang === "en") {
    btn.textContent = "JA";
    btn.title = "日本語に切替";
  } else {
    btn.textContent = "中";
    btn.title = "切换到中文";
  }
}

function toggleLanguage() {
  if (currentLang === "zh") setLanguage("en");
  else if (currentLang === "en") setLanguage("ja");
  else setLanguage("zh");
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val !== key) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        if (el.hasAttribute("placeholder")) {
          el.setAttribute("placeholder", val);
        } else {
          el.textContent = val;
        }
      } else {
        el.textContent = val;
      }
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    el.setAttribute("title", t(key));
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    el.innerHTML = t(key);
  });

  const drawerDirSelect = document.getElementById("drawerDirection");
  if (drawerDirSelect) {
    const opts = drawerDirSelect.options;
    for (let i = 0; i < opts.length; i++) {
      const key = opts[i].getAttribute("data-i18n");
      if (key) opts[i].textContent = t(key);
    }
  }
}

function getLangLocale() {
  return currentLang;
}

// Expose globally
window.I18N = I18N_LOCALES;
window.t = t;
window.setLanguage = setLanguage;
window.getCurrentLang = getCurrentLang;
window.toggleLanguage = toggleLanguage;
window.updateLangToggle = updateLangToggle;
window.applyI18n = applyI18n;
window.onLanguageChange = onLanguageChange;
window.getLangLocale = getLangLocale;

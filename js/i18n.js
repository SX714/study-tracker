const translations = {
  zh: {
    nav_home: "主頁",
    nav_subjects: "學習項目",
    nav_timer: "計時器",
    nav_stats: "統計圖表",
    nav_goals: "目標計畫",
    nav_diary: "日記",
    nav_settings: "設定",
    settings_title: "設定",
    settings_subtitle: "管理 AI 金鑰與計時器預設值",
    lang_label: "顯示語言 Language",
    lang_section_label: "顯示語言 Language",
    ai_settings_title: "Gemini AI 設定",
    btn_save_key: "儲存 Key",
    btn_test_conn: "測試連線",
    btn_clear: "清除",
    pomodoro_title: "番茄鐘預設值",
    pomodoro_focus: "番茄鐘時長（分鐘）",
    pomodoro_short_break: "短休息時長（分鐘）",

    ai_assistant_title: "AI 學習助理",
    ai_tab_current: "目前對話",
    ai_tab_history: "全部歷史",
    ai_placeholder: "輸入問題，Enter 送出...",
    ai_insert_prompt: "選擇學習項目以插入統計數據",

    stats_title: "統計圖表",
    stats_subtitle: "分析你的學習時間與項目分佈",
    range_week: "本週",
    range_month: "本月",
    range_custom: "自訂",
    apply_range: "套用",
    stats_empty_title: "還沒有學習記錄",
    stats_empty_copy: "完成第一段專注，就能在這裡看到學習節奏。",
    stats_empty_action: "前往計時器開始第一段專注",
    chart_daily: "每日學習時間（分項目）",
    chart_weekly: "每週趨勢（小時）",
    chart_subject_distribution: "學習項目時間分佈",
    stats_table_title: "各學習項目統計",
    stats_subject: "學習項目",
    stats_total_time: "總時間",
    stats_sessions: "學習次數",
    stats_average: "平均每次",
    stats_pomodoros: "完成番茄",
    chart_minutes: "分鐘",
    chart_weekly_dataset: "學習時間（小時）",
    session_details: "學習記錄明細",
    clear_all: "清除全部",

    timer_title: "專注計時器",
    timer_subtitle: "番茄鐘或自由計時，開始累積學習時數",
    timer_mode_pomodoro: "番茄鐘",
    timer_mode_free: "自由計時",
    timer_free_phase: "⏱ 自由計時",
    timer_subject_label: "選擇學習項目 *",
    timer_subject_placeholder: "— 請選擇學習項目 —",
    timer_phase_focus: "🍅 專注時間",
    timer_phase_short_break: "☕ 短休息",
    timer_phase_long_break: "🛌 長休息",
    timer_start: "開始",
    timer_pause: "暫停",
    timer_resume: "繼續",
    timer_save: "計入時數",
    timer_reset: "重置",
    timer_session_log: "本次工作階段",
    timer_no_sessions: "尚無完成記錄",
    stats_document_title: "統計圖表 — Study Tracker",
    timer_document_title: "計時器 — Study Tracker",
    footer_text: "© 2025 Study Tracker — 純前端學習追蹤工具"
  },
  en: {
    nav_home: "Home",
    nav_subjects: "Subjects",
    nav_timer: "Timer",
    nav_stats: "Statistics",
    nav_goals: "Goals",
    nav_diary: "Diary",
    nav_settings: "Settings",

    settings_title: "Settings",
    settings_subtitle: "Manage AI key and timer presets",
    lang_label: "Language",
    lang_section_label: "Language",
    ai_settings_title: "Gemini AI Settings",
    btn_save_key: "Save Key",
    btn_test_conn: "Test Connection",
    btn_clear: "Clear",
    pomodoro_title: "Pomodoro Presets",
    pomodoro_focus: "Focus Duration (min)",
    pomodoro_short_break: "Short Break (min)",

    ai_assistant_title: "AI Study Assistant",
    ai_tab_current: "Current Chat",
    ai_tab_history: "History",
    ai_placeholder: "Ask a question, press Enter to send...",
    ai_insert_prompt: "Select a subject to insert stats",

    stats_title: "Statistics",
    stats_subtitle: "Analyze your study time and subject distribution",
    range_week: "This week",
    range_month: "This month",
    range_custom: "Custom",
    apply_range: "Apply",
    stats_empty_title: "No study records yet",
    stats_empty_copy: "Complete your first focus session to see your study rhythm here.",
    stats_empty_action: "Start your first focus session",
    chart_daily: "Daily Study Time by Subject",
    chart_weekly: "Weekly Trend (hours)",
    chart_subject_distribution: "Study Time by Subject",
    stats_table_title: "Subject Statistics",
    stats_subject: "Subject",
    stats_total_time: "Total Time",
    stats_sessions: "Sessions",
    stats_average: "Average per Session",
    stats_pomodoros: "Pomodoros Completed",
    chart_minutes: "Minutes",
    chart_weekly_dataset: "Study Time (hours)",
    session_details: "Study Session Details",
    clear_all: "Clear All",

    timer_title: "Focus Timer",
    timer_subtitle: "Use Pomodoro or free timing to build your study hours",
    timer_mode_pomodoro: "Pomodoro",
    timer_mode_free: "Free Timer",
    timer_free_phase: "⏱ Free Timer",
    timer_subject_label: "Choose a subject *",
    timer_subject_placeholder: "— Select a subject —",
    timer_phase_focus: "🍅 Focus",
    timer_phase_short_break: "☕ Short Break",
    timer_phase_long_break: "🛌 Long Break",
    timer_start: "Start",
    timer_pause: "Pause",
    timer_resume: "Resume",
    timer_save: "Save Session",
    timer_reset: "Reset",
    timer_session_log: "This Session",
    timer_no_sessions: "No completed sessions yet",
    stats_document_title: "Statistics — Study Tracker",
    timer_document_title: "Timer — Study Tracker",
    footer_text: "© 2025 Study Tracker — Front-end study tracker"
  }
};

const uiTextTranslations = {
  "主頁 — Study Tracker": "Home — Study Tracker",
  "學習項目 — Study Tracker": "Subjects — Study Tracker",
  "目標計畫 — Study Tracker": "Goals — Study Tracker",
  "學習日記 — Study Tracker": "Study Diary — Study Tracker",
  "設定 — Study Tracker": "Settings — Study Tracker",
  "🏠 今日學習總覽": "🏠 Today's Overview",
  "今日學習時間": "Today's Study Time",
  "本日累計": "Total Today",
  "本週學習時間": "This Week's Study Time",
  "本週累計": "Total This Week",
  "完成番茄數": "Pomodoros Completed",
  "今日完成": "Completed Today",
  "目標達成率": "Goal Completion",
  "進行中目標": "Active Goals",
  "📋 近期學習記錄": "📋 Recent Study Sessions",
  "查看全部": "View All",
  "尚無學習記錄，": "No study sessions yet, ",
  "開始第一次計時": "start your first session",
  "🎯 進行中目標": "🎯 Active Goals",
  "管理目標": "Manage Goals",
  "尚無目標，": "No goals yet, ",
  "立即新增": "add one now",
  "📖 學習項目管理": "📖 Subject Management",
  "新增、編輯或刪除學習項目": "Add, edit, or remove subjects",
  "＋ 新增學習項目": "＋ Add Subject",
  "新增學習項目": "Add Subject",
  "編輯學習項目": "Edit Subject",
  "項目名稱 *": "Subject Name *",
  "圖示 Emoji": "Emoji Icon",
  "顏色標籤": "Color Label",
  "可直接輸入或調色盤選色": "Enter a color or choose one from the picker",
  "每日目標（分鐘）": "Daily Goal (minutes)",
  "優先等級": "Priority",
  "🔴 高": "🔴 High",
  "🟡 中": "🟡 Medium",
  "🟢 低": "🟢 Low",
  "備註": "Notes",
  "可選填…": "Optional…",
  "尚無學習項目": "No subjects yet",
  "先建立一個科目，開始規劃每段專注時間。": "Create a subject to start planning focus sessions.",
  "＋ 新增第一個學習項目": "＋ Add Your First Subject",
  "🎯 目標計畫": "🎯 Goals",
  "設定每週／每月學習目標，追蹤達成進度": "Set weekly or monthly study goals and track your progress",
  "＋ 新增目標": "＋ Add Goal",
  "新增目標": "Add Goal",
  "編輯目標": "Edit Goal",
  "📌 進行中": "📌 Active",
  "✅ 已完成": "✅ Completed",
  "尚無進行中的目標": "No active goals",
  "尚無已完成目標": "No completed goals",
  "從一個小目標開始，累積每天的學習成果。": "Start with a small goal and build progress each day.",
  "完成目標後，成果會收在這裡。": "Completed goals will appear here.",
  "＋ 新增第一個目標": "＋ Add Your First Goal",
  "目標標題 *": "Goal Title *",
  "例：一月數學衝刺": "e.g. January Math Sprint",
  "對應學習項目": "Subject",
  "所有學習項目總計": "All Subjects",
  "目標時數（分鐘）": "Target Time (minutes)",
  "選填，例：600": "Optional, e.g. 600",
  "週期": "Period",
  "每週": "Weekly",
  "每月": "Monthly",
  "開始日期 *": "Start Date *",
  "結束日期": "End Date",
  "選填": "Optional",
  "取消": "Cancel",
  "儲存": "Save",
  "所有項目": "All Subjects",
  "無期限": "No deadline",
  "📓 學習日記": "📓 Study Diary",
  "記錄每次學習的心得與反思": "Record reflections from each study session",
  "篩選項目：": "Filter by subject:",
  "全部項目": "All Subjects",
  "🗑 清除全部": "🗑 Clear All",
  "還沒有學習日記": "No diary entries yet",
  "完成一次專注後，記下今天的收穫與進度。": "After a focus session, write down what you learned.",
  "⏱ 前往計時器開始專注": "⏱ Start a Focus Session",
  "✏️ 編輯日記": "✏️ Edit Diary Entry",
  "學習內容": "Study Notes",
  "學習內容（選填）": "Study Notes (optional)",
  "輸入學習內容…": "Write about your study session…",
  "進度滿意度（1～10 分）": "How satisfied are you with your progress? (1–10)",
  "✏️ 編輯": "✏️ Edit",
  "🗑️ 刪除": "🗑️ Delete",
  "未知項目": "Unknown Subject",
  "（無心得記錄）": "(No notes)",
  "未設定": "Not set",
  "長休息時長（分鐘）": "Long Break (min)",
  "長休息間隔（每幾輪後）": "Long Break Interval (rounds)",
  "💾 儲存設定": "💾 Save Settings",
  "🎨 外觀設定": "🎨 Appearance",
  "選擇介面的顯示主題。": "Choose the appearance of the interface.",
  "淺色模式": "Light Mode",
  "深色模式": "Dark Mode",
  "跟隨系統": "Follow System",
  "🗂 資料管理": "🗂 Data Management",
  "所有資料儲存於本機瀏覽器 localStorage。清除後無法復原，請謹慎操作。": "All data is stored in this browser's localStorage. Deletion cannot be undone.",
  "📤 匯出資料（JSON）": "📤 Export Data (JSON)",
  "📥 匯入資料（JSON）": "📥 Import Data (JSON)",
  "🗑 清除學習記錄": "🗑 Clear Study Sessions",
  "⚠️ 清除所有資料": "⚠️ Clear All Data",
  "匯入先前備份的 JSON 檔案": "Import a previously exported JSON backup",
  "☁️ 雲端同步": "☁️ Cloud Sync",
  "使用 Google 帳號登入，讓學習項目、學習記錄、目標與日記在多台裝置間同步。": "Sign in with Google to sync subjects, sessions, goals, and diary entries across devices.",
  "設定你的 Firebase 專案金鑰。": "Configure your Firebase project credentials.",
  "登入狀態：": "Status:",
  "尚未登入": "Not signed in",
  "使用 Google 帳號登入": "Sign in with Google",
  "使用 Google 帳號登出": "Sign out of Google",
  "📋 如何取得 Gemini API Key？": "📋 How to get a Gemini API key",
  "Key 僅儲存於你的瀏覽器 localStorage，不會傳送至任何伺服器。": "Your key is stored only in this browser's localStorage and is not sent to any server.",
  "前往": "Go to ",
  "（需登入 Google 帳號）": " (Google sign-in required)",
  "點擊左側選單或頁面上的": "Click the button in the side menu or on the page: ",
  "按鈕": " button",
  "選擇": "Choose ",
  "（建立新專案）或選擇現有的 Google Cloud 專案": " (create a new project) or choose an existing Google Cloud project",
  "系統會自動產生一組 API Key，點擊": "A new API key will be generated. Click ",
  "複製": "Copy",
  "將複製的 Key（格式為": "Paste the copied key (format: ",
  "）貼入上方欄位": ") into the field above",
  "點擊": "Click ",
  "，再點": ", then click ",
  "確認可正常使用": " to verify it works.",
  "⚠️ 請勿將 API Key 分享給他人或提交至公開程式碼倉庫。Gemini API 提供免費配額，一般個人使用不需付費。": "⚠️ Do not share your API key or commit it to a public repository. Gemini API offers a free quota for typical personal use.",
  "登入狀態：": "Sign-in status:",
  "尚未完成目標": "No completed goals",
  "此區間尚無學習記錄": "No study sessions in this range",
  "此區間無記錄": "No sessions in this range",
  "未知": "Unknown",
  "次": "sessions",
  "分": "pts",
  "暫停": "Pause",
  "暫停中": "Paused",
  "重新開始": "Resume",
  "（無訊息）": "(No messages)",
  "尚無歷史話題": "No chat history yet",
  "尚無學習項目，請先至學習項目管理新增。": "No subjects yet. Add one in Subject Management first.",
  "💬 選擇對話方式": "💬 Choose how to chat",
  "開啟新話題": "Start a New Topic",
  "全新開始，不帶入過去對話": "Start fresh without previous messages",
  "延續上次話題": "Continue Previous Topic",
  "載入中…": "Loading…",
  "尚未設定 Gemini API Key": "Gemini API key is not set",
  "前往設定": "Go to Settings",
  "話題：新對話": "Topic: New chat",
  "📊 插入統計": "📊 Insert Stats",
  "✕ 收起": "✕ Collapse",
  "🕘 歷史對話": "🕘 Chat History",
  "查看歷史": "View history",
  "開啟新話題": "Start a new topic",
  "全螢幕": "Fullscreen",
  "還原視窗": "Restore window",
  "讀取科目統計數據": "Load subject statistics",
  "送出": "Send",
  "顯示／隱藏": "Show/hide",
  "選單": "Menu",
  "已登入": "Signed in",
  "頭像": "Profile photo",
  "AI 學習助理": "AI Study Assistant",
  "開啟 AI 助理": "Open AI assistant",
  "今天學了什麼內容？有什麼想記錄的？": "What did you study today? What would you like to record?",
  "請先選擇學習項目！": "Please select a subject first!",
  "尚未開始計時": "The timer has not started yet",
  "計時器正在運行中，離開頁面將中斷計時，確定要離開嗎？": "The timer is running. Leaving will stop it. Are you sure you want to leave?",
  "© 2025 Study Tracker — 純前端學習追蹤工具": "© 2025 Study Tracker — Front-end study tracker",
  "AIza…（從 Google AI Studio 取得）": "AIza… (from Google AI Studio)",
  "設定你的 Firebase 專案金鑰。": "Add your Firebase project credentials.",
  "此區間尚無學習記錄": "No study sessions in this range",
  "番茄": "Pomodoro",
  "自由": "Free",
  "使用 Google 帳號登入，讓學習項目、學習記錄、目標與日記在多台裝置間同步。 需先在": "Sign in with Google to sync subjects, sessions, goals, and diary entries across devices. Configure in ",
  "「💾 儲存 Key」": "“💾 Save Key”",
  "「🔌 測試連線」": "“🔌 Test Connection”",
  "繁體中文": "Traditional Chinese",
  "高": "High",
  "中": "Medium",
  "低": "Low",
  "▶ 計時": "▶ Start Timer",
  "例：數學": "e.g. Mathematics",
  "點擊開啟調色盤": "Click to open the color picker",
  "輸入學習內容…": "Enter study notes…",
  "關閉": "Close",
  "刪除此記錄": "Delete this session",
  "📓 記錄學習內容": "📓 Record Study Notes",
  "跳過": "Skip",
  "💾 儲存日記": "💾 Save Diary Entry",
  "💾 儲存": "💾 Save",
  "下一階段：": "Next phase: ",
  "尚無對話記錄": "No conversation history yet",
  "載入": "Load",
  "刪除": "Delete",
  "未命名話題": "Untitled topic",
  "我": "You",
  "建立新專案": "Create a new project",
  "上傳圖示": "Upload Icon",
  "移除圖片": "Remove Image",
  "圖示已載入": "Icon loaded",
  "已移除自訂圖片": "Custom image removed",
  "請選擇 PNG、JPEG、WebP 或 GIF 圖片。": "Choose a PNG, JPEG, WebP, or GIF image.",
  "圖片大小需小於 5 MB。": "Image must be smaller than 5 MB.",
  "無法讀取圖片，請換一個檔案。": "Could not read the image. Choose another file.",
  "輸入 Emoji 或符號": "Enter an emoji or symbol",
  "Hex 色碼": "Hex color code",
  "選擇日期": "Select date",
  "🍅 番茄": "🍅 Pomodoro",
  "⏱ 自由": "⏱ Free",
  "前往目標計畫 →": "Go to Goals →",
  "新對話": "New chat",
  "歷史話題": "Previous topic",
  "你好！我是 AI 學習助理。": "Hello! I'm your AI study assistant.",
  "有任何學習問題都可以問我～": "Ask me anything about your studies.",
  "新話題已開始！": "A new topic has started!",
  "請輸入你的問題～": "Type your question to get started.",
  "思考中…": "Thinking…",
  "❌ API Key 無效，請至「設定」頁面重新輸入正確的 Gemini API Key。": "❌ Invalid API key. Enter a valid Gemini API key in Settings.",
  "❌ API 配額已用完，請稍後再試或至 Google AI Studio 確認用量。": "❌ API quota exceeded. Try again later or check usage in Google AI Studio.",
  "❌ 權限不足，請確認 API Key 是否已啟用 Gemini API。": "❌ Permission denied. Check that the Gemini API is enabled for this key.",
  "❌ 網路連線失敗，請確認網路後再試。": "❌ Network error. Check your connection and try again.",
  "❌ 請求逾時，請稍後再試。": "❌ Request timed out. Try again later.",
  "🔄 立即同步": "🔄 Sync Now",
  "登出": "Sign Out",
  "✅ 已登入": "✅ Signed in",
  "主頁": "Home",
  "統計圖表": "Statistics",
  "目標計畫": "Goals",
  "日記": "Diary",
  "學習項目": "Subjects",
  "設定": "Settings",
  "計時器": "Timer",
  "尚無學習記錄，": "No study sessions yet, ",
  "確定要刪除這筆日記？": "Delete this diary entry?",
  "確定要刪除這個話題及其所有訊息？": "Delete this topic and all of its messages?",
  "確定要刪除此目標？": "Delete this goal?",
  "請輸入目標標題": "Enter a goal title",
  "請選擇開始日期": "Choose a start date",
  "開始日期不能晚於結束日期": "The start date must be before the end date",
  "確定要刪除此學習記錄？": "Delete this study session?",
  "確定要清除此區間所有學習記錄？此動作無法復原。": "Delete all study sessions in this range? This cannot be undone.",
  "請選擇起訖日期": "Choose a start and end date",
  "確定要刪除此學習項目？相關計時記錄將保留。": "Delete this subject? Related study sessions will be kept.",
  "請輸入項目名稱": "Enter a subject name",
  "✅ 計時器設定已儲存！": "✅ Timer settings saved!",
  "確定要清除所有學習記錄？此動作無法復原。": "Delete all study sessions? This cannot be undone.",
  "✅ 學習記錄已清除": "✅ Study sessions cleared",
  "⚠️ 確定要清除所有資料（學習項目、記錄、目標、AI 對話）？此動作無法復原！": "⚠️ Clear all data (subjects, sessions, goals, and AI chats)? This cannot be undone!",
  "✅ 所有資料已清除，頁面將重新整理。": "✅ All data cleared. The page will reload.",
  "Firebase 尚未初始化，請先設定 FIREBASE_CONFIG。": "Firebase is not initialized. Configure FIREBASE_CONFIG first.",
  "此網域尚未在 Firebase 授權。": "This domain is not authorized in Firebase.",
  "❌ 檔案格式不正確，請使用本工具匯出的 JSON 備份。": "❌ Invalid file format. Use a JSON backup exported by this app.",
  "❌ 無法解析 JSON 檔案，請確認檔案完整性。": "❌ Could not parse the JSON file. Check that the file is intact.",
  "❌ 請先輸入 API Key": "❌ Enter an API key first",
  "✅ 連線成功！Gemini API Key 有效。": "✅ Connection successful! The Gemini API key is valid.",
  "✅ API Key 已儲存": "✅ API key saved",
  "🗑 API Key 已清除": "🗑 API key cleared",
  "🔄 測試中…": "🔄 Testing…",
  "最簡單的方法是將專案部署到 GitHub Pages：": "The easiest option is to deploy the project to GitHub Pages:",
  "本機測試可用 VS Code 的 Live Server 擴充功能。": "For local testing, use the VS Code Live Server extension.",
  "登入失敗：": "Sign-in failed: ",
  "❌ 連線失敗：": "❌ Connection failed: ",
  "❌ 網路錯誤：": "❌ Network error: ",
  "！": "!",
  "？": "?"
};

const textOriginals = new WeakMap();
const textLastTranslations = new WeakMap();
const attributeOriginals = new WeakMap();
const attributeLastTranslations = new WeakMap();
const translatedAttributes = ["placeholder", "title", "aria-label", "alt"];
const userContentSelector = [
  "script", "style", "textarea", "input", "[contenteditable='true']",
  ".diary-card-content", ".diary-card-subject", ".goal-title",
  ".subject-card-title", ".sync-user-name", ".sync-user-email",
  ".subject-name", "#ai-chat-messages", ".ai-history-topic-title",
  ".ai-history-topic-preview"
].join(",");

let currentLang = localStorage.getItem("study_tracker_lang") || "zh";

function translateUiText(text, lang = currentLang) {
  if (lang !== "en") return text;
  const normalized = text.replace(/\s+/g, " ").trim();
  const exact = uiTextTranslations[text] || uiTextTranslations[normalized];
  if (exact) return exact;

  let match = normalized.match(/^共\s*(\d+)\s*筆$/);
  if (match) return `${match[1]} ${Number(match[1]) === 1 ? "entry" : "entries"}`;
  match = normalized.match(/^共\s*(\d+)\s*次$/);
  if (match) return `${match[1]} ${Number(match[1]) === 1 ? "session" : "sessions"}`;
  match = normalized.match(/^(\d+)\s*次$/);
  if (match) return `${match[1]} ${Number(match[1]) === 1 ? "session" : "sessions"}`;
  match = normalized.match(/^優先：(.+)$/);
  if (match) return `Priority: ${translateUiText(match[1], lang)}`;
  match = normalized.match(/^今日：(.+)$/);
  if (match) return `Today: ${match[1]}`;
  match = normalized.match(/^剩\s*(\d+)\s*天$/);
  if (match) return `${match[1]} ${Number(match[1]) === 1 ? "day" : "days"} left`;
  match = normalized.match(/^已於\s*(.+)\s*結束$/);
  if (match) return `Ended ${match[1]}`;
  match = normalized.match(/^還有\s*(\d+)\s*天$/);
  if (match) return `${match[1]} ${Number(match[1]) === 1 ? "day" : "days"} remaining`;
  match = normalized.match(/^登入失敗：(.+)$/);
  if (match) return `Sign-in failed: ${match[1]}`;
  match = normalized.match(/^❌ 連線失敗：(.+)$/);
  if (match) return `❌ Connection failed: ${match[1]}`;
  match = normalized.match(/^❌ 網路錯誤：(.+)$/);
  if (match) return `❌ Network error: ${match[1]}`;
  match = normalized.match(/^❌ 發生錯誤，請稍後再試。（(.+)）$/);
  if (match) return `❌ An error occurred. Try again later. (${match[1]})`;
  match = normalized.match(/^⚠️ 即將到期的未完成目標（(\d+) 項）$/);
  if (match) return `⚠️ ${match[1]} upcoming ${Number(match[1]) === 1 ? "goal" : "goals"}`;
  match = normalized.match(/^(\d+)% 完成$/);
  if (match) return `${match[1]}% complete`;
  match = normalized.match(/^累計 (.+)$/);
  if (match) return `Total ${match[1]}`;
  match = normalized.match(/^✅ 成功匯入 (\d+) 項資料（學習項目、記錄、目標）。頁面將重新整理。$/);
  if (match) return `✅ Imported ${match[1]} data categories (subjects, sessions, and goals). Reloading the page.`;
  match = normalized.match(/^❌ 同步失敗：(.+)$/);
  if (match) return `❌ Sync failed: ${match[1]}`;
  match = normalized.match(/^確定要清除此學習項目的所有日記（共 (\d+) 筆）？此動作無法復原。$/);
  if (match) return `Delete all ${match[1]} diary entries for this subject? This cannot be undone.`;
  match = normalized.match(/^確定要清除所有日記（共 (\d+) 筆）？此動作無法復原。$/);
  if (match) return `Delete all ${match[1]} diary entries? This cannot be undone.`;
  match = normalized.match(/^共\s*(\d+)\s*筆.*此動作無法復原。$/);
  if (match) return `Delete all ${match[1]} entries? This cannot be undone.`;
  match = normalized.match(/^(\d+)\s*分$/);
  if (match) return `${match[1]} pts`;
  match = normalized.match(/^(.+)\s+(\d+)\s*輪對話$/);
  if (match) return `${match[1]} ${match[2]} ${Number(match[2]) === 1 ? "round" : "rounds"}`;
  return text;
}

function shouldTranslateNode(node) {
  const parent = node.parentElement;
  return parent && !parent.closest(userContentSelector) && !parent.closest("[data-i18n]");
}

function translateTextNode(node) {
  if (!shouldTranslateNode(node)) return;
  const value = node.nodeValue;
  const previous = textLastTranslations.get(node);
  let original = textOriginals.get(node);
  if (original === undefined || value !== previous) {
    original = value;
    textOriginals.set(node, original);
  }
  const core = original.trim();
  const translated = core
    ? `${original.match(/^\s*/)?.[0] || ""}${translateUiText(core)}${original.match(/\s*$/)?.[0] || ""}`
    : original;
  if (translated !== value) node.nodeValue = translated;
  textLastTranslations.set(node, translated);
}

function translateElementAttributes(element) {
  if (element.closest(".diary-card-content, .diary-card-subject, .goal-title, .subject-name, .sync-user-name, .sync-user-email, #ai-chat-messages, .ai-history-topic-title, .ai-history-topic-preview")) return;
  translatedAttributes.forEach((attribute) => {
    if (!element.hasAttribute(attribute)) return;
    let originals = attributeOriginals.get(element);
    let lastTranslations = attributeLastTranslations.get(element);
    if (!originals) {
      originals = new Map();
      attributeOriginals.set(element, originals);
    }
    if (!lastTranslations) {
      lastTranslations = new Map();
      attributeLastTranslations.set(element, lastTranslations);
    }
    const value = element.getAttribute(attribute);
    let original = originals.get(attribute);
    if (original === undefined || value !== lastTranslations.get(attribute)) {
      original = value;
      originals.set(attribute, original);
    }
    const translated = translateUiText(original);
    if (translated !== value) element.setAttribute(attribute, translated);
    lastTranslations.set(attribute, translated);
  });
}

function translateSubtree(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) translateTextNode(node);
  if (root.nodeType === Node.ELEMENT_NODE) {
    translateElementAttributes(root);
    root.querySelectorAll("*").forEach(translateElementAttributes);
  }
}

function translatedValueForKey(el, key) {
  const value = translations[currentLang][key];
  if (!value) return;
  if (el.hasAttribute("data-i18n-attribute")) {
    const attribute = el.getAttribute("data-i18n-attribute");
    if (attribute === "placeholder") el.placeholder = value;
    else el.setAttribute(attribute, value);
  } else {
    el.textContent = value;
  }
}

function observeDynamicText() {
  if (!document.body || window._i18nObserver) return;
  window._i18nObserver = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === "characterData") {
        translateTextNode(record.target);
      } else if (record.type === "attributes") {
        translateElementAttributes(record.target);
      } else {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) translateSubtree(node);
        });
      }
    });
  });
  window._i18nObserver.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: translatedAttributes
  });
}

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : "zh";
  localStorage.setItem("study_tracker_lang", currentLang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    translatedValueForKey(el, key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[currentLang][key]) {
      const original = el.getAttribute("data-i18n-placeholder-original")
        || el.getAttribute("placeholder") || "";
      if (!el.hasAttribute("data-i18n-placeholder-original")) {
        el.setAttribute("data-i18n-placeholder-original", original);
      }
      el.placeholder = currentLang === "en"
        ? translations[currentLang][key]
        : el.getAttribute("data-i18n-placeholder-original");
    }
  });

  const langSelect = document.getElementById("lang-select");
  if (langSelect) langSelect.value = currentLang;

  if (document.body) translateSubtree(document.body);
  if (typeof documentTitleOriginal === "undefined") documentTitleOriginal = document.title;
  document.title = translateUiText(documentTitleOriginal);
  observeDynamicText();

  document.documentElement.lang = currentLang === "zh" ? "zh-Hant" : "en";
  document.dispatchEvent(new CustomEvent("studyTrackerLanguageChange", {
    detail: { lang: currentLang }
  }));
}

let documentTitleOriginal;

window.applyLanguage = applyLanguage;
window.getCurrentLanguage = () => currentLang;
window.t = (key) => translations[currentLang]?.[key] || key;
window.translateUiText = translateUiText;
const nativeAlert = window.alert.bind(window);
const nativeConfirm = window.confirm.bind(window);
window.alert = (message) => nativeAlert(translateUiText(String(message)));
window.confirm = (message) => nativeConfirm(translateUiText(String(message)));
window.displaySubjectName = (subject) => {
  if (!subject || currentLang !== "en") return subject?.name || "";
  const builtInNames = {
    "數學|➗": "Mathematics",
    "英文|📖": "English",
    "程式設計|💻": "Programming"
  };
  return builtInNames[`${subject.name}|${subject.emoji}`] || subject.name || "";
};

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);

  const langSelect = document.getElementById("lang-select");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      applyLanguage(e.target.value);
    });
  }
});

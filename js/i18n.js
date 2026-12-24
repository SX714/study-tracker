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
    lang_label: "顯示語言",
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

let currentLang = localStorage.getItem("study_tracker_lang") || "zh";

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : "zh";
  localStorage.setItem("study_tracker_lang", currentLang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[currentLang][key]) {
      el.placeholder = translations[currentLang][key];
    }
  });

  const langSelect = document.getElementById("lang-select");
  if (langSelect) langSelect.value = currentLang;

  document.documentElement.lang = currentLang === "zh" ? "zh-Hant" : "en";
  document.dispatchEvent(new CustomEvent("studyTrackerLanguageChange", {
    detail: { lang: currentLang }
  }));
}

window.applyLanguage = applyLanguage;
window.getCurrentLanguage = () => currentLang;
window.t = (key) => translations[currentLang]?.[key] || key;

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);

  const langSelect = document.getElementById("lang-select");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      applyLanguage(e.target.value);
    });
  }
});

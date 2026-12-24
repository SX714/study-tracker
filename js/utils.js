/**
 * utils.js — Study Tracker 共用工具函式
 * 所有頁面皆引入此檔案
 */

/* ===========================
   localStorage 工具
   =========================== */

/**
 * 讀取 localStorage 資料，若不存在則回傳 fallback
 * @param {string} key
 * @param {*} fallback
 */
function loadData(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * 寫入 localStorage
 * @param {string} key
 * @param {*} value
 */
/** 需要同步至 Firestore 的 localStorage key 集合 */
const _SYNC_KEYS = new Set(['st_subjects', 'st_sessions', 'st_goals', 'st_diary']);

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  // 非同步同步至 Firestore（若使用者已登入且 key 在同步範圍內）
  if (window._firebaseUser && _SYNC_KEYS.has(key)) {
    const uid = window._firebaseUser.uid;
    window._firebaseSync?.syncKey(uid, key, value);
  }
}

/* ===========================
   ID 產生器
   =========================== */

/**
 * 產生簡易唯一 ID（時間戳 + 隨機碼）
 * @returns {string}
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ===========================
   日期工具
   =========================== */

/**
 * 取得 YYYY-MM-DD 格式日期字串
 * @param {Date} date
 * @returns {string}
 */
function toDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * 格式化為繁體中文日期（例：2025/1/1）
 * @param {string|Date} date
 * @returns {string}
 */
function formatDate(date) {
  const locale = window.getCurrentLanguage?.() === 'en' ? 'en-US' : 'zh-TW';
  return new Date(date).toLocaleDateString(locale);
}

/**
 * 取得本週的起訖日期（週一～週日）
 * @returns {{ start: string, end: string }}
 */
function getThisWeekRange() {
  const now = new Date();
  const day = now.getDay() === 0 ? 7 : now.getDay(); // 週日視為第7天
  const start = new Date(now);
  start.setDate(now.getDate() - day + 1);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return { start: toDateStr(start), end: toDateStr(end) };
}

/**
 * 取得本月的起訖日期
 * @returns {{ start: string, end: string }}
 */
function getThisMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end   = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return { start: toDateStr(start), end: toDateStr(end) };
}

/**
 * 判斷某日期字串是否在指定範圍內
 * @param {string} dateStr YYYY-MM-DD
 * @param {string} start   YYYY-MM-DD
 * @param {string} end     YYYY-MM-DD
 * @returns {boolean}
 */
function isInRange(dateStr, start, end) {
  return dateStr >= start && dateStr <= end;
}

/* ===========================
   時間格式化
   =========================== */

/**
 * 將分鐘數轉為 Xh Ym 字串（例：90 → "1h 30m"）
 * @param {number} minutes
 * @returns {string}
 */
function formatMinutes(minutes) {
  minutes = Math.round(minutes || 0);
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

/**
 * 將秒數轉為 Xh Ym Zs 字串（例：3661 → "1h 1m 1s"）
 * 若秒數 < 60 只顯示秒；若無秒餘數省略秒。
 * @param {number} totalSeconds
 * @returns {string}
 */
function formatDuration(totalSeconds) {
  totalSeconds = Math.round(totalSeconds || 0);
  if (totalSeconds <= 0) return '0s';
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  let result = '';
  if (h > 0) result += `${h}h `;
  if (m > 0) result += `${m}m `;
  if (s > 0 || result === '') result += `${s}s`;
  return result.trim();
}

function renderSubjectIcon(subject) {
  const image = subject?.iconImage || '';
  if (/^data:image\/webp;base64,[a-z0-9+/]+=*$/i.test(image)) {
    return `<img class="subject-icon-image" src="${image}" alt="">`;
  }
  const emoji = String(subject?.emoji || '📖')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  return emoji;
}

function subjectIconText(subject, fallback = '') {
  return subject?.emoji || fallback;
}

function getSubjectForRecord(subjects, record) {
  if (!record) return null;
  const subject = subjects.find(item => item.id === record.subjectId);
  if (subject) return subject;
  if (!record.subjectName) return null;
  return {
    id: record.subjectId,
    name: record.subjectName,
    emoji: record.subjectEmoji || '',
    iconImage: record.subjectIconImage || '',
    color: record.subjectColor || ''
  };
}

function subjectSnapshotFields(subject) {
  if (!subject) return {};
  return {
    subjectName: subject.name,
    subjectEmoji: subject.emoji || '',
    subjectIconImage: subject.iconImage || '',
    subjectColor: subject.color || ''
  };
}

window.renderSubjectIcon = renderSubjectIcon;
window.subjectIconText = subjectIconText;
window.getSubjectForRecord = getSubjectForRecord;
window.subjectSnapshotFields = subjectSnapshotFields;

/* ===========================
   導覽列初始化（高亮當前頁面）
   =========================== */

/**
 * 依據當前 URL 為對應的 nav 連結加上 active class
 */
function initNavActive() {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });
}

/* ===========================
   主題（深色模式）
   =========================== */

/**
 * 初始化頁面主題：讀取 st_settings.themeMode，套用或移除 body.dark。
 * 'system'（預設）→ 跟隨 prefers-color-scheme
 * 'dark'           → 強制深色
 * 'light'          → 強制淺色
 * 在 <body> 最頂端呼叫可避免 FOUC。
 */
function initTheme() {
  const settings  = loadData('st_settings', {});
  const mode      = settings.themeMode || 'system';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark    = mode === 'dark' || (mode === 'system' && prefersDark);
  document.body.classList.toggle('dark', isDark);
}

/**
 * 監聽系統主題變更（當 themeMode === 'system' 時才有作用）
 */
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  const settings = loadData('st_settings', {});
  if ((settings.themeMode || 'system') === 'system') initTheme();
});

/**
 * 漢堡選單開關
 */
function initHamburger() {
  const btn = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
}

// 頁面載入後自動初始化導覽列 + 首次訪問預設科目
document.addEventListener('DOMContentLoaded', () => {
  initNavActive();
  initHamburger();
  initDefaultSubjects();
});

/**
 * 首次訪問時預置 3 筆預設學習項目（只在 st_subjects 尚未存在時執行）
 */
function initDefaultSubjects() {
  if (localStorage.getItem('st_subjects') !== null) return; // 已有資料，跳過
  const defaults = [
    { id: generateId(), name: '數學',   emoji: '➗', color: '#4a9eff',
      dailyTargetMinutes: 60,  priority: 'high',   note: '', createdAt: new Date().toISOString() },
    { id: generateId(), name: '英文',   emoji: '📖', color: '#8e44ad',
      dailyTargetMinutes: 45,  priority: 'medium', note: '', createdAt: new Date().toISOString() },
    { id: generateId(), name: '程式設計', emoji: '💻', color: '#27ae60',
      dailyTargetMinutes: 90,  priority: 'high',   note: '', createdAt: new Date().toISOString() },
  ];
  localStorage.setItem('st_subjects', JSON.stringify(defaults));
}

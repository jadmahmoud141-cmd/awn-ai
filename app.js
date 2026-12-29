// Awn (عَوْن) v2.1 — All-in-One Cross-Platform Offline PWA
// Features: Streaming Gemini Flash + Claude API + Ollama, Vision receipts, Hands-Free Voice,
// Android Share Sheet video capture, Drive sync, Pomodoro, Installment & Zakat calculators,
// Account Health Monitor (zero passwords), AES-256 Vault, AES-256 Cross-Device Sync.
'use strict';

const STORAGE_KEY = 'awn_personal_ai_pwa_v2';
const THEME_KEY = 'awn_theme_pref';

const AGENTS = [
  { id: 'general', name: 'عَوْن العام', role: 'وكيلك الشخصي العام لإدارة يومك ومهامك ومصالحك باللهجة المصرية العملية.' },
  { id: 'research', name: 'باحث ومُلخّص', role: 'متخصص في تلخيص المقالات والنصوص الطويلة وتنظيم الأفكار في نقاط واضحة.' },
  { id: 'finance', name: 'مدير مالي', role: 'متخصص في تنظيم الميزانية بالجنيه المصري، تقليل الاشتراكات، وخطط التوفير الذكية.' },
  { id: 'security', name: 'حارس أمان', role: 'متخصص في حماية حسابات فيسبوك وإنستجرام وواتساب وكشف رسائل النصب والتصيّد.' },
  { id: 'social', name: 'مساعد محتوى', role: 'متخصص في كتابة بوستات، كابشن، أفكار ريلز، وردود احترافية على العملاء.' },
  { id: 'english', name: 'مدرّس إنجليزي', role: 'مدرّس إنجليزي صبور يشرح بالمصري ويصحح الجمل بلطف مع أمثلة يومية.' }
];

const CITIES = {
  cairo: { name: 'القاهرة', lat: 30.0444, lng: 31.2357, tz: 2, fajr: 19.5, isha: 17.5 },
  giza: { name: 'الجيزة', lat: 30.0131, lng: 31.2089, tz: 2, fajr: 19.5, isha: 17.5 },
  alex: { name: 'الإسكندرية', lat: 31.2001, lng: 29.9187, tz: 2, fajr: 19.5, isha: 17.5 },
  mansoura: { name: 'المنصورة', lat: 31.0409, lng: 31.3785, tz: 2, fajr: 19.5, isha: 17.5 },
  tanta: { name: 'طنطا', lat: 30.7865, lng: 31.0004, tz: 2, fajr: 19.5, isha: 17.5 },
  portsaid: { name: 'بورسعيد', lat: 31.2653, lng: 32.3019, tz: 2, fajr: 19.5, isha: 17.5 },
  asyut: { name: 'أسيوط', lat: 27.1809, lng: 31.1837, tz: 2, fajr: 19.5, isha: 17.5 },
  luxor: { name: 'الأقصر', lat: 25.6872, lng: 32.6396, tz: 2, fajr: 19.5, isha: 17.5 },
  aswan: { name: 'أسوان', lat: 24.0889, lng: 32.8998, tz: 2, fajr: 19.5, isha: 17.5 },
  sharm: { name: 'شرم الشيخ', lat: 27.9158, lng: 34.3300, tz: 2, fajr: 19.5, isha: 17.5 },
  riyadh: { name: 'الرياض', lat: 24.7136, lng: 46.6753, tz: 3, fajr: 18.5, isha: 18.5 },
  dubai: { name: 'دبي', lat: 25.2048, lng: 55.2708, tz: 4, fajr: 18.2, isha: 18.2 },
  amman: { name: 'عمّان', lat: 31.9454, lng: 35.9284, tz: 3, fajr: 18.0, isha: 18.0 }
};

const DEFAULT_SECURITY_ITEMS = [
  { id: 'fb_sessions', done: false, title: 'مراجعة الأجهزة اللي فاتحة حساب فيسبوك', desc: 'اقفل أي جهاز قديم ما تعرفوش من مركز حسابات Meta.', url: 'https://accountscenter.meta.com/password_and_security', linkLabel: 'إعدادات Meta' },
  { id: 'fb_2fa', done: false, title: 'تفعيل المصادقة الثنائية (2FA) لفيسبوك وإنستجرام', desc: 'استخدم تطبيق مصادقة (Authenticator) لحماية كاملة.', url: 'https://accountscenter.meta.com/password_and_security/two_factor', linkLabel: 'تفعيل 2FA' },
  { id: 'fb_privacy', done: false, title: 'فحص الخصوصية في فيسبوك (Privacy Checkup)', desc: 'حدد مين يشوف بوستاتك ورقم تليفونك وقائمة أصحابك.', url: 'https://www.facebook.com/privacy/checkup/', linkLabel: 'فتح الفحص' },
  { id: 'fb_apps', done: false, title: 'مسح التطبيقات والألعاب القديمة المربوطة بفيسبوك', desc: 'احذف أي تطبيق قديم عشان توقف وصوله لبياناتك.', url: 'https://www.facebook.com/settings?tab=applications', linkLabel: 'التطبيقات' },
  { id: 'ig_activity', done: false, title: 'تنظيف نشاط إنستجرام والرسائل المزعجة', desc: 'امسح الكومنتات أو الحسابات المزعجة وراجع الخصوصية.', url: 'https://www.instagram.com/your_activity/', linkLabel: 'إنستجرام' },
  { id: 'google_sec', done: false, title: 'تأمين إيميل جوجل (Gmail) ومراجعة الأجهزة', desc: 'الإيميل هو مفتاح كل حساباتك — أمّنه أولاً.', url: 'https://myaccount.google.com/security', linkLabel: 'أمان Google' },
  { id: 'wa_pin', done: false, title: 'تفعيل التحقق بخطوتين (PIN) على واتساب', desc: 'واتساب ← الإعدادات ← الحساب ← التحقق بخطوتين.', url: 'https://faq.whatsapp.com/', linkLabel: 'شرح رسمي' },
  { id: 'bitwarden_tip', done: false, title: 'تثبيت مدير باسوردات رسمي مجاني (Bitwarden)', desc: 'أفضل أداة مجانية ومفتوحة المصدر لمزامنة الباسوردات.', url: 'https://bitwarden.com/', linkLabel: 'Bitwarden' }
];

const DEFAULT_MONITORED_ACCOUNTS = [
  { id: 'acc_fb', name: 'فيسبوك الشخصي', handle: '', twoFa: false, lastCheck: '', lastPassChange: '' },
  { id: 'acc_ig', name: 'إنستجرام', handle: '', twoFa: false, lastCheck: '', lastPassChange: '' },
  { id: 'acc_wa', name: 'واتساب', handle: '', twoFa: false, lastCheck: '', lastPassChange: '' },
  { id: 'acc_gm', name: 'Gmail الأساسي', handle: '', twoFa: false, lastCheck: '', lastPassChange: '' }
];

const APPS_DATA = [
  { name: 'فيسبوك', status: 'حماية يدوية آمنة', note: 'لا تضع باسوردك في أي بوت لتفادي الحظر — استخدم الفحص الرسمي.', url: 'https://www.facebook.com/privacy/checkup/', color: 'var(--link)' },
  { name: 'إنستجرام', status: 'حماية يدوية آمنة', note: 'مراجعة نشاطك وأجهزة الدخول من مركز الحسابات الرسمي.', url: 'https://accountscenter.meta.com/', color: 'var(--warning)' },
  { name: 'واتساب', status: 'رسمي + PIN', note: 'فعّل التحقق بخطوتين لحماية حسابك من الاختطاف.', url: 'https://faq.whatsapp.com/', color: 'var(--success)' },
  { name: 'ماسنجر', status: 'مراجعة الأمان', note: 'راجع الأجهزة المرتبطة والمحادثات المشفّرة.', url: 'https://accountscenter.meta.com/password_and_security', color: 'var(--primary)' },
  { name: 'Gmail / جوجل', status: 'أمان وتنظيم', note: 'افحص التطبيقات المربوطة بإيميلك وامسح أي صلاحية قديمة.', url: 'https://myaccount.google.com/permissions', color: 'var(--warning)' },
  { name: 'Google Drive', status: 'أرشيف الفيديوهات', note: 'اربط مجلد الفيديوهات الخاص بيك وحمّل بأمر yt-dlp أو بوت تليجرام.', internal: 'videos', color: 'var(--success)' }
];

const DEFAULT_SKILLS = [
  { id: 'sk1', name: 'تلخيص نص أو خبر', prompt: 'لخّصلي الموضوع الجاي في 5 نقاط قصيرة ومفيدة بالمصري:' },
  { id: 'sk2', name: 'رد واتساب محترم', prompt: 'اكتبلي رد واتساب قصير ومحترم بالمصري أقول فيه:' },
  { id: 'sk3', name: 'خطة أسبوعية منظمة', prompt: 'اعمل لي خطة أسبوعية واقعية وبسيطة عشان أنجز:' },
  { id: 'sk4', name: 'مراجعة اشتراكاتي وميزانيتي', prompt: 'لخصلي مصاريفي واشتراكاتي وقولي أوفّر إزاي؟' },
  { id: 'sk5', name: 'فكرة ريل أو بوست', prompt: 'اقترح 3 أفكار بوست أو ريل جذابة عن:' },
  { id: 'sk6', name: 'تمرين إنجليزي يومي', prompt: 'ادّيني جملة إنجليزي مفيدة للحياة اليومية وترجمها بالمصري واسألني أرد عليها.' }
];

const QUICK_TEMPLATES = [
  { title: 'رد واتساب سريع ومهذب', text: 'السلام عليكم، وصلتني رسالتك وهرد عليك بالتفاصيل في أقرب وقت إن شاء الله. شكراً لتفهمك!' },
  { title: 'الاستفسار عن سعر أو عرض', text: 'أهلاً بحضرتك، ممكن تفاصيل السعر النهائي ومدة التسليم وهل في ضمان أو مصاريف شحن إضافية؟' },
  { title: 'الاعتذار عن موعد بلطف', text: 'بعتذر جداً لحضرتك، حصل ظرف طارئ ومش هقدر أحضر في الموعد المحدد. نقدر نحدد وقت تاني مناسب ليك؟' },
  { title: 'تذكير لطيف بمبلغ مالي', text: 'مساء الخير يا فندم، حبيت أفكّر حضرتك بالمبلغ المتفق عليه وقت ما يكون مناسب ليك. شكراً مقدماً!' }
];

const DEFAULT_HABITS = [
  { id: 'h1', name: 'أذكار الصباح والمساء', doneDate: '', streak: 0 },
  { id: 'h2', name: 'شرب 8 كوبايات مية', doneDate: '', streak: 0 },
  { id: 'h3', name: 'رياضة أو مشي 20 دقيقة', doneDate: '', streak: 0 },
  { id: 'h4', name: 'مذاكرة إنجليزي 15 دقيقة', doneDate: '', streak: 0 },
  { id: 'h5', name: 'قراءة أو فيديو مفيد', doneDate: '', streak: 0 },
  { id: 'h6', name: 'مراجعة مصاريف اليوم', doneDate: '', streak: 0 }
];

function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
function nowIso() { return new Date().toISOString(); }
function todayKey() { return new Date().toISOString().slice(0, 10); }
function formatTime() { return new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }); }
function formatTimeFull() { return new Date().toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }); }
function daysSince(isoOrDate) {
  if (!isoOrDate) return Infinity;
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return Infinity;
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}

function defaultState() {
  return {
    activeAgent: 'general',
    city: 'cairo',
    handsFree: false,
    prayerNotify: false,
    pomoSessions: 0,
    pomoDate: todayKey(),
    tasks: [
      { id: uid(), title: 'راجع الأجهزة اللي فاتحة حساب فيسبوك من «الحسابات والأمان»', category: 'أمان', priority: 'high', status: 'open', createdAt: nowIso() },
      { id: uid(), title: 'اربط مجلد Google Drive في قسم «فيديوهاتي ودرايف»', category: 'شغل', priority: 'normal', status: 'open', createdAt: nowIso() },
      { id: uid(), title: 'حدد سقف مصاريفك الشهري وهدف التوفير في «ذاكرتي وميزانيتي»', category: 'فلوس', priority: 'normal', status: 'open', createdAt: nowIso() }
    ],
    approvals: [],
    memories: [{ id: uid(), text: 'أحب الردود المختصرة والعملية باللهجة المصرية.', createdAt: nowIso() }],
    expenses: [{ id: uid(), title: 'مثال: باقة إنترنت منزلي', amount: 300, type: 'subscription', createdAt: nowIso() }],
    budgetCap: 5000,
    savingsGoal: { name: 'هدف توفير', target: 10000, current: 0 },
    videos: [],
    driveFolderUrl: '',
    shopping: [],
    skills: DEFAULT_SKILLS.map((x) => ({ ...x })),
    habits: DEFAULT_HABITS.map((x) => ({ ...x })),
    monitoredAccounts: DEFAULT_MONITORED_ACCOUNTS.map((x) => ({ ...x })),
    securityChecklist: DEFAULT_SECURITY_ITEMS.map((x) => ({ ...x })),
    chat: [{
      role: 'assistant',
      text: 'أهلاً بيك يا بطل! تم ترقية «عَوْن» للإصدار v2.1:\n• رد فائق السرعة (Streaming لحظي) + دعم Claude API وGemini Flash وOllama\n• تصوير الفواتير والمنتجات (زر «صورة» جنب الشات)\n• مشاركة أي فيديو من YouTube/TikTok/Facebook مباشرة ← عَوْن\n• رد صوتي تلقائي (Hands-Free) + تنبيهات مواقيت الصلاة\n• لوحة مراقبة حساباتك (2FA + آخر مراجعة) بدون حفظ أي باسورد\n• مؤقت تركيز Pomodoro + حاسبة الأقساط والزكاة + مزامنة مشفّرة AES-256!',
      time: formatTime()
    }],
    auditLog: [{ id: uid(), text: 'تم تشغيل عَوْن v2.1 الشامل.', time: formatTimeFull() }],
    settings: {
      aiMode: 'auto',
      geminiKey: '',
      geminiModel: 'gemini-2.5-flash',
      claudeKey: '',
      claudeModel: 'claude-haiku-4-5-20251001',
      ollamaUrl: 'http://localhost:11434',
      ollamaModel: 'gemma3:4b'
    },
    vaultMeta: null
  };
}

let state = loadState();
let taskFilter = 'all';
let videoFilter = 'all';
let undoStack = null;
let vaultKey = null;
let vaultEntries = [];
let recognition = null;
let isListening = false;
let deferredInstallPrompt = null;
let pendingImage = null; // { mimeType, base64, dataUrl, name }
let lastNotifiedPrayer = '';

// Pomodoro runtime state
let pomoDurationMin = 25;
let pomoRemainingSec = 25 * 60;
let pomoInterval = null;
let pomoLabelText = 'شغل عميق';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('awn_personal_ai_pwa_v1');
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const def = defaultState();
    return {
      ...def,
      ...parsed,
      settings: { ...def.settings, ...(parsed.settings || {}) },
      savingsGoal: { ...def.savingsGoal, ...(parsed.savingsGoal || {}) },
      securityChecklist: Array.isArray(parsed.securityChecklist) && parsed.securityChecklist.length ? parsed.securityChecklist : def.securityChecklist,
      monitoredAccounts: Array.isArray(parsed.monitoredAccounts) ? parsed.monitoredAccounts : def.monitoredAccounts,
      videos: Array.isArray(parsed.videos) ? parsed.videos : [],
      shopping: Array.isArray(parsed.shopping) ? parsed.shopping : [],
      skills: Array.isArray(parsed.skills) && parsed.skills.length ? parsed.skills : def.skills,
      habits: Array.isArray(parsed.habits) && parsed.habits.length ? parsed.habits : def.habits
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast('تعذّر الحفظ — قد تكون مساحة التخزين ممتلئة.'); }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function logAudit(text) {
  state.auditLog.unshift({ id: uid(), text, time: formatTimeFull() });
  if (state.auditLog.length > 80) state.auditLog = state.auditLog.slice(0, 80);
  saveState();
  renderAuditLog();
}

function copyText(txt, label) {
  navigator.clipboard?.writeText(txt).then(() => showToast(`تم نسخ ${label}`)).catch(() => showToast('تعذّر النسخ تلقائياً'));
}

// Universal File Save (Native Android APK bridge + Web Blob download)
function downloadOrSaveFile(filename, content, mimeType) {
  if (window.AwnAndroid && typeof window.AwnAndroid.saveFile === 'function') {
    window.AwnAndroid.saveFile(filename, content, mimeType);
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mimeType }));
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}

// Theme
function applyTheme(theme) {
  if (theme === 'dark' || theme === 'light') document.documentElement.setAttribute('data-theme', theme);
  else document.documentElement.removeAttribute('data-theme');
  const btn = document.getElementById('btnTheme');
  if (btn) btn.textContent = theme === 'dark' ? 'فاتح' : 'داكن';
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const next = cur ? (cur === 'dark' ? 'light' : 'dark') : (prefersDark ? 'light' : 'dark');
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

// PWA Install
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById('btnNativeInstall')?.classList.remove('hidden');
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  document.getElementById('btnInstallHeader')?.classList.add('hidden');
  closeInstallModal();
  showToast('تم تثبيت «عَوْن» بنجاح!');
});
function openInstallModal() { document.getElementById('installModal').classList.remove('hidden'); }
function closeInstallModal() { document.getElementById('installModal').classList.add('hidden'); }
async function triggerNativeInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById('btnNativeInstall')?.classList.add('hidden');
}

// Navigation
function switchTab(name) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
  const target = document.getElementById('tab-' + name);
  if (!target) return;
  target.classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === name));
  if (name === 'vault') renderVaultView();
  if (name === 'daily') renderPrayers();
  if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
}

// ====== INCOMING SHARE SHEET HANDLER (YouTube / TikTok / Facebook -> Videos & Drive) ======
function handleSharedIncoming() {
  const params = new URLSearchParams(location.search);
  const rawJoined = [params.get('url') || '', params.get('text') || '', params.get('shared') || ''].join(' ').trim();
  if (!rawJoined) return false;
  const match = rawJoined.match(/(https?:\/\/[^\s]+)/i);
  if (!match) return false;
  const sharedUrl = match[1];
  const rawTitle = (params.get('title') || '').trim() || rawJoined.replace(sharedUrl, '').trim() || (detectPlatform(sharedUrl) + ' — فيديو مُشارَك');
  if (!state.videos.some((v) => v.url === sharedUrl)) {
    state.videos.unshift({ id: uid(), url: sharedUrl, title: rawTitle.slice(0, 90), category: guessVideoCategory(sharedUrl), status: 'pending', createdAt: nowIso() });
    logAudit(`استقبل فيديو عبر المشاركة: ${rawTitle.slice(0, 45)}`);
    saveState();
  }
  history.replaceState(null, '', location.pathname + '#videos');
  renderVideos();
  updateStats();
  switchTab('videos');
  showToast('تم حفظ الفيديو المُشارَك في «فيديوهاتي ودرايف»!');
  return true;
}

// ====== ASTRONOMICAL PRAYER TIMES (OFFLINE) ======
function rad(d) { return d * Math.PI / 180; }
function deg(r) { return r * 180 / Math.PI; }
function fixHour(h) { return ((h % 24) + 24) % 24; }

function computePrayerTimes(cityKey, dateObj = new Date()) {
  const c = CITIES[cityKey] || CITIES.cairo;
  const year = dateObj.getFullYear(), month = dateObj.getMonth() + 1, day = dateObj.getDate();
  const jd = Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day - 1524.5;
  const d = jd - 2451545.0;
  const g = ((357.529 + 0.98560028 * d) % 360 + 360) % 360;
  const q = ((280.459 + 0.98564736 * d) % 360 + 360) % 360;
  const L = ((q + 1.915 * Math.sin(rad(g)) + 0.020 * Math.sin(rad(2 * g))) % 360 + 360) % 360;
  const e = 23.439 - 0.00000036 * d;
  const ra = deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15;
  const decl = deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L))));
  const eqt = q / 15 - ((ra % 24) + 24) % 24;
  const noon = fixHour(12 + c.tz - c.lng / 15 - eqt);

  function sunAngleTime(angle, isAfterNoon) {
    const cosH = (-Math.sin(rad(angle)) - Math.sin(rad(c.lat)) * Math.sin(rad(decl))) / (Math.cos(rad(c.lat)) * Math.cos(rad(decl)));
    if (cosH > 1 || cosH < -1) return noon;
    const h = deg(Math.acos(cosH)) / 15;
    return fixHour(isAfterNoon ? noon + h : noon - h);
  }
  function asrTime() {
    const angle = -deg(Math.atan(1 / (1 + Math.tan(Math.abs(rad(c.lat - decl))))));
    return sunAngleTime(angle, true);
  }

  return [
    { key: 'fajr', name: 'الفجر', time: sunAngleTime(c.fajr, false) },
    { key: 'sunrise', name: 'الشروق', time: sunAngleTime(0.833, false) },
    { key: 'dhuhr', name: 'الظهر', time: noon },
    { key: 'asr', name: 'العصر', time: asrTime() },
    { key: 'maghrib', name: 'المغرب', time: sunAngleTime(0.833, true) },
    { key: 'isha', name: 'العشاء', time: sunAngleTime(c.isha, true) }
  ];
}

function fmtHour(h) {
  const totalMin = Math.round(fixHour(h) * 60);
  const hh = Math.floor(totalMin / 60) % 24;
  const mm = totalMin % 60;
  return `${hh % 12 || 12}:${String(mm).padStart(2, '0')} ${hh >= 12 ? 'م' : 'ص'}`;
}

function getNextPrayerInfo() {
  const list = computePrayerTimes(state.city);
  const now = new Date();
  const nowHrs = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  const next = list.find((p) => p.key !== 'sunrise' && p.time > nowHrs) || { ...list[0], tomorrow: true };
  const diffMin = Math.round((next.time - nowHrs + (next.tomorrow ? 24 : 0)) * 60);
  return { list, next, diffMin, diffText: `${Math.floor(diffMin / 60) > 0 ? Math.floor(diffMin / 60) + ' س ' : ''}${diffMin % 60} د` };
}

function changeCity(val) { state.city = val; saveState(); renderPrayers(); renderBriefing(); }

async function togglePrayerNotifications() {
  if (!state.prayerNotify) {
    if (!('Notification' in window)) {
      showToast('متصفحك لا يدعم الإشعارات — هينبّهك صوتياً جوه التطبيق.');
      state.prayerNotify = true;
    } else {
      const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
      if (perm !== 'granted') { showToast('اسمح بالإشعارات من المتصفح عشان يوصلك التنبيه.'); return; }
      state.prayerNotify = true;
      showToast('تم تفعيل تنبيهات الصلاة (قبل الأذان بـ 5 دقائق)!');
    }
  } else {
    state.prayerNotify = false;
    showToast('تم إيقاف تنبيهات الصلاة.');
  }
  saveState();
  renderPrayerNotifyBtn();
}
function renderPrayerNotifyBtn() {
  const btn = document.getElementById('btnPrayerNotify');
  if (!btn) return;
  btn.classList.toggle('on', !!state.prayerNotify);
  btn.textContent = `تنبيهات الصلاة: ${state.prayerNotify ? 'شغّال' : 'مقفول'}`;
}
function checkPrayerNotification() {
  if (!state.prayerNotify) return;
  const { next, diffMin } = getNextPrayerInfo();
  const key = `${todayKey()}_${next.key}`;
  if (diffMin <= 5 && diffMin >= 0 && lastNotifiedPrayer !== key) {
    lastNotifiedPrayer = key;
    playBeep();
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('عَوْن — تنبيه الصلاة', { body: `باقي ${diffMin} دقيقة على صلاة ${next.name} (${fmtHour(next.time)})` });
    } else {
      showToast(`تنبيه الصلاة: باقي ${diffMin} د على ${next.name}`);
    }
  }
}

function renderPrayers() {
  const sel = document.getElementById('citySelect');
  if (sel) sel.value = state.city || 'cairo';
  renderPrayerNotifyBtn();
  const { list, next, diffText } = getNextPrayerInfo();
  const cityName = (CITIES[state.city] || CITIES.cairo).name;
  document.getElementById('nextPrayerBanner').textContent = `الصلاة القادمة في ${cityName}: ${next.name} (${fmtHour(next.time)}) — متبقي ${diffText}`;
  document.getElementById('prayerGrid').innerHTML = list.map((p) => `
    <div class="prayer-box ${p.key === next.key ? 'next' : ''}">
      <div class="prayer-name">${p.name}</div>
      <div class="prayer-time">${fmtHour(p.time)}</div>
    </div>`).join('');
}

// ====== POMODORO FOCUS TIMER ======
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.value = 0.12;
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, 350);
  } catch {}
}
function renderPomodoro() {
  if (state.pomoDate !== todayKey()) { state.pomoDate = todayKey(); state.pomoSessions = 0; saveState(); }
  const m = Math.floor(pomoRemainingSec / 60);
  const s = pomoRemainingSec % 60;
  document.getElementById('pomoDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  document.getElementById('pomoLabel').textContent = pomoLabelText;
  document.getElementById('pomoSessionsCount').textContent = state.pomoSessions || 0;
  document.getElementById('btnPomoStart').textContent = pomoInterval ? 'إيقاف مؤقت' : 'ابدأ التركيز';
}
function setPomodoroMode(min, label, btn) {
  if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
  pomoDurationMin = min;
  pomoRemainingSec = min * 60;
  pomoLabelText = label;
  document.querySelectorAll('[data-pomo]').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderPomodoro();
}
function togglePomodoro() {
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
    renderPomodoro();
    return;
  }
  pomoInterval = setInterval(() => {
    pomoRemainingSec--;
    if (pomoRemainingSec <= 0) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      pomoRemainingSec = 0;
      playBeep();
      if (pomoDurationMin >= 20) {
        state.pomoSessions = (state.pomoSessions || 0) + 1;
        state.pomoDate = todayKey();
        saveState();
        logAudit('أكمل جلسة تركيز (Pomodoro) كاملة!');
      }
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('عَوْن — انتهت الجلسة!', { body: `${pomoLabelText} خلصت — عاش يا بطل!` });
      }
      showToast(`خلصت جلسة «${pomoLabelText}»! عاش يا بطل!`);
      pomoRemainingSec = pomoDurationMin * 60;
    }
    renderPomodoro();
  }, 1000);
  renderPomodoro();
}
function resetPomodoro() {
  if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
  pomoRemainingSec = pomoDurationMin * 60;
  renderPomodoro();
}

// ====== INSTALLMENT & ZAKAT CALCULATORS ======
function calcInstallment() {
  const price = parseFloat(document.getElementById('instPrice').value) || 0;
  const down = parseFloat(document.getElementById('instDown').value) || 0;
  const months = Math.max(1, parseInt(document.getElementById('instMonths').value, 10) || 12);
  const monthly = parseFloat(document.getElementById('instMonthly').value) || 0;
  if (!(price > 0) || !(monthly > 0)) {
    ['instTotal', 'instExtra', 'instPct', 'instFinanced'].forEach((id) => { document.getElementById(id).textContent = '—'; });
    return;
  }
  const financed = Math.max(0, price - down);
  const total = down + monthly * months;
  const extra = total - price;
  const pct = price > 0 ? Math.round((extra / price) * 1000) / 10 : 0;
  document.getElementById('instTotal').textContent = Math.round(total).toLocaleString('ar-EG') + ' ج.م';
  document.getElementById('instExtra').textContent = Math.round(extra).toLocaleString('ar-EG') + ' ج.م';
  document.getElementById('instPct').textContent = pct + '%';
  document.getElementById('instFinanced').textContent = Math.round(financed).toLocaleString('ar-EG') + ' ج.م';
}
function calcZakat() {
  const goldPrice = parseFloat(document.getElementById('zakatGoldPrice').value) || 0;
  const cash = parseFloat(document.getElementById('zakatCash').value) || 0;
  const assets = parseFloat(document.getElementById('zakatAssets').value) || 0;
  const debt = parseFloat(document.getElementById('zakatDebt').value) || 0;
  const nisab = goldPrice * 85;
  const net = Math.max(0, cash + assets - debt);
  const box = document.getElementById('zakatResult');
  if (goldPrice <= 0) { box.className = 'alert alert-warning small'; box.textContent = 'اكتب سعر جرام الذهب عيار 24 لحساب النصاب.'; return; }
  if (net >= nisab && nisab > 0) {
    const zakat = net * 0.025;
    box.className = 'alert alert-warning small';
    box.innerHTML = `<div class="bold text-warning">تجب الزكاة!</div>صافي المال: <strong>${Math.round(net).toLocaleString('ar-EG')} ج.م</strong> • النصاب (85 جم ذهب): <strong>${Math.round(nisab).toLocaleString('ar-EG')} ج.م</strong><br/>مقدار الزكاة (2.5%): <strong class="text-success">${Math.round(zakat).toLocaleString('ar-EG')} ج.م</strong>`;
  } else {
    box.className = 'alert alert-success small';
    box.innerHTML = `صافي المال: <strong>${Math.round(net).toLocaleString('ar-EG')} ج.م</strong> أقل من النصاب (<strong>${Math.round(nisab).toLocaleString('ar-EG')} ج.م</strong>) — لا تجب الزكاة حالياً.`;
  }
}

// ====== MORNING BRIEFING + TTS ======
function buildBriefingText() {
  const openTasks = state.tasks.filter((t) => t.status !== 'done').length;
  const pendingVids = state.videos.filter((v) => v.status !== 'saved').length;
  const deals = state.shopping.filter((s) => Number(s.current) <= Number(s.target)).length;
  const spend = state.expenses.reduce((s, e) => s + Number(e.amount), 0);
  const { next, diffText } = getNextPrayerInfo();
  const cityName = (CITIES[state.city] || CITIES.cairo).name;
  const warnAccs = (state.monitoredAccounts || []).filter((a) => !a.twoFa || daysSince(a.lastCheck) > 30).length;
  let txt = `عندك ${openTasks} مهام مفتوحة، و${pendingVids} فيديوهات بانتظار درايف، ومصاريفك المسجلة ${spend.toLocaleString('ar-EG')} جنيه.`;
  if (warnAccs > 0) txt += ` وتنبيه أمان: ${warnAccs} حساب محتاج مراجعة.`;
  if (deals > 0) txt += ` وبشرى حلوة: ${deals} منتج وصل للسعر المستهدف!`;
  txt += ` والصلاة القادمة في ${cityName}: ${next.name} بعد ${diffText}.`;
  return txt;
}
function renderBriefing() {
  const hr = new Date().getHours();
  document.getElementById('briefingTitle').textContent = hr < 12 ? 'صباح الخير والبركة يا بطل!' : hr < 18 ? 'مساء الفل والنشاط يا بطل!' : 'مساء الخير، يومك كان جميل!';
  document.getElementById('briefingDate').textContent = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  document.getElementById('briefingText').textContent = buildBriefingText();
}
function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const clean = String(text).replace(/https?:\/\/\S+/g, 'رابط').replace(/[*#_`]/g, '');
  const u = new SpeechSynthesisUtterance(clean.slice(0, 500));
  u.lang = 'ar-EG';
  u.rate = 1.02;
  window.speechSynthesis.speak(u);
}
function speakBriefing() { speakText(buildBriefingText()); }
function stopSpeaking() { window.speechSynthesis?.cancel(); }

// ====== HABITS ======
function toggleHabit(id) {
  const h = state.habits.find((x) => x.id === id); if (!h) return;
  const today = todayKey();
  if (h.doneDate === today) { h.doneDate = ''; h.streak = Math.max(0, (h.streak || 1) - 1); }
  else { h.doneDate = today; h.streak = (h.streak || 0) + 1; }
  saveState(); renderHabits();
}
function addHabitFromForm(e) {
  e.preventDefault(); const inp = document.getElementById('habitInput'); const name = inp.value.trim(); if (!name) return;
  state.habits.push({ id: uid(), name, doneDate: '', streak: 0 }); inp.value = ''; saveState(); renderHabits(); showToast('تمت إضافة العادة!');
}
function deleteHabit(id) { state.habits = state.habits.filter((x) => x.id !== id); saveState(); renderHabits(); }
function renderHabits() {
  const today = todayKey();
  const doneCount = state.habits.filter((h) => h.doneDate === today).length;
  document.getElementById('habitsProgressLabel').textContent = `${doneCount} / ${state.habits.length} النهارده`;
  document.getElementById('habitsGrid').innerHTML = state.habits.map((h) => {
    const done = h.doneDate === today;
    return `<div class="row" style="flex-wrap:nowrap;"><button type="button" class="habit-btn ${done ? 'done' : ''}" onclick="toggleHabit('${h.id}')"><span>${done ? '✓ ' : '○ '}${escapeHtml(h.name)}</span><span class="small muted">${h.streak || 0} يوم</span></button><button type="button" class="btn btn-ghost btn-sm" onclick="deleteHabit('${h.id}')" title="حذف">×</button></div>`;
  }).join('');
}

// ====== SHOPPING PRICE TRACKER ======
function addWatchItem(e) {
  e.preventDefault();
  const name = document.getElementById('shopName').value.trim();
  const current = parseFloat(document.getElementById('shopCurrent').value);
  const target = parseFloat(document.getElementById('shopTarget').value);
  if (!name || !(current > 0) || !(target > 0)) return;
  state.shopping.unshift({ id: uid(), name, current, target, store: document.getElementById('shopStore').value });
  ['shopName', 'shopCurrent', 'shopTarget'].forEach((id) => { document.getElementById(id).value = ''; });
  logAudit(`مراقبة سعر منتج: ${name}`); renderShopping(); renderBriefing(); showToast('تمت إضافة المنتج!');
}
function updateWatchPrice(id) {
  const it = state.shopping.find((x) => x.id === id); if (!it) return;
  const val = prompt(`اكتب السعر الجديد لـ "${it.name}" (ج.م):`, String(it.current));
  if (val === null) return;
  const n = parseFloat(val);
  if (n > 0) { it.current = n; saveState(); renderShopping(); renderBriefing(); }
}
function deleteWatchItem(id) { state.shopping = state.shopping.filter((x) => x.id !== id); saveState(); renderShopping(); renderBriefing(); }
function renderShopping() {
  const el = document.getElementById('shoppingList');
  if (!state.shopping.length) { el.innerHTML = `<div class="empty">أضف أي منتج ناوي تشتريه عشان تراقب سعره وتقارن بين Amazon.eg وNoon.</div>`; return; }
  el.innerHTML = state.shopping.map((s) => {
    const deal = Number(s.current) <= Number(s.target); const q = encodeURIComponent(s.name);
    return `<div class="item-card"><div style="min-width:180px; flex:1"><div class="row"><span class="item-title">${escapeHtml(s.name)}</span><span class="pill">${escapeHtml(s.store)}</span>${deal ? '<span class="pill" style="background:var(--success-soft); color:var(--success); border-color:var(--success)">فرصة شراء!</span>' : ''}</div><div class="small muted" style="margin-top:4px">الحالي: <strong>${Number(s.current).toLocaleString('ar-EG')} ج.م</strong> • المستهدف: <strong>${Number(s.target).toLocaleString('ar-EG')} ج.م</strong></div></div><div class="row"><a class="btn btn-sm" href="https://www.amazon.eg/s?k=${q}" target="_blank" rel="noopener noreferrer">Amazon</a><a class="btn btn-sm" href="https://www.noon.com/egypt-ar/search/?q=${q}" target="_blank" rel="noopener noreferrer">Noon</a><button type="button" class="btn btn-sm" onclick="updateWatchPrice('${s.id}')">تحديث</button><button type="button" class="btn btn-danger btn-sm" onclick="deleteWatchItem('${s.id}')">حذف</button></div></div>`;
  }).join('');
}

// ====== ACCOUNT HEALTH MONITOR (NO PASSWORDS!) ======
function addMonitoredAccount(e) {
  e.preventDefault();
  const name = document.getElementById('accName').value.trim(); if (!name) return;
  const handle = document.getElementById('accHandle').value.trim();
  const twoFa = document.getElementById('acc2fa').value === 'on';
  state.monitoredAccounts.unshift({ id: uid(), name, handle, twoFa, lastCheck: todayKey(), lastPassChange: todayKey() });
  document.getElementById('accName').value = ''; document.getElementById('accHandle').value = '';
  logAudit(`أضاف حساب للمراقبة: ${name}`); renderAccountsMonitor(); renderBriefing(); showToast('تمت إضافة الحساب للمراقبة!');
}
function toggleAcc2fa(id) {
  const a = state.monitoredAccounts.find((x) => x.id === id); if (!a) return;
  a.twoFa = !a.twoFa; saveState(); renderAccountsMonitor(); renderBriefing();
}
function markAccChecked(id) {
  const a = state.monitoredAccounts.find((x) => x.id === id); if (!a) return;
  a.lastCheck = todayKey(); logAudit(`راجع أجهزة الحساب: ${a.name}`); renderAccountsMonitor(); renderBriefing(); showToast('اتسجلت المراجعة بتاريخ النهارده!');
}
function markAccPassChanged(id) {
  const a = state.monitoredAccounts.find((x) => x.id === id); if (!a) return;
  a.lastPassChange = todayKey(); logAudit(`جدّد باسورد الحساب: ${a.name}`); renderAccountsMonitor(); showToast('عاش! اتحدث تاريخ تغيير الباسورد.');
}
function deleteMonitoredAccount(id) {
  state.monitoredAccounts = state.monitoredAccounts.filter((x) => x.id !== id);
  saveState(); renderAccountsMonitor(); renderBriefing();
}
function renderAccountsMonitor() {
  const el = document.getElementById('accountsMonitorList');
  const badge = document.getElementById('accountsHealthBadge');
  const list = state.monitoredAccounts || [];
  if (!list.length) {
    el.innerHTML = `<div class="empty">أضف حساباتك لمتابعة الأمان (بدون باسوردات).</div>`;
    badge.textContent = 'صحة الحسابات: —';
    return;
  }
  let healthy = 0;
  el.innerHTML = list.map((a) => {
    const chkDays = daysSince(a.lastCheck);
    const pwDays = daysSince(a.lastPassChange);
    const issues = [];
    if (!a.twoFa) issues.push('2FA غير مفعّل');
    if (chkDays > 30) issues.push(chkDays === Infinity ? 'لم يُراجع الأجهزة بعد' : `مضى ${chkDays} يوم على المراجعة`);
    if (pwDays > 90 && pwDays !== Infinity) issues.push(`مر ${pwDays} يوم على الباسورد`);
    if (!issues.length) healthy++;
    const color = !issues.length ? 'var(--success)' : (!a.twoFa ? 'var(--error)' : 'var(--warning)');
    return `<div class="item-card">
      <div style="min-width:190px; flex:1">
        <div class="row">
          <span class="item-title">${escapeHtml(a.name)}</span>
          ${a.handle ? `<span class="small muted">${escapeHtml(a.handle)}</span>` : ''}
          <span class="pill" style="color:${color}; border-color:${color}">${!issues.length ? 'مؤمّن تماماً' : issues.join(' • ')}</span>
        </div>
        <div class="small muted" style="margin-top:4px">آخر مراجعة أجهزة: ${a.lastCheck || '—'} • آخر تغيير باسورد: ${a.lastPassChange || '—'}</div>
      </div>
      <div class="row">
        <button type="button" class="btn btn-sm ${a.twoFa ? 'btn-success' : 'btn-warning'}" onclick="toggleAcc2fa('${a.id}')">2FA: ${a.twoFa ? 'مفعّل' : 'مقفول'}</button>
        <button type="button" class="btn btn-sm" onclick="markAccChecked('${a.id}')">راجعت الأجهزة</button>
        <button type="button" class="btn btn-sm" onclick="markAccPassChanged('${a.id}')">غيرت الباسورد</button>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteMonitoredAccount('${a.id}')">حذف</button>
      </div>
    </div>`;
  }).join('');
  const pct = Math.round((healthy / list.length) * 100);
  badge.textContent = `صحة الحسابات: ${pct}%`;
}

// ====== SKILLS & TEMPLATES ======
function renderSkills() {
  document.getElementById('skillsGrid').innerHTML = state.skills.map((sk) => `
    <div class="card-subtle stack-sm">
      <div class="row-between"><span class="bold small">${escapeHtml(sk.name)}</span><button type="button" class="btn btn-ghost btn-sm" onclick="deleteSkill('${sk.id}')">حذف</button></div>
      <div class="small muted">${escapeHtml(sk.prompt)}</div>
      <button type="button" class="btn btn-primary btn-sm" onclick="runSkill('${sk.id}')">شغّل في الشات</button>
    </div>`).join('');
  document.getElementById('templatesList').innerHTML = QUICK_TEMPLATES.map((t, i) => `
    <div class="card-subtle stack-sm"><div class="bold small">${escapeHtml(t.title)}</div><div class="small muted">${escapeHtml(t.text)}</div><button type="button" class="btn btn-sm" onclick="copyTemplate(${i})">نسخ الرد</button></div>`).join('');
}
function runSkill(id) {
  const sk = state.skills.find((x) => x.id === id); if (!sk) return;
  switchTab('chat'); const inp = document.getElementById('chatInput'); inp.value = sk.prompt + ' '; inp.focus();
  showToast(`تم تجهيز مهارة «${sk.name}»!`);
}
function addSkillFromForm(e) {
  e.preventDefault(); const name = document.getElementById('skillName').value.trim(); const prompt = document.getElementById('skillPrompt').value.trim(); if (!name || !prompt) return;
  state.skills.unshift({ id: uid(), name, prompt }); document.getElementById('skillName').value = ''; document.getElementById('skillPrompt').value = '';
  logAudit(`أضاف مهارة: ${name}`); renderSkills(); showToast('اتحفظت المهارة!');
}
function deleteSkill(id) { state.skills = state.skills.filter((x) => x.id !== id); saveState(); renderSkills(); }
function copyTemplate(idx) { if (QUICK_TEMPLATES[idx]) copyText(QUICK_TEMPLATES[idx].text, 'القالب'); }

// ====== MULTI-AGENT, HANDS-FREE & STATS ======
function selectAgent(id) { state.activeAgent = id; saveState(); renderAgents(); showToast(`تم التبديل إلى: ${(AGENTS.find((a) => a.id === id) || AGENTS[0]).name}`); }
function renderAgents() {
  document.getElementById('agentStrip').innerHTML = AGENTS.map((a) => `<button type="button" class="agent-pill ${state.activeAgent === a.id ? 'active' : ''}" onclick="selectAgent('${a.id}')">${escapeHtml(a.name)}</button>`).join('');
}
function toggleHandsFree() {
  state.handsFree = !state.handsFree;
  saveState();
  renderHandsFreeBtn();
  showToast(state.handsFree ? 'تم تفعيل الرد الصوتي التلقائي!' : 'تم إيقاف الرد الصوتي التلقائي.');
}
function renderHandsFreeBtn() {
  const b = document.getElementById('btnHandsFree'); if (!b) return;
  b.classList.toggle('on', !!state.handsFree);
  b.textContent = `رد صوتي تلقائي: ${state.handsFree ? 'شغّال' : 'مقفول'}`;
}

function updateStats() {
  const openTasks = state.tasks.filter((t) => t.status !== 'done').length;
  const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
  const totalTasks = state.tasks.length;
  const pendingVids = state.videos.filter((v) => v.status !== 'saved').length;
  const secDone = state.securityChecklist.filter((x) => x.done).length;
  const secPct = Math.round((secDone / state.securityChecklist.length) * 100);
  const totalSpend = state.expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);

  document.getElementById('statOpenTasks').textContent = openTasks;
  document.getElementById('statPendingVideos').textContent = pendingVids;
  document.getElementById('statSecurityPct').textContent = secPct + '%';
  document.getElementById('statMonthlySpend').textContent = totalSpend.toLocaleString('ar-EG') + ' ج.م';
  document.getElementById('navTasksCount').textContent = openTasks > 0 ? `(${openTasks})` : '';
  document.getElementById('navVideosCount').textContent = pendingVids > 0 ? `(${pendingVids})` : '';

  const pctTasks = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
  document.getElementById('tasksProgressText').textContent = `${doneTasks} من ${totalTasks} مكتملة (${pctTasks}%)`;
  document.getElementById('tasksProgressBar').style.width = pctTasks + '%';
  document.getElementById('securityProgressLabel').textContent = `${secDone} من ${state.securityChecklist.length} (${secPct}%)`;
  document.getElementById('securityProgressBar').style.width = secPct + '%';

  const badge = document.getElementById('aiModeBadge');
  const m = state.settings.aiMode;
  if (m === 'claude' && state.settings.claudeKey) badge.innerHTML = `<span class="dot dot-pulse"></span> Claude API`;
  else if (m === 'gemini' && state.settings.geminiKey) badge.innerHTML = `<span class="dot dot-pulse"></span> Gemini Flash • سريع`;
  else if (m === 'auto' && state.settings.geminiKey) badge.innerHTML = `<span class="dot dot-pulse"></span> موجّه ذكي • Gemini`;
  else if (m === 'auto' && state.settings.claudeKey) badge.innerHTML = `<span class="dot dot-pulse"></span> موجّه ذكي • Claude`;
  else if (m === 'ollama') badge.innerHTML = `<span class="dot dot-pulse"></span> Ollama محلي`;
  else badge.innerHTML = `<span class="dot dot-pulse"></span> وضع محلي مجاني`;

  renderHandsFreeBtn();
  renderBriefing();
}

// Undo
function setUndo(label, restoreFn) {
  undoStack = { label, restoreFn };
  const btn = document.getElementById('btnUndo');
  btn.textContent = `تراجع: ${label}`; btn.classList.remove('hidden');
  clearTimeout(window._undoTimer);
  window._undoTimer = setTimeout(() => { undoStack = null; btn.classList.add('hidden'); }, 15000);
}
function performUndo() {
  if (!undoStack) return;
  const item = undoStack; undoStack = null;
  document.getElementById('btnUndo').classList.add('hidden');
  item.restoreFn(); logAudit(`تراجع عن: ${item.label}`); showToast('تم استرجاع العنصر!');
}

// ====== CAMERA / RECEIPT IMAGE UPLOAD (AUTO-RESIZE) ======
function handleImageSelected(e) {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1280;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      pendingImage = { mimeType: 'image/jpeg', base64: dataUrl.split(',')[1], dataUrl, name: file.name || 'صورة' };
      document.getElementById('imgPreviewThumb').src = dataUrl;
      document.getElementById('imgPreviewName').textContent = pendingImage.name;
      document.getElementById('imgPreviewBar').classList.remove('hidden');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}
function clearChatImage() {
  pendingImage = null;
  document.getElementById('imgPreviewBar').classList.add('hidden');
}

// ====== CHAT + FAST STREAMING (GEMINI SSE / CLAUDE / OLLAMA) ======
function renderChat() {
  const el = document.getElementById('chatMessages');
  el.innerHTML = state.chat.map((m) => `
    <div class="msg-row ${m.role === 'user' ? 'user' : 'assistant'}">
      <div class="msg-bubble">
        ${m.hasImage ? '<div class="small" style="opacity:0.8; margin-bottom:4px">[صورة مرفقة]</div>' : ''}
        <div class="msg-text">${escapeHtml(m.text)}</div>
        <div class="msg-time">${escapeHtml(m.time || '')}</div>
      </div>
    </div>`).join('');
  el.scrollTop = el.scrollHeight;
}
function sendQuickPrompt(text) { document.getElementById('chatInput').value = text; handleChatSubmit({ preventDefault: () => {} }); }
function clearChat() { state.chat = [{ role: 'assistant', text: 'مسحت المحادثة القديمة. جاهز لأي أمر جديد!', time: formatTime() }]; saveState(); renderChat(); }

async function handleChatSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById('chatInput');
  const img = pendingImage;
  let text = inp.value.trim();
  if (!text && !img) return;
  if (!text && img) text = 'اقرأ الصورة دي بالتفصيل بالمصري. لو فاتورة أو سعر اكتب الإجمالي بالجنيه المصري بوضوح.';
  inp.value = '';
  clearChatImage();

  state.chat.push({ role: 'user', text, time: formatTime(), hasImage: !!img });
  const assistantMsg = { role: 'assistant', text: '...', time: formatTime() };
  state.chat.push(assistantMsg);
  renderChat();

  const btn = document.getElementById('btnSendChat');
  btn.disabled = true; btn.textContent = '...';
  const liveEl = document.querySelector('#chatMessages .msg-row.assistant:last-child .msg-text');
  const chatLog = document.getElementById('chatMessages');
  const updateLive = (chunk) => {
    assistantMsg.text = chunk;
    if (liveEl) { liveEl.textContent = chunk; chatLog.scrollTop = chatLog.scrollHeight; }
  };

  try {
    let reply = !img ? tryLocalIntent(text) : null;
    if (reply) {
      updateLive(reply);
    } else {
      const m = state.settings.aiMode || 'auto';
      if (m === 'claude' && state.settings.claudeKey) {
        reply = await callClaude(text, img, updateLive);
      } else if (m === 'gemini' && state.settings.geminiKey) {
        reply = await streamGemini(text, img, updateLive);
      } else if (m === 'auto' && img && state.settings.geminiKey) {
        reply = await streamGemini(text, img, updateLive);
      } else if (m === 'auto' && img && state.settings.claudeKey) {
        reply = await callClaude(text, img, updateLive);
      } else if (m === 'auto' && state.settings.geminiKey) {
        reply = await streamGemini(text, null, updateLive);
      } else if (m === 'auto' && state.settings.claudeKey) {
        reply = await callClaude(text, null, updateLive);
      } else if (m === 'ollama') {
        reply = await callOllama(text, updateLive);
      } else if (img) {
        reply = 'لتحليل صور الفواتير أو المنتجات، ضيف مفتاح Gemini المجاني أو مفتاح Claude من تبويب «الإعدادات».';
        updateLive(reply);
      } else {
        reply = localFallback(text);
        updateLive(reply);
      }
    }
    assistantMsg.text = reply;
    saveState(); renderChat(); updateStats();
    if (state.handsFree) speakText(reply);
  } catch (err) {
    assistantMsg.text = `تعذّر الاتصال (${err.message}). تأكد من المفتاح أو الإنترنت أو جرّب الوضع المحلي.`;
    saveState(); renderChat();
  } finally {
    btn.disabled = false; btn.textContent = 'إرسال';
  }
}

function localFallback(text) {
  const ag = AGENTS.find((a) => a.id === state.activeAgent) || AGENTS[0];
  return `[${ag.name} — الوضع المحلي]\nفهمت طلبك: «${text}»\n\nلردود فائقة السرعة ومصوّر الفواتير، اربط مفتاح Gemini Flash المجاني أو Claude API من «الإعدادات»!`;
}

function tryLocalIntent(raw) {
  const text = raw.trim();
  const lower = text.toLowerCase();

  if (/مواقيت الصلاة|الصلاة|الفجر|الظهر|العصر|المغرب|العشاء/.test(lower)) {
    const { list, next, diffText } = getNextPrayerInfo();
    const city = (CITIES[state.city] || CITIES.cairo).name;
    return `مواقيت الصلاة في ${city} النهارده:\n` + list.map((p) => `• ${p.name}: ${fmtHour(p.time)}`).join('\n') + `\n\nالقادمة: ${next.name} بعد ${diffText}.`;
  }
  const urlMatch = text.match(/(https?:\/\/[^\s]+)/i);
  if (urlMatch && /فيديو|مقطع|ريل|تيك|يوتيوب|انستا|فيس|درايف|احفظ|نزل|نزّل/i.test(text)) {
    const videoUrl = urlMatch[1];
    const title = text.replace(videoUrl, '').replace(/(?:احفظ|نزّل|نزل|الفيديو|فيديو|ده|دي|على|ع|درايف|في|الرابط)\s*/gi, '').replace(/[:\-]/g, '').trim() || (detectPlatform(videoUrl) + ' — فيديو محفوظ');
    state.videos.unshift({ id: uid(), url: videoUrl, title, category: guessVideoCategory(videoUrl), status: 'pending', createdAt: nowIso() });
    logAudit(`حفظ فيديو لدرايف: ${title}`); renderVideos();
    return `حفظت الفيديو في «فيديوهاتي ودرايف»:\n• ${title}\n• ${videoUrl}`;
  }
  const taskMatch = text.match(/(?:ضيف مهمة|اضف مهمة|فكرني|ذّكرني|ذكرني|عندي مصلحة|لازم)\s*[:\-]?\s*(.+)/i);
  if (taskMatch && taskMatch[1].length > 2) {
    const title = taskMatch[1].trim(); const cat = guessCategory(title);
    state.tasks.unshift({ id: uid(), title, category: cat, priority: /عاجل|ضروري|بسرعة/.test(title) ? 'urgent' : 'normal', status: 'open', createdAt: nowIso() });
    logAudit(`أضاف مهمة: ${title}`); renderTasks();
    return `أضفت المهمة:\n• ${title} [${cat}]`;
  }
  const expMatch = text.match(/(?:صرفت|دفعت|اشتريت|سجل مصروف|سجل اشتراك)\s*([^\d]*?)(\d+(?:\.\d+)?)\s*(?:جنيه|ج\.م|ج|egp)?\s*(.*)/i);
  if (expMatch) {
    const amount = parseFloat(expMatch[2]);
    const title = (expMatch[1] + ' ' + expMatch[3]).trim() || 'مصروف يومي';
    const isSub = /اشتراك|باقة|نتفليكس|نت|سبوتيفاي/.test(text);
    if (amount > 0) {
      state.expenses.unshift({ id: uid(), title, amount, type: isSub ? 'subscription' : 'expense', createdAt: nowIso() });
      logAudit(`سجّل: ${title} (${amount} ج.م)`); renderExpenses();
      const total = state.expenses.reduce((s, x) => s + Number(x.amount), 0);
      return `سجلتلك: ${title} — ${amount} ج.م.\nالإجمالي: ${total.toLocaleString('ar-EG')} ج.م.`;
    }
  }
  const memMatch = text.match(/(?:احفظ|افتكر|تذكر|علم نفسك)\s+(?:في ذاكرتي|إني|اني|إن|ان)?\s*[:\-]?\s*(.+)/i);
  if (memMatch && memMatch[1].length > 3 && !/باسورد|كلمة سر/.test(text)) {
    const memText = memMatch[1].trim(); state.memories.unshift({ id: uid(), text: memText, createdAt: nowIso() });
    logAudit(`حفظ في الذاكرة: ${memText}`); renderMemories();
    return `حفظت المعلومة:\n«${memText}»`;
  }
  if (/باسورد|كلمة سر|ادخل الفيس|ادخل فيسبوك|ادخل انستا|هكر|اخترق/.test(lower)) {
    return 'لحماية حسابك من الحظر أو السرقة، لا تشارك باسورد فيسبوك/إنستجرام/واتساب مع أي بوت. استخدم «لوحة مراقبة حساباتي» و«الخزنة المشفّرة».';
  }
  if (/انضف فيس|أنضف فيس|تنظيف فيس|انستا|حماية حساب/.test(lower)) {
    state.approvals.unshift({ id: uid(), title: 'فتح خطة تنظيف وحماية فيسبوك وإنستجرام', detail: 'مراجعة الأجهزة وتفعيل 2FA بأمان تام.', action: 'open_apps' });
    saveState(); renderApprovals();
    return 'عملتلك طلب موافقة في «مهامي ومصالحي» لفتح خطة التنظيف والحماية.';
  }
  if (/عليا النهارده|مهامي|لخص يومي/.test(lower)) {
    const open = state.tasks.filter((t) => t.status !== 'done');
    return open.length ? `عندك ${open.length} مهام مفتوحة:\n` + open.slice(0, 6).map((t, i) => `${i + 1}. ${t.title} [${t.category}]`).join('\n') : 'معندكش مهام مفتوحة دلوقتي!';
  }
  if (/مصاريفي|ميزانيتي|اشتراكاتي|فلوسي/.test(lower)) {
    const total = state.expenses.reduce((s, x) => s + Number(x.amount), 0);
    const subs = state.expenses.filter((x) => x.type === 'subscription');
    return `إجمالي مصاريفك: ${total.toLocaleString('ar-EG')} ج.م\nالاشتراكات المتكررة (${subs.length}): ${subs.reduce((s, x) => s + Number(x.amount), 0).toLocaleString('ar-EG')} ج.م`;
  }
  if (/رسالة نص|رساله نص|نصب|مشبوه|احتيال/.test(lower)) { switchTab('apps'); return 'فتحتلك «الحسابات والأمان» — الصق الرسالة في درع الفحص!'; }
  return null;
}

function buildSystemPrompt() {
  const ag = AGENTS.find((a) => a.id === state.activeAgent) || AGENTS[0];
  const mems = state.memories.slice(0, 6).map((m) => '- ' + m.text).join('\n');
  const openTasks = state.tasks.filter((t) => t.status !== 'done').slice(0, 5).map((t) => '- ' + t.title).join('\n');
  return `أنت "${ag.name}" داخل تطبيق "عَوْن"، ${ag.role} أجب باختصار وسرعة باللهجة المصرية العملية. لا تطلب باسوردات فيسبوك أو واتساب أو إنستجرام أبداً.\nذاكرة: ${mems || '—'}\nمهام: ${openTasks || '—'}`;
}

async function streamGemini(userText, img, onChunk) {
  const key = state.settings.geminiKey.trim();
  const model = (state.settings.geminiModel || 'gemini-2.5-flash').trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`;
  const history = state.chat.slice(-8, -2).filter((m) => m.text && m.text !== '...').map((m) => ({
    role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }]
  }));
  const userParts = [{ text: userText }];
  if (img) userParts.push({ inlineData: { mimeType: img.mimeType, data: img.base64 } });

  const body = {
    systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
    contents: [...history, { role: 'user', parts: userParts }]
  };
  if (/2\.5-flash/.test(model)) body.generationConfig = { thinkingConfig: { thinkingBudget: 0 } };

  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
  if (!res.body) throw new Error('Streaming غير مدعوم');

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = ''; let full = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const jsonStr = line.slice(5).trim();
      if (!jsonStr || jsonStr === '[DONE]') continue;
      try {
        const obj = JSON.parse(jsonStr);
        const piece = obj?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (piece) { full += piece; onChunk(full); }
      } catch {}
    }
  }
  if (!full) throw new Error('رد فارغ من Gemini');
  logAudit(`رد سريع من Gemini (${model}).`);
  return full;
}

async function callClaude(userText, img, onChunk) {
  const key = state.settings.claudeKey.trim();
  const model = (state.settings.claudeModel || 'claude-haiku-4-5-20251001').trim();
  const history = state.chat.slice(-8, -2).filter((m) => m.text && m.text !== '...').map((m) => ({
    role: m.role === 'user' ? 'user' : 'assistant', content: m.text
  }));
  const userContent = img
    ? [{ type: 'image', source: { type: 'base64', media_type: img.mimeType, data: img.base64 } }, { type: 'text', text: userText }]
    : userText;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({ model, max_tokens: 1024, system: buildSystemPrompt(), messages: [...history, { role: 'user', content: userContent }] })
  });
  if (!res.ok) throw new Error(`Claude HTTP ${res.status}`);
  const data = await res.json();
  const out = data?.content?.map((c) => c.text || '').join('') || '';
  if (!out) throw new Error('رد فارغ من Claude');
  onChunk(out);
  logAudit(`رد من Claude (${model}).`);
  return out;
}

async function callOllama(userText, onChunk) {
  const base = (state.settings.ollamaUrl || 'http://localhost:11434').replace(/\/$/, '');
  const model = (state.settings.ollamaModel || 'gemma3:4b').trim();
  const res = await fetch(`${base}/api/chat`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: buildSystemPrompt() }, ...state.chat.slice(-6, -2).map((m) => ({ role: m.role, content: m.text })), { role: 'user', content: userText }], stream: true })
  });
  if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = ''; let full = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n'); buf = lines.pop() || '';
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const obj = JSON.parse(line);
        if (obj?.message?.content) { full += obj.message.content; onChunk(full); }
      } catch {}
    }
  }
  if (!full) throw new Error('رد فارغ من Ollama');
  logAudit(`رد من Ollama (${model}).`);
  return full;
}

function toggleVoiceInput() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const status = document.getElementById('voiceStatus');
  if (!SR) { status.textContent = 'متصفحك لا يدعم الإدخال الصوتي.'; status.classList.remove('hidden'); return; }
  if (isListening && recognition) { recognition.stop(); return; }
  recognition = new SR(); recognition.lang = 'ar-EG';
  recognition.onstart = () => { isListening = true; status.textContent = 'بسمعك دلوقتي...'; status.classList.remove('hidden'); document.getElementById('btnVoice').textContent = 'إيقاف'; };
  recognition.onresult = (e) => {
    const t = e.results[0][0].transcript;
    document.getElementById('chatInput').value = t;
    status.textContent = `سمعتك: «${t}»`;
    if (state.handsFree) handleChatSubmit({ preventDefault: () => {} });
  };
  recognition.onerror = () => { status.textContent = 'مقدرتش أسمعك، جرب تاني.'; };
  recognition.onend = () => { isListening = false; document.getElementById('btnVoice').textContent = 'صوت'; };
  recognition.start();
}

// Tasks & Approvals
function guessCategory(t) {
  if (/فيس|انستا|إنستا|واتس|سوشيال|تيك/.test(t)) return 'سوشيال';
  if (/إيميل|ايميل|بريد|جيميل/.test(t)) return 'إيميل';
  if (/فلوس|فاتورة|باقة|دفع|مصروف/.test(t)) return 'فلوس';
  if (/باسورد|حماية|أمان|امان|2fa/.test(t)) return 'أمان';
  if (/شغل|عميل|مشروع|مذاكرة/.test(t)) return 'شغل';
  return 'شخصي';
}
function addTaskFromForm(e) {
  e.preventDefault(); const title = document.getElementById('taskTitle').value.trim(); if (!title) return;
  state.tasks.unshift({ id: uid(), title, category: document.getElementById('taskCategory').value, priority: document.getElementById('taskPriority').value, status: 'open', createdAt: nowIso() });
  document.getElementById('taskTitle').value = ''; logAudit(`أضاف مهمة: ${title}`); renderTasks(); updateStats(); showToast('تمت إضافة المهمة!');
}
function toggleTask(id) { const t = state.tasks.find((x) => x.id === id); if (!t) return; t.status = t.status === 'done' ? 'open' : 'done'; saveState(); renderTasks(); updateStats(); }
function deleteTask(id) {
  const idx = state.tasks.findIndex((x) => x.id === id); if (idx === -1) return;
  const r = state.tasks.splice(idx, 1)[0]; saveState(); renderTasks(); updateStats();
  setUndo(`مهمة "${r.title.slice(0, 15)}"`, () => { state.tasks.splice(idx, 0, r); saveState(); renderTasks(); updateStats(); });
}
function setTaskFilter(f) { taskFilter = f; renderTasks(); }
function renderTasks() {
  document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b.dataset.filter === taskFilter));
  const filtered = state.tasks.filter((t) => taskFilter === 'all' || (taskFilter === 'open' ? t.status !== 'done' : t.status === 'done'));
  const el = document.getElementById('tasksList');
  if (!filtered.length) { el.innerHTML = `<div class="empty">مفيش مهام هنا حالياً.</div>`; return; }
  const prio = { urgent: ['عاجل', 'var(--error)'], high: ['مهم', 'var(--warning)'], normal: ['عادي', 'var(--muted)'] };
  el.innerHTML = filtered.map((t) => {
    const done = t.status === 'done'; const [pt, pc] = prio[t.priority] || prio.normal;
    return `<div class="item-card"><label class="item-main" style="cursor:pointer"><input type="checkbox" ${done ? 'checked' : ''} onchange="toggleTask('${t.id}')" /><div><div class="item-title ${done ? 'strike' : ''}">${escapeHtml(t.title)}</div><div class="row small" style="margin-top:4px"><span class="pill">${escapeHtml(t.category)}</span><span style="color:${pc}">${pt}</span></div></div></label><button type="button" class="btn btn-danger btn-sm" onclick="deleteTask('${t.id}')">حذف</button></div>`;
  }).join('');
}
function renderApprovals() {
  const box = document.getElementById('approvalsBox');
  if (!state.approvals.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  document.getElementById('approvalsList').innerHTML = state.approvals.map((a) => `<div class="item-card"><div><div class="bold small">${escapeHtml(a.title)}</div><div class="small muted">${escapeHtml(a.detail)}</div></div><div class="row"><button type="button" class="btn btn-success btn-sm" onclick="resolveApproval('${a.id}', true)">موافق</button><button type="button" class="btn btn-sm" onclick="resolveApproval('${a.id}', false)">رفض</button></div></div>`).join('');
}
function resolveApproval(id, ok) {
  const idx = state.approvals.findIndex((a) => a.id === id); if (idx === -1) return;
  const item = state.approvals.splice(idx, 1)[0]; saveState(); renderApprovals(); updateStats();
  if (ok && item.action === 'open_apps') switchTab('apps');
}

// Videos & Drive
function guessVideoCategory(u) { if (/youtube|youtu\.be/i.test(u)) return 'تعليم'; if (/facebook|fb\.watch|instagram|tiktok/i.test(u)) return 'ترفيه'; return 'أخرى'; }
function detectPlatform(u) {
  if (/youtube\.com|youtu\.be/i.test(u)) return 'يوتيوب';
  if (/facebook\.com|fb\.watch/i.test(u)) return 'فيسبوك';
  if (/instagram\.com/i.test(u)) return 'إنستجرام';
  if (/tiktok\.com/i.test(u)) return 'تيك توك';
  if (/drive\.google\.com/i.test(u)) return 'Google Drive';
  if (/\.mp4($|\?)|\.webm($|\?)/i.test(u)) return 'رابط مباشر';
  return 'فيديو ويب';
}
function saveDriveFolder(e) { e.preventDefault(); state.driveFolderUrl = document.getElementById('driveFolderInput').value.trim(); saveState(); renderVideos(); showToast('تم حفظ رابط مجلد Google Drive!'); }
function addVideoFromForm(e) {
  e.preventDefault(); const url = document.getElementById('videoUrl').value.trim(); if (!url) return;
  const title = document.getElementById('videoTitle').value.trim() || detectPlatform(url) + ' — فيديو محفوظ';
  state.videos.unshift({ id: uid(), url, title, category: document.getElementById('videoCategory').value, status: 'pending', createdAt: nowIso() });
  document.getElementById('videoUrl').value = ''; document.getElementById('videoTitle').value = '';
  logAudit(`حفظ فيديو: ${title}`); renderVideos(); updateStats(); showToast('تم حفظ الفيديو!');
}
function toggleVideoStatus(id) { const v = state.videos.find((x) => x.id === id); if (!v) return; v.status = v.status === 'saved' ? 'pending' : 'saved'; saveState(); renderVideos(); updateStats(); }
function deleteVideo(id) {
  const idx = state.videos.findIndex((x) => x.id === id); if (idx === -1) return;
  const r = state.videos.splice(idx, 1)[0]; saveState(); renderVideos(); updateStats();
  setUndo(`فيديو "${r.title.slice(0, 14)}"`, () => { state.videos.splice(idx, 0, r); saveState(); renderVideos(); updateStats(); });
}
function setVideoFilter(f) { videoFilter = f; renderVideos(); }
function copyVideoCmdById(id) { const v = state.videos.find((x) => x.id === id); if (v) copyText(`yt-dlp -f "bv*+ba/b" --merge-output-format mp4 "${v.url.replace(/"/g, '')}"`, 'أمر yt-dlp'); }
function copyBatchYtdlpCommand() {
  if (!state.videos.some((v) => v.status !== 'saved')) { showToast('مفيش فيديوهات بانتظار التحميل.'); return; }
  copyText('yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -a awn-videos.txt', 'أمر تحميل القائمة كاملة');
}
function exportVideosTxt() {
  const pending = state.videos.filter((v) => v.status !== 'saved');
  if (!pending.length) { showToast('مفيش روابط بانتظار التحميل.'); return; }
  downloadOrSaveFile('awn-videos.txt', pending.map((v) => v.url).join('\n') + '\n', 'text/plain;charset=utf-8');
  logAudit(`صدّر awn-videos.txt (${pending.length} رابط).`); showToast('تم تجهيز ملف awn-videos.txt!');
}
function renderVideos() {
  document.getElementById('driveFolderInput').value = state.driveFolderUrl || '';
  document.getElementById('openDriveFolderBtn').href = state.driveFolderUrl || 'https://drive.google.com/drive/my-drive';
  document.querySelectorAll('[data-vfilter]').forEach((b) => b.classList.toggle('active', b.dataset.vfilter === videoFilter));
  const filtered = state.videos.filter((v) => videoFilter === 'all' || (videoFilter === 'pending' ? v.status !== 'saved' : v.status === 'saved'));
  const el = document.getElementById('videosList');
  if (!filtered.length) { el.innerHTML = `<div class="empty">مفيش فيديوهات هنا — شارك أي فيديو من YouTube/TikTok مباشرة إلى عَوْن أو الصقه فوق!</div>`; return; }
  el.innerHTML = filtered.map((v) => {
    const saved = v.status === 'saved'; const isDirect = /\.mp4($|\?)|\.webm($|\?)/i.test(v.url);
    return `<div class="item-card"><label class="item-main" style="cursor:pointer"><input type="checkbox" ${saved ? 'checked' : ''} onchange="toggleVideoStatus('${v.id}')" /><div style="min-width:0; flex:1"><div class="item-title ${saved ? 'strike' : ''}">${escapeHtml(v.title)}</div><div class="small muted mono truncate" style="max-width:340px">${escapeHtml(v.url)}</div><div class="row small" style="margin-top:4px"><span class="pill">${escapeHtml(detectPlatform(v.url))}</span><span class="pill">${escapeHtml(v.category)}</span><span style="color:${saved ? 'var(--success)' : 'var(--warning)'}">${saved ? 'محفوظ في درايف' : 'بانتظار التحميل'}</span></div></div></label><div class="row"><a class="btn btn-sm" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">فتح</a>${isDirect ? `<a class="btn btn-success btn-sm" href="${escapeHtml(v.url)}" download>تنزيل</a>` : ''}<button type="button" class="btn btn-sm" onclick="copyVideoCmdById('${v.id}')">yt-dlp</button><button type="button" class="btn btn-danger btn-sm" onclick="deleteVideo('${v.id}')">حذف</button></div></div>`;
  }).join('');
}

// Vault & Cross-Device AES-GCM 256 Crypto
const bufToB64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
const b64ToBuf = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function deriveKey(pw, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function encryptVault(entries, key, salt) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ check: 'AWN_OK', entries })));
  return { salt: bufToB64(salt), iv: bufToB64(iv), cipher: bufToB64(cipher) };
}
async function decryptVault(meta, key) {
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBuf(meta.iv) }, key, b64ToBuf(meta.cipher));
  const parsed = JSON.parse(new TextDecoder().decode(plain));
  if (parsed.check !== 'AWN_OK') throw new Error('bad');
  return parsed.entries || [];
}

// Encrypted Cross-Device Sync Bundle (AWN1:...)
async function buildEncryptedSyncString(password) {
  const clone = JSON.parse(JSON.stringify(state));
  clone.settings.geminiKey = '';
  clone.settings.claudeKey = '';
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt);
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ sync: 'AWN1', data: clone })));
  return `AWN1:${bufToB64(salt)}:${bufToB64(iv)}:${bufToB64(cipher)}`;
}
async function decodeEncryptedSyncString(code, password) {
  const parts = code.trim().split(':');
  if (parts.length !== 4 || parts[0] !== 'AWN1') throw new Error('صيغة كود المزامنة غير صحيحة.');
  const key = await deriveKey(password, b64ToBuf(parts[1]));
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBuf(parts[2]) }, key, b64ToBuf(parts[3]));
  const parsed = JSON.parse(new TextDecoder().decode(plain));
  if (parsed.sync !== 'AWN1') throw new Error('ملف غير صالح.');
  return parsed.data;
}
async function exportEncryptedSyncCode() {
  const pw = document.getElementById('syncPasswordInput').value;
  if (!pw || pw.length < 6) { showToast('اكتب كلمة سر مزامنة 6 حروف أو أكثر.'); return; }
  if (!window.crypto?.subtle) { showToast('التشفير يتطلب https:// أو localhost.'); return; }
  const code = await buildEncryptedSyncString(pw);
  copyText(code, 'كود المزامنة المشفّر');
  logAudit('تم توليد كود مزامنة مشفّر (AES-256).');
}
async function exportEncryptedSyncFile() {
  const pw = document.getElementById('syncPasswordInput').value;
  if (!pw || pw.length < 6) { showToast('اكتب كلمة سر مزامنة 6 حروف أو أكثر.'); return; }
  if (!window.crypto?.subtle) { showToast('التشفير يتطلب https:// أو localhost.'); return; }
  const code = await buildEncryptedSyncString(pw);
  downloadOrSaveFile(`awn-sync-${todayKey()}.awn`, code, 'text/plain;charset=utf-8');
  logAudit('تم تصدير ملف مزامنة مشفّر (.awn).');
  showToast('تم تجهيز ملف المزامنة المشفّر!');
}
async function applySyncCode(code) {
  const pw = document.getElementById('syncPasswordInput').value;
  if (!pw || pw.length < 6) { showToast('اكتب كلمة سر المزامنة لفك التشفير.'); return; }
  try {
    const incoming = await decodeEncryptedSyncString(code, pw);
    const oldG = state.settings.geminiKey, oldC = state.settings.claudeKey;
    state = { ...defaultState(), ...incoming, settings: { ...defaultState().settings, ...(incoming.settings || {}) } };
    if (!state.settings.geminiKey && oldG) state.settings.geminiKey = oldG;
    if (!state.settings.claudeKey && oldC) state.settings.claudeKey = oldC;
    vaultKey = null; vaultEntries = [];
    saveState(); renderAll();
    document.getElementById('syncImportText').value = '';
    logAudit('تم استرجاع مزامنة مشفّرة من جهاز آخر!');
    showToast('تمت المزامنة واسترجاع بياناتك بنجاح!');
  } catch { showToast('كلمة سر المزامنة غير صحيحة أو الكود تالف.'); }
}
function importEncryptedSyncCode() { applySyncCode(document.getElementById('syncImportText').value); }
function importEncryptedSyncFile(e) {
  const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => applySyncCode(String(reader.result || ''));
  reader.readAsText(file);
}

// Vault UI
function renderVaultView() {
  const locked = document.getElementById('vaultLockedView'), unlocked = document.getElementById('vaultUnlockedView');
  if (vaultKey) { locked.classList.add('hidden'); unlocked.classList.remove('hidden'); renderVaultEntries(); return; }
  unlocked.classList.add('hidden'); locked.classList.remove('hidden');
  document.getElementById('vaultError').classList.add('hidden');
  const confirmEl = document.getElementById('vaultMasterConfirm');
  if (state.vaultMeta) {
    confirmEl.classList.add('hidden'); confirmEl.required = false;
    document.getElementById('vaultLockTitle').textContent = 'الخزنة مقفولة';
    document.getElementById('vaultLockSubtitle').textContent = 'اكتب كلمة السر الرئيسية لفك التشفير.';
    document.getElementById('btnVaultUnlock').textContent = 'فتح الخزنة';
  } else {
    confirmEl.classList.remove('hidden'); confirmEl.required = true;
    document.getElementById('vaultLockTitle').textContent = 'إنشاء خزنتك المشفّرة';
    document.getElementById('vaultLockSubtitle').textContent = 'اعمل كلمة سر رئيسية قوية.';
    document.getElementById('btnVaultUnlock').textContent = 'إنشاء وفتح الخزنة';
  }
}
async function handleVaultUnlock(e) {
  e.preventDefault(); const pw = document.getElementById('vaultMasterInput').value;
  const errEl = document.getElementById('vaultError'); errEl.classList.add('hidden');
  if (!window.crypto?.subtle) { errEl.textContent = 'افتح التطبيق عبر https:// أو localhost لتفعيل التشفير.'; errEl.classList.remove('hidden'); return; }
  try {
    if (!state.vaultMeta) {
      if (pw !== document.getElementById('vaultMasterConfirm').value) { errEl.textContent = 'كلمتا السر غير متطابقتين.'; errEl.classList.remove('hidden'); return; }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      vaultKey = await deriveKey(pw, salt); vaultEntries = [];
      state.vaultMeta = await encryptVault(vaultEntries, vaultKey, salt); saveState();
      logAudit('تم إنشاء الخزنة المشفّرة.');
    } else {
      const k = await deriveKey(pw, b64ToBuf(state.vaultMeta.salt));
      vaultEntries = await decryptVault(state.vaultMeta, k); vaultKey = k;
    }
    document.getElementById('vaultMasterInput').value = ''; document.getElementById('vaultMasterConfirm').value = '';
    renderVaultView();
  } catch { errEl.textContent = 'كلمة السر الرئيسية غير صحيحة.'; errEl.classList.remove('hidden'); }
}
function lockVault() { vaultKey = null; vaultEntries = []; renderVaultView(); showToast('تم قفل الخزنة.'); }
async function persistVault() { if (!vaultKey || !state.vaultMeta) return; state.vaultMeta = await encryptVault(vaultEntries, vaultKey, b64ToBuf(state.vaultMeta.salt)); saveState(); }
async function addVaultEntry(e) {
  e.preventDefault(); if (!vaultKey) return;
  vaultEntries.unshift({ id: uid(), site: document.getElementById('vSite').value.trim(), user: document.getElementById('vUser').value.trim(), pass: document.getElementById('vPass').value, note: document.getElementById('vNote').value.trim() });
  await persistVault(); ['vSite', 'vUser', 'vPass', 'vNote'].forEach((id) => { document.getElementById(id).value = ''; });
  updatePasswordStrength(''); renderVaultEntries(); showToast('اتحفظ مشفّر!');
}
async function deleteVaultEntry(id) { vaultEntries = vaultEntries.filter((x) => x.id !== id); await persistVault(); renderVaultEntries(); }
function copyVaultField(id, field) { const item = vaultEntries.find((x) => x.id === id); if (item) copyText(field === 'pass' ? item.pass : item.user, field === 'pass' ? 'كلمة السر' : 'المستخدم'); }
function generateStrongPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*_-';
  const out = Array.from(crypto.getRandomValues(new Uint32Array(18)), (n) => chars[n % chars.length]).join('');
  document.getElementById('vPass').value = out; updatePasswordStrength(out);
}
function updatePasswordStrength(pw) {
  const el = document.getElementById('passStrengthLabel');
  if (!pw) { el.textContent = 'قوة كلمة السر: —'; el.style.color = 'var(--muted)'; return; }
  let s = 0; if (pw.length >= 10) s++; if (pw.length >= 14) s++; if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++; if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (s >= 4) { el.textContent = 'قوة كلمة السر: قوية جداً'; el.style.color = 'var(--success)'; }
  else if (s >= 2) { el.textContent = 'قوة كلمة السر: متوسطة'; el.style.color = 'var(--warning)'; }
  else { el.textContent = 'قوة كلمة السر: ضعيفة'; el.style.color = 'var(--error)'; }
}
function renderVaultEntries() {
  const q = (document.getElementById('vSearch').value || '').trim().toLowerCase();
  const list = vaultEntries.filter((v) => !q || v.site.toLowerCase().includes(q) || v.user.toLowerCase().includes(q));
  const el = document.getElementById('vaultEntriesList');
  if (!list.length) { el.innerHTML = `<div class="empty">الخزنة فاضية حالياً.</div>`; return; }
  el.innerHTML = list.map((v) => `<div class="item-card"><div><div class="item-title">${escapeHtml(v.site)}</div>${v.user ? `<div class="small muted">${escapeHtml(v.user)}</div>` : ''}${v.note ? `<div class="small muted">${escapeHtml(v.note)}</div>` : ''}</div><div class="row"><button type="button" class="btn btn-sm" onclick="copyVaultField('${v.id}', 'pass')">نسخ الباسورد</button>${v.user ? `<button type="button" class="btn btn-sm" onclick="copyVaultField('${v.id}', 'user')">نسخ الإيميل</button>` : ''}<button type="button" class="btn btn-danger btn-sm" onclick="deleteVaultEntry('${v.id}')">حذف</button></div></div>`).join('');
}

// Apps & Safety
function renderApps() {
  document.getElementById('appsGrid').innerHTML = APPS_DATA.map((a) => `<div class="card-subtle stack-sm"><div class="row-between"><span class="bold">${escapeHtml(a.name)}</span><span class="small bold" style="color:${a.color}">${escapeHtml(a.status)}</span></div><div class="small muted" style="flex:1">${escapeHtml(a.note)}</div>${a.internal ? `<button type="button" class="btn btn-sm" onclick="switchTab('${a.internal}')">فتح القسم</button>` : `<a class="btn btn-sm" href="${a.url}" target="_blank" rel="noopener noreferrer">فتح الصفحة الرسمية</a>`}</div>`).join('');
}
function renderSecurityChecklist() {
  document.getElementById('securityChecklist').innerHTML = state.securityChecklist.map((it) => `<div class="item-card"><label class="item-main" style="cursor:pointer"><input type="checkbox" ${it.done ? 'checked' : ''} onchange="toggleSecurityItem('${it.id}')" /><div><div class="item-title ${it.done ? 'strike' : ''}">${escapeHtml(it.title)}</div><div class="small muted">${escapeHtml(it.desc)}</div></div></label><a class="btn btn-sm" href="${it.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(it.linkLabel)}</a></div>`).join('');
}
function toggleSecurityItem(id) { const it = state.securityChecklist.find((x) => x.id === id); if (!it) return; it.done = !it.done; saveState(); renderSecurityChecklist(); updateStats(); }
function clearScam() { document.getElementById('scamInput').value = ''; document.getElementById('scamResult').classList.add('hidden'); }
function analyzeScamMessage() {
  const text = document.getElementById('scamInput').value.trim(); if (!text) return;
  const checks = [
    [/otp|كود التفعيل|رمز التحقق|الرقم السري|باسورد|pin|cvv/i, 'تطلب كود تفعيل (OTP) أو باسورد!', 4],
    [/مبروك|كسبت|جائزة|ربحت|سحب|مليون|ألف جنيه/i, 'وعود بجوائز مفاجئة (أسلوب نصب شائع).', 3],
    [/سيتم إيقاف|سيتم غلق|حظر حسابك|تحديث البيانات فوراً|عاجل خلال/i, 'تهديد بغلق الحساب واستعجال مشبوه.', 3],
    [/bit\.ly|tinyurl|t\.me\/|wa\.me\/|ngrok|http:\/\/(?!localhost)/i, 'رابط مختصر أو غير مشفّر.', 2],
    [/انستاباي|instapay|فودافون كاش|فوري|تحويل مبلغ|رسوم استلام/i, 'طلب تحويل فلوس أو رسوم استلام.', 3],
    [/https?:\/\/[^\s]*\.(xyz|top|click|info|ru|tk|ml|zip)\b/i, 'نطاق موقع مشبوه للتصيّد.', 3]
  ];
  const flags = []; let score = 0; checks.forEach(([re, msg, pts]) => { if (re.test(text)) { flags.push(msg); score += pts; } });
  const box = document.getElementById('scamResult');
  box.className = 'alert ' + (score >= 4 ? 'alert-error' : score >= 2 ? 'alert-warning' : 'alert-success');
  box.innerHTML = score >= 4 ? `<div class="bold text-error">تحذير شديد: احتمال كبير إنها رسالة نصب!</div><ul>${flags.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
    : score >= 2 ? `<div class="bold text-warning">انتبه: علامات مريبة في الرسالة.</div><ul>${flags.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
    : `<div class="bold text-success">لا توجد علامات نصب واضحة، ومع ذلك لا تشارك OTP أبداً.</div>`;
  logAudit(`فحص رسالة مشبوهة (خطورة: ${score}).`);
}

// Memory, Budget Cap, Savings & Expenses
function addMemoryFromForm(e) {
  e.preventDefault(); const inp = document.getElementById('memoryInput'); const text = inp.value.trim(); if (!text) return;
  state.memories.unshift({ id: uid(), text, createdAt: nowIso() }); inp.value = ''; renderMemories(); showToast('اتحفظت في الذاكرة!');
}
function deleteMemory(id) {
  const idx = state.memories.findIndex((x) => x.id === id); if (idx === -1) return;
  const r = state.memories.splice(idx, 1)[0]; saveState(); renderMemories();
  setUndo('معلومة', () => { state.memories.splice(idx, 0, r); saveState(); renderMemories(); });
}
function renderMemories() {
  const el = document.getElementById('memoryList');
  el.innerHTML = state.memories.length ? state.memories.map((m) => `<div class="item-card"><span class="item-title">${escapeHtml(m.text)}</span><button type="button" class="btn btn-danger btn-sm" onclick="deleteMemory('${m.id}')">حذف</button></div>`).join('') : `<div class="empty">الذاكرة فاضية حالياً.</div>`;
}
function saveBudgetCap() { state.budgetCap = Math.max(0, parseFloat(document.getElementById('budgetCapInput').value) || 0); saveState(); renderExpenses(); showToast('تم حفظ سقف الميزانية!'); }
function saveSavingsGoal() {
  state.savingsGoal = { name: document.getElementById('savingsNameInput').value.trim() || 'هدف توفير', target: Math.max(0, parseFloat(document.getElementById('savingsTargetInput').value) || 0), current: Math.max(0, parseFloat(document.getElementById('savingsCurrentInput').value) || 0) };
  saveState(); renderExpenses(); showToast('تم حفظ هدف التوفير!');
}
function addExpenseFromForm(e) {
  e.preventDefault(); const title = document.getElementById('expTitle').value.trim(); const amount = parseFloat(document.getElementById('expAmount').value); if (!title || !(amount > 0)) return;
  state.expenses.unshift({ id: uid(), title, amount, type: document.getElementById('expType').value, createdAt: nowIso() });
  document.getElementById('expTitle').value = ''; document.getElementById('expAmount').value = ''; renderExpenses(); updateStats(); showToast('تم التسجيل!');
}
function deleteExpense(id) {
  const idx = state.expenses.findIndex((x) => x.id === id); if (idx === -1) return;
  const r = state.expenses.splice(idx, 1)[0]; saveState(); renderExpenses(); updateStats();
  setUndo(`"${r.title.slice(0, 12)}"`, () => { state.expenses.splice(idx, 0, r); saveState(); renderExpenses(); updateStats(); });
}
function renderExpenses() {
  const exp = state.expenses.filter((x) => x.type !== 'subscription').reduce((s, x) => s + Number(x.amount), 0);
  const subs = state.expenses.filter((x) => x.type === 'subscription').reduce((s, x) => s + Number(x.amount), 0);
  const total = exp + subs;
  document.getElementById('budgetExpensesSum').textContent = exp.toLocaleString('ar-EG') + ' ج.م';
  document.getElementById('budgetSubsSum').textContent = subs.toLocaleString('ar-EG') + ' ج.م';
  document.getElementById('budgetTotal').textContent = total.toLocaleString('ar-EG') + ' ج.م';

  const cap = Number(state.budgetCap) || 0;
  document.getElementById('budgetCapInput').value = cap || '';
  const pct = cap > 0 ? Math.min(100, Math.round((total / cap) * 100)) : 0;
  document.getElementById('budgetCapBar').style.width = pct + '%';
  document.getElementById('budgetCapBarWrap').className = 'progress ' + (pct >= 100 ? 'progress-error' : pct >= 80 ? 'progress-warning' : '');
  const status = document.getElementById('budgetCapStatus');
  status.textContent = cap === 0 ? 'غير محدد' : pct >= 100 ? 'تجاوزت السقف!' : pct >= 80 ? 'قربت من السقف' : 'آمن';
  status.style.color = pct >= 100 ? 'var(--error)' : pct >= 80 ? 'var(--warning)' : 'var(--success)';
  document.getElementById('budgetCapText').textContent = cap > 0 ? `استخدمت ${total.toLocaleString('ar-EG')} من ${cap.toLocaleString('ar-EG')} ج.م (${pct}%)` : 'حدد سقفك الشهري عشان ينبهك.';

  const sg = state.savingsGoal || { name: 'هدف توفير', target: 0, current: 0 };
  document.getElementById('savingsNameInput').value = sg.name || '';
  document.getElementById('savingsTargetInput').value = sg.target || '';
  document.getElementById('savingsCurrentInput').value = sg.current || '';
  const sPct = sg.target > 0 ? Math.min(100, Math.round((sg.current / sg.target) * 100)) : 0;
  document.getElementById('savingsPctLabel').textContent = sPct + '%';
  document.getElementById('savingsBar').style.width = sPct + '%';

  const el = document.getElementById('expensesList');
  el.innerHTML = state.expenses.length ? state.expenses.map((ex) => `<div class="item-card"><div class="row"><span class="item-title">${escapeHtml(ex.title)}</span><span class="pill">${ex.type === 'subscription' ? 'اشتراك شهري' : 'مصروف'}</span></div><div class="row"><strong>${Number(ex.amount).toLocaleString('ar-EG')} ج.م</strong><button type="button" class="btn btn-danger btn-sm" onclick="deleteExpense('${ex.id}')">حذف</button></div></div>`).join('') : `<div class="empty">لسه ما سجلتش مصاريف.</div>`;
}

// Settings, Backup & Audit
function renderSettings() {
  const m = state.settings.aiMode || 'auto';
  const r = document.querySelector(`input[name="aiMode"][value="${m}"]`); if (r) r.checked = true;
  document.getElementById('geminiKeyInput').value = state.settings.geminiKey || '';
  document.getElementById('geminiModelInput').value = state.settings.geminiModel || 'gemini-2.5-flash';
  document.getElementById('claudeKeyInput').value = state.settings.claudeKey || '';
  document.getElementById('claudeModelInput').value = state.settings.claudeModel || 'claude-haiku-4-5-20251001';
  document.getElementById('ollamaUrlInput').value = state.settings.ollamaUrl || 'http://localhost:11434';
  document.getElementById('ollamaModelInput').value = state.settings.ollamaModel || 'gemma3:4b';
  document.getElementById('geminiConfig').classList.toggle('hidden', m !== 'gemini' && m !== 'auto');
  document.getElementById('claudeConfig').classList.toggle('hidden', m !== 'claude' && m !== 'auto');
  document.getElementById('ollamaConfig').classList.toggle('hidden', m !== 'ollama' && m !== 'auto');
}
function saveAiSettings(notify = false) {
  const sel = document.querySelector('input[name="aiMode"]:checked');
  state.settings.aiMode = sel ? sel.value : 'auto';
  state.settings.geminiKey = document.getElementById('geminiKeyInput').value.trim();
  state.settings.geminiModel = document.getElementById('geminiModelInput').value.trim() || 'gemini-2.5-flash';
  state.settings.claudeKey = document.getElementById('claudeKeyInput').value.trim();
  state.settings.claudeModel = document.getElementById('claudeModelInput').value.trim() || 'claude-haiku-4-5-20251001';
  state.settings.ollamaUrl = document.getElementById('ollamaUrlInput').value.trim() || 'http://localhost:11434';
  state.settings.ollamaModel = document.getElementById('ollamaModelInput').value.trim() || 'gemma3:4b';
  saveState(); renderSettings(); updateStats();
  if (notify) { logAudit(`حفظ إعدادات الذكاء (${state.settings.aiMode}).`); showToast('تم الحفظ!'); }
}
function exportBackup() {
  const clone = JSON.parse(JSON.stringify(state)); clone.settings.geminiKey = ''; clone.settings.claudeKey = '';
  downloadOrSaveFile(`awn-backup-${todayKey()}.json`, JSON.stringify(clone, null, 2), 'application/json');
  logAudit('تصدير نسخة احتياطية JSON.'); showToast('تم تجهيز النسخة الاحتياطية!');
}
function importBackup(e) {
  const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const oldG = state.settings.geminiKey, oldC = state.settings.claudeKey;
      state = { ...defaultState(), ...parsed, settings: { ...defaultState().settings, ...(parsed.settings || {}) } };
      if (!state.settings.geminiKey && oldG) state.settings.geminiKey = oldG;
      if (!state.settings.claudeKey && oldC) state.settings.claudeKey = oldC;
      vaultKey = null; vaultEntries = []; saveState(); renderAll(); showToast('تم استرجاع النسخة الاحتياطية!');
    } catch { showToast('ملف غير صالح.'); }
  };
  reader.readAsText(file);
}
function confirmResetAll() {
  if (confirm('متأكد من مسح كل البيانات والخزنة؟')) {
    localStorage.removeItem(STORAGE_KEY); vaultKey = null; vaultEntries = []; state = defaultState(); saveState(); renderAll(); showToast('تم مسح البيانات.');
  }
}
function clearAuditLog() { state.auditLog = [{ id: uid(), text: 'تم تصفير السجل.', time: formatTimeFull() }]; saveState(); renderAuditLog(); }
function renderAuditLog() {
  document.getElementById('auditLogList').innerHTML = state.auditLog.map((l) => `<div class="item-card small"><span>${escapeHtml(l.text)}</span><span class="muted">${escapeHtml(l.time)}</span></div>`).join('');
}

function renderAll() {
  renderAgents(); renderChat(); renderPrayers(); renderPomodoro(); renderHabits(); renderShopping();
  renderSkills(); renderTasks(); renderApprovals(); renderVideos();
  renderApps(); renderAccountsMonitor(); renderSecurityChecklist();
  renderMemories(); renderExpenses(); renderSettings(); renderAuditLog(); renderVaultView(); updateStats();
}

applyTheme(localStorage.getItem(THEME_KEY));
renderAll();
if (!handleSharedIncoming()) {
  const initialHash = location.hash.replace('#', '');
  switchTab(['chat', 'daily', 'videos', 'tasks', 'skills', 'vault', 'apps', 'memory', 'settings'].includes(initialHash) ? initialHash : 'chat');
}
setInterval(() => { renderPrayers(); renderBriefing(); checkPrayerNotification(); }, 60000);

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

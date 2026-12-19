(() => {
 'use strict';

 const DB_NAME = 'kitob-db';
 const DB_VERSION = 1;

 const ADMIN_HASH = '31f2a6b8c864f9ce0f0d787bd06e09ebb2280a2c53dc6343158c84c951ca51bb';

 const TEXT_QUALITY = {
 verified: '✓ Таҳқиқланган матн',
 ocr: 'OCR — сканерланган',
 };

 // Fields a user edits in the book form. When a local edit is newer than the
 // published catalog entry, these must survive syncPublishedCatalog().
 const LOCAL_EDIT_FIELDS = [
 'title', 'author', 'muhaqqiq', 'tarjimon', 'tayyorlovchi', 'categoryId',
 'pages', 'description', 'sources', 'textQuality', 'fileUrl', 'fileName',
 'fileType', 'fileSize', 'coverUrl', 'textUrl', 'preferPdf', 'localEditedAt',
 ];

 const THEME_COLORS = {
 light: '#f7f7f5',
 sepia: '#f6f1e5',
 dark: '#101112',
 };

 function applyThemeColor(theme) {
 const meta = document.querySelector('meta[name="theme-color"]');
 if (meta) meta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.sepia);
 }

 const ICO = {
 menu: '<svg class="svg-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
 grid: '<svg class="svg-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>',
 list: '<svg class="svg-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
 down: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6 9l6 6 6-6M4 21h16"/></svg>',
 up: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9M6 15l6-6 6 6M4 3h16"/></svg>',
 close: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
 focus: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/></svg>',
 theme: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/></svg>',
 bookmark: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>',
 bookmarkOn: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>',
 bookmarkOff: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>',
 pen: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
 bookOpen: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7Z"/></svg>',
 pdf: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><text x="12" y="17.5" font-size="6.5" font-weight="bold" fill="currentColor" stroke="none" text-anchor="middle" font-family="sans-serif">PDF</text></svg>',
 book: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
 library: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>',
 inbox: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"/></svg>',
 search: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>',
 ext: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
 trash: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
 share: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/></svg>',
 star: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
 starOff: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
 home: '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 21v-8h6v8"/></svg>',
 back: '<svg class="svg-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
 };

 ICO.gear = '<svg class="svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>';

 const PRESET_CATEGORIES = [
 { id: 'aqida', name: 'Ақида', preset: true },
 { id: 'quran-tafsir', name: 'Қуръон ва тафсир', preset: true },
 { id: 'hadith', name: 'Ҳадис', preset: true },
 { id: 'fiqh-ibodat', name: 'Фиқҳ ва ибодат', preset: true },
 { id: 'dua-zikr', name: 'Дуо ва зикрлар', preset: true },
 { id: 'adab-akhlaq', name: 'Одоб ва ахлоқ', preset: true },
 { id: 'tazkiya', name: 'Тазкия (нафс тарбияси)', preset: true },
 { id: 'oila-tarbiya', name: 'Оила ва тарбия', preset: true },
 { id: 'ilm-talib', name: 'Илм ва толиби илм', preset: true },
 { id: 'siyrat-tarix', name: 'Сийрат ва тарих', preset: true },
 { id: 'arab-tili', name: 'Араб тили', preset: true },
 { id: 'mavsumiy', name: 'Мавсумий ибодатлар', preset: true },
 { id: 'boshqa', name: 'Бошқа', preset: true }
 ];

 let db = null;
 let objectUrls = [];
 let state = {
 route: '#/',
 filterCategory: '',
 filterAuthor: '',
 authorRole: 'all',
 sortBy: 'newest',
 view: localStorage.getItem('kitob-view') || 'list',
 };

 function getSearchHistory() {
 try { return JSON.parse(localStorage.getItem('kitob-search-history') || '[]'); } catch { return []; }
 }

 function pushSearchHistory(q) {
 const h = getSearchHistory().filter((x) => x !== q);
 h.unshift(q);
 localStorage.setItem('kitob-search-history', JSON.stringify(h.slice(0, 5)));
 }

 function sizeLabel(bytes) {
 if (!bytes) return '';
 const mb = bytes / (1024 * 1024);
 return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
 }

 function bookPeople(b) {
 return [...new Set([(b.author || '').trim(), (b.tarjimon || '').trim(), (b.tayyorlovchi || '').trim()].filter(Boolean))];
 }

 // Author / translator / preparer names are stored as typed (often Latin), so
 // make them follow the UI script setting when they are displayed.
 function personDisplayForMode(raw, mode) {
 const s = String(raw == null ? '' : raw);
 if (!s) return '';
 if (mode === 'lat') return /[\u0400-\u04FF]/.test(s) ? translitCyr2Lat(s) : s;
 return translitLat2Cyr(s);
 }
 function displayPerson(raw) {
 return personDisplayForMode(raw, getUiScript());
 }
function displayTitle(raw) {
  const s = String(raw == null ? '' : raw);
  if (!s) return '';
  const mode = getUiScript();
  if (mode === 'lat') return /[\u0400-\u04FF]/.test(s) ? translitCyr2Lat(s) : s;
  return /[a-zA-Z]/.test(s) ? translitLat2Cyr(s) : s;
}
function displayCatName(name) {
  const s = String(name == null ? '' : name);
  if (!s) return '';
  const mode = getUiScript();
  if (mode === 'lat') return /[\u0400-\u04FF]/.test(s) ? translitCyr2Lat(s) : s;
  return /[a-zA-Z]/.test(s) ? translitLat2Cyr(s) : s;
}

 function displayByline(b) {
 return displayPerson(bookByline(b));
 }

 function uniqueAuthors(books) {
 return [...new Set(books.flatMap(bookPeople))]
 .sort((a, b) => a.localeCompare(b, 'uz'));
 }

 const PEOPLE_ROLE_LABELS = { author: 'Муаллиф', tarjimon: 'Таржимон', tayyorlovchi: 'Тайёрловчи' };
 const PEOPLE_ROLE_ORDER = ['author', 'tarjimon', 'tayyorlovchi'];

 // Groups people (author / translator / preparer) with the roles they appear
 // in, counting each book once per person.
 function peopleRoleMap(books) {
 const map = new Map();
 books.forEach((b) => {
 const perBook = new Map();
 [['author', b.author], ['tarjimon', b.tarjimon], ['tayyorlovchi', b.tayyorlovchi]].forEach(([role, raw]) => {
 const name = (raw || '').trim();
 if (!name) return;
 if (!perBook.has(name)) perBook.set(name, new Set());
 perBook.get(name).add(role);
 });
 perBook.forEach((roles, name) => {
 let rec = map.get(name);
 if (!rec) { rec = { name, roles: new Set(), count: 0 }; map.set(name, rec); }
 roles.forEach((r) => rec.roles.add(r));
 rec.count += 1;
 });
 });
 return map;
 }

 function dbOpen() {
 return new Promise((resolve, reject) => {
 const req = indexedDB.open(DB_NAME, DB_VERSION);
 req.onupgradeneeded = (e) => {
 const d = e.target.result;
 if (!d.objectStoreNames.contains('books')) {
 const s = d.createObjectStore('books', { keyPath: 'id', autoIncrement: true });
 s.createIndex('categoryId', 'categoryId');
 }
 if (!d.objectStoreNames.contains('categories')) {
 d.createObjectStore('categories', { keyPath: 'id' });
 }
 };
 req.onsuccess = () => resolve(req.result);
 req.onerror = () => reject(req.error);
 });
 }

 function tx(store, mode, fn) {
 return new Promise((resolve, reject) => {
 const t = db.transaction(store, mode);
 const s = t.objectStore(store);
 const out = fn(s);
 t.oncomplete = () => resolve(out.result !== undefined ? out.result : out);
 t.onerror = () => reject(t.error);
 });
 }

 const dbGetAll = (store) => tx(store, 'readonly', (s) => s.getAll());
 const dbGet = (store, key) => tx(store, 'readonly', (s) => s.get(key));
 const tabId = Math.random().toString(36).slice(2);
 let syncChannel = null;
 try { syncChannel = new BroadcastChannel('kitob-sync'); } catch {}

 function safeUrl(u) {
 if (!u) return null;
 const v = String(u).replace(/[\u0000-\u001f\u007f]/g, '').trim();
 if (!v) return null;
 if (/^(https?:)?\/\//i.test(v)) return v;
 if (/^[a-z][a-z0-9+.\-]*:/i.test(v)) return null;
 return v;
 }

 function notifyDataChanged() {
 if (syncChannel) syncChannel.postMessage({ tabId });
 }

 if (syncChannel) {
 syncChannel.onmessage = (e) => {
 if (e.data && e.data.tabId !== tabId) render();
 };
 }

 const dbPut = async (store, val, opts = {}) => {
 const r = await tx(store, 'readwrite', (s) => s.put(val));
 if (!opts.silent) notifyDataChanged();
 return r;
 };
 const dbDelete = async (store, key, opts = {}) => {
 const r = await tx(store, 'readwrite', (s) => s.delete(key));
 if (!opts.silent) notifyDataChanged();
 return r;
 };

 function trackUrl(url) {
 objectUrls.push(url);
 return url;
 }

 function revokeUrls() {
 objectUrls.forEach((u) => URL.revokeObjectURL(u));
 objectUrls = [];
 }

 const $app = document.getElementById('app');
 const $modalRoot = document.getElementById('modal-root');
 const $toastRoot = document.getElementById('toast-root');

 function isAdmin() {
 return localStorage.getItem('kitob-admin') === '1';
 }

 function requireAdmin() {
 if (isAdmin()) return true;
 toast('Бу амал фақат администратор учун');
 return false;
 }

 function updateAdminUi() {
 const on = isAdmin();
 ['btn-add', 'btn-import'].forEach((id) => {
 const el = document.getElementById(id);
 if (el) el.style.display = on ? '' : 'none';
 });
 }

 async function sha256Hex(text) {
 const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
 return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
 }

 function openAdminLogin() {
 const modal = openModal(`
 <div class="confirm-box">
 <h3>Админ режими</h3>
 <p>Китоб қўшиш ва таҳрирлаш учун админ паролини киритинг.</p>
 <div class="field full">
 <label>Админ пароли</label>
 <input type="password" id="admin-pass" autocomplete="off">
 </div>
 <div class="modal-actions">
 <button type="button" class="btn btn-outline" id="a-cancel">Бекор қилиш</button>
 <button type="button" class="btn btn-primary" id="a-login">Кириш</button>
 </div>
 </div>`);
 const pass = modal.querySelector('#admin-pass');
 pass.focus();
 const tryLogin = async () => {
 const h = await sha256Hex(pass.value);
 if (h === ADMIN_HASH) {
 localStorage.setItem('kitob-admin', '1');
 closeModal();
 updateAdminUi();
 toast('Админ режими ёқилди');
 render();
 } else {
 toast('Парол нотўғри');
 pass.value = '';
 pass.focus();
 }
 };
 modal.querySelector('#a-cancel').addEventListener('click', closeModal);
 modal.querySelector('#a-login').addEventListener('click', tryLogin);
 pass.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryLogin(); });
 }

 function esc(s) {
 return String(s ?? '').replace(/[&<>"']/g, (c) => ({
 '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
 }[c]));
 }

 const CYR_TO_LAT = {
 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': "g'", 'д': 'd', 'е': 'e', 'ё': 'yo',
 'ж': 'j', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'қ': 'q', 'л': 'l', 'м': 'm',
 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ў': "o'",
 'ф': 'f', 'х': 'x', 'ҳ': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sh',
 'ъ': '', 'ь': '', 'ы': 'i', 'э': 'e', 'ю': 'yu', 'я': 'ya',
 };

 function normText(s) {
 return String(s ?? '').normalize('NFKC').toLowerCase()
 .replace(/[\u02BB\u02BC\u2018\u2019\u00B4\u02C8`]/g, "'")
 .replace(/[\u0430-\u04FF]/g, (c) => CYR_TO_LAT[c] || c)
 .replace(/\s+/g, ' ').trim();
 }

 function matchText(s) {
 return normText(s).replace(/'/g, '');
 }

 const CYR_DISPLAY_MAP = {
 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': 'g\u02BB', 'д': 'd', 'е': 'e', 'ё': 'yo',
 'ж': 'j', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'қ': 'q', 'л': 'l', 'м': 'm',
 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ў': 'o\u02BB',
 'ф': 'f', 'х': 'x', 'ҳ': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sh',
 'ъ': '\u02BC', 'ь': '', 'ы': 'i', 'э': 'e', 'ю': 'yu', 'я': 'ya',
 };

 function translitCyr2Lat(s) {
 return String(s || '').replace(/[\u0400-\u04FF]/g, (ch) => {
 const low = ch.toLowerCase();
 const out = CYR_DISPLAY_MAP[low];
 if (out === undefined || !out) return out === '' ? '' : ch;
 if (ch === low) return out;
 return out[0].toUpperCase() + out.slice(1);
 });
 }

 const LAT_CYR_MAP = {
 'a': 'а', 'b': 'б', 'v': 'в', 'g': 'г', 'd': 'д', 'e': 'е', 'j': 'ж', 'z': 'з',
 'i': 'и', 'y': 'й', 'k': 'к', 'q': 'қ', 'l': 'л', 'm': 'м', 'n': 'н', 'o': 'о',
 'p': 'п', 'r': 'р', 's': 'с', 't': 'т', 'u': 'у', 'f': 'ф', 'x': 'х', 'h': 'ҳ',
 "'": 'ъ', '\u02BB': '', '\u02BC': 'ъ', '\u2018': 'ъ', '\u2019': 'ъ',
 };

 function translitLat2Cyr(s) {
 return String(s || '').replace(/o['\u02BB\u02BC\u2018\u2019]|g['\u02BB\u02BC\u2018\u2019]|sh|ch|yo|yu|ya|ts|[a-z'\u02BB\u02BC\u2018\u2019]/gi, (m) => {
 const low = m.toLowerCase();
 let out;
 if (low.length === 2 && low[0] === 'o') out = 'ў';
 else if (low.length === 2 && low[0] === 'g') out = 'ғ';
 else if (low === 'sh') out = 'ш';
 else if (low === 'ch') out = 'ч';
 else if (low === 'yo') out = 'ё';
 else if (low === 'yu') out = 'ю';
 else if (low === 'ya') out = 'я';
 else if (low === 'ts') out = 'ц';
 else out = LAT_CYR_MAP[low] !== undefined ? LAT_CYR_MAP[low] : m;
 if (out === undefined) return m;
 if (out === '') return '';
 const isLetter = (c) => c && c.toUpperCase() !== c.toLowerCase();
 const up1 = isLetter(m[0]) && m[0] === m[0].toUpperCase();
 const up2 = isLetter(m[1]);
 if (up1 && up2) return out.toUpperCase();
 if (up1) return out[0].toUpperCase() + out.slice(1);
 return out;
 });
 }

 function toast(msg) {
 const el = document.createElement('div');
 el.className = 'toast';
 el.textContent = msg;
 $toastRoot.appendChild(el);
 setTimeout(() => el.remove(), 2600);
 }

 function closeModal() {
 $modalRoot.innerHTML = '';
 }

 document.addEventListener('keydown', (e) => {
 if (e.key !== 'Escape') return;
 if ($modalRoot.innerHTML) closeModal();
 });

 function openModal(html) {
 $modalRoot.innerHTML = `<div class="modal-overlay"><div class="modal">${html}</div></div>`;
 const overlay = $modalRoot.querySelector('.modal-overlay');
 overlay.addEventListener('click', (e) => {
 if (e.target === overlay) closeModal();
 });
 return $modalRoot.querySelector('.modal');
 }

 async function getCategories() {
 const custom = await dbGetAll('categories');
 const map = new Map(PRESET_CATEGORIES.map((c) => [c.id, { ...c }]));
 custom.forEach((c) => { if (!c.preset) map.set(c.id, c); });
 return [...map.values()];
 }

 async function getCategory(id) {
 if (!id) return null;
 const all = await getCategories();
 return all.find((c) => c.id === id) || null;
 }

 function statusBadge(book) {
 if (book.favorite) return `<span class="badge fav">${ICO.bookmarkOn}</span>`;
 return '';
 }

 function coverHtml(book, cat) {
 if (book.cover) {
 return `<img src="${trackUrl(URL.createObjectURL(book.cover))}" alt="${esc(displayTitle(book.title))}">`;
 }
 const coverUrl = safeUrl(book.coverUrl);
 if (coverUrl) {
 return `<img src="${esc(coverUrl)}" alt="${esc(displayTitle(book.title))}" loading="lazy">`;
 }
 const catName = cat && cat.name ? cat.name : '';
 return `
 <div class="no-cover typo-cover">
 <div class="tc-frame">
 ${catName ? `<span class="tc-cat">${esc(catName)}</span>` : '<span class="tc-orn">✦</span>'}
 <div class="tc-title ${isArabic(book.title) ? 'arabic' : ''}">${esc(displayTitle(book.title))}</div>
 ${book.author ? `<div class="tc-author ${isArabic(book.author) ? 'arabic' : ''}" data-person="${esc(book.author)}">${esc(displayPerson(book.author))}</div>` : ''}
 </div>
 </div>`;
 }

 function progressHtml(book) { return "";
 if (!book.pages || !book.currentPage) return '';
 const pct = Math.min(100, Math.round(((book.currentPage || 0) / book.pages) * 100));
 return `<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`;
 }

 function bookByline(b){
 const a=(b.author||'').trim();
 const t=(b.tarjimon||'').trim();
 const p=(b.tayyorlovchi||'').trim();
 return [a, t && t.toLowerCase()!==a.toLowerCase()?t:'', p && ![a.toLowerCase(),t.toLowerCase()].includes(p.toLowerCase())?p:''].filter(Boolean).join(' · ');
 }

 function bookMissingRequired(book) {
 const missing = [];
 if (!(book.title || '').trim()) missing.push('title');
 if (!bookByline(book)) missing.push('author');
 if (!(book.categoryId || '').trim()) missing.push('categoryId');
 if (!(book.file || book.fileUrl)) missing.push('file');
 return missing;
 }
 function isBookIncomplete(book) { return bookMissingRequired(book).length > 0; }

function bookCard(book, cat) {
 const incomplete = isBookIncomplete(book);
 return `
 <a class="book-card${incomplete ? ' is-incomplete' : ''}" href="${bookDefaultHref(book)}">
 ${statusBadge(book)}
 ${incomplete ? '<span class="badge badge-warn" title="Маълумот тўлиқ эмас">Тўлиқ эмас</span>' : ''}
 <div class="book-cover">${coverHtml(book, cat)}</div>
 <div class="book-body">
 <div class="book-title">${esc(displayTitle(book.title) || 'Номсиз китоб')}</div>
 ${bookByline(book) ? `<div class="book-author" data-person="${esc(bookByline(book))}">${esc(displayByline(book))}</div>` : '<div class="book-author missing-text">Муаллиф/таржимон/тайёрловчи йўқ</div>'}
 ${cat ? `<div class="book-cat">${esc(displayCatName(cat.name))}${book.textQuality === 'verified' ? ' · ✓' : book.textQuality === 'ocr' ? ' · OCR' : ''}</div>` : '<div class="book-cat missing-text">Туркум танланмаган</div>'}
 
 </div>
 </a>`;
 }

 const ORN_STAR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z"/><path d="M12 7.5 13.4 12 12 16.5 10.6 12Z"/></svg>';

 function emptyState(icon, title, text, actionHtml) {
 return `
 <div class="empty-state">
 <div class="empty-orn">${ORN_STAR}</div>
 <div class="big">${icon}</div>
 <h3>${esc(title)}</h3>
 <p>${esc(text)}</p>
 ${actionHtml || ''}
 </div>`;
 }

 function dedupeBooks(books) {
 const out = [];
 const seen = new Map();
 for (const b of books) {
 const titleKey = normText(b.title || '');
 const authorKey = normText(bookByline(b) || '');
 const fileKey = normText(String(b.fileName || b.fileUrl || '').split('/').pop());
 const key = b.pid ? ('pid:' + b.pid) : ('ta:' + titleKey + '|' + authorKey + '|' + fileKey);
 const prev = seen.get(key);
 if (!prev) { seen.set(key, b); out.push(b); continue; }
 const score = (x) => (x.published ? 4 : 0) + (x.localEditedAt > 0 ? 8 : 0) + (x.file ? 2 : 0) + (x.cover ? 1 : 0) + (x.textUrl ? 1 : 0);
 if (score(b) > score(prev) || (score(b) === score(prev) && (b.updatedAt || 0) >= (prev.updatedAt || 0))) {
 b.favorite = b.favorite || prev.favorite;
 b.currentPage = b.currentPage || prev.currentPage;
 b.lastOpenedAt = Math.max(b.lastOpenedAt || 0, prev.lastOpenedAt || 0) || b.lastOpenedAt;
 b.addedAt = b.addedAt || prev.addedAt;
 const i = out.indexOf(prev);
 if (i >= 0) out[i] = b;
 seen.set(key, b);
 } else {
 prev.favorite = prev.favorite || b.favorite;
 prev.currentPage = prev.currentPage || b.currentPage;
 prev.lastOpenedAt = Math.max(prev.lastOpenedAt || 0, b.lastOpenedAt || 0) || prev.lastOpenedAt;
 prev.addedAt = prev.addedAt || b.addedAt;
 }
 }
 return out;
 }

 async function renderList(filterOpts) {
 const [booksRaw, cats] = await Promise.all([dbGetAll('books'), getCategories()]);
 const books = dedupeBooks(booksRaw);
 const catMap = new Map(cats.map((c) => [c.id, c]));

 let list = books;
 if (filterOpts.includeIds) list = list.filter((b) => filterOpts.includeIds.includes(b.categoryId));
 else if (filterOpts.categoryId) list = list.filter((b) => b.categoryId === filterOpts.categoryId);
 if (filterOpts.favorite) list = list.filter((b) => b.favorite);
 if (filterOpts.author) list = list.filter((b) => bookPeople(b).includes(filterOpts.author));
 if (filterOpts.query) {
 const q = matchText(filterOpts.query);
 list = list.filter((b) =>
 matchText(b.title).includes(q) ||
 matchText(b.author).includes(q) ||
 matchText(b.tarjimon).includes(q) ||
 matchText(b.tayyorlovchi).includes(q) ||
 matchText(b.description).includes(q));
 }

 state.sortBy = 'newest'; if (false) list.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'uz'));
 else if (state.sortBy === 'author') list.sort((a, b) => bookByline(a).localeCompare(bookByline(b), 'uz'));
 else list.sort((a, b) => b.addedAt - a.addedAt);

 return { list, catMap, cats };
 }

 function filterBarHtml(cats, selectedCat, authors) {
 const hasFilters = !!(selectedCat || state.filterAuthor);
 return `
 <div class="filters${hasFilters ? ' has-active' : ''}">
 <label class="filter-field">
 <span class="filter-label">Туркум</span>
 <select id="f-cat">
 <option value="">Барчаси</option>
 ${cats.map((c) => `<option value="${esc(c.id)}" ${selectedCat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
 </select>
 </label>
 <label class="filter-field">
 <span class="filter-label">Муаллиф</span>
 <select id="f-author">
 <option value="">Барчаси</option>
 ${(authors || []).map((a) => `<option value="${esc(a)}" data-person="${esc(a)}" ${state.filterAuthor === a ? 'selected' : ''}>${esc(displayPerson(a))}</option>`).join('')}
 </select>
 </label>
 <div class="filters-end">
 ${hasFilters ? `<button id="f-clear" class="btn-ghost-sm" type="button">Тозалаш</button>` : ''}
 <div class="view-toggle" aria-label="Кўриниш">
 <button id="v-grid" class="${state.view === 'grid' ? 'active' : ''}" title="Карточкалар" aria-label="Карточкалар">${ICO.grid}</button>
 <button id="v-list" class="${state.view === 'list' ? 'active' : ''}" title="Рўйхат" aria-label="Рўйхат">${ICO.list}</button>
 </div>
 </div>
 </div>`;
 }

 function bindViewToggle(rerender) {
 const grid = document.getElementById('v-grid');
 const list = document.getElementById('v-list');
 if (grid) grid.addEventListener('click', () => { state.view = 'grid'; localStorage.setItem('kitob-view', 'grid'); rerender(); });
 if (list) list.addEventListener('click', () => { state.view = 'list'; localStorage.setItem('kitob-view', 'list'); rerender(); });
 }

 function isEpubBook(book) {
 return (book.fileType || '').includes('epub')
 || (book.fileName || '').toLowerCase().endsWith('.epub')
 || (book.fileUrl || '').toLowerCase().endsWith('.epub');
 }

 function isWordBook(book) {
 const type = book.fileType || '';
 return type.includes('officedocument') || type === 'application/msword'
 || ['.docx', '.doc'].some((e) => (book.fileName || '').toLowerCase().endsWith(e)
 || (book.fileUrl || '').toLowerCase().endsWith(e));
 }

 function formatLabel(book) {
 if (isEpubBook(book)) return 'EPUB';
 if (isWordBook(book)) return 'DOCX';
 if (book.file || book.fileUrl) return 'PDF';
 return '—';
 }

 function bookRow(book, cat) {
 const incomplete = isBookIncomplete(book);
 return `
 <div class="book-row${incomplete ? ' is-incomplete' : ''}">
 <a class="row-main" href="${bookDefaultHref(book)}">
 ${incomplete ? '<span class="row-warn" title="Маълумот тўлиқ эмас">Тўлиқ эмас</span>' : ''}
 ${book.textQuality === 'verified' ? '<span class="row-off" title="Таҳқиқланган матн">✓ таҳқиқланган</span>' : book.textQuality === 'ocr' ? '<span class="row-off" title="OCR (сканерланган) матн">OCR</span>' : ''}
 <span class="row-title ${isArabic(book.title) ? 'arabic' : ''}">${esc(displayTitle(book.title) || 'Номсиз китоб')}</span>
 <span class="row-author ${bookByline(book) ? '' : 'missing-text'}"${bookByline(book) ? ` data-person="${esc(bookByline(book))}"` : ''}>${esc(bookByline(book) ? displayByline(book) : 'Муаллиф/таржимон/тайёрловчи йўқ')}</span>
 <span class="row-cat ${cat ? '' : 'missing-text'}">${cat ? esc(displayCatName(cat.name)) : 'Туркум танланмаган'}</span>
 ${sizeLabel(book.file?.size || book.fileSize) ? `<span class="row-size hide-size">${sizeLabel(book.file?.size || book.fileSize)}</span>` : ''}
 </a>
 </div>`;
 }

 function bindBookRows(rerender) {
 document.querySelectorAll('.row-fav').forEach((b) => b.addEventListener('click', async () => {
 const book = await dbGet('books', Number(b.dataset.id));
 if (!book) return;
 book.favorite = !book.favorite;
 book.updatedAt = Date.now();
 await dbPut('books', book);
 toast(book.favorite ? 'Белгига қўшилди' : 'Белгидан олиб ташланди');
 rerender();
 }));
 }

 function booksAreaHtml(books, catMap) {
 if (!books.length) return '';
 if (state.view === 'list') {
 return `<div class="book-list">${books.map((b) => bookRow(b, catMap.get(b.categoryId))).join('')}</div>`;
 }
 return `<div class="book-grid">${books.map((b) => bookCard(b, catMap.get(b.categoryId))).join('')}</div>`;
 }

 function bindFilterBar(rerender) {
 const fCat = document.getElementById('f-cat');
 const fAuthor = document.getElementById('f-author');
 const fSort = document.getElementById('f-sort');
 const fClear = document.getElementById('f-clear');
 if (fAuthor) fAuthor.addEventListener('change', () => { state.filterAuthor = fAuthor.value; rerender(); });
 if (fCat) fCat.addEventListener('change', () => {
 state.filterCategory = fCat.value;
 if (location.hash.startsWith('#/category/')) {
 location.hash = fCat.value ? `#/category/${fCat.value}` : '#/';
 } else {
 rerender();
 }
 });
 if (fSort) fSort.addEventListener('change', () => { state.sortBy = fSort.value; rerender(); });
 if (fClear) fClear.addEventListener('click', () => {
 state.filterCategory = '';
 state.filterAuthor = '';
 if (location.hash.startsWith('#/category/')) { location.hash = '#/'; }
 else rerender();
 });
 }

 async function renderCategory(catId) {
 const cat = await getCategory(catId);
 if (!cat) { renderLibrary(); return; }
 const cats = await getCategories();
 const childIds = cats.filter((c) => c.parent === cat.id).map((c) => c.id);
 const { list, catMap } = await renderList({ categoryId: catId, includeIds: [catId, ...childIds], author: state.filterAuthor });
 const children = cats.filter((c) => c.parent === cat.id);
 const allBooks = await dbGetAll('books');
 const childCounts = {};
 allBooks.forEach((b) => { childCounts[b.categoryId] = (childCounts[b.categoryId] || 0) + 1; });
 const authors = uniqueAuthors(allBooks);

 $app.innerHTML = `
 <a href="#/" class="back-link">← Кутубхона</a>
 <div class="page-head">
   <div>
     <p class="page-eyebrow">Туркум</p>
     <h1 class="page-title">${esc(displayCatName(cat.name))}</h1>
     <p class="page-sub">${list.length} та китоб</p>
   </div>
 </div>
 ${children.length ? `
 <div class="sub-chips">
 ${children.map((c) => `<a class="sub-chip" href="#/category/${c.id}">${esc(c.name)} <b>${childCounts[c.id] || 0}</b></a>`).join('')}
 </div>` : ''}
 ${filterBarHtml(cats, catId, authors)}
 ${list.length ? booksAreaHtml(list, catMap)
 : emptyState(ICO.inbox, 'Бу туркумда ҳозирча китоб йўқ', 'Туркум ичидаги китоблар шу ерда кўринади')}
 `;
 bindFilterBar(() => renderCategory(catId));
 bindViewToggle(() => renderCategory(catId));
 bindBookRows(() => renderCategory(catId));
 }

 async function renderFavorites() {
 const { list, catMap, cats } = await renderList({ favorite: true, author: state.filterAuthor, categoryId: state.filterCategory });
 const authors = uniqueAuthors(await dbGetAll('books'));
 $app.innerHTML = `
 <div class="page-head">
   <div>
     <p class="page-eyebrow">Шахсий</p>
     <h1 class="page-title">${ICO.bookmark} Белгилар</h1>
     <p class="page-sub">Алоҳида белгиланган китобларингиз</p>
   </div>
 </div>
 ${filterBarHtml(cats, state.filterCategory, authors)}
 ${list.length ? booksAreaHtml(list, catMap)
 : emptyState(ICO.bookmark, 'Ҳозирча белги йўқ', 'Китоб саҳифасидаги белги тугмаси билан китобни белгилаб қўйинг')}
 `;
 bindFilterBar(() => renderFavorites());
 bindViewToggle(() => renderFavorites());
 bindBookRows(() => renderFavorites());
 }

 async function renderAuthors() {
 const books = dedupeBooks(await dbGetAll('books'));
 const roleMap = peopleRoleMap(books);
 const all = [...roleMap.values()];
 const activeRole = state.authorRole || 'all';
 const list = (activeRole === 'all' ? all : all.filter((r) => r.roles.has(activeRole)))
 .sort((x, y) => y.count - x.count || x.name.localeCompare(y.name, 'uz'));
 const roleTabs = [['all', 'Барчаси'], ['author', 'Муаллифлар'], ['tarjimon', 'Таржимонлар'], ['tayyorlovchi', 'Тайёрловчилар']];
 const countFor = (role) => role === 'all' ? all.length : all.filter((r) => r.roles.has(role)).length;
 const subLabel = activeRole === 'all'
 ? `${all.length} та шахс · муаллиф, таржимон, тайёрловчи`
 : `${list.length} та ${PEOPLE_ROLE_LABELS[activeRole].toLowerCase()}`;

 $app.innerHTML = `
 <div class="page-head">
   <div>
     <p class="page-eyebrow">Кутубхона</p>
     <h1 class="page-title">Муаллифлар</h1>
     <p class="page-sub">${subLabel}</p>
   </div>
 </div>
 ${all.length ? `<div class="lib-tabs role-tabs" role="tablist" aria-label="Роль бўйича филтр">
   ${roleTabs.map(([key, label]) => `<button type="button" class="lib-tab${activeRole === key ? ' active' : ''}" data-role="${key}" role="tab" aria-selected="${activeRole === key}">${label} <b>${countFor(key)}</b></button>`).join('')}
 </div>` : ''}
 ${list.length
 ? `<div class="author-list">${list.map((rec) => {
   const name = rec.name;
   const shownName = displayPerson(name);
   const roles = PEOPLE_ROLE_ORDER.filter((r) => rec.roles.has(r));
   return `<a class="author-row" href="#/author/${encodeURIComponent(name)}">
     <span class="ar-main">
       <span class="ar-name ${isArabic(name) ? 'arabic' : ''}" data-person="${esc(name)}">${esc(shownName)}</span>
       <span class="ar-roles">${roles.map((r) => `<span class="role-chip" data-role="${r}">${PEOPLE_ROLE_LABELS[r]}</span>`).join('')}</span>
     </span>
     <span class="ar-count">${rec.count} китоб</span>
     <span class="ar-chev" aria-hidden="true">›</span>
   </a>`;
 }).join('')}</div>`
 : emptyState(ICO.pen, all.length ? 'Бу роль бўйича ёзув йўқ' : 'Муаллифлар ҳозирча йўқ', all.length ? 'Бошқа роль ёки «Барчаси»ни танлаб кўринг' : 'Китоб қўшганда муаллиф, таржимон ёки тайёрловчи исмини киритсангиз, шу ерда пайдо бўлади')}
 `;
 $app.querySelectorAll('.role-tabs .lib-tab').forEach((btn) => {
 btn.addEventListener('click', () => {
 state.authorRole = btn.dataset.role || 'all';
 renderAuthors();
 });
 });
 }

 async function renderAuthor(name) {
 const decoded = safeDecode(name);
 const allBooks = dedupeBooks(await dbGetAll('books'));
 const books = allBooks.filter((b) => bookPeople(b).includes(decoded));
 const cats = await getCategories();
 const catMap = new Map(cats.map((c) => [c.id, c]));
 const rec = peopleRoleMap(allBooks).get(decoded);
 const roles = rec ? PEOPLE_ROLE_ORDER.filter((r) => rec.roles.has(r)) : [];

 $app.innerHTML = `
 <a href="#/authors" class="back-link">← Муаллифлар</a>
 <h1 class="page-title ${isArabic(decoded) ? 'arabic' : ''}" data-person="${esc(decoded)}">${esc(displayPerson(decoded))}</h1>
 ${roles.length ? `<div class="ar-roles author-page-roles">${roles.map((r) => `<span class="role-chip" data-role="${r}">${PEOPLE_ROLE_LABELS[r]}</span>`).join('')}</div>` : ''}
 <p class="page-sub">${books.length} китоб</p>
 ${books.length
 ? booksAreaHtml(books, catMap)
 : emptyState(ICO.inbox, 'Китоб топилмади', 'Бу муаллифнинг китоблари олиб ташланган бўлиши мумкин')}
 `;
 bindBookRows(() => renderAuthor(name));
 }

 async function renderLibrary() {
 const [booksRaw, cats] = await Promise.all([dbGetAll('books'), getCategories()]);
 const books = dedupeBooks(booksRaw);
 const catMap = new Map(cats.map((c) => [c.id, c]));
 const emptyAction = !state.filterCategory && !state.filterAuthor && isAdmin()
 ? '<button class="btn btn-primary" id="empty-add">+ Китоб қўшиш</button>'
 : '';
 const { list } = await renderList({ author: state.filterAuthor, categoryId: state.filterCategory });
 const authors = uniqueAuthors(books);
 const hasFilters = !!(state.filterCategory || state.filterAuthor);
 const shown = hasFilters ? `${list.length} / ${books.length} та китоб` : `${books.length} та китоб`;
 const body = `
 ${filterBarHtml(cats, state.filterCategory, authors)}
 ${list.length ? booksAreaHtml(list, catMap)
 : emptyState(ICO.library, 'Бу йўналишда китоб йўқ', 'Фильтрни ўзгартириб кўринг ёки янги китоб қўшинг', emptyAction)}`;

 $app.innerHTML = `
 <div class="page-head">
   <div>
     <p class="page-eyebrow">Китоблар тўплами</p>
     <h1 class="page-title">Кутубхона</h1>
     <p class="page-sub">${shown}</p>
   </div>
 </div>
 ${body}
 `;
 bindFilterBar(() => renderLibrary());
 bindViewToggle(() => renderLibrary());
 bindBookRows(() => renderLibrary());
 const emptyAdd = document.getElementById('empty-add');
 if (emptyAdd) emptyAdd.addEventListener('click', () => openBookForm());
 }

 async function renderSearch(query) {
 const { list, catMap } = await renderList({ query });
 $app.innerHTML = `
 <a href="#/" class="back-link">← Кутубхона</a>
 <div class="page-head">
   <div>
     <p class="page-eyebrow">Қидирув</p>
     <h1 class="page-title">Натижалар</h1>
     <p class="page-sub">«${esc(query)}» — ${list.length} та</p>
   </div>
 </div>
 ${list.length
 ? booksAreaHtml(list, catMap)
 : emptyState(ICO.search, 'Ҳеч нарса топилмади', 'Бошқа сўз билан излаб кўринг')}
 `;
 bindBookRows(() => renderSearch(query));
 }

 async function renderBook(id) {
 const book = await dbGet('books', Number(id));
 if (!book) { location.hash = '#/'; return; }
 const cat = await getCategory(book.categoryId);
 const fileUrl = book.file
 ? trackUrl(URL.createObjectURL(book.file))
 : safeUrl(book.fileUrl);

 $app.innerHTML = `
 <a href="${esc(bookBackHref(book.id))}" class="back-link">← Орқага</a>
 <div class="detail-card detail-v2">
   <div class="detail-info">
     ${cat ? `<div class="detail-cat-eyebrow">${esc(displayCatName(cat.name))}</div>` : ''}
     <h2 class="detail-title ${isArabic(book.title) ? 'arabic' : ''}">${esc(displayTitle(book.title))}</h2>
     ${(book.author || book.tarjimon || book.tayyorlovchi) ? `<p class="detail-author ${isArabic(bookByline(book)) ? 'arabic' : ''}" data-person="${esc(bookByline(book))}">${esc(displayByline(book))}</p>` : ''}
     <div class="detail-read-cta">
       ${canReadText(book) ? `<a class="cta-btn cta-primary" href="#/text/${book.id}">${ICO.bookOpen} <span>Матнни ўқиш</span></a>` : ''}
       ${fileUrl ? `<a class="cta-btn ${canReadText(book) ? 'cta-secondary' : 'cta-primary'}" href="#/read/${book.id}">${ICO.pdf} <span>PDF ўқиш</span></a>` : ''}
     </div>
     <div class="detail-util-row">
       ${fileUrl ? `<a class="util-btn" href="${esc(fileUrl)}" download="${esc(book.fileName || book.title)}">${ICO.down} <span>Юклаш</span></a>` : ''}
       <button class="util-btn ${book.favorite ? 'on' : ''}" id="btn-fav">${book.favorite ? ICO.bookmarkOn : ICO.bookmarkOff} <span>${book.favorite ? 'Белгиланган' : 'Белгилаш'}</span></button>
       <button class="util-btn" id="btn-share">${ICO.share} <span>Улашиш</span></button>
     </div>
     ${book.description ? `<p class="detail-desc ${isArabic(book.description) ? 'arabic' : ''}">${esc(book.description)}</p>` : ''}
     <div class="detail-meta-grid">
       ${book.tarjimon ? `<div class="dm-item"><span>Таржимон</span><b class="${isArabic(book.tarjimon) ? 'arabic' : ''}" data-person="${esc(book.tarjimon)}">${esc(displayPerson(book.tarjimon))}</b></div>` : ''}
       ${book.tayyorlovchi ? `<div class="dm-item"><span>Тайёрловчи</span><b class="${isArabic(book.tayyorlovchi) ? 'arabic' : ''}" data-person="${esc(book.tayyorlovchi)}">${esc(displayPerson(book.tayyorlovchi))}</b></div>` : ''}
       ${book.pages ? `<div class="dm-item"><span>Саҳифа</span><b>${esc(String(book.pages))}</b></div>` : ''}
       ${sizeLabel((book.file && book.file.size) || book.fileSize) ? `<div class="dm-item"><span>Ҳажм</span><b>${sizeLabel((book.file && book.file.size) || book.fileSize)}</b></div>` : ''}
       <div class="dm-item"><span>Қўшилган</span><b>${new Date(book.addedAt).toLocaleDateString('uz-UZ')}</b></div>
     </div>
     ${isAdmin() ? `
     <div class="detail-admin-row">
       ${book.pid && !isWordBook(book) && !isEpubBook(book) ? `<button class="adm-btn" id="btn-ai-text">${ICO.focus} <span>AI матн</span></button>` : ''}
       ${!book.published && book.file ? `<button class="adm-btn" id="btn-publish">${ICO.up} <span>Нашр</span></button>` : ''}
       <button class="adm-btn" id="btn-edit">${ICO.pen} <span>Таҳрир</span></button>
       <button class="adm-btn adm-del" id="btn-del">${ICO.trash} <span>Ўчириш</span></button>
     </div>` : ''}
   </div>
 </div>
 `;

 document.getElementById('btn-fav').addEventListener('click', async (e) => {
 book.favorite = !book.favorite;
 book.updatedAt = Date.now();
 await dbPut('books', book);
 e.currentTarget.innerHTML = book.favorite
 ? `${ICO.bookmarkOn} <span>Белгиланган</span>`
 : `${ICO.bookmarkOff} <span>Белгилаш</span>`;
 toast(book.favorite ? 'Белгига қўшилди' : 'Белгидан олиб ташланди');
 });

 document.getElementById('btn-share').addEventListener('click', async () => {
 const shareData = {
 title: book.title,
 text: `${book.title}${book.author ? ' — ' + book.author : ''}`,
 url: location.href,
 };
 if (navigator.share) {
 try {
 await navigator.share(shareData);
 } catch {}
 } else {
 await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
 toast('Ҳавола нусхаланди');
 }
 });

 const btnPublish = document.getElementById('btn-publish');
 if (btnPublish) btnPublish.addEventListener('click', async () => {
 if (!ghToken()) { toast('Созламаларда GitHub токен сақланг'); return; }
 btnPublish.disabled = true;
 toast('Нашр этилмоқда…');
 try {
 await publishBook(book);
 toast('Китоб нашр этилди — ҳаммага кўринади');
 render();
 } catch (err) {
 toast('Нашр этилмади: ' + err.message);
 btnPublish.disabled = false;
 }
 });

 const btnAiText = document.getElementById('btn-ai-text');
 if (btnAiText) btnAiText.addEventListener('click', () => runAiText(book));

 const btnEdit = document.getElementById('btn-edit');
 if (btnEdit) btnEdit.addEventListener('click', () => openBookForm(book));

 const btnDel = document.getElementById('btn-del');
 if (btnDel) btnDel.addEventListener('click', () => {
 if (!requireAdmin()) return;
 const modal = openModal(`
 <div class="confirm-box">
 <h3>Китобни ўчириш</h3>
 <p>«${esc(displayTitle(book.title))}» китобини чиндан ҳам ўчирасизми? Бу амални қайтариб бўлмайди.</p>
 <div class="modal-actions">
 <button class="btn btn-outline" id="c-cancel">Бекор қилиш</button>
 <button class="btn btn-danger" id="c-del">Ўчириш</button>
 </div>
 </div>`);
 modal.querySelector('#c-cancel').addEventListener('click', closeModal);
 modal.querySelector('#c-del').addEventListener('click', async () => {
 if (!requireAdmin()) return;
 const delBtn = modal.querySelector('#c-del');
 delBtn.disabled = true;
 try {
 if (book.published && book.pid && ghToken()) {
 toast('GitHub каталогидан ўчирилмоқда…');
 await unpublishBook(book);
 await dbDelete('books', book.id);
 toast('Китоб ўчирилди (ҳаммага)');
 } else {
 await dbDelete('books', book.id);
 toast(book.published && !ghToken()
 ? 'Локал ўчирилди — ҳаммага ўчиши учун GitHub токен сақланг'
 : 'Китоб ўчирилди');
 }
 closeModal();
 location.hash = '#/';
 render();
 } catch (err) {
 delBtn.disabled = false;
 toast('Ўчирилмади: ' + String((err && err.message) || err));
 }
 });
 });
 }

 function isArabic(s) {
 return /[\u0600-\u06FF]/.test(String(s || ''));
 }

 function catSelectHtml(cats, selected) {
 const parents = cats.filter((c) => !c.parent);
 return parents.map((p) => {
 const kids = cats.filter((c) => c.parent === p.id);
 const opt = (c, indent) => `<option value="${esc(c.id)}" ${selected === c.id ? 'selected' : ''}>${indent ? '— ' : ''}${esc(c.name)}</option>`;
 return `${opt(p)}${kids.map((k) => opt(k, true)).join('')}`;
 }).join('');
 }

 async function openBookForm(existing) {
 if (!requireAdmin()) return;
 const cats = await getCategories();
 const b = existing || { favorite: false };
 const hasFile = !!(b.file || b.fileUrl);
 const modal = openModal(`
 <h3>${existing ? 'Китобни таҳрирлаш' : 'Янги китоб қўшиш'}</h3>
 <p class="form-note"><span class="req-star">*</span> белгиланган майдонлар мажбурий</p>
 <form id="book-form" novalidate>
 <div class="form-grid">
 <div class="field full" data-field="title">
 <label>Китоб номи <span class="req-star">*</span></label>
 <input name="title" value="${esc(b.title || '')}" aria-required="true">
 <div class="field-error" id="err-title"></div>
 </div>
 <div class="field contributor-field" data-field="author">
 <label>Муаллиф</label>
 <input name="author" value="${esc(b.author || '')}">
 </div>

 <div class="field contributor-field" data-field="tarjimon">
 <label>Таржимон</label>
 <input name="tarjimon" value="${esc(b.tarjimon || '')}">
 </div>
 <div class="field contributor-field" data-field="tayyorlovchi">
 <label>Тайёрловчи</label>
 <input name="tayyorlovchi" value="${esc(b.tayyorlovchi || '')}">
 </div>
 <div class="field full contributor-note" data-field="contributor">
 <p class="field-hint"><span class="req-star">*</span> Муаллиф, таржимон ёки тайёрловчидан камида биттасини киритинг</p>
 <div class="field-error" id="err-contributor"></div>
 </div>
 <div class="field" data-field="categoryId">
 <label>Туркум <span class="req-star">*</span></label>
 <select name="categoryId" aria-required="true">
 <option value="">— Танланмаган —</option>
 ${catSelectHtml(cats, b.categoryId)}
 </select>
 <div class="field-error" id="err-categoryId"></div>
 </div>

 <div class="field">
 <label>Умумий саҳифалар сони</label>
 <input name="pages" type="number" min="0" value="${b.pages || ''}">
 </div>
 <div class="field full">
 <label>Тавсиф / изоҳ</label>
 <textarea name="description">${esc(b.description || '')}</textarea>
 </div>
 <div class="field">
 <label>Муқова расми</label>
 <input name="cover" type="file" accept="image/*">
 </div>
 <div class="field" data-field="file">
 <label>Китоб файли (PDF / EPUB / DOCX) ${hasFile ? '' : '<span class="req-star">*</span>'}</label>
 <input name="file" type="file" accept=".pdf,.epub,.docx,.doc,application/pdf,application/epub+zip,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword" aria-required="${hasFile ? 'false' : 'true'}">
 ${hasFile ? `<div class="field-hint">Ҳозирги файл бор. Янги файл танласангиз, алмаштирилади.</div>` : ''}
 <div class="field-error" id="err-file"></div>
 </div>

 <div class="field full">
 <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:500">
 <input name="preferPdf" type="checkbox" ${b.preferPdf ? 'checked' : ''} style="width:auto;margin:0">
 Стандарт PDF ҳолида очиш (жадвал ва схемали китоблар учун)
 </label>
 </div>
 </div>
 <div class="modal-actions">
 <button type="button" class="btn btn-outline" id="bf-cancel">Бекор қилиш</button>
 <button type="submit" class="btn btn-primary">${existing ? 'Сақлаш' : 'Қўшиш'}</button>
 </div>
 </form>
 `);

 modal.querySelector('#bf-cancel').addEventListener('click', closeModal);

 const form = modal.querySelector('#book-form');
 function clearFieldError(name) {
   const wrap = form.querySelector(`[data-field="${name}"]`);
   const err = form.querySelector(`#err-${name}`);
   if (wrap) wrap.classList.remove('has-error');
   if (err) err.textContent = '';
 }
 function setFieldError(name, msg) {
   const wrap = form.querySelector(`[data-field="${name}"]`);
   const err = form.querySelector(`#err-${name}`);
   if (wrap) wrap.classList.add('has-error');
   if (err) err.textContent = msg;
 }
 function clearContributorError() {
   ['author','tarjimon','tayyorlovchi'].forEach(clearFieldError);
   clearFieldError('contributor');
 }
 function markContributorError(msg) {
   ['author','tarjimon','tayyorlovchi'].forEach((name) => {
     const wrap = form.querySelector(`[data-field="${name}"]`);
     if (wrap) wrap.classList.add('has-error');
   });
   setFieldError('contributor', msg);
 }
 ['title','categoryId','file'].forEach((name) => {
   const el = form.elements[name];
   if (!el) return;
   el.addEventListener('input', () => clearFieldError(name));
   el.addEventListener('change', () => clearFieldError(name));
 });
 ['author','tarjimon','tayyorlovchi'].forEach((name) => {
   const el = form.elements[name];
   if (!el) return;
   el.addEventListener('input', clearContributorError);
   el.addEventListener('change', clearContributorError);
 });

 form.addEventListener('submit', async (e) => {
 e.preventDefault();
 ['title','categoryId','file'].forEach(clearFieldError);
 clearContributorError();
 const fd = new FormData(form);
 const title = (fd.get('title') || '').trim();
 const author = (fd.get('author') || '').trim();
 const tarjimon = (fd.get('tarjimon') || '').trim();
 const tayyorlovchi = (fd.get('tayyorlovchi') || '').trim();
 const categoryId = (fd.get('categoryId') || '').trim();
 const file = fd.get('file');
 const hasFileNow = !!(b.file || b.fileUrl || (file && file.size));
 let firstInvalid = null;
 if (!title) { setFieldError('title', 'Китоб номини киритинг'); firstInvalid = firstInvalid || form.elements.title; }
 if (!author && !tarjimon && !tayyorlovchi) {
   markContributorError('Муаллиф, таржимон ёки тайёрловчидан биттасини киритинг');
   firstInvalid = firstInvalid || form.elements.author;
 }
 if (!categoryId) { setFieldError('categoryId', 'Туркумни танланг'); firstInvalid = firstInvalid || form.elements.categoryId; }
 if (!hasFileNow) { setFieldError('file', 'Китоб файлини юкланг'); firstInvalid = firstInvalid || form.elements.file; }
 if (firstInvalid) {
   toast('Мажбурий майдонларни тўлдиринг');
   try { firstInvalid.focus(); } catch (err) {}
   return;
 }
 try {
 await saveBookForm(e, existing, b);
 } catch (err) {
 console.error('Kitob saqlashda xatolik:', err);
 if (err && (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED')) {
 toast('Қурилма хотираси тўлган — кичикроқ файл билан синаб кўринг');
 } else {
 toast(`Сақлашда хатолик: ${err && err.message ? err.message : 'номаълум'}${err && err.name ? ` (${err.name})` : ''}`);
 }
 }
 });
 }

 
async function extractPdfFirstPageCover(pdfFile) {
  try {
    const doc = await getPdfDoc({ id: 'tmp-cover-' + Date.now(), file: pdfFile, fileUrl: '' });
    if (!doc || !doc.numPages) return null;
    const page = await doc.getPage(1);
    const vp0 = page.getViewport({ scale: 1 });
    const scale = Math.min(2, 520 / Math.max(1, vp0.width));
    const vp = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(vp.width);
    canvas.height = Math.round(vp.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.82));
    try { await doc.destroy(); } catch (e) {}
    return blob || null;
  } catch (err) {
    console.warn('PDF muqova olishda xato:', err);
    return null;
  }
}

 async function saveBookForm(e, existing, b) {
 const fd = new FormData(e.target);
 const rec = { ...b };
 rec.title = fd.get('title').trim();
 rec.author = fd.get('author').trim();
 rec.muhaqqiq = (fd.get('muhaqqiq') || '').trim();
 rec.tarjimon = fd.get('tarjimon').trim();
 rec.tayyorlovchi = (fd.get('tayyorlovchi') || '').trim();
 rec.categoryId = fd.get('categoryId') || null;
 rec.pages = Number(fd.get('pages')) || null;
 rec.description = (fd.get('description') || '').trim();
 rec.sources = (fd.get('sources') || '').trim();
 rec.textQuality = fd.get('textQuality') || (existing && b.textQuality) || null;
 rec.fileUrl = (fd.get('fileUrl') || b.fileUrl || '').trim();
 rec.preferPdf = fd.get('preferPdf') === 'on';
 rec.updatedAt = Date.now();
 // Mark this record as locally edited so catalog sync never overwrites it.
 rec.localEditedAt = rec.updatedAt;
 if (!existing && !rec.pid) rec.pid = 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

 const coverFile = fd.get('cover');
 if (coverFile && coverFile.size) rec.cover = coverFile;
 const bookFile = fd.get('file');
 if (bookFile && bookFile.size) {
 rec.file = bookFile;
 rec.fileName = bookFile.name;
 rec.fileType = bookFile.type;
 if ((!coverFile || !coverFile.size) && (bookFile.type === 'application/pdf' || /\.pdf$/i.test(bookFile.name || ''))) {
   toast('Муқова PDF 1-саҳифасидан олинмоқда…');
   const autoCover = await extractPdfFirstPageCover(bookFile);
   if (autoCover) rec.cover = autoCover;
 }
 }

 if (!existing) {
 rec.addedAt = Date.now();
 rec.favorite = false;
 rec.id = await dbPut('books', rec);
 } else {
 await dbPut('books', rec);
 }
 closeModal();
 toast(existing ? 'Китоб сақланди' : 'Китоб қўшилди');
 try { render(); } catch (err) { console.error('Renderda xatolik:', err); }
 if (ghToken() && (rec.file || rec.fileUrl)) {
 toast('GitHub га юкланмоқда…');
 publishBook(rec).then(() => {
 toast('Китоб нашр этилди — ҳаммага кўринади');
 try { render(); } catch (err2) {}
 }).catch((err) => toast('Нашр этилмади: ' + err.message));
 } else if (!ghToken()) {
 toast('Ҳаммага очилиши учун Созламаларда GitHub токен сақланг');
 }
 }


/* ui-script-v96 */
const UI_SKIP_SEL = [
  '.turath-feed', '.turath-page', '.pdf-viewer', '.reader-frame',
  '.tt-results', '.tt-toc-list', '.arabic',
  '.detail-desc', '[data-no-translit]', 'code', 'pre', 'script', 'style', 'input', 'textarea'
].join(',');
const _uiOrigText = new WeakMap();
const _uiOrigAttrs = new WeakMap();
let _uiObserver = null;
let _uiApplying = false;

function getUiScript() {
  return localStorage.getItem('kitob-ui-script') === 'lat' ? 'lat' : 'cyr';
}

function shouldSkipUiNode(el) {
  if (!el || el.nodeType !== 1) return false;
  return Boolean(el.closest(UI_SKIP_SEL));
}

function convertUiAttrs(el, mode) {
  if (el.nodeType !== 1 || el.hasAttribute('data-no-translit')) return;
  if (el.closest('.turath-feed, .turath-page, .pdf-viewer, .arabic')) return;
  let saved = _uiOrigAttrs.get(el);
  for (const attr of ['placeholder', 'title', 'aria-label']) {
    if (!el.hasAttribute(attr)) continue;
    const val = el.getAttribute(attr);
    if (!saved) { saved = {}; _uiOrigAttrs.set(el, saved); }
    if (!(attr in saved) && /[Ѐ-ӿ]/.test(val)) saved[attr] = val;
    if (!(attr in saved)) continue;
    const next = mode === 'lat' ? translitCyr2Lat(saved[attr]) : saved[attr];
    if (val !== next) el.setAttribute(attr, next);
  }
}

function applyUiScriptToRoot(root, mode) {
  if (!root || _uiApplying) return;
  _uiApplying = true;
  try {
    const isEl = root.nodeType === 1;
    if (isEl && !shouldSkipUiNode(root)) convertUiAttrs(root, mode);
    if (isEl) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || shouldSkipUiNode(parent)) continue;
        const cur = node.nodeValue;
        if (!cur || !cur.trim()) continue;
        if (!_uiOrigText.has(node)) {
          if (!/[Ѐ-ӿ]/.test(cur)) continue;
          _uiOrigText.set(node, cur);
        }
        const orig = _uiOrigText.get(node);
        const next = mode === 'lat' ? translitCyr2Lat(orig) : orig;
        if (cur !== next) node.nodeValue = next;
      }
      root.querySelectorAll('[placeholder],[title],[aria-label]').forEach((el) => convertUiAttrs(el, mode));
    }
  } finally {
    _uiApplying = false;
  }
}

function refreshPersonNames() {
  const mode = getUiScript();
  document.querySelectorAll('[data-person]').forEach((el) => {
    const raw = el.getAttribute('data-person') || '';
    const next = personDisplayForMode(raw, mode);
    if (el.textContent !== next) el.textContent = next;
  });
}

function setUiScript(mode) {
  const next = mode === 'lat' ? 'lat' : 'cyr';
  localStorage.setItem('kitob-ui-script', next);
  applyUiScriptToRoot(document.body, next);
  try { refreshPersonNames(); } catch (err) {}
  if (!_uiOrigAttrs.has(document.documentElement)) _uiOrigAttrs.set(document.documentElement, { docTitle: document.title });
  const dt = _uiOrigAttrs.get(document.documentElement).docTitle;
  if (dt) document.title = next === 'lat' ? translitCyr2Lat(dt) : dt;
}

function startUiScriptObserver() {
  if (_uiObserver) return;
  const initMode = getUiScript();
  if (initMode === 'lat') {
    applyUiScriptToRoot(document.body, initMode);
    _uiOrigAttrs.set(document.documentElement, { docTitle: document.title });
    document.title = translitCyr2Lat(document.title);
  }
  const pending = new Set();
  let rafId = 0;
  function flush() {
    rafId = 0;
    if (_uiApplying) return;
    const mode = getUiScript();
    if (mode !== 'lat') { pending.clear(); return; }
    for (const n of pending) {
      if (!n.isConnected) continue;
      if (n.nodeType === 1) {
        if (!shouldSkipUiNode(n)) applyUiScriptToRoot(n, mode);
      } else if (n.nodeType === 3 && n.parentElement && !shouldSkipUiNode(n.parentElement)) {
        const cur = n.nodeValue;
        if (cur && /[Ѐ-ӿ]/.test(cur)) {
          _uiOrigText.set(n, cur);
          _uiApplying = true;
          n.nodeValue = translitCyr2Lat(cur);
          _uiApplying = false;
        }
      }
    }
    pending.clear();
  }
  _uiObserver = new MutationObserver((muts) => {
    if (_uiApplying || getUiScript() !== 'lat') return;
    for (const m of muts) {
      const t = m.target && m.target.nodeType === 1 ? m.target : (m.target && m.target.parentElement);
      if (t && (t.id === 'pdf-status' || t.closest('.pdf-viewer, .turath-feed, .turath-page, .arabic'))) continue;
      for (const n of m.addedNodes) pending.add(n);
    }
    if (pending.size && !rafId) rafId = requestAnimationFrame(flush);
  });
  _uiObserver.observe(document.body, { childList: true, subtree: true });
}

 function renderSettings() {
 const adminTools = isAdmin() ? `
 
 <div class="settings-block">
 <h3>GitHub нашр</h3>
 <p>Бу токен билан формадан қўшилган ҳар бир китоб автоматик равишда репозиторийга ёзилади: файл <b>files/</b> папкасига, маълумотлари <b>data/books.json</b> каталогига — ва барча фойдаланувчиларга доимий кўринади. Токен олиш: GitHub → Settings → Developer settings → Fine-grained personal access tokens → «abuyahyo/kitob» репозиторийини танлаб, <b>Contents: Read and write</b> рухсатини беринг. Токен фақат шу қурилманинг браузерида сақланади, кодга ёзилмайди.</p>
 <input type="password" id="s-gh-token" placeholder="github_pat_…" autocomplete="off">
 <button class="btn btn-primary" id="s-gh-save">${ICO.gear} Токенни сақлаш</button>
 </div>
 <div class="settings-block">
 <h3>Gemini AI матн</h3>
 <p>Китоб саҳифаларини AI ёрдамида сифатли матнга айлантириш учун Gemini калити керак: <b>aistudio.google.com/apikey</b> манзилидан бепул олинг («Create API key»). Калит фақат шу қурилманинг браузерида сақланади, кодга ёзилмайди. Шунингдек, китоб аллақачон нашр этилган бўлиши керак.</p>
 <input type="password" id="s-gemini-key" placeholder="AIza…" autocomplete="off">
 <button class="btn btn-primary" id="s-gemini-save">${ICO.focus} Калитни сақлаш</button>
 </div>` : '';
 const adminBlock = isAdmin() ? `
 <div class="settings-block">
 <h3>Бошқарув</h3>
 <p>Админ режими фаол — китоб қўшиш ва таҳрирлаш асбоблари очиқ.</p>
 <button class="btn btn-outline" id="s-logout">Админ режимидан чиқиш</button>
 </div>` : `
 <div class="settings-block">
 <h3>Бошқарув</h3>
 <p>Китоб қўшиш ва таҳрирлаш фақат администратор ҳуқуқида. Ташриф буюрувчилар китобларни кўриши, ўқиши ва Белги қўйиши мумкин.</p>
 <button class="btn btn-primary" id="s-admin-login">${ICO.gear} Админ сифатида кириш</button>
 </div>`;
 const curTheme = document.documentElement.dataset.theme || 'sepia';
 const themeBtn = (val, label) => `<button class="btn ${curTheme === val ? 'btn-primary' : 'btn-outline'} theme-opt" data-theme="${val}">${label}</button>`;
 const curUiScript = getUiScript();
 const uiScriptBtn = (val, label) => `<button class="btn ${curUiScript === val ? 'btn-primary' : 'btn-outline'} ui-script-opt" data-script="${val}" data-no-translit>${label}</button>`;
 $app.innerHTML = `
 <h1 class="page-title">${ICO.gear} Созламалар</h1>
 <p class="page-sub">Кутубхона созламалари</p>
 <div class="settings-block">
 <h3>Мавзу</h3>
 <p>Илова кўринишини танланг — танлов қурилмада сақланади.</p>
 <div class="theme-opts">${themeBtn('light', 'Ёруғ')}${themeBtn('sepia', 'Сепия')}${themeBtn('dark', 'Тунги')}</div>
 </div>
 <div class="settings-block">
 <h3>Ёзув</h3>
 <p>Илова интерфейс матнини кирилл ёки лотин ёзувига ўзгартиради (китоб матни ўзгармайди).</p>
 <div class="theme-opts">${uiScriptBtn('cyr', 'Кирилл')}${uiScriptBtn('lat', 'Lotin')}</div>
 </div>
 ${adminBlock}
 ${adminTools}
 `;
  document.querySelectorAll('.ui-script-opt').forEach((b) => {
 b.addEventListener('click', () => {
 const next = b.getAttribute('data-script');
 setUiScript(next);
 document.querySelectorAll('.ui-script-opt').forEach((x) => {
 x.classList.toggle('btn-primary', x === b);
 x.classList.toggle('btn-outline', x !== b);
 });
 toast(next === 'lat' ? 'Lotin yozuvi yoqildi' : 'Кирилл ёзуви ёқилди');
 });
 });
 document.querySelectorAll('.theme-opt').forEach((b) => {
 b.addEventListener('click', () => {
 const next = b.getAttribute('data-theme');
 document.documentElement.dataset.theme = next;
 localStorage.setItem('kitob-theme', next);
 applyThemeColor(next);
 document.querySelectorAll('.theme-opt').forEach((x) => {
 x.classList.toggle('btn-primary', x === b);
 x.classList.toggle('btn-outline', x !== b);
 });
 const labels = { light: 'Ёруғ', sepia: 'Сепия', dark: 'Тунги' };
 toast(labels[next] || next);
 });
 });
 const adminLogin = document.getElementById('s-admin-login');
 if (adminLogin) adminLogin.addEventListener('click', openAdminLogin);
 const adminLogout = document.getElementById('s-logout');
 if (adminLogout) adminLogout.addEventListener('click', () => {
 localStorage.removeItem('kitob-admin');
 updateAdminUi();
 toast('Админ режими ўчирилди');
 render();
 });
 const sImportBtn = document.getElementById('s-import-btn');
 if (sImportBtn) sImportBtn.addEventListener('click', () => document.getElementById('s-import').click());
 const sImport = document.getElementById('s-import');
 if (sImport) sImport.addEventListener('change', (e) => {
 const f = e.target.files[0];
 if (f) importData(f);
 });
 const sGhSave = document.getElementById('s-gh-save');
 if (sGhSave) sGhSave.addEventListener('click', () => {
 const val = (document.getElementById('s-gh-token').value || '').trim();
 if (val) {
 localStorage.setItem('kitob-gh-token', val);
 document.getElementById('s-gh-token').value = '';
 toast('Токен сақланди — бундан буён қўшилган китоблар ҳаммага очилади');
 } else {
 localStorage.removeItem('kitob-gh-token');
 toast('Токен ўчирилди');
 }
 });
 const sGeminiSave = document.getElementById('s-gemini-save');
 if (sGeminiSave) sGeminiSave.addEventListener('click', () => {
 const val = (document.getElementById('s-gemini-key').value || '').trim();
 if (val) {
 localStorage.setItem('kitob-gemini-key', val);
 document.getElementById('s-gemini-key').value = '';
 toast('Gemini калити сақланди');
 } else {
 localStorage.removeItem('kitob-gemini-key');
 toast('Gemini калити ўчирилди');
 }
 });
 }

 async function syncPublishedCatalog() {
 try {
 const res = await fetch('data/books.json', { cache: 'no-cache' });
 if (!res.ok) return;
 const data = await res.json();
 if (data.app !== 'kitob-catalog' || !Array.isArray(data.books)) return;
 const all = await dbGetAll('books');
 const published = all.filter((b) => b.published);
 const byPid = new Map(published.map((b) => [b.pid, b]));
 const keep = new Set();
 for (const item of data.books) {
 if (!item.pid) continue;
 keep.add(item.pid);
 const existing = byPid.get(item.pid);
 const rec = { ...item, published: true };
 if (existing) {
 rec.id = existing.id;
 rec.favorite = existing.favorite || false;
 rec.currentPage = existing.currentPage || 0;
 rec.lastOpenedAt = existing.lastOpenedAt;
 if (existing.file) rec.file = existing.file;
 if (existing.cover) rec.cover = existing.cover;
 rec.addedAt = existing.addedAt || rec.addedAt || Date.now();
 rec.updatedAt = existing.updatedAt || rec.updatedAt;
 // A locally edited book keeps its edits until they are successfully published.
 // localEditedAt is cleared only by publishBook(), so any nonzero value means
 // there are unsynced changes that must not be overwritten by the catalog.
 if (existing.localEditedAt > 0) {
 for (const k of LOCAL_EDIT_FIELDS) {
 if (Object.prototype.hasOwnProperty.call(existing, k)) rec[k] = existing[k];
 }
 }
 } else {
 delete rec.id;
 rec.addedAt = item.addedAt || Date.now();
 rec.favorite = false;
 }
 await dbPut('books', rec);
 }
 for (const p of published) {
 // Never drop a book that has unsynced local edits, even if the catalog entry vanished.
 if (!keep.has(p.pid) && !(p.localEditedAt > 0)) await dbDelete('books', p.id);
 }

 // Cleanup accidental local duplicates (same book saved twice before publish/pid).
 const after = await dbGetAll('books');
 const groups = new Map();
 for (const b of after) {
 const titleKey = normText(b.title || '');
 const authorKey = normText(bookByline(b) || '');
 const fileKey = normText(String(b.fileName || b.fileUrl || '').split('/').pop());
 const key = b.pid ? ('pid:' + b.pid) : ('ta:' + titleKey + '|' + authorKey + '|' + fileKey);
 if (!groups.has(key)) groups.set(key, []);
 groups.get(key).push(b);
 }
 for (const arr of groups.values()) {
 if (arr.length < 2) continue;
 const score = (x) => (x.published ? 4 : 0) + (x.localEditedAt > 0 ? 8 : 0) + (x.file ? 2 : 0) + (x.cover ? 1 : 0) + (x.textUrl ? 1 : 0);
 arr.sort((a, b) => (score(b) - score(a)) || ((b.updatedAt || 0) - (a.updatedAt || 0)));
 const keepBook = arr[0];
 let changed = false;
 for (const d of arr.slice(1)) {
 keepBook.favorite = keepBook.favorite || d.favorite;
 keepBook.currentPage = keepBook.currentPage || d.currentPage;
 keepBook.lastOpenedAt = Math.max(keepBook.lastOpenedAt || 0, d.lastOpenedAt || 0) || keepBook.lastOpenedAt;
 keepBook.addedAt = keepBook.addedAt || d.addedAt;
 changed = true;
 await dbDelete('books', d.id);
 }
 if (changed) await dbPut('books', keepBook);
 }
 } catch {}
 }

 const GITHUB_REPO = 'abuyahyo/kitob';
 const GITHUB_BRANCH = 'main';

 function ghToken() {
 return localStorage.getItem('kitob-gh-token') || '';
 }

 function ghPath(path) {
 return path.split('/').map(encodeURIComponent).join('/');
 }

 async function ghGetFile(path) {
 const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${ghPath(path)}?ref=${GITHUB_BRANCH}`, {
 headers: { Authorization: `Bearer ${ghToken()}`, Accept: 'application/vnd.github+json' },
 cache: 'no-store',
 });
 if (res.status === 404) return null;
 if (!res.ok) throw new Error('GitHub HTTP ' + res.status);
 return await res.json();
 }

 async function ghPutFile(path, message, contentB64, sha) {
 const body = { message, content: contentB64, branch: GITHUB_BRANCH };
 if (sha) body.sha = sha;
 const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${ghPath(path)}`, {
 method: 'PUT',
 headers: { Authorization: `Bearer ${ghToken()}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
 body: JSON.stringify(body),
 });
 if (!res.ok) {
 if (res.status === 401) throw new Error('GitHub токени нотўғри ёки муддатидан ўтган');
 const err = new Error('GitHub HTTP ' + res.status);
 err.status = res.status;
 err.conflict = res.status === 409;
 throw err;
 }
 return await res.json();
 }

 // GitHub returns 409 when the file's SHA changed between the read and the
 // write (e.g. another device published meanwhile, or a cached SHA was served).
 // Re-read the current SHA and retry a few times before giving up.
 async function ghPutFileFresh(path, message, contentB64, attempts) {
 attempts = attempts || 3;
 let lastErr;
 for (let i = 0; i < attempts; i++) {
 const cur = await ghGetFile(path);
 try {
 return await ghPutFile(path, message, contentB64, cur ? cur.sha : undefined);
 } catch (err) {
 lastErr = err;
 if (!err || !err.conflict || i === attempts - 1) throw err;
 }
 }
 throw lastErr;
 }

 // Same for books.json, but rebuild it from the latest remote copy on every
 // attempt so a concurrent catalog change is never overwritten.
 async function ghPutCatalog(message, mutate, attempts) {
 attempts = attempts || 3;
 let lastErr;
 for (let i = 0; i < attempts; i++) {
 const cat = await ghGetFile('data/books.json');
 let data = { app: 'kitob-catalog', version: 1, exportedAt: new Date().toISOString(), books: [] };
 if (cat) {
 data = JSON.parse(b64ToUtf8(cat.content));
 if (!data || typeof data !== 'object' || !Array.isArray(data.books)) throw new Error('books.json формати нотўғри');
 }
 const next = mutate(data);
 if (!next) return false;
 next.exportedAt = new Date().toISOString();
 try {
 await ghPutFile('data/books.json', message, utf8ToB64(JSON.stringify(next, null, 2) + '\n'), cat ? cat.sha : undefined);
 return next;
 } catch (err) {
 lastErr = err;
 if (!err || !err.conflict || i === attempts - 1) throw err;
 }
 }
 throw lastErr;
 }

 function blobToBase64(blob) {
 return new Promise((resolve, reject) => {
 const r = new FileReader();
 r.onload = () => resolve(String(r.result).split(',')[1]);
 r.onerror = () => reject(new Error('Файл ўқилмади'));
 r.readAsDataURL(blob);
 });
 }

 function b64ToUtf8(b64) {
 const bytes = Uint8Array.from(atob(String(b64).replace(/\s/g, '')), (c) => c.charCodeAt(0));
 return new TextDecoder().decode(bytes);
 }

 function utf8ToB64(s) {
 const bytes = new TextEncoder().encode(s);
 let bin = '';
 for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
 return btoa(bin);
 }

 function coverExt(blob) {
 if (blob.type === 'image/png') return '.png';
 if (blob.type === 'image/webp') return '.webp';
 return '.jpg';
 }

 function bookFileExt(book) {
 const name = String(book.fileName || '');
 const dot = name.lastIndexOf('.');
 if (dot > 0 && dot >= name.length - 6) return name.slice(dot).toLowerCase();
 return isWordBook(book) ? '.docx' : '.pdf';
 }

 async function publishBook(book, statusCb) {
 const say = statusCb || (() => {});
 if (!ghToken()) throw new Error('GitHub токен йўқ');
 if (!book.file && !book.fileUrl) throw new Error('Китоб файли йўқ');
 const pid = book.pid || ('b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
 const fileUrl = book.fileUrl && /^files\//.test(book.fileUrl) ? book.fileUrl : `files/${pid}${bookFileExt(book)}`;
 if (book.file) {
 if (book.file.size > 95 * 1024 * 1024) throw new Error('Файл 95 МБ дан катта — GitHub веб-сайти орқали юкланг');
 say('Китоб файли GitHub га юкланмоқда…');
 const b64 = await blobToBase64(book.file);
 await ghPutFileFresh(fileUrl, `Kitob fayli: ${book.title}`, b64);
 }
 let coverUrl = book.coverUrl || '';
 if (book.cover) {
 say('Муқова юкланмоқда…');
 const cpath = `covers/${pid}${coverExt(book.cover)}`;
 const cb64 = await blobToBase64(book.cover);
 await ghPutFileFresh(cpath, `Muqova: ${book.title}`, cb64);
 coverUrl = cpath;
 }
 say('Каталог (data/books.json) янгиланмоқда…');
 await ghPutCatalog(`Katalog: ${book.title}`, (data) => {
 const entry = {
 pid,
 title: book.title || '',
 author: book.author || '',
 year: book.year || '',
 publisher: book.publisher || '',
 muhaqqiq: book.muhaqqiq || '',
 tarjimon: book.tarjimon || '',
 tayyorlovchi: book.tayyorlovchi || '',
 categoryId: book.categoryId || null,
 description: book.description || '',
 sources: book.sources || '',
 textQuality: book.textQuality || null,
 pages: book.pages || null,
 addedAt: book.addedAt || Date.now(),
 updatedAt: Date.now(),
 fileSize: book.file ? book.file.size : (book.fileSize || null),
 fileUrl,
 fileName: book.fileName || fileUrl.split('/').pop(),
 };
 if (coverUrl) entry.coverUrl = coverUrl;
 if (book.textUrl) entry.textUrl = book.textUrl;
 if (book.preferPdf) entry.preferPdf = true;
 const idx = data.books.findIndex((x) => x && x.pid === pid);
 if (idx >= 0) data.books[idx] = entry;
 else data.books.push(entry);
 return data;
 });
 book.pid = pid;
 book.fileUrl = fileUrl;
 if (coverUrl) book.coverUrl = coverUrl;
 book.published = true;
 book.updatedAt = Date.now();
 // Catalog now holds the edited metadata, so allow future remote updates to sync.
 book.localEditedAt = 0;
 await dbPut('books', book);
 }

 async function unpublishBook(book) {
 if (!ghToken() || !book.pid) return false;
 const res = await ghPutCatalog(`Ochirildi: ${book.title}`, (data) => {
 const next = data.books.filter((x) => x && x.pid !== book.pid);
 if (next.length === data.books.length) return null;
 data.books = next;
 return data;
 });
 return !!res;
 }

 const GEMINI_MODEL = 'gemini-3.8-flash';

 function geminiKey() {
 return localStorage.getItem('kitob-gemini-key') || '';
 }

 const AI_TEXT_PROMPT = [
 'Булар бир китобнинг кетма-кет саҳифаларининг расмлари.',
 'Расмлардаги матнни тўлиқ чиқариб олинг ва қуйидагича қайта ишланг:',
 '- Имловий хатоларни тўлиқ тузатинг, тиниш белгиларини қўйиб, қаторларни тартибга келтиринг.',
 '- Саҳифа рақамлари, колонтитуллар ва нашриёт штампларини олиб ташланг.',
 '- Асл матнга ўзгартириш киритманг: ҳадислар, арабча иборалар ва номлар айтилганидек сақлансин.',
 '- Сарлавҳаларни # билан белгиланг.',
 '- Ҳар бир манба саҳифани алоҳида чиқаринг: саҳифа матни олдидан ўз алоҳида қаторида @@SAHIFA@@ белгисини ёзинг (рақамсиз, фақат белги).',
 '- Фақат матнни қайтаринг, изоҳ ёки тушунтириш ёзманг.',
 ].join('\n');

 async function geminiExtract(pagesJpegB64, onProgress) {
 const key = geminiKey();
 if (!key) throw new Error('Gemini калити йўқ');
 const chunks = [];
 for (let i = 0; i < pagesJpegB64.length; i += 6) chunks.push(pagesJpegB64.slice(i, i + 6));
 const partsOut = [];
 let pgCounter = 1;
 for (let c = 0; c < chunks.length; c++) {
 if (onProgress) onProgress(c + 1, chunks.length);
 const parts = [{ text: AI_TEXT_PROMPT }];
 for (const b64 of chunks[c]) parts.push({ inline_data: { mime_type: 'image/jpeg', data: b64 } });
 let chunkText = '';
 for (let attempt = 1; attempt <= 3; attempt++) {
 try {
 const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`, {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.1 } }),
 });
 const j = await res.json().catch(() => null);
 if (!res.ok || !j || j.error) throw new Error('Gemini: ' + ((j && j.error && j.error.message) || 'HTTP ' + res.status));
 const cand = j.candidates && j.candidates[0];
 chunkText = cand && cand.content && cand.content.parts ? cand.content.parts.map((p) => p.text || '').join('') : '';
 if (!chunkText.trim()) {
 const block = j.promptFeedback && j.promptFeedback.blockReason ? ' — блокланди (' + j.promptFeedback.blockReason + ')' : '';
 const fin = cand && cand.finishReason && cand.finishReason !== 'STOP' ? ' — ' + cand.finishReason : '';
 throw new Error('Gemini бўш жавоб қайтарди' + block + fin);
 }
 break;
 } catch (err) {
 const msg = String((err && err.message) || err);
 const retriable = /HTTP (429|500|503|504)|high demand|overloaded|unavailable|бўш жавоб|failed to fetch|networkerror|load failed|timed?\s*out/i.test(msg);
 if (attempt < 3 && retriable) {
 if (onProgress) onProgress(c + 1, chunks.length, `Gemini банд — қайта уринмоқда (${attempt}/2), ~15 сония кутинг…`);
 await new Promise((r) => setTimeout(r, 15000));
 } else {
 throw err;
 }
 }
 }
 if (!chunkText.trim()) throw new Error('Gemini бўш жавоб қайтарди');
 const segs = chunkText.trim().split(/\s*@@\s*SAHIFA\s*@@\s*/);
 const list = segs.filter((t, i) => i > 0 || t.trim());
 if (list.length === chunks[c].length) {
 for (const t of list) {
 if (t.trim()) partsOut.push({ pg: pgCounter++, text: t.trim() });
 }
 } else {
 partsOut.push({ pg: pgCounter++, text: chunkText.trim().replace(/\s*@@\s*SAHIFA\s*@@\s*/g, '\n\n') });
 }
 }
 return partsOut;
 }

 async function renderBookPagesToJpeg(book, onProgress) {
 const doc = await getPdfDoc(book);
 const canvas = document.createElement('canvas');
 const ctx = canvas.getContext('2d');
 const out = [];
 for (let p = 1; p <= doc.numPages; p++) {
 if (onProgress) onProgress(p, doc.numPages);
 const page = await doc.getPage(p);
 const vp = page.getViewport({ scale: 2 });
 canvas.width = vp.width;
 canvas.height = vp.height;
 ctx.fillStyle = '#fff';
 ctx.fillRect(0, 0, vp.width, vp.height);
 await page.render({ canvasContext: ctx, viewport: vp }).promise;
 const blob = await new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.72));
 page.cleanup();
 if (!blob) throw new Error('Саҳифа расмга айлантирилмади');
 out.push(await blobToBase64(blob));
 }
 return out;
 }

 async function aiTextPublish(book, text, statusCb) {
 const say = statusCb || (() => {});
 if (!ghToken()) throw new Error('GitHub токени йўқ — Созламаларда токенни сақланг');
 if (!book.pid) throw new Error('Аввал китобни нашр этинг');
 const paged = Array.isArray(text);
 const path = paged ? `text/${book.pid}.json` : `text/${book.pid}.txt`;
 say('AI матн GitHub га ёзилмоқда…');
 const content = paged
 ? JSON.stringify(Object.assign({}, ...text.map((p) => ({ [p.pg]: p.text }))), null, 1)
 : text;
 await ghPutFileFresh(path, `${paged ? 'AI matn (sahifalangan)' : 'AI матн'}: ${book.title}`, utf8ToB64(content));
 say('Каталог янгиланмоқда…');
 await ghPutCatalog(`Katalog AI matn: ${book.title}`, (data) => {
 const idx = data.books.findIndex((x) => x && x.pid === book.pid);
 if (idx < 0) throw new Error('Китоб каталогда топилмади — аввал нашр этинг');
 data.books[idx].textUrl = path;
 data.books[idx].updatedAt = Date.now();
 return data;
 });
 book.textUrl = path;
 book.updatedAt = Date.now();
 await dbPut('books', book);
 }

 function buildToc(text) {
 const lines = String(text).replace(/\r/g, '').split('\n');
 const hasToc = lines.some((l) => /^#{1,3}\s/.test(l) && /мундарижа/i.test(l));
 if (hasToc) return text;
 const heads = [];
 for (const l of lines) {
 const m = l.match(/^#{1,2}\s+(.+)$/);
 if (m) heads.push(m[1].trim());
 }
 if (heads.length < 2) return text;
 const toc = ['# Мундарижа', '', ...heads.map((h, i) => `${i + 1}. ${h}`)];
 return toc.join('\n') + '\n\n' + text;
 }

 async function runAiText(book) {
 if (!requireAdmin()) return;
 if (isWordBook(book)) { toast('DOCX китоблар учун AI матн керак эмас'); return; }
 if (!book.pid) { toast('Аввал китобни нашр этинг (Нашр тугмаси)'); return; }
 if (!geminiKey()) { toast('Созламаларда Gemini калитини сақланг (aistudio.google.com/apikey)'); return; }
 if (!ghToken()) { toast('Созламаларда GitHub токенини сақланг'); return; }
 const modal = openModal(`
 <h3>AI матн — ${esc(displayTitle(book.title))}</h3>
 <p id="ai-status">Саҳифа расмлари тайёрланмоқда…</p>
 <textarea id="ai-text-area" rows="14" style="display:none;width:100%"></textarea>
 <div class="modal-actions">
 <button class="btn btn-soft" id="ai-cancel">Бекор қилиш</button>
 <button class="btn btn-primary" id="ai-save" style="display:none">Сақлаш ва нашр этиш</button>
 </div>
 `);
 const statusEl = modal.querySelector('#ai-status');
 const area = modal.querySelector('#ai-text-area');
 const saveBtn = modal.querySelector('#ai-save');
 modal.querySelector('#ai-cancel').addEventListener('click', closeModal);
 try {
 const say = (m) => { statusEl.textContent = m; };
 say('Саҳифа расмлари тайёрланмоқда…');
 const images = await renderBookPagesToJpeg(book, (p, n) => say(`Саҳифа расмлари тайёрланмоқда: ${p} / ${n}…`));
 say('Gemini ишлаяпти…');
 const pages = await geminiExtract(images, (c, n, msg) => say(msg || `Gemini ишлаяпти: ${c} / ${n} гуруҳ…`));
 const text = buildToc(pages.map((p) => p.text).join('\n\n'));
 area.value = text;
 area.style.display = '';
 saveBtn.style.display = '';
 statusEl.textContent = 'Матн тайёр — кўриб чиқинг, хатоларни тузатишингиз мумкин:';
 saveBtn.addEventListener('click', async () => {
 saveBtn.disabled = true;
 try {
 const edited = area.value !== text;
 await aiTextPublish(book, edited ? area.value : pages, say);
 closeModal();
 toast('AI матн сақланди — барча фойдаланувчиларга кўринади');
 } catch (err) {
 saveBtn.disabled = false;
 toast('Сақланмади: ' + String((err && err.message) || err));
 }
 });
 } catch (err) {
 statusEl.textContent = 'Хатолик: ' + String((err && err.message) || err);
 }
 }

 async function importData(file) {
 if (!requireAdmin()) return;
 try {
 const text = await file.text();
 const data = JSON.parse(text);
 if (data.app !== 'kitob' || !Array.isArray(data.books)) throw new Error('bad format');
 const strip = (b) => { delete b.published; return b; };
 const existing = await dbGetAll('books');
 const key = (b) => `${(b.title || '').toLowerCase()}|${(b.author || '').toLowerCase()}`;
 const existingMap = new Map(existing.map((b) => [key(b), b]));
 let added = 0, updated = 0;
 for (const item of data.books.map(strip)) {
 delete item.id;
 const match = existingMap.get(key(item));
 if (match) {
 await dbPut('books', { ...match, ...item, id: match.id });
 updated++;
 } else {
 await dbPut('books', { ...item, addedAt: item.addedAt || Date.now() });
 added++;
 }
 }
 toast(`Импорт: ${added} қўшилди, ${updated} янгиланди`);
 render();
 } catch {
 toast('Файлни ўқиб бўлмади — нотўғри захира формати');
 }
 }

 function bookDefaultHref(book) { return "#/book/" + book.id; }

function canReadText(book) {
 if (book.preferPdf) return false;
 if (isEpubBook(book)) return false;
 return Boolean(book.file || safeUrl(book.fileUrl) || safeUrl(book.textUrl));
 }

 const pdfDocCache = new Map();
 const pdfTextCache = new Map();
 const ocrTextCache = new Map();
 const ocrWorkers = new Map();
 const bookScriptCache = new Map();
 const bookFullTextCache = new Map();

 async function getPdfDoc(book, onProgress) {
 if (pdfDocCache.has(book.id)) return pdfDocCache.get(book.id);
 const lib = window.pdfjsLib;
 if (!lib) throw new Error('pdf.js юкланмади — саҳифани янгилаб қайтадан киринг');
 const src = book.file ? trackUrl(URL.createObjectURL(book.file)) : safeUrl(book.fileUrl);
 if (!src) throw new Error('Китоб файли топилмади');
 let doc;
 if (!book.file && onProgress && typeof fetch === 'function') {
 const res = await fetch(src);
 if (!res.ok) throw new Error('PDF юклаб бўлмади (' + res.status + ')');
 const total = Number(res.headers.get('content-length')) || Number(book.fileSize) || 0;
 if (res.body && res.body.getReader) {
 const reader = res.body.getReader();
 const chunks = [];
 let loaded = 0;
 let lastEmit = 0;
 while (true) {
 const { done, value } = await reader.read();
 if (done) break;
 chunks.push(value);
 loaded += value.byteLength;
 const now = Date.now();
 if (now - lastEmit > 120 || (total && loaded >= total)) {
 lastEmit = now;
 onProgress(loaded, total);
 }
 }
 onProgress(loaded, total || loaded);
 const data = new Uint8Array(loaded);
 let pos = 0;
 for (const c of chunks) { data.set(c, pos); pos += c.byteLength; }
 doc = await lib.getDocument({ data }).promise;
 } else {
 const buf = await res.arrayBuffer();
 onProgress(buf.byteLength, buf.byteLength);
 doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise;
 }
 } else {
 const task = lib.getDocument({ url: src });
 if (onProgress) task.onProgress = (p) => onProgress(p.loaded || 0, p.total || book.fileSize || 0);
 doc = await Promise.race([
 task.promise,
 new Promise((_, rej) => setTimeout(() => rej(new Error('PDF юклаш кутилмади (тайм-аут) — саҳифани тўлиқ ёпиб, қайта киринг')), 120000)),
 ]);
 }
 pdfDocCache.set(book.id, doc);
 return doc;
 }

 async function getPdfPageText(doc, bookId, pg) {
 const key = `${bookId}:${pg}`;
 if (pdfTextCache.has(key)) return pdfTextCache.get(key);
 const page = await doc.getPage(pg);
 const content = await page.getTextContent();
 let text = '';
 for (const item of content.items) {
 if (typeof item.str !== 'string') continue;
 text += item.str;
 if (item.hasEOL) text += '\n';
 }
 text = cleanPageText(text);
 pdfTextCache.set(key, text);
 return text;
 }

 function cleanPageText(text) {
 let t = String(text || '').normalize('NFKC');
 t = t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFD\uF000-\uF8FF]/g, '');
 t = t.replace(/[ \t]+/g, ' ');
 const lines = t.split('\n').map((l) => l.trim()).filter(Boolean);
 return lines.join('\n').trim();
 }

 function loadMammoth() {
 if (window.mammoth) return Promise.resolve();
 return new Promise((resolve, reject) => {
 const sc = document.createElement('script');
 sc.src = './js/mammoth.browser.min.js';
 sc.onload = resolve;
 sc.onerror = () => reject(new Error('DOCX кутубхонаси юкланмади'));
 document.head.appendChild(sc);
 });
 }

 async function getDocxBuffer(book) {
 if (book.file) return await book.file.arrayBuffer();
 const url = safeUrl(book.fileUrl);
 if (!url) throw new Error('Китоб файли топилмади');
 const res = await fetch(url);
 if (!res.ok) throw new Error('HTTP ' + res.status);
 return await res.arrayBuffer();
 }

 async function getOcrWorker(lang) {
 const key = lang || 'uzb_cyrl';
 if (ocrWorkers.has(key)) return ocrWorkers.get(key);
 if (!window.Tesseract) {
 await new Promise((resolve, reject) => {
 const sc = document.createElement('script');
 sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
 sc.onload = resolve;
 sc.onerror = () => reject(new Error('OCR кутубхонаси юкланмади — интернет керак'));
 document.head.appendChild(sc);
 });
 }
 const langs = String(key).split('+').map((x) => x.trim()).filter(Boolean);
 let worker;
 try {
 worker = await window.Tesseract.createWorker(langs.length > 1 ? langs : (langs[0] || 'uzb_cyrl'));
 } catch (err) {
 // Fallback: if mixed-language pack fails, try Arabic-only then Cyrillic-only.
 const fallback = langs.includes('ara') ? 'ara' : (langs[0] || 'uzb_cyrl');
 worker = await window.Tesseract.createWorker(fallback);
 }
 try {
 await worker.setParameters({ preserve_interword_spaces: '1' });
 } catch (err) { }
 ocrWorkers.set(key, worker);
 return worker;
 }

 async function ocrPdfPage(doc, bookId, pg, statusEl, lang) {
 const key = `${bookId}:${pg}:${lang || ''}`;
 if (ocrTextCache.has(key)) return ocrTextCache.get(key);
 if (statusEl) statusEl.textContent = 'Бу саҳифа суратдан иборат экан — OCR бошланди (биринчи марта суст бўлиши мумкин)…';
 const worker = await getOcrWorker(lang || 'uzb_cyrl');
 const page = await doc.getPage(pg);
 const viewport = page.getViewport({ scale: 2.2 });
 const canvas = document.createElement('canvas');
 canvas.width = Math.round(viewport.width);
 canvas.height = Math.round(viewport.height);
 await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
 const { data } = await worker.recognize(canvas);
 const text = cleanPageText(data.text || '');
 ocrTextCache.set(key, text);
 try { page.cleanup(); } catch (e) {}
 return text;
 }

 function scriptCounts(s) {
 const counts = { ara: 0, cyrl: 0, lat: 0 };
 for (const ch of String(s || '')) {
 const c = ch.codePointAt(0);
 if (c >= 0x0600 && c <= 0x06FF || c >= 0x0750 && c <= 0x077F || c >= 0x08A0 && c <= 0x08FF || c >= 0xFB50 && c <= 0xFDFF || c >= 0xFE70 && c <= 0xFEFF) counts.ara++;
 else if (c >= 0x0400 && c <= 0x04FF) counts.cyrl++;
 else if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) counts.lat++;
 }
 return counts;
 }

 function detectScript(s) {
 const counts = scriptCounts(s);
 const uzTotal = counts.cyrl + counts.lat;
 const hasAra = counts.ara >= 20;
 const hasUz = uzTotal >= 20;
 if (hasAra && hasUz) {
 if (counts.ara > uzTotal * 1.2) return 'ara+uzb';
 return counts.lat > counts.cyrl ? 'lat+ara' : 'cyrl+ara';
 }
 if (counts.ara > 0 && (uzTotal < 20 || uzTotal <= counts.ara * 0.25) && counts.ara >= counts.cyrl && counts.ara >= counts.lat) return 'ara';
 if (counts.lat > 0 && counts.lat > counts.cyrl) return 'lat';
 return 'cyrl';
 }

 function ocrLangForScript(script) {
 if (script === 'ara') return 'ara';
 if (script === 'lat') return 'uzb';
 if (script === 'ara+uzb') return 'ara+uzb_cyrl';
 if (script === 'lat+ara') return 'uzb+ara';
 if (script === 'cyrl+ara') return 'uzb_cyrl+ara';
 return 'uzb_cyrl';
 }

 function applyPageDir(el, script) {
 el.setAttribute('dir', script === 'ara' ? 'rtl' : 'ltr');
 }

 async function detectBookScript(doc, bookId) {
 if (bookScriptCache.has(bookId)) return bookScriptCache.get(bookId);
 let sample = '';
 const limit = Math.min(3, doc.numPages || 1);
 for (let p = 1; p <= limit; p++) {
 try {
 sample += '\n' + ((await getPdfPageText(doc, bookId, p)) || '');
 } catch (err) { sample += ''; }
 }
 let script = detectScript(sample);
 // No embedded text layer (scan): default to Uzbek Cyrillic + Arabic OCR.
 if (!sample.replace(/\s+/g, '').trim()) script = 'cyrl+ara';
 bookScriptCache.set(bookId, script);
 return script;
 }

 function looksHeading(line) {
 const t = String(line || '').trim();
 if (t.length < 3 || t.length > 60) return false;
 if (!/^[A-Za-z\u0400-\u04FF\u0600-\u06FF]/.test(t)) return false;
 if (/[.,;:!?\u061F\u060C\u061B]$/.test(t)) return false;
 if (/[.!?\u061F]\s/.test(t)) return false;
 const words = t.split(/\s+/);
 if (words.length > 10) return false;
 return true;
 }

 function reflowText(text) {
 const lines = String(text).replace(/\r/g, '').split('\n');
 const out = [];
 let cur = [];
 const flush = () => {
 for (const raw of cur) {
 const line = raw.replace(/\s+/g, ' ').trim();
 if (!line) continue;
 if (/^#{1,3}\s+/.test(line)) { out.push({ t: line.replace(/^#{1,3}\s+/, ''), h: true, md: true }); continue; }
 if (/^(\*{3,}|_{3,}|—{3,}|-{3,})$/.test(line)) { out.push({ sep: true, t: '' }); continue; }
 const prev = out[out.length - 1];
 const canJoin = Boolean(prev) && !prev.sep && !prev.h
 && !/[.!?:;»”’)]$/.test(prev.t)
 && !looksHeading(line)
 && !/^[-–—•▪\[\d(]/.test(line)
 && prev.t.length + line.length <= 500;
 if (canJoin) { prev.t += ' ' + line; prev.merged = true; }
 else out.push({ t: line, h: false });
 }
 cur = [];
 };
 for (const l of lines) {
 if (!l.trim()) flush();
 else cur.push(l);
 }
 flush();
 for (const p of out) {
 if (p.sep || p.merged || p.md) continue;
 p.h = looksHeading(p.t);
 }
 return out;
 }

 function renderLines(text) {
 return reflowText(text)
 .map((p) => (p.sep ? '<hr class="tt-sep">' : (p.h ? `<h3>${esc(p.t)}</h3>` : `<p>${esc(p.t)}</p>`)))
 .join('');
 }

 function highlightSnippet(line, q) {
 const nq = normText(q);
 if (!nq) return esc(line);
 const pat = [...nq].map((ch) => (ch === "'"
 ? "['\\u02BB\\u02BC\\u2018\\u2019\\u00B4\\u02C8`]"
 : ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('');
 try {
 return esc(line).replace(new RegExp(pat, 'gi'), (m) => `<mark>${m}</mark>`);
 } catch (err) { return esc(line); }
 }

 async function getBookPageTexts(doc, bookId, pagesCount, onProgress) {
 if (bookFullTextCache.has(bookId)) return bookFullTextCache.get(bookId);
 const arr = new Array(pagesCount + 1).fill('');
 for (let p = 1; p <= pagesCount; p++) {
 if (onProgress) onProgress(p);
 try {
 arr[p] = (await getPdfPageText(doc, bookId, p)) || '';
 } catch (err) { arr[p] = ''; }
 }
 bookFullTextCache.set(bookId, arr);
 return arr;
 }

 async function renderTextReader(id) {
 const book = await dbGet('books', Number(id));
 if (!book || !canReadText(book)) { location.hash = `#/book/${id}`; return; }
 book.lastOpenedAt = Date.now();
 await dbPut('books', book, { silent: true });
 const pageKey = `kitob-textpage:${book.id}`;
 $app.innerHTML = `
 <div class="reader-fabs">
 <a class="r-fab" href="#/book/${book.id}" title="Маълумот">${ICO.book}</a>
 <a class="r-fab" href="#/" title="Бош саҳифага қайтиш">${ICO.home}</a>
 </div>
 <div class="tt-search" id="tt-search-panel" style="display:none">
 <div class="tt-search-row">
 <input type="search" id="tt-q" placeholder="Китоб ичида қидириш…">
 <button class="btn btn-primary" id="tt-go">Топиш</button>
 <button class="icon-btn" id="tt-sclose" aria-label="Ёпиш">${ICO.close}</button>
 </div>
 <div class="tt-results" id="tt-results"></div>
 </div>
 <div class="tt-toc-panel" id="tt-toc-panel">
 <div class="tt-toc-head"><span>Мундарижа</span><button class="icon-btn" id="tt-toc-close" aria-label="Ёпиш">${ICO.close}</button></div>
 <nav class="tt-toc-list" id="tt-toc-list"></nav>
 </div>
 <div class="turath-reader">
 <div class="turath-status" id="tt-status">Юкланмоқда…</div>
 <div class="turath-feed" id="tt-feed"></div>
 </div>
 <div class="reader-bar" id="tt-bar" style="display:none">
 ${isWordBook(book) ? '' : `<button class="rbtn" id="tt-pdf" title="PDF китобни очиш">${ICO.pdf} <span>PDF</span></button><span class="rb-sep"></span>`}
 <button class="rbtn" id="tt-search" title="Китоб ичида қидириш">${ICO.search} <span>Қидирув</span></button>
 <span class="rb-sep" id="tt-search-sep"></span>
 <button class="rbtn tt-fbtn" id="tt-fsize" title="Шрифт ўлчами">Aa</button>
 <span class="rb-sep" id="tt-script-sep" style="display:none"></span>
 <button class="rbtn" id="tt-script" style="display:none" title="Алифбони алмаштириш"></button>
 <span class="rb-sep" id="tt-toc-sep" style="display:none"></span>
 <button class="rbtn" id="tt-toc-btn" style="display:none" title="Мундарижа">${ICO.list} <span>Мундарижа</span></button>
 <span class="tt-pos" id="tt-pos"></span>
 </div>
 `;
 const statusEl = document.getElementById('tt-status');
 const feedEl = document.getElementById('tt-feed');
 const posEl = document.getElementById('tt-pos');
 const barEl = document.getElementById('tt-bar');
 const readerCard = document.querySelector('.turath-reader');
 const searchPanel = document.getElementById('tt-search-panel');
 const scriptBtn = document.getElementById('tt-script');
 const scriptSep = document.getElementById('tt-script-sep');
 const sKey = `kitob-script:${book.id}`;
 function applyScript(text, origScript) {
 const mode = localStorage.getItem(sKey) || '';
 if (mode === 'lat' && origScript !== 'lat') return translitCyr2Lat(text);
 if (mode === 'cyr' && origScript !== 'cyrl') return translitLat2Cyr(text);
 return text;
 }
 function tocWorthy(t, origScript) {
 const str = String(t || '').trim();
 if (!str) return false;
 if (origScript !== 'ara' && detectScript(str) === 'ara') return false;
 const bt = normText(book.title || '');
 if (!bt) return true;
 const nt = normText(str);
 if (nt === bt) return false;
 const clean = (x) => x.replace(/x/g, 'h').replace(/[^a-z0-9' ]/g, '').split(' ').filter(Boolean);
 const tw = clean(nt);
 const bw = new Set(clean(bt));
 if (tw.length >= 3 && tw.every((w) => bw.has(w))) return false;
 return true;
 }

 function setupTocPanel(headEntries) {
 const tocBtn = document.getElementById('tt-toc-btn');
 const tocPanel = document.getElementById('tt-toc-panel');
 const tocList = document.getElementById('tt-toc-list');
 if (!tocBtn || !tocPanel || !headEntries || headEntries.length < 2) return;
 tocList.innerHTML = headEntries
 .map((h, k) => `<button class="tt-toc-item" data-tt-jump="${h.id}"><span class="tt-toc-num">${k + 1}.</span>${esc(h.title)}</button>`)
 .join('');
 tocBtn.style.display = '';
 const sep = document.getElementById('tt-toc-sep');
 if (sep) sep.style.display = '';
 tocBtn.addEventListener('click', () => { tocPanel.classList.toggle('open'); });
 tocPanel.addEventListener('click', (e) => {
 if (e.target.closest('#tt-toc-close')) { tocPanel.classList.remove('open'); return; }
 const item = e.target.closest('.tt-toc-item');
 if (!item) return;
 tocPanel.classList.remove('open');
 const el = document.getElementById(item.getAttribute('data-tt-jump'));
 if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
 });
 }

 function setupScriptBtn(origScript) {
 if (!scriptBtn || (origScript !== 'lat' && origScript !== 'cyrl')) return;
 const isLat = origScript === 'lat';
 const cur = localStorage.getItem(sKey) || '';
 const dispLat = isLat ? cur !== 'cyr' : cur === 'lat';
 scriptBtn.textContent = dispLat ? 'Кирилл' : 'Lotin';
 scriptBtn.style.display = '';
 scriptSep.style.display = '';
 scriptBtn.addEventListener('click', () => {
 const cur2 = localStorage.getItem(sKey) || '';
 const next = isLat ? (cur2 === 'cyr' ? '' : 'cyr') : (cur2 === 'lat' ? '' : 'lat');
 if (next) localStorage.setItem(sKey, next); else localStorage.removeItem(sKey);
 render();
 });
 }
 const resultsEl = document.getElementById('tt-results');

 let fs = Number(localStorage.getItem('kitob-reader-font')) || 100;
 function applyFs() {
 readerCard.style.setProperty('--tt-fs', String(fs / 100));
 localStorage.setItem('kitob-reader-font', String(fs));
 }
 applyFs();
 const fontSteps = [70, 100, 130, 160, 200];
 document.getElementById('tt-fsize').addEventListener('click', () => {
 let idx = fontSteps.findIndex((v) => v >= fs);
 if (idx < 0) idx = fontSteps.length - 1;
 idx = (idx + 1) % fontSteps.length;
 fs = fontSteps[idx];
 applyFs();
 toast(`Шрифт ўлчами: ${fs}%`);
 });
 const pdfBtn = document.getElementById('tt-pdf');
 if (pdfBtn) pdfBtn.addEventListener('click', () => { location.hash = `#/read/${book.id}`; });

 if (book.textUrl) {
 try {
 const res = await fetch(safeUrl(book.textUrl), { cache: 'no-cache' });
 if (res.ok) {
 const raw = (await res.text()).trim();
 let pagesObj = null;
 if (book.textUrl.endsWith('.json')) {
 try { pagesObj = JSON.parse(raw); } catch (err) { pagesObj = null; }
 }
 if (pagesObj && typeof pagesObj === 'object' && !Array.isArray(pagesObj)) {
 const entriesRaw = Object.keys(pagesObj)
 .map(Number)
 .filter((n) => Number.isFinite(n) && n > 0 && String(pagesObj[n] || '').trim())
 .sort((a, b) => a - b)
 .map((n) => ({ pg: n, text: String(pagesObj[n]).trim() }));
 if (entriesRaw.length) {
 const origScript = detectScript(entriesRaw.map((e) => e.text).join('\n'));
 const entries = entriesRaw.map((e) => ({ pg: e.pg, text: applyScript(e.text, origScript) }));
 setupScriptBtn(origScript);
 const dirVal = detectScript(entries.map((e) => e.text).join('\n')) === 'ara' ? 'rtl' : 'ltr';
 applyPageDir(feedEl, dirVal === 'rtl' ? 'ara' : 'lat');
 statusEl.style.display = 'none';
 barEl.style.display = '';
 const parts = [];
 for (const e of entries) for (const p of reflowText(e.text)) parts.push({ ...p, pg: e.pg });
 const headIds = [];
 parts.forEach((p, i) => { if (p.h) headIds.push(i); });
 setupTocPanel(headIds
 .filter((hi) => tocWorthy(parts[hi].t, origScript))
 .map((hi) => ({ id: `tt-h${hi}`, title: parts[hi].t })));
 const lastPg = entries[entries.length - 1].pg;
 let last = null;
 let buf = [];
 const blocks = [];
 const flushBlock = () => { if (last !== null) blocks.push({ pg: last, html: buf.join('') }); buf = []; };
 parts.forEach((p, i) => {
 if (p.pg !== last) { flushBlock(); last = p.pg; }
 buf.push(p.sep ? '<hr class="tt-sep">' : p.h ? `<h3 id="tt-h${i}">${esc(p.t)}</h3>` : `<p>${esc(p.t)}</p>`);
 });
 flushBlock();
 feedEl.innerHTML = blocks.map((b) => `<section class="turath-page" id="tt-p${b.pg}" dir="${dirVal}">${b.html}<div class="tt-pnum">${b.pg} / ${lastPg}</div></section>`).join('');
 feedEl.addEventListener('click', (e) => {
 const a = e.target.closest('[data-tt-jump]');
 if (!a) return;
 const el = document.getElementById(a.getAttribute('data-tt-jump'));
 if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
 });
 const savedJsonPg = Math.max(1, Number(localStorage.getItem(pageKey)) || 1);
 posEl.textContent = `${Math.min(savedJsonPg, lastPg)} / ${lastPg}`;
 if (savedJsonPg > 1) {
 const targetBlock = document.getElementById(`tt-p${savedJsonPg}`);
 if (targetBlock) requestAnimationFrame(() => targetBlock.scrollIntoView());
 }
 let jsonScrollRaf = 0;
 function onJsonScroll() {
 if (jsonScrollRaf) return;
 jsonScrollRaf = requestAnimationFrame(() => {
 jsonScrollRaf = 0;
 if (!document.contains(feedEl)) {
 window.removeEventListener('scroll', onJsonScroll);
 return;
 }
 let cur = entries[0].pg;
 for (const block of feedEl.children) {
 const idMatch = String(block.id || '').match(/^tt-p(\d+)$/);
 if (!idMatch) continue;
 if (block.getBoundingClientRect().top <= 120) cur = Number(idMatch[1]) || cur;
 else break;
 }
 posEl.textContent = `${cur} / ${lastPg}`;
 localStorage.setItem(pageKey, String(cur));
 saveReadingProgress(book, cur, lastPg);
 });
 }
 window.addEventListener('scroll', onJsonScroll, { passive: true });
 document.getElementById('tt-search').addEventListener('click', () => {
 searchPanel.style.display = searchPanel.style.display === 'none' ? '' : 'none';
 if (searchPanel.style.display !== 'none') document.getElementById('tt-q').focus();
 });
 document.getElementById('tt-sclose').addEventListener('click', () => { searchPanel.style.display = 'none'; });
 async function runPagedSearch() {
 const q = document.getElementById('tt-q').value.trim();
 if (!q || q.length < 2) return;
 const nq = matchText(q);
 statusEl.style.display = '';
 statusEl.textContent = 'Қидирилмоқда…';
 resultsEl.innerHTML = '';
 const out = [];
 for (const e of entries) {
 for (const line of e.text.split('\n')) {
 const t = line.trim();
 if (t && matchText(t).includes(nq)) {
 out.push({ pg: e.pg, line: t });
 if (out.length >= 200) break;
 }
 }
 if (out.length >= 200) break;
 }
 statusEl.style.display = 'none';
 resultsEl.innerHTML = out.length
 ? out.map((r) => `<button class="tt-result" data-pg="${r.pg}"><span class="tt-rpage">${r.pg}</span>${highlightSnippet(r.line, q)}</button>`).join('')
 : '<p class="tt-empty">Ҳеч нарса топилмади.</p>';
 }
 document.getElementById('tt-go').addEventListener('click', runPagedSearch);
 document.getElementById('tt-q').addEventListener('keydown', (e) => { if (e.key === 'Enter') runPagedSearch(); });
 resultsEl.addEventListener('click', (e) => {
 const btn = e.target.closest('.tt-result');
 if (!btn) return;
 searchPanel.style.display = 'none';
 const block = document.getElementById(`tt-p${btn.dataset.pg}`);
 if (block) block.scrollIntoView({ behavior: 'smooth', block: 'start' });
 });
 window.scrollTo({ top: 0 });
 return;
 }
 }
 const aiTextRaw = raw.replace(/\r/g, '').trim();
 if (aiTextRaw) {
 const origScript = detectScript(aiTextRaw);
 const aiText = applyScript(aiTextRaw, origScript);
 setupScriptBtn(origScript);
 feedEl.classList.add('turath-page');
 applyPageDir(feedEl, detectScript(aiText));
 statusEl.style.display = 'none';
 barEl.style.display = '';
 const parts = reflowText(aiText);
 const headIdx = [];
 parts.forEach((p, i) => { if (p.h) headIdx.push(i); });
 const tocStart = parts.findIndex((p) => p.h && /мундарижа/i.test(p.t));
 const tocEnd = tocStart >= 0 ? parts.findIndex((p, i) => i > tocStart && p.h) : -1;
 const hideToc = tocStart >= 0 && tocEnd > tocStart ? [tocStart, tocEnd] : null;
 setupTocPanel(headIdx
 .filter((hi) => (!hideToc || hi < hideToc[0] || hi >= hideToc[1]) && tocWorthy(parts[hi].t, origScript))
 .map((hi) => ({ id: `tt-h${hi}`, title: parts[hi].t })));
 feedEl.innerHTML = parts.map((p, i) => {
 if (hideToc && i >= hideToc[0] && i < hideToc[1]) return '';
 if (p.sep) return '<hr class="tt-sep">';
 if (p.h) return `<h3 id="tt-h${i}">${esc(p.t)}</h3>`;
 return `<p id="tt-h${i}">${esc(p.t)}</p>`;
 }).join('');
 document.getElementById('tt-search').addEventListener('click', () => {
 searchPanel.style.display = searchPanel.style.display === 'none' ? '' : 'none';
 if (searchPanel.style.display !== 'none') document.getElementById('tt-q').focus();
 });
 document.getElementById('tt-sclose').addEventListener('click', () => { searchPanel.style.display = 'none'; });
 function runTxtSearch() {
 const q = document.getElementById('tt-q').value.trim();
 if (!q || q.length < 2) return;
 const nq = matchText(q);
 const out = [];
 parts.forEach((p, i) => {
 if (out.length >= 200 || p.sep || !p.t) return;
 if (hideToc && i >= hideToc[0] && i < hideToc[1]) return;
 if (matchText(p.t).includes(nq)) out.push({ id: `tt-h${i}`, line: p.t });
 });
 resultsEl.innerHTML = out.length
 ? out.map((r, k) => `<button class="tt-result" data-jump="${r.id}"><span class="tt-rpage">${k + 1}</span>${highlightSnippet(r.line.slice(0, 140), q)}</button>`).join('')
 : '<p class="tt-empty">Ҳеч нарса топилмади.</p>';
 }
 document.getElementById('tt-go').addEventListener('click', runTxtSearch);
 document.getElementById('tt-q').addEventListener('keydown', (e) => { if (e.key === 'Enter') runTxtSearch(); });
 resultsEl.addEventListener('click', (e) => {
 const btn = e.target.closest('.tt-result');
 if (!btn) return;
 searchPanel.style.display = 'none';
 const target = document.getElementById(btn.dataset.jump);
 if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
 });
 feedEl.addEventListener('click', (e) => {
 const a = e.target.closest('[data-tt-jump]');
 if (!a) return;
 const el = document.getElementById(a.getAttribute('data-tt-jump'));
 if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
 });
 window.scrollTo({ top: 0 });
 return;
 }
 }
 } catch (err) {}
 }

 if (isWordBook(book)) {
 try {
 await loadMammoth();
 const buf = await getDocxBuffer(book);
 const result = await window.mammoth.extractRawText({ arrayBuffer: buf });
 const textRaw = (result.value || '').replace(/\n{3,}/g, '\n\n').trim();
 const origScript = detectScript(textRaw);
 const text = applyScript(textRaw, origScript);
 setupScriptBtn(origScript);
 feedEl.classList.add('turath-page');
 applyPageDir(feedEl, detectScript(text));
 statusEl.style.display = 'none';
 const searchBtnW = document.getElementById('tt-search');
 if (searchBtnW) searchBtnW.style.display = 'none';
 const searchSepW = document.getElementById('tt-search-sep');
 if (searchSepW) searchSepW.style.display = 'none';
 posEl.style.display = 'none';
 barEl.style.display = '';
 if (text) {
 feedEl.innerHTML = renderLines(text);
 } else {
 feedEl.innerHTML = '<p>Файлда матн топилмади.</p>';
 }
 window.scrollTo({ top: 0 });
 } catch (err) {
 statusEl.innerHTML = `<h3>DOCX очилмади</h3><p>${esc(String((err && err.message) || err))}</p>`;
 }
 return;
 }

 let doc = null;
 statusEl.textContent = 'Китоб файли юкланмоқда…';
 try {
 doc = await getPdfDoc(book);
 } catch (err) {
 statusEl.innerHTML = `<h3>Китоб файли очилмади</h3><p>${esc(String((err && err.message) || err))}</p>`;
 return;
 }
 const pagesCount = doc.numPages;
 const script = await detectBookScript(doc, book.id);
 // Mixed pages (Uzbek + Arabic quotes) use LTR base; Arabic runs render via Unicode bidi.
 const dirVal = (script === 'ara') ? 'rtl' : 'ltr';
 feedEl.setAttribute('dir', dirVal);
 const ocrLang = ocrLangForScript(script);

 let savedPg = Math.max(1, Number(localStorage.getItem(pageKey)) || 1);
 if (pagesCount) savedPg = Math.min(savedPg, pagesCount);

 let nextPg = 1;
 let loadingMore = false;
 let sentinelVisible = false;

 function pageBlock(p) {
 const block = document.createElement('section');
 block.className = 'turath-page';
 block.id = `tt-p${p}`;
 block.dataset.pg = String(p);
 block.setAttribute('dir', dirVal);
 block.innerHTML = '';
 return block;
 }

 async function appendPage(p) {
 const block = pageBlock(p);
 feedEl.appendChild(block);
 try {
 let text = await getPdfPageText(doc, book.id, p);
 if (!text) {
 block.insertAdjacentHTML('beforeend', '<p class="tt-loading">Бу саҳифа OCR қилинмоқда (биринчи марта суст бўлиши мумкин)…</p>');
 text = await ocrPdfPage(doc, book.id, p, null, ocrLang);
 }
 const shown = applyScript(text, script);
 block.innerHTML = (shown ? renderLines(shown) : '<p>Бу саҳифада матн топилмади.</p>') + `<div class="tt-pnum">${p} / ${pagesCount}</div>`;
 } catch (err) {
 block.innerHTML = `<p class="tt-loading">Саҳифа юкланмади: ${esc(String((err && err.message) || err))}</p><div class="tt-pnum">${p} / ${pagesCount}</div>`;
 }
 }

 const sentinel = document.createElement('div');
 sentinel.className = 'tt-sentinel';
 readerCard.appendChild(sentinel);

 async function loadMore() {
 if (loadingMore || nextPg > pagesCount) return;
 loadingMore = true;
 try {
 for (let i = 0; i < 2 && nextPg <= pagesCount; i++) {
 await appendPage(nextPg++);
 }
 } finally {
 loadingMore = false;
 }
 if (sentinelVisible && nextPg <= pagesCount && document.contains(feedEl)) loadMore();
 }

 const feedObserver = new IntersectionObserver((entries) => {
 sentinelVisible = entries.some((e) => e.isIntersecting);
 if (sentinelVisible) loadMore();
 }, { rootMargin: '600px 0px' });
 feedObserver.observe(sentinel);

 statusEl.textContent = 'Саҳифа матни ажратиб олинмоқда…';
 await loadMore();
 statusEl.style.display = 'none';
 barEl.style.display = '';
 posEl.textContent = `1 / ${pagesCount}`;
 setupScriptBtn(script);

 const tocBtnPdf = document.getElementById('tt-toc-btn');
 const tocSepPdf = document.getElementById('tt-toc-sep');
 const tocPanelPdf = document.getElementById('tt-toc-panel');
 const tocListPdf = document.getElementById('tt-toc-list');
 let tocBuilt = false;
 let tocBuilding = false;
 if (tocBtnPdf && tocPanelPdf && tocListPdf) {
 tocBtnPdf.style.display = '';
 if (tocSepPdf) tocSepPdf.style.display = '';
 async function buildPdfToc() {
 if (tocBuilding) return;
 tocBuilding = true;
 tocListPdf.innerHTML = '<p class="tt-loading">Саҳифалар ажратилмоқда…</p>';
 try {
 const texts = await getBookPageTexts(doc, book.id, pagesCount, (p) => {
 tocListPdf.innerHTML = `<p class="tt-loading">Саҳифалар ажратилмоқда: ${p} / ${pagesCount}…</p>`;
 });
 const out = [];
 for (let p = 1; p <= pagesCount; p++) {
 for (const part of reflowText(texts[p] || '')) {
 if (part.h && tocWorthy(part.t, script)) out.push({ pg: p, title: applyScript(part.t, script) });
 }
 }
 tocBuilt = true;
 tocListPdf.innerHTML = out.length
 ? out.map((h, k) => `<button class="tt-toc-item" data-pg="${h.pg}"><span class="tt-toc-num">${k + 1}.</span>${esc(h.title)}</button>`).join('')
 : '<p class="tt-empty">Сарлавҳа топилмади.</p>';
 } catch (err) {
 tocListPdf.innerHTML = `<p class="tt-empty">${esc(String((err && err.message) || err))}</p>`;
 tocBuilding = false;
 }
 }
 tocBtnPdf.addEventListener('click', () => {
 const opening = !tocPanelPdf.classList.contains('open');
 tocPanelPdf.classList.toggle('open');
 if (opening && !tocBuilt) buildPdfToc();
 });
 tocPanelPdf.addEventListener('click', (e) => {
 if (e.target.closest('#tt-toc-close')) { tocPanelPdf.classList.remove('open'); return; }
 const item = e.target.closest('.tt-toc-item');
 if (!item) return;
 tocPanelPdf.classList.remove('open');
 gotoPage(Number(item.getAttribute('data-pg')));
 });
 }

 if (savedPg > 1) {
 while (nextPg <= savedPg) await appendPage(nextPg++);
 const target = document.getElementById(`tt-p${savedPg}`);
 if (target) target.scrollIntoView();
 }

 function highlightSnippetFor(line, q) { return highlightSnippet(line, q); }

 document.getElementById('tt-search').addEventListener('click', () => {
 searchPanel.style.display = searchPanel.style.display === 'none' ? '' : 'none';
 if (searchPanel.style.display !== 'none') document.getElementById('tt-q').focus();
 });
 document.getElementById('tt-sclose').addEventListener('click', () => { searchPanel.style.display = 'none'; });
 document.getElementById('tt-go').addEventListener('click', runSearch);
 document.getElementById('tt-q').addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });

 async function runSearch() {
 const q = document.getElementById('tt-q').value.trim();
 if (!q || q.length < 2) return;
 const ql = matchText(q);
 statusEl.style.display = '';
 resultsEl.innerHTML = '';
 try {
 const texts = await getBookPageTexts(doc, book.id, pagesCount, (p) => {
 statusEl.textContent = `Қидирилмоқда: ${p} / ${pagesCount} саҳифа…`;
 });
 const out = [];
 for (let p = 1; p <= pagesCount && out.length < 200; p++) {
 for (const line of (texts[p] || '').split('\n')) {
 const t = line.trim();
 if (t && matchText(t).includes(ql)) {
 out.push({ page: p, line: t });
 if (out.length >= 200) break;
 }
 }
 }
 statusEl.style.display = 'none';
 resultsEl.innerHTML = out.length
 ? out.map((r) => `<button class="tt-result" data-pg="${r.page}"><span class="tt-rpage">${r.page}</span>${highlightSnippetFor(r.line, q)}</button>`).join('')
 : '<p class="tt-empty">Ҳеч нарса топилмади.</p>';
 } catch (err) {
 statusEl.innerHTML = `<h3>Қидирувда хатолик</h3><p>${esc(String((err && err.message) || err))}</p>`;
 }
 }

 resultsEl.addEventListener('click', (e) => {
 const btn = e.target.closest('.tt-result');
 if (!btn) return;
 searchPanel.style.display = 'none';
 gotoPage(Number(btn.dataset.pg));
 });

 async function gotoPage(p) {
 const target = Math.max(1, Math.min(p, pagesCount));
 while (nextPg <= target) await appendPage(nextPg++);
 const block = document.getElementById(`tt-p${target}`);
 if (block) block.scrollIntoView({ behavior: 'smooth' });
 }

 let scrollRaf = 0;
 function onScroll() {
 if (scrollRaf) return;
 scrollRaf = requestAnimationFrame(() => {
 scrollRaf = 0;
 if (!document.contains(feedEl)) {
 window.removeEventListener('scroll', onScroll);
 return;
 }
 let cur = 1;
 for (const block of feedEl.children) {
 if (block.getBoundingClientRect().top <= 120) cur = Number(block.dataset.pg) || cur;
 else break;
 }
 posEl.textContent = `${cur} / ${pagesCount}`;
 localStorage.setItem(pageKey, String(cur));
 saveReadingProgress(book, cur, pagesCount);
 });
 }
 window.addEventListener('scroll', onScroll, { passive: true });
 }

 async function renderReader(id) {
 const book = await dbGet('books', Number(id));
 if (!book) { location.hash = `#/book/${id}`; return; }
 book.lastOpenedAt = Date.now();
 await dbPut('books', book, { silent: true });

 {
 const url = book.file ? trackUrl(URL.createObjectURL(book.file)) : safeUrl(book.fileUrl);
 if (!url) { location.hash = `#/book/${book.id}`; return; }
 $app.innerHTML = `
 <div class="reader-fabs">
 <a class="r-fab" href="#/book/${book.id}" title="Маълумот">${ICO.book}</a>
 <a class="r-fab" href="#/" title="Бош саҳифага қайтиш">${ICO.home}</a>
 </div>
 ${(!isEpubBook(book) && !isWordBook(book)) ? `
 <div class="pdf-search-backdrop" id="pdf-search-backdrop" hidden></div>
 <div class="tt-search pdf-search" id="pdf-search-panel" style="display:none" role="dialog" aria-label="PDF матнидан қидириш">
 <div class="pdf-search-head">
 <span class="pdf-search-title">${ICO.search} PDF ичида қидириш</span>
 <button class="pdf-search-close" id="pdf-sclose" type="button" aria-label="Ёпиш">${ICO.close}</button>
 </div>
 <div class="pdf-search-row">
 <div class="pdf-search-input-wrap">
 <span class="pdf-search-ico">${ICO.search}</span>
 <input type="search" id="pdf-q" placeholder="Сўз ёки ибора киритинг…" autocomplete="off" enterkeyhint="search" aria-label="Қидирув сўзи" spellcheck="false" autocapitalize="none">
 <button class="pdf-search-clear" id="pdf-qclear" type="button" aria-label="Тозалаш" hidden>${ICO.close}</button>
 </div>
 <button class="btn btn-primary pdf-search-go" id="pdf-go" type="button">Топиш</button>
 </div>
 <div class="pdf-search-status" id="pdf-search-status" hidden></div>
 <div class="tt-results pdf-search-results" id="pdf-results"></div>
 </div>` : ''}
 <div class="reader-main">
 ${isEpubBook(book)
 ? emptyState(ICO.book, 'EPUB файл', 'EPUB файллар браузерда тўғридан-тўғри очилмайди. Юклаб олиб, махсус ўқувчида очинг.',
 `<a class="btn btn-primary" href="${esc(url)}" download="${esc(book.fileName || book.title)}">${ICO.down} Юклаб олиш</a>`)
 : isWordBook(book)
 ? emptyState(ICO.book, 'Word (DOCX) файл', 'Word файллари браузерда тўғридан-тўғри очилмайди. Юклаб олиб, Word ёки мос ўқувчида очинг.',
 `<a class="btn btn-primary" href="${esc(url)}" download="${esc(book.fileName || book.title)}">${ICO.down} Юклаб олиш</a>`)
 : `<div class="pdf-viewer" id="pdf-viewer"><div class="turath-status" id="pdf-status">Юкланмоқда…</div></div>`}
 </div>
 <div class="reader-bar">
 ${isEpubBook(book) || isWordBook(book) ? `
 <button class="rbtn" id="btn-focus">${ICO.focus} <span>Диққат режими</span></button>
 <span class="rb-sep"></span>
 <a class="rbtn" href="${esc(url)}" target="_blank" rel="noopener">${ICO.ext} <span>Ойна</span></a>
 <a class="rbtn" href="${esc(url)}" download="${esc(book.fileName || book.title)}">${ICO.down} <span>Юклаш</span></a>
 ` : `
 ${book.preferPdf ? '' : `<a class="rbtn" id="pdf-text" href="#/text/${book.id}" title="Матн режими">${ICO.bookOpen} <span>Матн</span></a>
 <span class="rb-sep"></span>`}
 <button class="rbtn" id="pdf-search" title="PDF матнидан қидириш">${ICO.search} <span>Қидирув</span></button>
 <span class="rb-sep"></span>
 <span class="tt-pos" id="pdf-pos"></span>
 <span class="rb-sep"></span>
 <button class="rbtn tt-fbtn" id="pdf-zoom" title="Зум ўлчами">Aa</button>
 <span class="rb-sep"></span>
 <a class="rbtn" href="${esc(url)}" target="_blank" rel="noopener" title="Ойна">${ICO.ext}</a>
 <a class="rbtn" href="${esc(url)}" download="${esc(book.fileName || book.title)}" title="Юклаш">${ICO.down}</a>
 `}
 </div>
 `;

 const focusBtn = document.getElementById('btn-focus');
 if (focusBtn) focusBtn.addEventListener('click', (e) => {
 const on = document.body.classList.toggle('focus-mode');
 e.currentTarget.innerHTML = on ? `${ICO.close} <span>Режимдан чиқиш</span>` : `${ICO.focus} <span>Диққат режими</span>`;
 });

 if (!isEpubBook(book) && !isWordBook(book)) {
 const viewerEl = document.getElementById('pdf-viewer');
 const statusEl = document.getElementById('pdf-status');
 const posEl = document.getElementById('pdf-pos');
 const pdfPageKey = `kitob-pdfpage:${book.id}`;
 let pdfDoc = null;
 let pdfCount = 0;
 let pdfPg = 1;
 let pdfZoom = Math.min(Math.max(Number(localStorage.getItem('kitob-pdf-zoom')) || 1, 0.5), 3);
 let nextPg = 1;
 let loadingMore = false;
 let sentinelVisible = false;
 let reRendering = false;
 let docReady = false;
 let estHeight = 400;

 function availWidth() {
 const cs = getComputedStyle(viewerEl);
 const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
 return Math.max(200, (viewerEl.clientWidth || 320) - pad);
 }

 function pageBlock(p, estH) {
 const block = document.createElement('section');
 block.className = 'pdf-page';
 block.id = `pdf-p${p}`;
 block.dataset.pg = String(p);
 block.innerHTML = `<div class="pdf-ph" style="height:${estH}px">Саҳифа ${p} юкланмоқда…</div>`;
 return block;
 }

 async function renderInto(block, p) {
 const page = await pdfDoc.getPage(p);
 const vp1 = page.getViewport({ scale: 1 });
 const cssScale = (availWidth() / vp1.width) * pdfZoom;
 const dpr = Math.min(window.devicePixelRatio || 1, 2);
 const viewport = page.getViewport({ scale: cssScale * dpr });
 const canvas = document.createElement('canvas');
 canvas.className = 'pdf-canvas';
 canvas.width = Math.floor(viewport.width);
 canvas.height = Math.floor(viewport.height);
 canvas.style.width = `${Math.floor(vp1.width * cssScale)}px`;
 await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
 block.innerHTML = '';
 block.appendChild(canvas);
 block.insertAdjacentHTML('beforeend', `<div class="pdf-pnum">${p} / ${pdfCount}</div>`);
 }

 async function appendPage(p, estH) {
 const block = pageBlock(p, estH);
 viewerEl.appendChild(block);
 try {
 await renderInto(block, p);
 } catch (err) {
 block.innerHTML = `<p class="tt-loading">Саҳифа юкланмади: ${esc(String((err && err.message) || err))}</p><div class="pdf-pnum">${p} / ${pdfCount}</div>`;
 }
 }

 const sentinel = document.createElement('div');
 sentinel.className = 'pdf-sentinel';
 viewerEl.appendChild(sentinel);

 async function loadMore() {
 if (!docReady || loadingMore || reRendering || nextPg > pdfCount) return;
 loadingMore = true;
 try {
 for (let i = 0; i < 2 && nextPg <= pdfCount; i++) {
 await appendPage(nextPg++, estHeight);
 }
 } finally {
 loadingMore = false;
 }
 if (sentinelVisible && nextPg <= pdfCount && document.contains(viewerEl)) loadMore();
 }

 const feedObserver = new IntersectionObserver((entries) => {
 sentinelVisible = entries.some((e) => e.isIntersecting);
 if (sentinelVisible) loadMore();
 }, { root: viewerEl, rootMargin: '800px 0px' });
 feedObserver.observe(sentinel);

 try {
 pdfDoc = await getPdfDoc(book, (loaded, total) => {
 const mb = (n) => (n / 1048576).toFixed(1);
 if (total > 0) {
 const pct = Math.min(100, Math.round((loaded / total) * 100));
 if (statusEl.dataset.pct === String(pct)) return;
 statusEl.dataset.pct = String(pct);
 statusEl.innerHTML = `<div class="pdf-prog-wrap"><div class="pdf-prog-label">Юкланмоқда… ${pct}%</div><div class="pdf-prog-bar"><div class="pdf-prog-fill" style="width:${pct}%"></div></div><div class="pdf-prog-sub">${mb(loaded)} / ${mb(total)} MB</div></div>`;
 } else {
 statusEl.innerHTML = `<div class="pdf-prog-wrap"><div class="pdf-prog-label">Юкланмоқда…</div><div class="pdf-prog-bar"><div class="pdf-prog-fill indet"></div></div><div class="pdf-prog-sub">${mb(loaded)} MB</div></div>`;
 }
 });
 pdfCount = pdfDoc.numPages;
 const first = await pdfDoc.getPage(1);
 const vp1 = first.getViewport({ scale: 1 });
 estHeight = Math.round((availWidth() / vp1.width) * vp1.height * pdfZoom);
 docReady = true;
 const savedPg = Math.min(Math.max(1, Number(localStorage.getItem(pdfPageKey)) || 1), pdfCount);
 pdfPg = savedPg;
 statusEl.textContent = 'Саҳифалар тайёрланмоқда…';
 await loadMore();
 if (savedPg > 1) {
 while (nextPg <= savedPg) await appendPage(nextPg++, estHeight);
 }
 statusEl.style.display = 'none';
 posEl.textContent = `${Math.min(savedPg, nextPg - 1)} / ${pdfCount}`;
 if (savedPg > 1) {
 const target = document.getElementById(`pdf-p${savedPg}`);
 if (target) target.scrollIntoView();
 }
 } catch (err) {
 statusEl.style.display = '';
 statusEl.innerHTML = `<h3>Китоб файли очилмади</h3><p>${esc(String((err && err.message) || err))}</p>`;
 }

 let scrollRaf = 0;
 viewerEl.addEventListener('scroll', () => {
 if (scrollRaf) return;
 scrollRaf = requestAnimationFrame(() => {
 scrollRaf = 0;
 if (!document.contains(viewerEl)) return;
 let cur = 1;
 for (const block of viewerEl.querySelectorAll('.pdf-page')) {
 if (block.getBoundingClientRect().top - viewerEl.getBoundingClientRect().top <= 100) {
 cur = Number(block.dataset.pg) || cur;
 } else break;
 }
 pdfPg = cur;
 posEl.textContent = `${cur} / ${pdfCount}`;
 localStorage.setItem(pdfPageKey, String(cur));
 saveReadingProgress(book, cur, pdfCount);
 });
 }, { passive: true });

 const textLink = document.getElementById('pdf-text');
 if (textLink) textLink.addEventListener('click', () => {
 try { localStorage.setItem(pdfPageKey.replace('kitob-pdfpage:', 'kitob-textpage:'), String(pdfPg)); } catch (err) { }
 });

 const searchPanel = document.getElementById('pdf-search-panel');
 const searchBackdrop = document.getElementById('pdf-search-backdrop');
 const searchBtn = document.getElementById('pdf-search');
 const searchClose = document.getElementById('pdf-sclose');
 const searchClear = document.getElementById('pdf-qclear');
 const searchGo = document.getElementById('pdf-go');
 const searchInput = document.getElementById('pdf-q');
 const searchStatus = document.getElementById('pdf-search-status');
 const searchResults = document.getElementById('pdf-results');
 const idleHtml = `<p class="pdf-search-idle">${ICO.search}<span>Китоб матнидан сўз ёки ибора қидиринг</span></p>`;
 const hintText = 'Камида 2 ҳарф киритинг ёки Enter тугмасини босинг.';

 function setSearchStatus(text, isError) {
 if (!searchStatus) return;
 if (!text) { searchStatus.hidden = true; searchStatus.textContent = ''; searchStatus.classList.remove('is-error'); return; }
 searchStatus.hidden = false;
 searchStatus.textContent = text;
 searchStatus.classList.toggle('is-error', !!isError);
 }
 function closePdfSearch() {
 if (searchPanel) searchPanel.style.display = 'none';
 if (searchBackdrop) searchBackdrop.hidden = true;
 }
 function openPdfSearch() {
 if (!searchPanel) return;
 searchPanel.style.display = '';
 if (searchBackdrop) searchBackdrop.hidden = false;
 setSearchStatus(hintText);
 if (searchResults) searchResults.innerHTML = idleHtml;
 if (searchClear && searchInput) searchClear.hidden = !searchInput.value;
 if (searchInput) { try { searchInput.focus(); } catch (err) {} }
 }
 async function runPdfSearch() {
 if (!searchResults) return;
 const q = (searchInput && searchInput.value || '').trim();
 if (!q) { setSearchStatus('Аввал қидирув сўзини киритинг.', true); if (searchInput) searchInput.focus(); return; }
 if (q.length < 2) { setSearchStatus('Камида 2 ҳарф киритинг.', true); return; }
 if (!pdfDoc || !pdfCount) { setSearchStatus('PDF ҳали юкланмади.', true); return; }
 searchResults.innerHTML = `<p class="pdf-search-loading"><span class="pdf-search-spinner"></span>Саҳифалар қидирилмоқда…</p>`;
 setSearchStatus('');
 const nq = matchText(q);
 const out = [];
 for (let p = 1; p <= pdfCount; p++) {
 let text = '';
 try { text = (await getPdfPageText(pdfDoc, book.id, p)) || ''; } catch (err) { text = ''; }
 if (!text || !matchText(text).includes(nq)) continue;
 const lines = text.split('\n');
 let line = lines.find((l) => matchText(l).includes(nq)) || text;
 line = line.trim().slice(0, 160);
 out.push({ pg: p, line });
 if (out.length >= 80) break;
 }
 if (!out.length) {
 setSearchStatus('Ҳеч нарса топилмади.', true);
 searchResults.innerHTML = `<p class="pdf-search-idle">${ICO.search}<span>«${esc(q)}» бўйича натижа йўқ</span></p>`;
 return;
 }
 const pageCount = new Set(out.map((r) => r.pg)).size;
 setSearchStatus(`${out.length} та натижа · ${pageCount} та саҳифа`);
 searchResults.innerHTML = out.map((r) => `<button class="tt-result" type="button" data-pg="${r.pg}"><span class="tt-rpage">${r.pg}</span><span class="tt-rsnip">${highlightSnippet(r.line, q)}</span><span class="tt-rgo" aria-hidden="true">›</span></button>`).join('');
 }
 async function ensurePdfPage(p) {
 p = Math.min(Math.max(1, Number(p) || 1), pdfCount);
 while (nextPg <= p) await appendPage(nextPg++, estHeight);
 const block = document.getElementById(`pdf-p${p}`);
 if (block) block.scrollIntoView({ behavior: 'smooth', block: 'start' });
 }
 if (searchBtn && searchPanel) searchBtn.addEventListener('click', () => {
 if (searchPanel.style.display === 'none') openPdfSearch(); else closePdfSearch();
 });
 if (searchClose) searchClose.addEventListener('click', closePdfSearch);
 if (searchBackdrop) searchBackdrop.addEventListener('click', closePdfSearch);
 if (searchPanel) searchPanel.addEventListener('keydown', (e) => {
 if (e.key === 'Escape') { e.preventDefault(); closePdfSearch(); if (searchBtn) searchBtn.focus(); }
 });
 if (searchClear && searchInput) searchClear.addEventListener('click', () => {
 searchInput.value = '';
 searchClear.hidden = true;
 if (searchResults) searchResults.innerHTML = idleHtml;
 setSearchStatus(hintText);
 searchInput.focus();
 });
 if (searchGo) searchGo.addEventListener('click', runPdfSearch);
 if (searchInput) {
 searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runPdfSearch(); } });
 searchInput.addEventListener('input', () => {
 if (searchClear) searchClear.hidden = !searchInput.value;
 setSearchStatus('');
 if (searchResults && searchResults.querySelector('.pdf-search-idle')) searchResults.innerHTML = '';
 });
 }
 if (searchResults) searchResults.addEventListener('click', async (e) => {
 const btn = e.target.closest('.tt-result');
 if (!btn) return;
 closePdfSearch();
 await ensurePdfPage(btn.dataset.pg);
 });

 const zoomSteps = [0.7, 1, 1.3, 1.6, 2];
 document.getElementById('pdf-zoom').addEventListener('click', () => {
 let idx = zoomSteps.findIndex((v) => v >= pdfZoom);
 if (idx < 0) idx = zoomSteps.length - 1;
 idx = (idx + 1) % zoomSteps.length;
 pdfZoom = zoomSteps[idx];
 localStorage.setItem('kitob-pdf-zoom', String(pdfZoom));
 reZoom();
 toast(`Зум ўлчами: ${Math.round(pdfZoom * 100)}%`);
 });

 async function reZoom() {
 if (!pdfDoc) return;
 const blocks = Array.from(viewerEl.querySelectorAll('.pdf-page'));
 if (!blocks.length) return;
 reRendering = true;
 try {
 const first = await pdfDoc.getPage(Number(blocks[0].dataset.pg));
 const vp1 = first.getViewport({ scale: 1 });
 estHeight = Math.round((availWidth() / vp1.width) * vp1.height * pdfZoom);
 const ratio = viewerEl.scrollTop / Math.max(1, viewerEl.scrollHeight);
 for (const block of blocks) {
 if (!document.contains(viewerEl)) return;
 try {
 await renderInto(block, Number(block.dataset.pg));
 } catch (err) { }
 }
 viewerEl.scrollTop = ratio * viewerEl.scrollHeight;
 } finally {
 reRendering = false;
 }
 if (sentinelVisible && nextPg <= pdfCount && document.contains(viewerEl)) loadMore();
 }
 }
 }
 }

 function bookBackHref(bookId) {
 const selfBook = `#/book/${bookId}`;
 const selfText = `#/text/${bookId}`;
 const selfRead = `#/read/${bookId}`;
 for (let i = routeHistory.length - 2; i >= 0; i--) {
 const h = routeHistory[i];
 if (h && h !== selfBook && h !== selfText && h !== selfRead) return h;
 }
 return '#/';
 }

 const progressTimers = new Map();
 function saveReadingProgress(book, pg, totalPages) {
 if (!book || !book.id) return;
 clearTimeout(progressTimers.get(book.id));
 progressTimers.set(book.id, setTimeout(async () => {
 progressTimers.delete(book.id);
 try {
 const fresh = await dbGet('books', book.id);
 if (!fresh) return;
 let changed = false;
 if (pg > 0 && fresh.currentPage !== pg) { fresh.currentPage = pg; changed = true; }
 if (totalPages > 0 && !fresh.pages) { fresh.pages = totalPages; changed = true; }
 if (changed) await dbPut('books', fresh, { silent: true });
 } catch (err) {}
 }, 1200));
 }

 function safeDecode(v) {
 try { return decodeURIComponent(v); } catch { return v; }
 }

 let routeHistory = [];

 async function render() {
 revokeUrls();
 const hash = location.hash || '#/';
 if (routeHistory[routeHistory.length - 1] !== hash) {
 if (routeHistory.length >= 2 && routeHistory[routeHistory.length - 2] === hash) routeHistory.pop();
 else {
 routeHistory.push(hash);
 if (routeHistory.length > 20) routeHistory = routeHistory.slice(-20);
 }
 }
 state.route = hash;
 syncNavActive();
 document.body.classList.toggle('in-reader', hash.startsWith('#/text/') || hash.startsWith('#/read/'));

 if (hash === '#/' || hash === '' || hash === '#/library') await renderLibrary();
 else if (hash.startsWith('#/category/')) await renderCategory(hash.split('/')[2]);
 else if (hash === '#/authors') await renderAuthors();
 else if (hash.startsWith('#/author/')) await renderAuthor(hash.slice(9));
 else if (hash === '#/favorites') await renderFavorites();
 else if (hash === '#/settings') renderSettings();
 else if (hash.startsWith('#/book/')) { const id = Number(hash.split('/')[2]); if (Number.isFinite(id) && id > 0) await renderBook(id); else await renderLibrary(); }
 else if (hash.startsWith('#/read/')) { const id = Number(hash.split('/')[2]); if (Number.isFinite(id) && id > 0) renderReader(id); else await renderLibrary(); }
 else if (hash.startsWith('#/text/')) { const id = Number(hash.split('/')[2]); if (Number.isFinite(id) && id > 0) await renderTextReader(id); else await renderLibrary(); }
 else if (hash.startsWith('#/search/')) await renderSearch(safeDecode(hash.replace('#/search/', '')));
 else await renderLibrary();
 }

 function openQuickSearch() {
 const modal = openModal(`
 <div class="quick-search">
 <div class="qs-row">
 <input id="qs-input" type="search" placeholder="Китоб ёки муаллиф номини ёзинг…" autocomplete="off">
 </div>
 <div id="qs-results" class="qs-results"></div>
 <div class="qs-hint">Enter — излаш · Esc — ёпиш</div>
 </div>
 `);
 const input = modal.querySelector('#qs-input');
 const results = modal.querySelector('#qs-results');
 input.focus();
 let timer = null;

 const commands = async () => {
 const cats = await getCategories();
 const parents = cats.filter((c) => !c.parent);
 return [
 { label: 'Кутубхона', hash: '#/' },
 { label: 'Муаллифлар', hash: '#/authors' },
 { label: 'Белгилар', hash: '#/favorites' },
 { label: 'Созламалар', hash: '#/settings' },
 ...parents.map((c) => ({ label: c.name, hash: `#/category/${c.id}` })),
 ];
 };

 const run = async () => {
 const q = input.value.trim().toLowerCase();
 const cmds = await commands();
 const matchedCmds = q
 ? cmds.filter((c) => matchText(c.label).includes(matchText(q))).slice(0, 4)
 : cmds;

 if (q.length < 1) {
 const hist = getSearchHistory();
 const histHtml = hist.length
 ? `<div class="qs-section">Сўнгги қидирувлар</div>${hist.map((h) => `<a class="qs-cmd" href="#/search/${encodeURIComponent(h)}"><span class="qs-title">${esc(h)}</span><span class="qs-meta">қидирув</span></a>`).join('')}<button class="qs-clear" id="qs-clear-hist">Тарихни тозалаш</button>`
 : '';
 results.innerHTML = histHtml + (matchedCmds.length
 ? `<div class="qs-section">Тезкор ўтиш</div>${matchedCmds.map((c) => `<a class="qs-cmd" href="${c.hash}"><span class="qs-title">${esc(c.label)}</span><span class="qs-meta">ўтиш</span></a>`).join('')}`
 : '');
 const clearBtn = document.getElementById('qs-clear-hist');
 if (clearBtn) clearBtn.addEventListener('click', () => {
 localStorage.removeItem('kitob-search-history');
 run();
 });
 bindCmdLinks();
 return;
 }

 const books = await dbGetAll('books');
 const nq = matchText(q);
 const hits = books
 .filter((b) =>
 matchText(b.title).includes(nq) ||
 matchText(b.author).includes(nq) ||
 matchText(b.tarjimon).includes(nq) ||
 matchText(b.tayyorlovchi).includes(nq))
 .sort((a, b) => b.addedAt - a.addedAt)
 .slice(0, 6);
 const authorHits = [...new Set(books
 .flatMap(bookPeople)
 .filter((a) => a && matchText(a).includes(nq)))].slice(0, 3);

 const parts = [];
 if (matchedCmds.length) {
 parts.push(matchedCmds.map((c) => `<a class="qs-cmd" href="${c.hash}"><span class="qs-title">${esc(c.label)}</span><span class="qs-meta">ўтиш</span></a>`).join(''));
 }
 if (authorHits.length) {
 parts.push(authorHits.map((a) => `<a class="qs-cmd" href="#/author/${encodeURIComponent(a)}"><span class="qs-title ${isArabic(a) ? 'arabic' : ''}" data-person="${esc(a)}">${esc(displayPerson(a))}</span><span class="qs-meta">муаллиф/таржимон/тайёрловчи</span></a>`).join(''));
 }
 if (hits.length) {
 parts.push(hits.map((b) => `
 <a class="qs-item" href="${bookDefaultHref(b)}">
 <span class="qs-title ${isArabic(b.title) ? 'arabic' : ''}">${esc(b.title)}</span>
 <span class="qs-meta"${b.author ? ` data-person="${esc(b.author)}"` : ''}>${esc(b.author ? displayPerson(b.author) : '')}</span>
 </a>`).join(''));
 }
 results.innerHTML = parts.length
 ? parts.join('')
 : '<div class="qs-empty">Ҳеч нарса топилмади</div>';
 bindCmdLinks();
 };

 function bindCmdLinks() {
 results.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeModal));
 }

 input.addEventListener('input', () => {
 clearTimeout(timer);
 timer = setTimeout(run, 150);
 });
 input.addEventListener('keydown', (e) => {
 if (e.key === 'Enter') {
 const q = input.value.trim();
 closeModal();
 if (q) { pushSearchHistory(q); location.hash = `#/search/${encodeURIComponent(q)}`; }
 }
 });
 run();
 }

 function initTheme() {
 const saved = localStorage.getItem('kitob-theme');
 const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
 const theme = ['light', 'sepia', 'dark'].includes(saved) ? saved : (prefersDark ? 'dark' : 'sepia');
 document.documentElement.dataset.theme = theme;
 applyThemeColor(theme);
 }

 function initDrawer() {
 const sidebar = document.getElementById('sidebar');
 const overlay = document.getElementById('drawer-overlay');
 const open = () => {
 sidebar.classList.add('open');
 overlay.classList.add('open');
 syncNavActive();
 };
 const close = () => {
 sidebar.classList.remove('open');
 overlay.classList.remove('open');
 };
 document.getElementById('btn-menu').addEventListener('click', open);
 document.getElementById('btn-drawer-close').addEventListener('click', close);
 overlay.addEventListener('click', close);
 sidebar.querySelectorAll('[data-nav]').forEach((a) => a.addEventListener('click', close));
 document.getElementById('btn-quick').addEventListener('click', openQuickSearch);
 }

 function syncNavActive() {
 const hash = location.hash || '#/';
 const raw = hash === '#/' ? 'home' : hash.replace('#/', '').split('/')[0];
 const key = raw === 'author' ? 'authors' : (raw === 'category' || raw === 'book' || raw === 'search' || raw === 'library') ? 'home' : raw;
 document.querySelectorAll('[data-nav]').forEach((a) => {
 a.classList.toggle('active', a.dataset.key === key);
 });
 }

 function initInstall() {
 const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
 const drawerBtn = document.getElementById('btn-install');
 const iosHint = document.getElementById('ios-install-hint');
 const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
 let deferredPrompt = null;

 const showBanner = (text) => {
 if (localStorage.getItem('kitob-install-dismissed') === '1') return;
 const banner = document.createElement('div');
 banner.className = 'install-banner';
 banner.innerHTML = `
 <div class="ib-text"><b>Китоб</b><br>${text}</div>
 <button class="btn btn-primary" id="ib-install">Ўрнатиш</button>
 <button class="icon-btn" id="ib-close" style="background:var(--surface-2);color:var(--text)" aria-label="Ёпиш">${ICO.close}</button>
 `;
 document.body.appendChild(banner);
 banner.querySelector('#ib-install').addEventListener('click', async () => {
 if (deferredPrompt) {
 deferredPrompt.prompt();
 const { outcome } = await deferredPrompt.userChoice;
 if (outcome === 'accepted') toast('Илова ўрнатилди');
 deferredPrompt = null;
 } else {
 toast(iosHint.textContent);
 }
 banner.remove();
 });
 banner.querySelector('#ib-close').addEventListener('click', () => {
 localStorage.setItem('kitob-install-dismissed', '1');
 banner.remove();
 });
 };

 window.addEventListener('beforeinstallprompt', (e) => {
 e.preventDefault();
 deferredPrompt = e;
 if (!isStandalone()) {
 drawerBtn.style.display = 'block';
 setTimeout(() => showBanner('Кутубхонани телефонга оддий иловадек ўрнатиб, интернетсиз ўқинг'), 3000);
 }
 });

 drawerBtn.addEventListener('click', async () => {
 if (deferredPrompt) {
 deferredPrompt.prompt();
 const { outcome } = await deferredPrompt.userChoice;
 if (outcome === 'accepted') toast('Илова ўрнатилди');
 deferredPrompt = null;
 drawerBtn.style.display = 'none';
 }
 });

 if (isStandalone()) {
 drawerBtn.style.display = 'none';
 } else if (isIos) {
 iosHint.style.display = 'block';
 setTimeout(() => showBanner('Safari\'да «Улашиш» → «Бош экранга қўшиш» орқали ўрнатилади'), 3000);
 }
 }

 function init() {
 initTheme();
 initDrawer();
 initInstall();
 updateAdminUi();

 document.addEventListener('keydown', (e) => {
 if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
 e.preventDefault();
 openQuickSearch();
 }
 });

 document.getElementById('btn-add').addEventListener('click', () => openBookForm());

 const importInput = document.createElement('input');
 importInput.type = 'file';
 importInput.accept = '.json,application/json';
 importInput.style.display = 'none';
 document.body.appendChild(importInput);
 importInput.addEventListener('change', (e) => {
 const f = e.target.files[0];
 if (f) importData(f);
 });
 document.getElementById('btn-import').addEventListener('click', () => importInput.click());

 const searchInput = document.getElementById('global-search');
 let searchTimer = null;
 searchInput.addEventListener('input', () => {
 clearTimeout(searchTimer);
 searchTimer = setTimeout(() => {
 const q = searchInput.value.trim();
 if (q.length >= 2) {
 if (location.hash.startsWith('#/search/')) renderSearch(q);
 else location.hash = `#/search/${encodeURIComponent(q)}`;
 } else if (!q && location.hash.startsWith('#/search/')) {
 location.hash = '#/';
 }
 }, 300);
 });

 window.addEventListener('hashchange', () => {
 searchInput.blur();
 if (location.hash.startsWith('#/search/')) pushSearchHistory(safeDecode(location.hash.replace('#/search/', '')));
 render();
 });

 dbOpen().then(async (d) => {
 db = d;
 const cats = await dbGetAll('categories');
 const customOnly = cats.filter((c) => !c.preset);
 const presetIds = new Set(PRESET_CATEGORIES.map((c) => c.id));
 const stalePresets = cats.filter((c) => c.preset && !presetIds.has(c.id));
 await Promise.all([
 ...PRESET_CATEGORIES.map((c) => dbPut('categories', { ...c }, { silent: true })),
 ...customOnly.map((c) => dbPut('categories', c, { silent: true })),
 ...stalePresets.map((c) => dbDelete('categories', c.id)),
 ]);
 await syncPublishedCatalog();
 render();
 }).catch(() => {
 $app.innerHTML = `<div class='empty-state' style='text-align:center;padding:60px 20px'><h2>Маълумотлар базаси очилмади</h2><p>Браузер хотираси блокланган бўлиши мумкин — иловани ёпиб, қайта очинг ёки махсус режимдан чиқинг.</p></div>`;
 });
 }

 window.addEventListener('error', (e) => {
 try { toast('Хатолик: ' + ((e && e.message) || 'номаълум')); } catch (err) {}
 });
 window.addEventListener('unhandledrejection', (e) => {
 const r = e && e.reason;
 try { toast('Хатолик: ' + ((r && r.message) || String(r || 'номаълум'))); } catch (err) {}
 });

 try { startUiScriptObserver(); } catch (err) { console.error(err); }
 init();
})();
/* kDeb-v99 */
window.__kDeb = window.__kDeb || function(fn){
  var t = 0;
  return function(){
    if (t) clearTimeout(t);
    t = setTimeout(function(){ t = 0; try { fn(); } catch(e){} }, 120);
  };
};
// ===== KITOB-V3 =====
(function(){
  function f(){
    if(location.hash!=='#/favorites')return;
    var a=document.getElementById('app')||document.querySelector('main')||document.body;
    var x=a.querySelector('.filters');
    if(x)x.style.display=a.querySelector('.empty-state')?'none':'';
  }
  function c(){
    var h=document.querySelector('.app-header,header');
    if(h)h.classList.toggle('is-scrolled',(window.scrollY||0)>40);
  }
  function b(){f();c();}
  document.addEventListener('DOMContentLoaded',b);
  if(document.readyState!=='loading')b();
  window.addEventListener('hashchange',function(){setTimeout(b,80)});
  window.addEventListener('scroll',c,{passive:true});
  try{new MutationObserver(window.__kDeb(f)).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();
// ===== /KITOB-V3 =====

// ===== KITOB-V7 =====
(function(){
  function readerPad(){
    var h = location.hash || '';
    var on = h.indexOf('#/read/')===0 || h.indexOf('#/text/')===0;
    document.body.style.paddingTop    = on ? '56px' : '';
    document.body.style.paddingBottom = on ? '96px' : '';
  }
  function hideCtrlK(){
    if (window.innerWidth > 640) return;
    document.querySelectorAll('kbd, .kbd, [class*="kbd"], span, small, div').forEach(function(el){
      if (el.children.length) return;
      if (/^\s*Ctrl\s*K\s*$/i.test(el.textContent || '')) el.style.display = 'none';
    });
  }
  function run(){ readerPad(); hideCtrlK(); }
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('hashchange', function(){ setTimeout(run, 60); });
  window.addEventListener('resize', hideCtrlK);
  run();
})();
// ===== /KITOB-V7 =====

// ===== KITOB-V8 =====
(function(){
  function hideSizeChips(){
    try{
      document.querySelectorAll('span,div,small,b').forEach(function(el){
        if(el.children.length) return;
        var txt = (el.textContent||'').trim();
        if(/^Ҳажм\s*:/i.test(txt) || /^Ҳажми\s*:/i.test(txt)){
          var p = el.closest('.chip,.badge,.meta-chip,.info-chip,li') || el.parentElement;
          if(p) p.style.display='none';
          el.style.display='none';
        }
      });
    }catch(e){}
  }
  function fixSidebarText(){
    try{
      document.querySelectorAll('a,button,span,div').forEach(function(el){
        if(el.children.length) return;
        if((el.textContent||'').trim()==='Белгилар') el.textContent='Белгилар';
      });
    }catch(e){}
  }
  function readerPad(){
    try{
      var h = location.hash||'';
      var isRead = h.indexOf('#/read/')===0;
      var isText = h.indexOf('#/text/')===0;
      if(isRead){
        document.querySelectorAll('#app,.pdf-wrap,.pdf-viewer,#pdf-container,.reader,.reader-content,.pdf-canvas-wrap')
          .forEach(function(el){ el.style.paddingTop='56px'; el.style.paddingBottom='96px'; });
      }
      if(isText){
        document.querySelectorAll('#app,.turath-page,.text-page,.text-view,.reader-text')
          .forEach(function(el){ el.style.paddingBottom='130px'; });
      }
    }catch(e){}
  }
  function run(){ hideSizeChips(); fixSidebarText(); readerPad(); }
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('hashchange', function(){ setTimeout(run, 80); });
  try{ new MutationObserver(window.__kDeb(run)).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  run();
})();
// ===== /KITOB-V8 =====

// ===== KITOB-V9 =====
(function(){
  function walkText(fn){
    try{
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
      var n, arr=[]; while(n=w.nextNode()) arr.push(n);
      arr.forEach(fn);
    }catch(e){}
  }
  function fixTexts(){
    walkText(function(n){
      if(!n.nodeValue) return;
      var v=n.nodeValue;
      if(/Саҳифа\s+белгилари/i.test(v)) v=v.replace(/Саҳифа\s+белгилари/gi,'Белгилар');
      if(/Саҳифа\s+белгиси/i.test(v))  v=v.replace(/Саҳифа\s+белгиси/gi,'Белги');
      if(v!==n.nodeValue) n.nodeValue=v;
    });
  }
  function hideSizeChips(){
    walkText(function(n){
      if(!n.nodeValue) return;
      if(!/Ҳажм/i.test(n.nodeValue)) return;
      var el=n.parentElement; if(!el) return;
      var cur=el, hidden=false;
      for(var i=0;i<4 && cur;i++){
        if(cur.matches && cur.matches('[class*="chip"],[class*="badge"],[class*="tag"],[class*="pill"],[class*="meta"]')){
          cur.style.display='none'; hidden=true; break;
        }
        cur=cur.parentElement;
      }
      if(!hidden){
        var p=el.parentElement;
        if(p && (p.textContent||'').trim().length<40) p.style.display='none';
        else el.style.display='none';
      }
    });
  }
  function fixFavEmpty(){
    try{
      if(location.hash!=='#/favorites') return;
      var appEl=document.getElementById('app')||document.body;
      if(!appEl.querySelector('.empty-state')) return;
      var f=appEl.querySelector('.filters');
      if(f) f.style.display='none';
      appEl.querySelectorAll('.view-toggle,.view-switch').forEach(function(v){v.style.display='none';});
    }catch(e){}
  }
  function run(){ fixTexts(); hideSizeChips(); fixFavEmpty(); }
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('hashchange', function(){ setTimeout(run,80); });
  try{ new MutationObserver(window.__kDeb(run)).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  run();
})();
// ===== /KITOB-V9 =====

// ===== KITOB-V10: remove bottom nav =====
(function(){
  function hideBottomNav(){
    try{
      var cands = document.querySelectorAll('nav, div, footer, section');
      for (var i=0;i<cands.length;i++){
        var el = cands[i];
        var st = getComputedStyle(el);
        if(st.position !== 'fixed' && st.position !== 'sticky') continue;
        var links = el.querySelectorAll('a, button');
        if(links.length < 2) continue;
        var labels = [];
        links.forEach(function(a){ labels.push((a.textContent||'').trim()); });
        var hasLib = labels.some(function(x){ return /^Кутубхона$/i.test(x); });
        var hasFav = labels.some(function(x){ return /^Белги$/i.test(x); });
        var hasSet = labels.some(function(x){ return /^Созлаш$/i.test(x); });
        if(hasLib && hasFav && hasSet){
          el.style.display = 'none';
        }
      }
    }catch(e){}
  }
  document.addEventListener('DOMContentLoaded', hideBottomNav);
  window.addEventListener('hashchange', function(){ setTimeout(hideBottomNav, 80); });
  try{ new MutationObserver(window.__kDeb(hideBottomNav)).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  hideBottomNav();
})();
// ===== /KITOB-V10 =====

// ===== KITOB-V11: sync color-scheme with theme =====
(function(){
  function sync(){
    try{
      var th = document.documentElement.getAttribute('data-theme') || 'light';
      document.documentElement.style.colorScheme = (th === 'dark') ? 'dark' : 'light';
    }catch(e){}
  }
  document.addEventListener('DOMContentLoaded', sync);
  window.addEventListener('hashchange', function(){ setTimeout(sync, 60); });
  try{ new MutationObserver(sync).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']}); }catch(e){}
  sync();
})();
// ===== /KITOB-V11 =====

// ===== KITOB-V12: OCR text file upload in admin form =====
(function(){
  var wrapped = false;

  async function parseText(file){
    var content = await file.text();
    if (/\.json$/i.test(file.name) || file.type === 'application/json'){
      try {
        var d = JSON.parse(content);
        if (Array.isArray(d)) return { pages: d, raw: content };
        if (d && Array.isArray(d.pages)) return { pages: d.pages, raw: content };
        if (d && typeof d.text === 'string') return { text: d.text, raw: content };
        return { text: content, raw: content };
      } catch(e) { return { text: content, raw: content }; }
    }
    return { text: content, raw: content };
  }

  function attach(book, parsed){
    if (parsed.pages && parsed.pages.length){
      book.textPages = parsed.pages;
      book.text = parsed.pages.join('\n\n');
    } else if (parsed.text != null){
      book.text = parsed.text;
    }
    if (!book.textQuality) book.textQuality = 'ocr';
  }

  function wrapDbPut(){
    if (wrapped) return;
    var g = (typeof globalThis !== 'undefined') ? globalThis : window;
    var names = ['dbPut', 'dbAdd', 'dbSet', 'dbSave'];
    var found = false;
    for (var i = 0; i < names.length; i++){
      var name = names[i];
      if (typeof g[name] !== 'function') continue;
      (function(nm){
        var orig = g[nm];
        g[nm] = async function(store, val){
          try {
            if (store === 'books' && val && typeof val === 'object'){
              var inp = document.getElementById('kitob-text-file');
              if (inp && inp.files && inp.files[0]){
                var parsed = await parseText(inp.files[0]);
                attach(val, parsed);
              }
            }
          } catch(e){ console.error('[KITOB-V12] attach failed:', e); }
          return orig.apply(this, arguments);
        };
      })(name);
      found = true;
    }
    if (found) wrapped = true;
  }

  function injectField(){
    if (document.getElementById('kitob-text-file')) return;
    var labels = document.querySelectorAll('label');
    var fileLabel = null;
    for (var i = 0; i < labels.length; i++){
      if (/Китоб файли/i.test(labels[i].textContent || '')){ fileLabel = labels[i]; break; }
    }
    if (!fileLabel) return;
    var field = fileLabel.parentElement;
    if (!field) return;

    var div = document.createElement('div');
    div.className = field.className || 'field';
    div.innerHTML =
      '<label for="kitob-text-file">Матн файли (TXT / JSON — OCR натижаси)</label>' +
      '<input type="file" id="kitob-text-file" accept=".txt,.json,text/plain,application/json">' +
      '<div id="kitob-text-info">Ихтиёрий — агар тайёр OCR-матн бўлса, шу ердан юкланг</div>';

    if (field.parentElement){
      field.parentElement.insertBefore(div, field.nextSibling);
    }
  }

  function onChange(e){
    if (!e.target || e.target.id !== 'kitob-text-file') return;
    var info = document.getElementById('kitob-text-info');
    var f = e.target.files && e.target.files[0];
    if (!f){
      if (info){ info.textContent = 'Ихтиёрий — агар тайёр OCR-матн бўлса, шу ердан юкланг'; info.classList.remove('ok'); }
      return;
    }
    if (info){
      info.textContent = '⏳ ' + f.name + ' (' + (f.size/1024).toFixed(1) + ' KB)';
      info.classList.remove('ok');
    }
    f.text().then(function(txt){
      if (info){
        info.textContent = '✓ ' + f.name + ' — ' + txt.length.toLocaleString() + ' белги юкланди';
        info.classList.add('ok');
      }
    }).catch(function(){
      if (info) info.textContent = '⚠ Файлни ўқиб бўлмади';
    });
  }

  function run(){
    wrapDbPut();
    injectField();
  }

  function init(){
    run();
    document.addEventListener('change', onChange);
    try {
      new MutationObserver(window.__kDeb(run)).observe(document.body, {childList: true, subtree: true});
    } catch(e){}
  }

  if (document.readyState !== 'loading'){
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
// ===== /KITOB-V12 =====



/* custom-select-sheet v118 */
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function openSelectSheet(sel) {
  if (!sel || document.getElementById('bs-backdrop')) return;
  const isCat = sel.id === 'f-cat';
  const title = isCat ? 'Туркумлар' : 'Муаллифлар';
  const opts = [...sel.options].map((o) => ({
    value: o.value,
    label: o.textContent || '',
    selected: o.value === sel.value
  }));

  const bd = document.createElement('div');
  bd.id = 'bs-backdrop';
  bd.className = 'bs-backdrop';

  const showSearch = opts.length >= 6;
  bd.innerHTML = `
    <div class="bs-sheet" role="dialog" aria-modal="true">
      <div class="bs-handle"></div>
      <div class="bs-head">
        <span class="bs-title">${esc(title)}</span>
        <button class="bs-close" type="button" aria-label="Ёпиш">✕</button>
      </div>
      ${showSearch ? '<div class="bs-search-wrap"><input class="bs-search" type="search" placeholder="Қидириш…"></div>' : ''}
      <div class="bs-list"></div>
    </div>
  `;

  const listEl = bd.querySelector('.bs-list');
  const renderOpts = (q) => {
    const query = (q || '').trim().toLowerCase();
    const filtered = query ? opts.filter((o) => o.label.toLowerCase().includes(query)) : opts;
    if (!filtered.length) {
      listEl.innerHTML = '<div class="bs-empty">Ҳеч нарса топилмади</div>';
      return;
    }
    listEl.innerHTML = filtered.map((o) => `
      <button type="button" class="bs-item ${o.selected ? 'active' : ''}" data-val="${esc(o.value)}">
        <span class="bs-label">${esc(o.label)}</span>
        ${o.selected ? '<span class="bs-check">✓</span>' : ''}
      </button>
    `).join('');
  };
  renderOpts('');

  const close = () => {
    bd.classList.remove('open');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => bd.remove(), 180);
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };

  bd.addEventListener('click', (e) => {
    if (e.target === bd || e.target.closest('.bs-close')) { close(); return; }
    const btn = e.target.closest('.bs-item');
    if (btn) {
      const next = btn.getAttribute('data-val') || '';
      if (sel.value !== next) {
        sel.value = next;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      close();
    }
  });

  const searchEl = bd.querySelector('.bs-search');
  if (searchEl) searchEl.addEventListener('input', () => renderOpts(searchEl.value));

  document.body.appendChild(bd);
  document.addEventListener('keydown', onKey);
  requestAnimationFrame(() => bd.classList.add('open'));
}

document.addEventListener('mousedown', (e) => {
  const sel = e.target && e.target.closest ? e.target.closest('select#f-cat, select#f-author') : null;
  if (!sel) return;
  e.preventDefault();
  sel.blur();
  openSelectSheet(sel);
}, true);

document.addEventListener('click', (e) => {
  const sel = e.target && e.target.closest ? e.target.closest('select#f-cat, select#f-author') : null;
  if (!sel) return;
  e.preventDefault();
  sel.blur();
  openSelectSheet(sel);
}, true);
/* /custom-select-sheet v118 */

/* ===== UX FIX: keep search input focused after re-render ===== */
(function () {
  var searchId = 'global-search';
  var observer = new MutationObserver(function () {
    var active = document.activeElement;
    if (!active || active.id !== searchId) return;
    var pos = active.selectionStart;
    var fresh = document.getElementById(searchId);
    if (fresh && fresh !== active) {
      fresh.focus();
      if (pos !== null) fresh.setSelectionRange(pos, pos);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();

/* ===== UX FIX: per-route scroll save/restore ===== */
(function () {
  try {
    if (window.__kitobScrollSave) return;
    window.__kitobScrollSave = true;

    var KEY = 'kitob.scroll.v1';
    var INTERVAL = 50;
    var MAX_TRIES = 60;        // ~3s kutish (kitoblar yuklanishi uchun)
    var SAVE_THROTTLE = 120;

    function loadMap() {
      try { return JSON.parse(sessionStorage.getItem(KEY) || '{}') || {}; }
      catch (e) { return {}; }
    }
    function saveMap(m) {
      try { sessionStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {}
    }

    var map = loadMap();
    var currentKey = location.hash || '#/';
    var lastY = 0;
    var lastSave = 0;
    var saveTimer = null;
    var pending = null;

    function routeKey() { return location.hash || '#/'; }

    function getScroller() {
      var doc = document.scrollingElement || document.documentElement;
      if (doc && doc.scrollHeight > doc.clientHeight + 2) return doc;
      var els = document.querySelectorAll('#app, main, .container, [data-scroll]');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var st;
        try { st = window.getComputedStyle(el); } catch (e) { continue; }
        if (st && /(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight + 2) return el;
      }
      return doc || document.body;
    }

    function isWindowScroller(el) {
      return el === document.scrollingElement || el === document.documentElement || el === document.body;
    }

    function getY() {
      var el = getScroller();
      if (isWindowScroller(el)) return window.scrollY || window.pageYOffset || el.scrollTop || 0;
      return el.scrollTop || 0;
    }

    function setY(y) {
      var el = getScroller();
      if (isWindowScroller(el)) {
        window.scrollTo(0, y);
        if (document.documentElement) document.documentElement.scrollTop = y;
        if (document.body) document.body.scrollTop = y;
      } else {
        el.scrollTop = y;
      }
    }

    lastY = getY();

    function saveNow() {
      map[currentKey] = lastY;
      lastSave = Date.now();
      saveMap(map);
    }

    function flushPending() {
      if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
      pending = null;
    }

    function onScroll() {
      lastY = getY();
      var now = Date.now();
      if (now - lastSave >= SAVE_THROTTLE) {
        lastSave = now;
        map[currentKey] = lastY;
        saveMap(map);
        return;
      }
      pending = { key: currentKey, y: lastY };
      if (!saveTimer) {
        saveTimer = setTimeout(function () {
          saveTimer = null;
          if (pending) {
            map[pending.key] = pending.y;
            saveMap(map);
            pending = null;
            lastSave = Date.now();
          }
        }, SAVE_THROTTLE);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });

    // клик олдидан жойни дарҳол ёзиб қўйиш (маршрут тез ўзгарса ҳам йўқотмаслик учун)
    document.addEventListener('click', function () {
      flushPending();
      map[currentKey] = getY();
      saveMap(map);
    }, true);

    function restore(target) {
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        var el = getScroller();
        var can = el && (el.scrollHeight - el.clientHeight >= target - 1);
        if (can) {
          setY(target);
          clearInterval(t);
          requestAnimationFrame(function () { setY(target); });
          setTimeout(function () { setY(target); }, 80);
        } else if (tries >= MAX_TRIES) {
          setY(target);
          clearInterval(t);
        }
      }, INTERVAL);
    }

    function onRouteMaybe() {
      var k = routeKey();
      if (k === currentKey) return; // popstate + hashchange икки марта келса — бир марта ишлайди

      flushPending();
      map[currentKey] = lastY;
      saveMap(map);

      currentKey = k;
      var target = map[k] || 0;

      setTimeout(function () {
        if (target > 0) restore(target);
        else setY(0);
      }, 30);
    }

    window.addEventListener('hashchange', onRouteMaybe);
    window.addEventListener('popstate', onRouteMaybe);

    window.addEventListener('pagehide', function () {
      map[currentKey] = getY();
      saveMap(map);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        map[currentKey] = getY();
        saveMap(map);
      }
    });

    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}

    // инициализация: саҳифа очилиши билан жойни тиклаш
    var initTarget = map[currentKey] || 0;
    if (initTarget > 0) setTimeout(function () { restore(initTarget); }, 60);

  } catch (e) {
    if (window.console && console.warn) console.warn('scrollsave init error', e);
  }
})();





/* ===== UX FIX v3: smart live search (multi-field + translit norm) ===== */
(function () {
  'use strict';
  if (window.__kitobLiveSearchV3) return;
  window.__kitobLiveSearchV3 = true;

  function start() {
    var oldInput = document.getElementById('global-search');
    if (!oldInput) return setTimeout(start, 250);
    var wrapper = oldInput.parentElement;
    if (!wrapper) return;

    var inp = oldInput.cloneNode(true);
    inp.value = '';
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('spellcheck', 'false');
    wrapper.replaceChild(inp, oldInput);

    var clearBtn = wrapper.querySelector('.search-clear');
    if (!clearBtn) {
      clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'search-clear';
      clearBtn.setAttribute('aria-label', 'Тозалаш');
      clearBtn.innerHTML = '&times;';
      wrapper.appendChild(clearBtn);
    }
    clearBtn.hidden = true;

    var liveActive = false;
    var origNodes = [];
    var resultsBox = null;
    var savedScroll = 0;
    var timer = null;
    var lastQ = '';
    var allBooksCache = null;
    var catMapCache = null;

    inp.addEventListener('input', onInput);
    inp.addEventListener('keydown', onKeyDown);
    clearBtn.addEventListener('click', onClear);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('focus', function () { allBooksCache = null; }, { passive: true });

    function onInput() {
      var q = inp.value.trim();
      clearBtn.hidden = !q;
      clearTimeout(timer);
      if (!q) {
        lastQ = '';
        teardown();
        return;
      }
      timer = setTimeout(function () { runSearch(q); }, 120);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape' && inp.value) {
        e.preventDefault();
        onClear();
      }
    }

    function onClear() {
      inp.value = '';
      clearBtn.hidden = true;
      lastQ = '';
      teardown();
      inp.focus();
    }

    function onHash() {
      if (liveActive) {
        teardown(false);
      }
      var h = location.hash || '';
      if (h.indexOf('#/search/') === 0) {
        try {
          var q = decodeURIComponent(h.replace('#/search/', ''));
          if (q && inp.value !== q) {
            inp.value = q;
            clearBtn.hidden = false;
          }
        } catch (e) {}
      }
    }

    function norm(s) {
      if (s == null) return '';
      var x = String(s).toLowerCase();
      var map = {
        'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'j','з':'z',
        'и':'i','й':'y','к':'k','қ':'q','л':'l','м':'m','н':'n','о':'o','п':'p',
        'р':'r','с':'s','т':'t','у':'u','ў':'o','ф':'f','х':'h','ҳ':'h','ц':'ts',
        'ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya',
        'ғ':'g'
      };
      x = x.replace(/[а-яёқғҳў]/g, function (ch) { return map[ch] || ch; });
      x = x.replace(/[‘’`ʻʼ']/g, '');
      x = x.replace(/w/g, 'v');
      x = x.replace(/x/g, 'h');
      x = x.replace(/\s+/g, ' ').trim();
      return x;
    }

    function haystack(b, catMap) {
      var cat = catMap && b.categoryId && catMap[b.categoryId] ? catMap[b.categoryId].name : '';
      return norm([
        b.title || '', b.author || '', b.tarjimon || '', b.muhaqqiq || '',
        b.publisher || '', b.description || '', b.sources || '', cat || ''
      ].join(' '));
    }

    function filterBooks(list, catMap, q) {
      var tokens = norm(q).split(' ').filter(Boolean);
      if (!tokens.length) return [];
      return list.filter(function (b) {
        var h = haystack(b, catMap);
        for (var i = 0; i < tokens.length; i++) {
          if (h.indexOf(tokens[i]) === -1) return false;
        }
        return true;
      });
    }

    async function getAllBooks() {
      if (allBooksCache && catMapCache) {
        return { list: allBooksCache, catMap: catMapCache };
      }
      var res = await renderList({});
      allBooksCache = (res && res.list) || [];
      catMapCache = (res && res.catMap) || {};
      return { list: allBooksCache, catMap: catMapCache };
    }

    async function runSearch(q) {
      if (q === lastQ) return;
      lastQ = q;
      try {
        var appEl = document.getElementById('app');
        if (!appEl) return;

        if (!liveActive) {
          savedScroll = window.scrollY || window.pageYOffset || 0;
          origNodes = Array.prototype.slice.call(appEl.children);
          origNodes.forEach(function (el) { el.style.display = 'none'; });
          resultsBox = document.createElement('div');
          resultsBox.id = 'ls-results';
          resultsBox.className = 'ls-results';
          appEl.appendChild(resultsBox);
          liveActive = true;
          document.body.classList.add('live-search');
          window.scrollTo(0, 0);
        }

        var data = await getAllBooks();
        var filtered = filterBooks(data.list, data.catMap, q);

        var listHtml = '';
        if (filtered.length > 0) {
          if (typeof booksAreaHtml === 'function') {
            try { listHtml = booksAreaHtml(filtered, data.catMap); }
            catch (e) { listHtml = fallbackList(filtered); }
          } else {
            listHtml = fallbackList(filtered);
          }
        }

        var emptyHtml =
          '<div class="ls-empty">' +
            '<p class="ls-empty-title">«' + escapeHtml(q) + '» бўйича ҳеч нарса топилмади</p>' +
            '<p class="ls-empty-sub">Бошқа сўз билан излаб кўринг ёки қуйидагилардан бирини танланг:</p>' +
            '<div class="ls-chips">' +
              '<button type="button" class="ls-chip" data-q="Ақида">Ақида</button>' +
              '<button type="button" class="ls-chip" data-q="Уч асос">Уч асос</button>' +
              '<button type="button" class="ls-chip" data-q="Олти асос">Олти асос</button>' +
              '<button type="button" class="ls-chip" data-q="Ҳадис">Ҳадис</button>' +
              '<button type="button" class="ls-chip" data-q="Фиқҳ">Фиқҳ</button>' +
              '<button type="button" class="ls-chip" data-q="Одоб">Одоб</button>' +
              '<button type="button" class="ls-chip" data-q="Тафсир">Тафсир</button>' +
            '</div>' +
          '</div>';

        resultsBox.innerHTML =
          '<div class="ls-header">' +
            '<div class="ls-summary"><span class="ls-q">«' + escapeHtml(q) + '»</span> бўйича <b>' + filtered.length + ' та</b> китоб</div>' +
            '<button type="button" class="ls-reset">Барчаси</button>' +
          '</div>' +
          (filtered.length ? listHtml : emptyHtml);

        var resetBtn = resultsBox.querySelector('.ls-reset');
        if (resetBtn) resetBtn.addEventListener('click', onClear);

        resultsBox.querySelectorAll('.ls-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            var v = chip.getAttribute('data-q') || '';
            inp.value = v;
            clearBtn.hidden = !v;
            lastQ = '';
            runSearch(v);
            inp.focus();
          });
        });

        try {
          if (typeof bindBookRows === 'function') bindBookRows(function () {});
        } catch (e) {}
      } catch (err) {
        console.warn('[liveSearch v3] error', err);
      }
    }

    function teardown(restoreScroll) {
      if (!liveActive) return;
      var appEl = document.getElementById('app');
      if (resultsBox && resultsBox.parentNode) resultsBox.parentNode.removeChild(resultsBox);
      origNodes.forEach(function (el) { el.style.display = ''; });
      resultsBox = null;
      origNodes = [];
      liveActive = false;
      document.body.classList.remove('live-search');
      if (restoreScroll !== false && savedScroll) {
        try { window.scrollTo(0, savedScroll); } catch (e) {}
      }
    }

    function fallbackList(list) {
      var html = '<div class="books-list">';
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        html += '<a class="book-row" href="#/book/' + b.id + '">' +
          '<div class="book-row-body">' +
            '<div class="book-row-title">' + escapeHtml(b.title || 'Номсиз') + '</div>' +
            '<div class="book-row-author">' + escapeHtml(b.author || '') + '</div>' +
          '</div></a>';
      }
      return html + '</div>';
    }

    function escapeHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
      });
    }

    console.log('[kitob] live search v3 ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 300); });
  } else {
    setTimeout(start, 300);
  }
})();

/* ===== HERO UX: hide download button (JS fallback) ===== */
(function() {
  'use strict';
  if (window.__kitobHeroV5) return;
  window.__kitobHeroV5 = true;

  function hideAll() {
    var patterns = [
      '#btn-export', '#btn-download', '#btn-backup',
      '.btn-export', '.btn-download', '.btn-backup',
      'button[id*="export" i]', 'button[id*="download" i]', 'button[id*="backup" i]',
      'button[class*="export" i]', 'button[class*="download" i]', 'button[class*="backup" i]',
      'a[download]'
    ];

    patterns.forEach(function(sel) {
      try {
        document.querySelectorAll(sel).forEach(function(el) {
          el.style.display = 'none';
        });
      } catch (e) {}
    });

    try {
      document.querySelectorAll('button, a').forEach(function(el) {
        var t = ((el.getAttribute('title') || '') + ' ' +
                 (el.getAttribute('aria-label') || '')).toLowerCase();
        if (/download|export|backup|юклаб|юклаш/.test(t)) {
          el.style.display = 'none';
        }
      });
    } catch (e) {}
  }

  function schedule() {
    setTimeout(hideAll, 100);
    setTimeout(hideAll, 400);
    setTimeout(hideAll, 1000);
    setTimeout(hideAll, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }

  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);
})();

/* ===== UX FIX v5: fuzzy + cat chips + snippet + sort ===== */
(function () {
  'use strict';
  if (window.__kitobLiveSearchV5) return;
  window.__kitobLiveSearchV5 = true;

  var HISTORY_KEY = 'kitob.search.history';
  var SORT_KEY = 'kitob.search.sort';
  var MAX_HISTORY = 8;
  var state = { query: '', category: null, sort: 'score' };

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); }
    catch (e) { return []; }
  }
  function saveHistory(a) { try { localStorage.setItem(HISTORY_KEY, JSON.stringify(a)); } catch (e) {} }
  function pushHistory(q) {
    q = String(q || '').trim();
    if (!q || q.length < 2) return;
    var list = loadHistory().filter(function (x) { return x.toLowerCase() !== q.toLowerCase(); });
    list.unshift(q);
    if (list.length > MAX_HISTORY) list = list.slice(0, MAX_HISTORY);
    saveHistory(list);
  }
  function loadSort() { try { return localStorage.getItem(SORT_KEY) || 'score'; } catch (e) { return 'score'; } }
  function saveSort(v) { try { localStorage.setItem(SORT_KEY, v); } catch (e) {} }

  function lev(a, b, maxDist) {
    var m = a.length, n = b.length;
    if (Math.abs(m - n) > maxDist) return maxDist + 1;
    var prev = new Array(n + 1), curr = new Array(n + 1);
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      curr[0] = i;
      var rowMin = i;
      for (var j = 1; j <= n; j++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
        if (curr[j] < rowMin) rowMin = curr[j];
      }
      if (rowMin > maxDist) return maxDist + 1;
      var t = prev; prev = curr; curr = t;
    }
    return prev[n];
  }

  function fuzzyScore(haystack, token) {
    if (!haystack || !token) return Infinity;
    if (haystack.indexOf(token) > -1) return 0;
    var len = token.length;
    if (len < 4) return Infinity;
    var maxDist = len <= 6 ? 1 : 2;
    var wMin = Math.max(1, len - maxDist), wMax = len + maxDist;
    for (var i = 0; i <= haystack.length - wMin; i++) {
      for (var w = wMin; w <= wMax && i + w <= haystack.length; w++) {
        var d = lev(haystack.substr(i, w), token, maxDist);
        if (d <= maxDist) return d;
      }
    }
    return Infinity;
  }

  function start() {
    var oldInput = document.getElementById('global-search');
    if (!oldInput) return setTimeout(start, 250);
    var wrapper = oldInput.parentElement;
    if (!wrapper) return;
    var inp = oldInput.cloneNode(true);
    inp.value = '';
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('spellcheck', 'false');
    wrapper.replaceChild(inp, oldInput);
    var clearBtn = wrapper.querySelector('.search-clear');
    if (!clearBtn) {
      clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'search-clear';
      clearBtn.setAttribute('aria-label', 'Тозалаш');
      clearBtn.innerHTML = '&times;';
      wrapper.appendChild(clearBtn);
    }
    clearBtn.hidden = true;
    state.sort = loadSort();
    var liveActive = false, origNodes = [], resultsBox = null;
    var savedScroll = 0, timer = null;
    var allBooksCache = null, catMapCache = null;
    inp.addEventListener('input', onInput);
    inp.addEventListener('keydown', onKeyDown);
    clearBtn.addEventListener('click', onClear);
    window.addEventListener('hashchange', onHash);
    document.addEventListener('keydown', globalShortcut);

    function globalShortcut(e) {
      if (isEditable(e.target)) return;
      if (e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) {
        e.preventDefault(); inp.focus(); inp.select();
      }
    }
    function isEditable(el) {
      if (!el) return false;
      var tag = (el.tagName || '').toLowerCase();
      return tag === 'input' || tag === 'textarea' || el.isContentEditable;
    }
    function onInput() {
      var q = inp.value.trim();
      clearBtn.hidden = !q;
      clearTimeout(timer);
      if (!q) { state.query = ''; state.category = null; teardown(); return; }
      timer = setTimeout(function () { state.query = q; state.category = null; runSearch(); }, 120);
    }
    function onKeyDown(e) {
      if (e.key === 'Escape' && inp.value) { e.preventDefault(); onClear(); }
      else if (e.key === 'Enter') { e.preventDefault(); pushHistory(inp.value.trim()); }
    }
    function onClear() {
      inp.value = ''; clearBtn.hidden = true;
      state.query = ''; state.category = null;
      teardown(); inp.focus();
    }
    function onHash() { if (liveActive) teardown(false); }

    function norm(s) {
      if (s == null) return '';
      var x = String(s).toLowerCase();
      var map = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'j','з':'z','и':'i','й':'y','к':'k','қ':'q','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ў':'o','ф':'f','х':'h','ҳ':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya','ғ':'g'};
      x = x.replace(/[а-яёқғҳў]/g, function (c) { return map[c] || c; });
      x = x.replace(/[‘’`ʻʼ']/g, '').replace(/w/g, 'v').replace(/x/g, 'h');
      return x.replace(/\s+/g, ' ').trim();
    }

    function fieldsOf(b, catMap) {
      var cat = catMap && b.categoryId && catMap[b.categoryId] ? catMap[b.categoryId].name : '';
      return {
        title: norm(b.title || ''),
        author: norm(b.author || ''),
        translator: norm(b.tarjimon || ''),
        category: norm(cat),
        description: norm(b.description || '')
      };
    }
    function scoreBook(b, catMap, tokens) {
      var f = fieldsOf(b, catMap), total = 0;
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i]; if (!t) continue;
        var s = 0, d;
        d = fuzzyScore(f.title, t);     if (d === 0) s = Math.max(s, 100); else if (d === 1) s = Math.max(s, 60); else if (d === 2) s = Math.max(s, 30);
        d = fuzzyScore(f.author, t);    if (d === 0) s = Math.max(s, 20);  else if (d <= 2) s = Math.max(s, 10);
        d = fuzzyScore(f.translator, t); if (d === 0) s = Math.max(s, 15); else if (d <= 2) s = Math.max(s, 7);
        d = fuzzyScore(f.category, t);  if (d === 0) s = Math.max(s, 10);  else if (d <= 2) s = Math.max(s, 5);
        if (f.description.indexOf(t) > -1) s = Math.max(s, 5);
        if (s === 0) return 0;
        total += s;
      }
      return total;
    }
    function catName(b, catMap) {
      var c = catMap && b.categoryId && catMap[b.categoryId] ? catMap[b.categoryId] : null;
      return c ? c.name : 'Бошқа';
    }
    async function getAllBooks() {
      if (allBooksCache && catMapCache) return { list: allBooksCache, catMap: catMapCache };
      var res = await renderList({});
      allBooksCache = (res && res.list) || [];
      catMapCache = (res && res.catMap) || {};
      return { list: allBooksCache, catMap: catMapCache };
    }

    async function runSearch() {
      try {
        var appEl = document.getElementById('app');
        if (!appEl) return;
        if (!liveActive) {
          savedScroll = window.scrollY || window.pageYOffset || 0;
          origNodes = Array.prototype.slice.call(appEl.children);
          origNodes.forEach(function (el) { el.style.display = 'none'; });
          resultsBox = document.createElement('div');
          resultsBox.id = 'ls-results';
          resultsBox.className = 'ls-results';
          appEl.appendChild(resultsBox);
          liveActive = true;
          document.body.classList.add('live-search');
          window.scrollTo(0, 0);
        }
        var data = await getAllBooks();
        var tokens = norm(state.query).split(' ').filter(Boolean);
        var scored = [];
        for (var i = 0; i < data.list.length; i++) {
          var sc = scoreBook(data.list[i], data.catMap, tokens);
          if (sc > 0) scored.push({ book: data.list[i], score: sc });
        }
        var catCounts = {};
        scored.forEach(function (x) {
          var n = catName(x.book, data.catMap);
          catCounts[n] = (catCounts[n] || 0) + 1;
        });
        var categories = Object.keys(catCounts).map(function (k) { return { name: k, count: catCounts[k] }; })
          .sort(function (a, b) { return b.count - a.count; });
        var filtered = scored;
        if (state.category) {
          filtered = scored.filter(function (x) { return catName(x.book, data.catMap) === state.category; });
        }
        if (state.sort === 'title') {
          filtered = filtered.slice().sort(function (a, b) { return (a.book.title || '').localeCompare(b.book.title || '', 'uz'); });
        } else if (state.sort === 'newest') {
          filtered = filtered.slice().sort(function (a, b) { return (b.book.id || 0) - (a.book.id || 0); });
        } else {
          filtered = filtered.slice().sort(function (a, b) { return b.score - a.score; });
        }
        var books = filtered.map(function (x) { return x.book; });
        var listHtml = '';
        if (books.length > 0) {
          if (typeof booksAreaHtml === 'function') {
            try { listHtml = booksAreaHtml(books, data.catMap); }
            catch (e) { listHtml = fallbackList(books); }
          } else { listHtml = fallbackList(books); }
        }

        var catChipsHtml = '';
        if (categories.length > 1 || state.category) {
          var chips = '';
          if (state.category) chips += '<button type="button" class="ls-chip ls-cat-chip" data-cat="">Барчаси</button>';
          categories.forEach(function (c) {
            var act = state.category === c.name ? ' ls-active' : '';
            chips += '<button type="button" class="ls-chip ls-cat-chip' + act + '" data-cat="' + esc(c.name) + '">' + esc(c.name) + ' (' + c.count + ')</button>';
          });
          catChipsHtml = '<div class="ls-cats-row">' + chips + '</div>';
        }
        var sortOptions = [
          { v: 'score', l: 'Мослик бўйича' },
          { v: 'title', l: 'Сарлавҳа (А-Я)' },
          { v: 'newest', l: 'Янги қўшилган' }
        ];
        var sortHtml = '<select class="ls-sort" aria-label="Саралаш">' +
          sortOptions.map(function (o) {
            return '<option value="' + o.v + '"' + (o.v === state.sort ? ' selected' : '') + '>' + o.l + '</option>';
          }).join('') + '</select>';
        var emptyHtml = '';
        if (books.length === 0) {
          var chipsHtml = ['Ақида','Уч асос','Олти асос','Ҳадис','Фиқҳ','Одоб','Тафсир'].map(function (x) {
            return '<button type="button" class="ls-chip" data-q="' + esc(x) + '">' + esc(x) + '</button>';
          }).join('');
          var history = loadHistory();
          var histHtml = '';
          if (history.length) {
            histHtml = '<div class="ls-history"><div class="ls-history-title">Охирги қидирувлар:</div><div class="ls-chips">' +
              history.map(function (h) { return '<button type="button" class="ls-chip ls-chip-hist" data-q="' + esc(h) + '">' + esc(h) + '</button>'; }).join('') + '</div></div>';
          }
          emptyHtml = '<div class="ls-empty">' +
            '<p class="ls-empty-title">«' + esc(state.query) + '» бўйича ҳеч нарса топилмади</p>' +
            '<p class="ls-empty-sub">Бошқа сўз билан излаб кўринг:</p>' +
            '<div class="ls-chips">' + chipsHtml + '</div>' +
          '</div>' + histHtml;
        }
        resultsBox.innerHTML =
          '<div class="ls-header">' +
            '<div class="ls-summary"><span class="ls-q">«' + esc(state.query) + '»</span> · <b>' + books.length + ' та</b>' +
              (state.category ? ' · ' + esc(state.category) : '') +
            '</div>' +
            '<div class="ls-controls">' + sortHtml +
              '<button type="button" class="ls-reset" title="Тозалаш">&times;</button>' +
            '</div>' +
          '</div>' +
          catChipsHtml +
          (books.length ? listHtml : emptyHtml);

        var rb = resultsBox.querySelector('.ls-reset');
        if (rb) rb.addEventListener('click', onClear);
        var sortSel = resultsBox.querySelector('.ls-sort');
        if (sortSel) sortSel.addEventListener('change', function () { state.sort = sortSel.value; saveSort(state.sort); runSearch(); });
        resultsBox.querySelectorAll('.ls-cat-chip').forEach(function (ch) {
          ch.addEventListener('click', function () { state.category = ch.getAttribute('data-cat') || null; runSearch(); });
        });
        resultsBox.querySelectorAll('.ls-chip:not(.ls-cat-chip)').forEach(function (ch) {
          ch.addEventListener('click', function () {
            var v = ch.getAttribute('data-q') || '';
            inp.value = v; clearBtn.hidden = !v;
            state.query = v; state.category = null;
            runSearch(); inp.focus();
          });
        });
        if (books.length) {
          var rawTokens = state.query.trim().split(/\s+/).filter(Boolean);
          if (rawTokens.length) { highlightTitles(resultsBox, rawTokens); injectSnippets(resultsBox, books, rawTokens); }
        }
        try { if (typeof bindBookRows === 'function') bindBookRows(function () {}); } catch (e) {}
      } catch (err) { console.warn('[liveSearch v5] error', err); }
    }

    function injectSnippets(root, books, rawTokens) {
      try {
        var byId = {};
        books.forEach(function (b) { if (b.id != null) byId[b.id] = b; });
        root.querySelectorAll('a[href^="#/book/"]').forEach(function (link) {
          var id = parseInt(link.getAttribute('href').split('/').pop(), 10);
          var book = byId[id]; if (!book) return;
          var desc = book.description || '';
          if (!desc || desc.length < 10) return;
          var snip = buildSnippet(desc, rawTokens);
          if (!snip) return;
          var body = link.querySelector('.book-row-body, .book-card-body, .book-body, .book-meta') || link;
          if (body.querySelector('.ls-snippet')) return;
          var div = document.createElement('div');
          div.className = 'ls-snippet';
          div.innerHTML = snip;
          body.appendChild(div);
        });
      } catch (e) {}
    }
    function buildSnippet(text, rawTokens) {
      var lower = text.toLowerCase(), bestPos = -1, bestLen = 0;
      for (var i = 0; i < rawTokens.length; i++) {
        var t = rawTokens[i].toLowerCase();
        if (t.length < 2) continue;
        var pos = lower.indexOf(t);
        if (pos > -1 && (bestPos === -1 || pos < bestPos)) { bestPos = pos; bestLen = t.length; }
      }
      if (bestPos === -1) return '';
      var r = 55, start = Math.max(0, bestPos - r), end = Math.min(text.length, bestPos + bestLen + r);
      return (start > 0 ? '…' : '') + esc(text.substring(start, bestPos)) +
        '<mark class="ls-hl">' + esc(text.substring(bestPos, bestPos + bestLen)) + '</mark>' +
        esc(text.substring(bestPos + bestLen, end)) + (end < text.length ? '…' : '');
    }
    function highlightTitles(root, rawTokens) {
      try {
        var pat = rawTokens.slice().sort(function (a, b) { return b.length - a.length; })
          .map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|');
        if (!pat) return;
        var re = new RegExp('(' + pat + ')', 'gi');
        root.querySelectorAll('.book-title, .book-row-title, .book-card-title, .card-title').forEach(function (el) {
          if (el.querySelector('mark.ls-hl')) return;
          var wk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
          var nodes = [], n;
          while ((n = wk.nextNode())) nodes.push(n);
          nodes.forEach(function (tn) {
            var txt = tn.nodeValue; if (!txt) return;
            var rep = txt.replace(re, '\u0001$1\u0002');
            if (rep === txt) return;
            var parts = rep.split(/(\u0001[^\u0002]+\u0002)/);
            var frag = document.createDocumentFragment();
            parts.forEach(function (p) {
              if (!p) return;
              if (p.charAt(0) === '\u0001' && p.charAt(p.length - 1) === '\u0002') {
                var m = document.createElement('mark');
                m.className = 'ls-hl'; m.textContent = p.slice(1, -1);
                frag.appendChild(m);
              } else { frag.appendChild(document.createTextNode(p)); }
            });
            tn.parentNode.replaceChild(frag, tn);
          });
        });
      } catch (e) {}
    }
    function teardown(rs) {
      if (!liveActive) return;
      if (resultsBox && resultsBox.parentNode) resultsBox.parentNode.removeChild(resultsBox);
      origNodes.forEach(function (el) { el.style.display = ''; });
      resultsBox = null; origNodes = []; liveActive = false;
      document.body.classList.remove('live-search');
      if (rs !== false && savedScroll) { try { window.scrollTo(0, savedScroll); } catch (e) {} }
    }
    function fallbackList(list) {
      var h = '<div class="books-list">';
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        h += '<a class="book-row" href="#/book/' + b.id + '"><div class="book-row-body">' +
          '<div class="book-row-title">' + esc(b.title || 'Номсиз') + '</div>' +
          '<div class="book-row-author">' + esc(b.author || '') + '</div>' +
          '</div></a>';
      }
      return h + '</div>';
    }
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
      });
    }
    console.log('[kitob] live search v5 ready');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 300); });
  else setTimeout(start, 300);
})();

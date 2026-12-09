// 학생 사이트(index.html)와 관리자 사이트(admin.html)가 함께 쓰는 코드

export const C = window.POLL_CONFIG;
export const RACES = [
  { id: 'p',  title: '회장' },
  { id: 'v',  title: '부회장' },
  { id: 'v2', title: '2학년 부회장' },
];
export const NUMS = ['1', '2'];
export const GRADES = ['1', '2', '3'];
export const GENDERS = [{ id: 'm', label: '남학생' }, { id: 'f', label: '여학생' }];
// 학번은 숫자만 남겨요 (예: '1-1-14' → '1114', 1학년 1반 14번)
export const normSid = s => String(s || '').replace(/\D/g, '');
export const SID_RE = /^[0-9]{3,8}$/;
export const genderLabel = id => GENDERS.find(x => x.id === id)?.label || '-';
export const DEMO = !String(C.firebaseConfig.apiKey || '').trim();

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- 후보 정보 ---------------- */
export const posterId = (race, n) => `${race}_${n}`;
export const candName = (cands, race, n) => (cands?.[race]?.[n]?.name || '').trim() || `기호 ${n}번 후보`;
export const candPledge = (cands, race, n) => (cands?.[race]?.[n]?.pledge || '').trim();

/* ---------------- 포스터 칸 ----------------
   posterSlot() 은 포스터 자리를 만들고, fillPosters() 가 이미지가 도착하면 채워요. */
const cache = { posters: {} };
const shown = new WeakMap();
export function posterSlot(race, n, alt, cls = '', fallback = '') {
  const id = posterId(race, n);
  const src = cache.posters[id];
  return `<span class="poster ${cls}${src ? ' has-img' : ''}" data-poster="${id}" data-alt="${esc(alt)}" data-fb="${esc(fallback)}">`
    + (src ? `<img src="${src}" alt="${esc(alt)} 포스터">` : fallback) + '</span>';
}
export function fillPosters(posters) {
  cache.posters = posters || {};
  $$('[data-poster]').forEach(el => {
    const src = cache.posters[el.dataset.poster];
    const img = el.querySelector('img');
    if (src) {
      if (img && img.getAttribute('src') === src) return;
      el.innerHTML = `<img src="${src}" alt="${esc(el.dataset.alt)} 포스터">`;
      el.classList.add('has-img');
    } else if (el.classList.contains('has-img')) {
      el.innerHTML = el.dataset.fb;
      el.classList.remove('has-img');
    }
  });
}
export const setPosterCache = p => { cache.posters = p || {}; };

/* ---------------- 포스터 크게 보기 ---------------- */
function initLightbox() {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button type="button" aria-label="닫기">×</button><img alt=""><p></p>';
  document.body.appendChild(lb);
  const close = () => lb.classList.remove('on');
  lb.addEventListener('click', e => { if (e.target !== lb.querySelector('img')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => {
    const slot = e.target.closest('.poster.has-img');
    if (!slot || slot.closest('.no-zoom')) return;
    e.preventDefault(); e.stopPropagation();
    lb.querySelector('img').src = slot.querySelector('img').src;
    lb.querySelector('img').alt = slot.dataset.alt + ' 포스터';
    lb.querySelector('p').textContent = slot.dataset.alt;
    lb.classList.add('on');
    lb.querySelector('button').focus();
  }, true);
}

/* ---------------- 공통 머리글 ---------------- */
export const THEMES = ['school', 'public', 'edu', 'notice', 'crest', 'classic', 'poster', 'pastel', 'neon'];
const PUBLIC_BASE = ['school', 'public', 'edu', 'notice', 'crest']; // 학교 공식형 틀을 함께 쓰는 테마
export function setupChrome(subtitle) {
  // 디자인 테마: 주소의 ?theme= 가 먼저, 없으면 config.js 의 THEME
  const q = new URLSearchParams(location.search).get('theme');
  const theme = THEMES.includes(q) ? q : (THEMES.includes(C.THEME) ? C.THEME : 'classic');
  document.documentElement.dataset.theme = theme;
  if (PUBLIC_BASE.includes(theme)) document.documentElement.dataset.base = 'public';
  if (theme === 'notice' && !document.getElementById('serif-font')) { // 가정통신문형: 제목용 명조체
    const l = document.createElement('link'); l.id = 'serif-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;800&display=swap';
    document.head.appendChild(l);
  }
  document.title = subtitle ? `${subtitle} · ${C.SITE_NAME}` : `${C.TITLE} · ${C.SITE_NAME}`;
  const bar = document.createElement('header');
  bar.className = 'brandbar';
  bar.innerHTML = `<div class="in">
    <span class="mark"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="11" width="18" height="10" rx="2" fill="currentColor" opacity=".25"/>
      <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" stroke-width="1.8"/>
      <path d="M8 11V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V11" stroke="currentColor" stroke-width="1.8"/>
      <path d="m9.6 7.2 1.7 1.7 3.2-3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M7 15h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </svg></span>
    <span>${esc(C.SITE_NAME)}</span>${subtitle ? `<em>${esc(subtitle)}</em>` : ''}</div>`;
  document.body.prepend(bar);
  if (DEMO) {
    const d = document.createElement('div');
    d.className = 'demo';
    d.innerHTML = subtitle
      ? '<b>연습용(데모) 모드</b> · 이 브라우저에서 한 응답만 보여요. 다른 사람의 응답을 모으려면 Firebase 연결이 필요해요.'
      : '<b>아직 연습용(데모) 사이트예요.</b> 여기서 한 응답은 이 기기에만 남고 선거관리위원회에 전달되지 않아요.';
    bar.after(d);
  }
  // 학교 공식형(public) 테마: 맨 위 운영 기관 안내 띠와 맨 아래 기관 정보 (다른 테마에서는 CSS로 숨겨요)
  const strip = document.createElement('div');
  strip.className = 'site-strip';
  strip.innerHTML = `<div class="in">${esc(C.SITE_NAME.replace('철암중 ', '철암중학교 '))}에서 운영하는 누리집입니다</div>`;
  bar.before(strip);
  const foot = document.createElement('footer');
  foot.className = 'site-foot';
  foot.innerHTML = `<div class="in"><b>${esc(C.SITE_NAME.replace('철암중 ', '철암중학교 '))}</b>
    <span>학생회 선거 여론조사 · 학습용 참고 조사</span>
    <span>응답은 익명으로 처리되며, 결과는 실제 투표가 끝나기 전까지 관리자도 확인하지 않습니다.</span></div>`;
  document.body.appendChild(foot);
  initLightbox();
}
export const loadingHtml = '<p class="sub" style="text-align:center;padding:48px 0">불러오는 중…</p>';

/* ---------------- 조사 기간 · 상태 ---------------- */
// settings = { open: 스위치, start: 시작 시각(ms), end: 마감 시각(ms), done: 결과를 열어 조사가 끝남 }
export function pollStatus(settings, now = Date.now()) {
  const s = settings || {};
  if (s.done) return { state: 'ended', done: true }; // 결과를 열면 조사는 끝이에요
  if (!s.open) return { state: 'closed' };
  if (s.start && now < s.start) return { state: 'before', at: s.start };
  if (s.end && now >= s.end) return { state: 'ended', at: s.end };
  return { state: 'open', end: s.end || null };
}
const WD = ['일', '월', '화', '수', '목', '금', '토'];
export function fmtDate(ms, withDay = true) {
  const d = new Date(ms), h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
  return `${d.getMonth() + 1}월 ${d.getDate()}일${withDay ? ` (${WD[d.getDay()]})` : ''} ${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${m}`;
}
export function fmtLeft(ms) {
  if (ms <= 0) return '곧';
  const min = Math.ceil(ms / 60000), d = Math.floor(min / 1440), h = Math.floor(min % 1440 / 60), mm = min % 60;
  return d ? `${d}일 ${h}시간` : h ? `${h}시간 ${mm}분` : `${mm}분`;
}

/* ---------------- 공개용 결과 계산 ----------------
   전교생 N명 중 n명이 응답했을 때의 오차범위(95% 신뢰수준, 유한 모집단 보정, %p) */
export function moePct(n, N) {
  if (!n) return null;
  if (n >= N) return 0;
  return 1.96 * Math.sqrt(0.25 / n) * Math.sqrt((N - n) / (N - 1)) * 100;
}
// 한 부문의 득표(c1, c2)로 득표율·1위·우세/접전/동률을 계산해요 (관리자 화면의 예측과 같은 기준)
export function summarizeRace(c1, c2, N) {
  const n = c1 + c2;
  if (!n) return { n, state: 'none' };
  const p = { 1: c1 / n * 100, 2: c2 / n * 100 }, gap = Math.abs(p[1] - p[2]), moe = moePct(n, N);
  if (c1 === c2) return { n, p, gap, moe, state: 'tie' };
  return { n, p, gap, moe, lead: c1 > c2 ? '1' : '2', state: gap > 2 * moe ? 'clear' : 'close' };
}

/* ---------------- 결과 열기 ----------------
   결과는 학생 사이트에 공개하지 않아요. 관리자 화면에서도 "결과 열기"를 누르기 전까지 가려요.
   열림 표시(admin/reveal)는 관리자만 읽을 수 있는 곳에 저장해요. */

/* ---------------- 저장소 (Firebase / 데모) ----------------
   학생은 화면에 보이지 않는 "익명 로그인"으로 브라우저마다 고유 번호(uid)를 받고,
   votes/{uid} 에 한 번만 쓸 수 있어요. uid 는 이름·학번과 연결되지 않아요. */
// 저장소에 candidates.json 이 있으면 그 후보 정보(이름·공약·포스터)를 모두에게 고정으로 보여 줘요.
// 관리자가 데이터베이스에 따로 저장한 값이 있으면 그 값이 먼저예요.
const POSTER_SRC = /^(data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+|posters\/[\w.-]+\.(png|jpe?g|webp|gif))$/;
async function loadFixed() {
  try {
    const res = await fetch('candidates.json?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return { candidates: {}, posters: {} };
    const j = await res.json();
    const candidates = {}, posters = {};
    RACES.forEach(r => NUMS.forEach(n => {
      const c = j?.candidates?.[r.id]?.[n];
      if (c && typeof c.name === 'string') {
        candidates[r.id] = candidates[r.id] || {};
        candidates[r.id][n] = { name: c.name.slice(0, 30), pledge: typeof c.pledge === 'string' ? c.pledge.slice(0, 80) : '' };
      }
      const p = j?.posters?.[posterId(r.id, n)];
      if (typeof p === 'string' && POSTER_SRC.test(p)) posters[posterId(r.id, n)] = p;
    }));
    return { candidates, posters };
  } catch { return { candidates: {}, posters: {} }; }
}
function mergeCands(fixed, own) {
  const out = {};
  RACES.forEach(r => NUMS.forEach(n => {
    const v = own?.[r.id]?.[n] || fixed?.[r.id]?.[n];
    if (v) { out[r.id] = out[r.id] || {}; out[r.id][n] = v; }
  }));
  return out;
}
export async function createApi() {
  const [api, fixed] = await Promise.all([DEMO ? makeDemo() : makeFirebase(), loadFixed()]);
  const base = { ...api };
  return Object.assign(api, {
    fixed,
    async getCandidates() { return mergeCands(fixed.candidates, await base.getCandidates()); },
    async getPosters() { return { ...fixed.posters, ...(await base.getPosters()) }; },
    watch(cb, onErr) {
      return base.watch(st => cb({ ...st, ownPosters: st.posters || {},
        candidates: mergeCands(fixed.candidates, st.candidates), posters: { ...fixed.posters, ...(st.posters || {}) } }), onErr);
    },
  });
}

async function makeFirebase() {
  const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const [{ initializeApp }, D, A] = await Promise.all([
    import(V + 'firebase-app.js'), import(V + 'firebase-database.js'), import(V + 'firebase-auth.js'),
  ]);
  const fb = initializeApp(C.firebaseConfig);
  const db = D.getDatabase(fb);
  const auth = A.getAuth(fb);
  if (C.EMULATOR) { // 테스트용: 내 컴퓨터의 Firebase 에뮬레이터에 연결 (실제 사이트에서는 쓰지 않아요)
    D.connectDatabaseEmulator(db, '127.0.0.1', C.EMULATOR.db);
    A.connectAuthEmulator(auth, `http://127.0.0.1:${C.EMULATOR.auth}`, { disableWarnings: true });
  }
  const r = p => D.ref(db, p);
  const val = async p => (await D.get(r(p))).val();
  // 기기 시계가 틀려도 서버 시각으로 기간을 판단해요.
  let offset = 0;
  D.onValue(r('.info/serverTimeOffset'), s => { offset = s.val() || 0; });
  const firstUser = new Promise(res => { const off = A.onAuthStateChanged(auth, u => { off(); res(u); }); });
  const voterId = async () => {
    const u = auth.currentUser || await firstUser;
    return u ? u.uid : (await A.signInAnonymously(auth)).user.uid;
  };
  return {
    now: () => Date.now() + offset,
    async getSettings() { return (await val('settings')) || {}; },
    async hasVoted() { return (await D.get(r('votes/' + await voterId()))).exists(); },
    // 학번 인증을 쓰면 '학번 사용 표시(used)'와 '응답(votes)'을 한 번에 함께 저장해요.
    // 두 기록에는 서로의 정보가 없어서, 누가 누구를 골랐는지 이어 붙일 수 없어요.
    async submit(b, sid) {
      const uid = await voterId(), vote = { ...b, ts: D.serverTimestamp() };
      if (sid) return D.update(D.ref(db), { ['used/' + sid]: true, ['votes/' + uid]: vote });
      return D.set(r('votes/' + uid), vote);
    },
    async checkStudent(sid) { return (await D.get(r('roster/' + sid))).val() === true; },
    async getCandidates() { return (await val('candidates')) || {}; },
    async getPosters() { return (await val('posters')) || {}; },
    // 학생 사이트에 공개한 결과 (전체 결과만). 규칙이 아직 없거나 공개 전이면 null
    async getPublic() { try { return await val('public/results'); } catch { return null; } },
    onAuth(cb) { A.onAuthStateChanged(auth, u => cb(u && !u.isAnonymous ? u.email : null)); },
    login: (email, pw) => A.signInWithEmailAndPassword(auth, email, pw),
    logout: () => A.signOut(auth),
    watch(cb, onErr) {
      const paths = { votes: 'votes', settings: 'settings', candidates: 'candidates', posters: 'posters', reveal: 'admin/reveal', roster: 'roster', used: 'used', actual: 'admin/actual', pub: 'public/results' };
      const keys = Object.keys(paths), st = {}, OPTIONAL = ['roster', 'used', 'actual', 'pub'], NULLABLE = ['reveal', 'actual', 'pub'];
      let ready = 0;
      const offs = keys.map(k => {
        let first = true;
        return D.onValue(r(paths[k]), s => {
          st[k] = NULLABLE.includes(k) ? s.val() : (s.val() || {}); // 없으면 null 로 두는 값들
          if (first) { first = false; ready++; }
          if (ready === keys.length) cb({ ...st });
        }, e => {
          // 학번 명단(roster)·참여 기록(used)은 새 규칙이 있어야 읽을 수 있어요.
          // 규칙을 아직 안 바꿨으면 빈 값으로 두고 나머지 화면은 그대로 써요.
          if (OPTIONAL.includes(k)) { st[k] = NULLABLE.includes(k) ? null : {}; if (first) { first = false; ready++; } if (ready === keys.length) cb({ ...st }); return; }
          onErr(e);
        });
      });
      return () => offs.forEach(f => f());
    },
    setOpen: v => D.set(r('settings/open'), v),
    setSchedule: (start, end) => D.update(r('settings'), { start: start || null, end: end || null }),
    setReveal: on => D.set(r('admin/reveal'), on ? { at: D.serverTimestamp() } : null),
    setActual: obj => D.set(r('admin/actual'), obj || null), // 실제 투표 결과 (관리자만)
    setPublic: obj => D.set(r('public/results'), obj ? { ...obj, at: D.serverTimestamp() } : null), // 학생 사이트 공개
    setDone: on => D.set(r('settings/done'), on ? true : null),
    clearVotes: () => D.update(D.ref(db), { votes: null, used: null }),
    saveRoster: list => D.set(r('roster'), list.length ? Object.fromEntries(list.map(s => [s, true])) : null),
    setRequireId: on => D.set(r('settings/requireId'), on ? true : null),
    saveCandidate: (race, n, data) => D.set(r(`candidates/${race}/${n}`), data),
    setPoster: (id, dataUrl) => D.set(r('posters/' + id), dataUrl),
  };
}

function makeDemo() {
  const KEY = 'cheoram-poll-demo';
  let mem = { votes: {}, settings: { open: true }, candidates: {}, posters: {}, reveal: null, roster: {}, used: {}, actual: null, public: null };
  const listeners = new Set();
  const load = () => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) {
        mem = { ...mem, ...JSON.parse(s) };
        if ('open' in mem) { mem.settings = { ...mem.settings, open: mem.open }; delete mem.open; } // 예전 데모 데이터
        if ('pub' in mem) { if (mem.pub && !mem.reveal) mem.reveal = { at: mem.pub.at }; delete mem.pub; }
      }
    } catch {}
    return mem;
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(mem)); }
    catch { throw Object.assign(new Error('브라우저 저장 공간이 부족해요'), { code: 'QUOTA' }); }
    listeners.forEach(f => f());
  };
  window.addEventListener('storage', e => { if (e.key === KEY) listeners.forEach(f => f()); });
  let id = null;
  try { id = localStorage.getItem(KEY + '-id'); } catch {}
  if (!id) { id = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); try { localStorage.setItem(KEY + '-id', id); } catch {} }
  let user = null, authCb = null;
  try { user = sessionStorage.getItem(KEY + '-user'); } catch {}
  return {
    now: () => Date.now(),
    async getSettings() { return { ...load().settings }; },
    async hasVoted() { return !!load().votes[id]; },
    async submit(b, sid) {
      const d = load();
      d.used = d.used || {}; d.roster = d.roster || {};
      if (pollStatus(d.settings).state !== 'open' || d.votes[id] || (sid && (!d.roster[sid] || d.used[sid])))
        throw Object.assign(new Error('PERMISSION_DENIED'), { code: 'PERMISSION_DENIED' });
      if (sid) d.used[sid] = true;
      d.votes[id] = { ...b, ts: Date.now() }; save();
    },
    async checkStudent(sid) { return !!(load().roster || {})[sid]; },
    async getCandidates() { return load().candidates; },
    async getPosters() { return load().posters; },
    async getPublic() { return load().public || null; },
    onAuth(cb) { authCb = cb; cb(user); },
    async login(email) {
      user = email || 'demo';
      try { sessionStorage.setItem(KEY + '-user', user); } catch {}
      authCb?.(user);
    },
    async logout() { user = null; try { sessionStorage.removeItem(KEY + '-user'); } catch {} authCb?.(null); },
    watch(cb) {
      const f = () => { const d = load(); cb({ votes: { ...d.votes }, settings: { ...d.settings }, candidates: { ...d.candidates }, posters: { ...d.posters }, reveal: d.reveal, roster: { ...(d.roster || {}) }, used: { ...(d.used || {}) }, actual: d.actual || null, pub: d.public || null }); };
      listeners.add(f); f();
      return () => listeners.delete(f);
    },
    async setOpen(v) { load().settings.open = v; save(); },
    async setSchedule(start, end) {
      const s = load().settings;
      if (start) s.start = start; else delete s.start;
      if (end) s.end = end; else delete s.end;
      save();
    },
    async setReveal(on) { load().reveal = on ? { at: Date.now() } : null; save(); },
    async setActual(obj) { load().actual = obj || null; save(); },
    async setPublic(obj) { load().public = obj ? { ...obj, at: Date.now() } : null; save(); },
    async setDone(on) { const s = load().settings; if (on) s.done = true; else delete s.done; save(); },
    async clearVotes() { const d = load(); d.votes = {}; d.used = {}; save(); },
    async saveRoster(list) { load().roster = Object.fromEntries(list.map(s => [s, true])); save(); },
    async setRequireId(on) { const s = load().settings; if (on) s.requireId = true; else delete s.requireId; save(); },
    async saveCandidate(race, n, data) { const d = load(); (d.candidates[race] = d.candidates[race] || {})[n] = data; save(); },
    async setPoster(pid, url) {
      const d = load(), prev = d.posters[pid];
      if (url) d.posters[pid] = url; else delete d.posters[pid];
      try { save(); } catch (e) { if (prev) d.posters[pid] = prev; else delete d.posters[pid]; throw e; }
    },
  };
}

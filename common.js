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
export function setupChrome(subtitle) {
  document.title = subtitle ? `${subtitle} · ${C.SITE_NAME}` : `${C.TITLE} · ${C.SITE_NAME}`;
  const bar = document.createElement('header');
  bar.className = 'brandbar';
  bar.innerHTML = `<div class="in">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="11" width="18" height="10" rx="2" fill="currentColor" opacity=".25"/>
      <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" stroke-width="1.8"/>
      <path d="M8 11V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V11" stroke="currentColor" stroke-width="1.8"/>
      <path d="m9.6 7.2 1.7 1.7 3.2-3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M7 15h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
    <span>${esc(C.SITE_NAME)}</span>${subtitle ? `<em>${esc(subtitle)}</em>` : ''}</div>`;
  document.body.prepend(bar);
  if (DEMO) {
    const d = document.createElement('div');
    d.className = 'demo';
    d.textContent = '데모 모드예요. Firebase를 설정하기 전이라 내용이 이 브라우저에만 저장돼요.';
    bar.after(d);
  }
  initLightbox();
}
export const loadingHtml = '<p class="sub" style="text-align:center;padding:48px 0">불러오는 중…</p>';

/* ---------------- 저장소 (Firebase / 데모) ----------------
   학생은 화면에 보이지 않는 "익명 로그인"으로 브라우저마다 고유 번호(uid)를 받고,
   votes/{uid} 에 한 번만 쓸 수 있어요. uid 는 이름·학번과 연결되지 않아요. */
export async function createApi() { return DEMO ? makeDemo() : makeFirebase(); }

async function makeFirebase() {
  const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const [{ initializeApp }, D, A] = await Promise.all([
    import(V + 'firebase-app.js'), import(V + 'firebase-database.js'), import(V + 'firebase-auth.js'),
  ]);
  const fb = initializeApp(C.firebaseConfig);
  const db = D.getDatabase(fb);
  const auth = A.getAuth(fb);
  const r = p => D.ref(db, p);
  const val = async p => (await D.get(r(p))).val();
  const firstUser = new Promise(res => { const off = A.onAuthStateChanged(auth, u => { off(); res(u); }); });
  const voterId = async () => {
    const u = auth.currentUser || await firstUser;
    return u ? u.uid : (await A.signInAnonymously(auth)).user.uid;
  };
  return {
    async isOpen() { return (await val('settings/open')) === true; },
    async hasVoted() { return (await D.get(r('votes/' + await voterId()))).exists(); },
    async submit(b) { return D.set(r('votes/' + await voterId()), { ...b, ts: D.serverTimestamp() }); },
    async getCandidates() { return (await val('candidates')) || {}; },
    async getPosters() { return (await val('posters')) || {}; },
    onAuth(cb) { A.onAuthStateChanged(auth, u => cb(u && !u.isAnonymous ? u.email : null)); },
    login: (email, pw) => A.signInWithEmailAndPassword(auth, email, pw),
    logout: () => A.signOut(auth),
    watch(cb, onErr) {
      const paths = { votes: 'votes', open: 'settings/open', candidates: 'candidates', posters: 'posters' };
      const st = {};
      let ready = 0;
      const offs = Object.entries(paths).map(([k, p]) => {
        let first = true;
        return D.onValue(r(p), s => {
          st[k] = k === 'open' ? s.val() === true : (s.val() || {});
          if (first) { first = false; ready++; }
          if (ready === 4) cb({ ...st });
        }, onErr);
      });
      return () => offs.forEach(f => f());
    },
    setOpen: v => D.set(r('settings/open'), v),
    clearVotes: () => D.set(r('votes'), null),
    saveCandidate: (race, n, data) => D.set(r(`candidates/${race}/${n}`), data),
    setPoster: (id, dataUrl) => D.set(r('posters/' + id), dataUrl),
  };
}

function makeDemo() {
  const KEY = 'cheoram-poll-demo';
  let mem = { votes: {}, open: true, candidates: {}, posters: {} };
  const listeners = new Set();
  const load = () => { try { const s = localStorage.getItem(KEY); if (s) mem = { ...mem, ...JSON.parse(s) }; } catch {} return mem; };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(mem)); }
    catch { throw Object.assign(new Error('브라우저 저장 공간이 부족해요'), { code: 'QUOTA' }); }
    listeners.forEach(f => f());
  };
  window.addEventListener('storage', e => { if (e.key === KEY) listeners.forEach(f => f()); });
  let id = null;
  try { id = localStorage.getItem(KEY + '-id'); } catch {}
  if (!id) { id = crypto.randomUUID(); try { localStorage.setItem(KEY + '-id', id); } catch {} }
  let user = null, authCb = null;
  try { user = sessionStorage.getItem(KEY + '-user'); } catch {}
  return {
    async isOpen() { return load().open; },
    async hasVoted() { return !!load().votes[id]; },
    async submit(b) {
      const d = load();
      if (!d.open || d.votes[id]) throw Object.assign(new Error('PERMISSION_DENIED'), { code: 'PERMISSION_DENIED' });
      d.votes[id] = { ...b, ts: Date.now() }; save();
    },
    async getCandidates() { return load().candidates; },
    async getPosters() { return load().posters; },
    onAuth(cb) { authCb = cb; cb(user); },
    async login(email) {
      user = email || 'demo';
      try { sessionStorage.setItem(KEY + '-user', user); } catch {}
      authCb?.(user);
    },
    async logout() { user = null; try { sessionStorage.removeItem(KEY + '-user'); } catch {} authCb?.(null); },
    watch(cb) {
      const f = () => { const d = load(); cb({ votes: { ...d.votes }, open: d.open, candidates: { ...d.candidates }, posters: { ...d.posters } }); };
      listeners.add(f); f();
      return () => listeners.delete(f);
    },
    async setOpen(v) { load().open = v; save(); },
    async clearVotes() { load().votes = {}; save(); },
    async saveCandidate(race, n, data) { const d = load(); (d.candidates[race] ||= {})[n] = data; save(); },
    async setPoster(pid, url) {
      const d = load(), prev = d.posters[pid];
      if (url) d.posters[pid] = url; else delete d.posters[pid];
      try { save(); } catch (e) { if (prev) d.posters[pid] = prev; else delete d.posters[pid]; throw e; }
    },
  };
}

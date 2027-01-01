(() => {
const {nhanVat, chuong, dong} = TRUYEN, $ = s => document.querySelector(s);
const titleBg = $('#titlebg');
const el = {bg:$('#bg'), chars:$('#chars'), mono:$('#mono'), box:$('#box'), name:$('#name'), text:$('#text'), next:$('#next'), so:$('#so'), choices:$('#choices'), bar:$('#bar'), title:$('#title'), panel:$('#panel'), list:$('#list')};
const SLOT = {L:.3, C:.5, R:.7}, KEY = 'erazero-';
const store = {get(k){try{return JSON.parse(localStorage.getItem(KEY+k))}catch{return null}}, set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch{}}};
const at = id => dong.findIndex(d => d.id === id);
let i = 0, typing = 0, full = '', auto = false, skip = false, timer = 0, log = [], playing = false, curBg = '', back = null;

function setBg(id){
  if (id === curBg) return; curBg = id; $('#stage').classList.toggle('cg', id.startsWith('cg'));
  const n = NEN[id] || {};
  el.bg.style.background = n.anh ? `url("${n.anh}") center/cover, ${n.mau || '#000'}` : (n.mau || '#000');
}
// Tải trước ảnh của cảnh kế tiếp để lúc đổi cảnh không bị chớp
function preload(n){ for (let k = n + 1; k < n + 20 && k < dong.length; k++){ const a = dong[k].b !== dong[n].b && NEN[dong[k].b]?.anh; if (a){ new Image().src = a; return; } } }
// s: [mã, chỗ đứng, số biểu cảm]; có số biểu cảm thì dùng file <mã>-<số>.webp
const anhNV = (c, m) => 'images/nhan-vat/' + (m ? `${c}-${m}.webp` : nhanVat[c].anh);
const daTai = new Map();
function preChars(n){ for (let k = n + 1; k < n + 9 && k < dong.length; k++) for (const [c, , m] of dong[k].s || []){ const u = anhNV(c, m); if (!daTai.has(u)){ const im = new Image(); im.src = u; im.decode?.().catch(() => {}); daTai.set(u, im); } } }
function setChars(d){
  const want = d.s || [], keep = new Set();
  for (const [c, slot, m] of want){
    const k = c + slot, v = nhanVat[c], u = anhNV(c, m); keep.add(k);
    let im = el.chars.querySelector(`[data-k="${k}"]`);
    if (!im){
      im = new Image(); im.dataset.k = k; im.alt = ''; im.src = u;
      im.style.cssText = `left:${(SLOT[slot]+v.dx)*100}%;top:${v.y*100}%;height:${v.h*168.3/1080}%`;
      el.chars.append(im);
    } else if (im.getAttribute('src') !== u) im.src = u;
    im.classList.toggle('dim', c !== d.noi);
  }
  for (const im of [...el.chars.children]) if (!keep.has(im.dataset.k)) im.remove();
}
function stop(){ clearInterval(typing); clearTimeout(timer); typing = 0; }
function done(){
  clearInterval(typing); typing = 0; el.text.textContent = full; el.next.hidden = false;
  const d = dong[i];
  if (d.chon){ setSkip(false); if (d.chonSo) el.so.textContent = `${d.so} · ${d.chonSo}`; showChoices(d.chon); return; }
  if (skip) timer = setTimeout(next, 60);
  else if (auto) timer = setTimeout(next, 1100 + full.length * 70);
}
function show(n, addLog = true){
  stop(); i = n; const d = dong[n]; el.choices.replaceChildren();
  setBg(d.b); setChars(d); preload(n); preChars(n); track(n);
  el.mono.style.display = d.giua ? 'flex' : 'none'; el.box.hidden = !!d.giua;
  const s = document.createElement('span'); s.textContent = d.n || ''; el.name.replaceChildren(s);
  el.so.textContent = d.so;
  full = d.t; el.text.classList.remove('dai'); el.text.textContent = full; el.text.classList.toggle('dai', el.text.scrollHeight > el.box.clientHeight);
  store.set('auto', {id:d.id});
  if (addLog) log.push(n);
  if (d.giua) el.mono.textContent = d.t;
  if (skip || d.giua) return done();
  let k = 0; const ch = [...full]; el.text.textContent = ''; el.next.hidden = true;
  typing = setInterval(() => { el.text.textContent = ch.slice(0, ++k).join(''); if (k >= ch.length) done(); }, 28);
}
function showChoices(list){
  el.choices.replaceChildren(...list.map(c => { const b = document.createElement('button'); b.textContent = c.t; b.onclick = e => { e.stopPropagation(); show(at(c.toi)); }; return b; }));
}
function next(){
  if (!playing || el.panel.style.display === 'flex') return;
  if (typing) return done();
  if (dong[i].chon) return;
  if (i + 1 >= dong.length){ setSkip(false); setAuto(false); return menu(); }
  show(i + 1);
}
function setAuto(v){ auto = v; $('[data-a=auto]').classList.toggle('on', v); }
function setSkip(v){ skip = v; $('[data-a=skip]').classList.toggle('on', v); }
function play(n){ closePanel(); playing = true; log = []; el.title.style.display = 'none'; titleBg.pause(); el.bar.hidden = false; show(n); }
function menu(){ stop(); track(-1); setAuto(false); setSkip(false); playing = false; el.title.style.display = 'flex'; if (!matchMedia('(prefers-reduced-motion:reduce)').matches) titleBg.play().catch(() => {}); el.bar.hidden = true; $('[data-a=continue]').disabled = !store.get('auto'); $('[data-a=continue]').hidden = !store.get('auto'); }
function openPanel(t, grid){ back = null; el.panel.classList.remove('full'); stop(); setAuto(false); setSkip(false); if (playing && full) done(); el.panel.style.display = 'flex'; el.panel.querySelector('h2').textContent = t; el.list.className = grid ? 'grid' : ''; el.list.replaceChildren(); el.list.scrollTop = 0; }
function closePanel(){ back = null; el.panel.style.display = 'none'; }
function item(t, sub, fn){ const b = document.createElement('button'), s = document.createElement('small'); b.append(t); s.textContent = sub; b.append(s); b.onclick = fn; el.list.append(b); }
const chapOf = n => { let k = 0; chuong.forEach((c, j) => { if (at(c.tu) <= n) k = j; }); return k; };
function slots(save){
  openPanel(save ? 'Lưu' : 'Tải bản lưu', true);
  for (let k = 1; k <= 12; k++){
    const v = store.get('luu' + k), n = v ? at(v.id) : -1;
    item(`${k}. ${n < 0 ? 'Trống' : chuong[chapOf(n)].ten}`, n < 0 ? '' : `${v.luc} · ${dong[n].t.slice(0, 22)}`, () => {
      if (save){ store.set('luu' + k, {id: dong[i].id, luc: new Date().toLocaleString('vi-VN')}); slots(true); }
      else if (n >= 0) play(n);
    });
  }
}
const tag = (t, s, c) => { const e = document.createElement(t); e.textContent = s || ''; if (c) e.className = c; return e; };
function about(){
  openPanel('Giới thiệu'); el.list.className = 'about';
  for (const [h, t] of GIOI_THIEU){ if (h) el.list.append(tag('h3', h)); el.list.append(tag('p', t)); }
}
function cast(){
  openPanel('Nhân vật'); el.panel.classList.add('full'); el.list.className = 'map';
  for (const p of PHE){ const b = tag('button', p.ten, 'pin'); b.style.cssText = `left:${p.x}%;top:${p.y}%`; b.onclick = () => faction(p); el.list.append(b); }
}
function faction(p){
  openPanel(''); el.panel.classList.add('full'); el.list.className = 'fac'; back = cast;
  const side = tag('div', '', 'side'), info = tag('div', '', 'info'), im = new Image(), forms = tag('div', '', 'hinh'); im.className = 'pic';
  side.append(tag('h3', p.ten), tag('small', p.goc));
  if (p.pv){ const v = tag('a', '▶ Xem PV', 'pv'); v.href = p.pv; v.target = '_blank'; v.rel = 'noopener'; side.append(v); }
  const pick = (h, b) => {
    side.querySelector('.on')?.classList.remove('on'); b.classList.add('on');
    const viet = h => { info.replaceChildren(tag('h3', h.ten), tag('small', h.goc), ...(h.so ? [tag('p', h.so, 'so')] : []), ...h.mota.map(t => tag('p', t))); info.scrollTop = 0; };
    const set = (f, t, x) => { im.src = 'images/nhan-vat/' + f; im.alt = t; forms.querySelector('.on')?.classList.remove('on'); x?.classList.add('on'); };
    forms.replaceChildren(...(h.hinh || []).map(([f, t, rieng]) => { const x = tag('button', t); x.onclick = () => { set(f, `${h.ten}: ${t}`, x); if (rieng) viet({...h, ...rieng}); }; return x; }));
    im.classList.toggle('co-nut', !!h.hinh); set(h.hinh ? h.hinh[0][0] : h.anh || nhanVat[h.ma].anh, h.ten, forms.firstChild);
    viet({...h, ...h.hinh?.[0][2]});
  };
  const bs = p.nguoi.map(h => { const b = tag('button', h.ten); b.onclick = () => pick(h, b); return b; });
  side.append(...bs); el.list.append(im, forms, side, info); pick(p.nguoi[0], bs[0]);
}
// Manhua: trình đọc cuộn dọc phủ cả cửa sổ, nằm ngoài #stage nên điện thoại dọc vẫn to; nhớ chỗ đọc dở theo từng chương
const R = {box:$('#doc'), ten:$('#doc-ten'), pt:$('#doc-pt'), trang:$('#trang'), foot:$('#doc footer')};
let reading = null, readTick = 0;
const readMax = () => R.box.scrollHeight - R.box.clientHeight;
function manhua(){
  openPanel(`Manhua: ${MANHUA.ten}`); el.list.className = 'truyen';
  for (const m of MANHUA.muc){
    const v = m.trang.length > 1 ? store.get('manhua-' + m.ma) || 0 : 0;
    const b = tag('button'), im = new Image(); im.src = `images/manhua/${m.bia}.webp`; im.alt = '';
    b.append(im, tag('span', m.ten), tag('small', v > .98 ? 'Đã đọc xong' : v > .01 ? `Đọc tiếp từ ${Math.round(v * 100)}%` : m.trang.length > 1 ? MANHUA.phu : ''));
    b.onclick = () => read(m); el.list.append(b);
  }
}
function read(m){
  clearTimeout(readTick); readTick = 0; reading = m; titleBg.pause(); R.box.hidden = false; R.ten.textContent = m.ten;
  R.trang.replaceChildren(...m.trang.map(([f, w, h], k) => { const im = new Image(w, h); im.loading = k < 2 ? 'eager' : 'lazy'; im.alt = m.trang.length > 1 ? `${m.ten}, trang ${k + 1}` : m.ten; im.src = `images/manhua/${f}.webp`; return im; }));
  const k = MANHUA.muc.indexOf(m), nut = (x, t) => { const b = tag('button', t); b.onclick = () => read(x); return b; };
  R.foot.replaceChildren();
  if (MANHUA.muc[k - 1]) R.foot.append(nut(MANHUA.muc[k - 1], '← ' + MANHUA.muc[k - 1].ten));
  if (MANHUA.muc[k + 1]) R.foot.append(nut(MANHUA.muc[k + 1], MANHUA.muc[k + 1].ten + ' →'));
  const v = m.trang.length > 1 ? store.get('manhua-' + m.ma) || 0 : 0;
  R.box.scrollTop = v > .98 ? 0 : v * readMax(); readPos(); R.box.focus({preventScroll:true});
}
function readPos(){ readTick = 0; if (!reading) return; const x = readMax(), v = x > 0 ? Math.min(1, R.box.scrollTop / x) : 1; R.pt.textContent = Math.round(v * 100) + '%'; if (reading.trang.length > 1) store.set('manhua-' + reading.ma, v); }
function docBack(){ clearTimeout(readTick); readPos(); reading = null; R.box.hidden = true; R.trang.replaceChildren(); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) titleBg.play().catch(() => {}); manhua(); }
R.box.addEventListener('scroll', () => { readTick ||= setTimeout(readPos, 150); }, {passive:true});
// Xoay máy hay đổi cỡ cửa sổ thì giữ nguyên chỗ đang đọc
addEventListener('resize', () => { if (reading && reading.trang.length > 1){ clearTimeout(readTick); readTick = 0; R.box.scrollTop = (store.get('manhua-' + reading.ma) || 0) * readMax(); } });
function goBack(){ if (reading) docBack(); else if (back) back(); else closePanel(); }
// Nhạc nền: trình duyệt chỉ cho phát sau lần bấm đầu tiên. Lựa chọn bật/tắt được nhớ lại.
const VOL = .5, mainBgm = $('#bgm'); let bgm = mainBgm; mainBgm.volume = VOL;
const scenes = NHAC.map(m => ({m, a: at(m.tu), b: at(m.den), el: null}));
const bgmWanted = () => store.get('nhac') !== false;
function bgmIcon(){ document.querySelectorAll('.bgm').forEach(b => { b.classList.toggle('on', !bgm.paused); b.setAttribute('aria-pressed', !bgm.paused); }); }
function bgmStart(){ if (bgmWanted() && bgm.paused && !document.hidden) bgm.play().catch(() => {}); }
function watch(x){ x.addEventListener('play', bgmIcon); x.addEventListener('pause', bgmIcon); }
watch(mainBgm);
function sceneAudio(c){ if (!c.el){ c.el = new Audio(c.m.file); c.el.loop = true; c.el.preload = 'auto'; watch(c.el); } return c.el; }
function fade(x, to, ms, end){ clearInterval(x.fade); const from = x.volume, t0 = Date.now(); x.fade = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); x.volume = from + (to - from) * k; if (k === 1){ clearInterval(x.fade); end?.(); } }, 40); }
// Đổi nhạc theo câu đang đọc; n = -1 là ở menu
function track(n){
  const c = scenes.find(c => n >= c.a && n <= c.b), soon = scenes.find(c => n >= 0 && n < c.a && c.a - n < 15);
  if (soon) sceneAudio(soon);
  const next = c ? sceneAudio(c) : mainBgm; if (next === bgm) return;
  const old = bgm, on = !old.paused; bgm = next;
  fade(old, 0, 900, () => old.pause());
  if (c) next.currentTime = c.m.batDau || 0;
  next.volume = 0; fade(next, VOL, 1200);
  if (on) bgmStart(); bgmIcon();
}
document.addEventListener('visibilitychange', () => document.hidden ? bgm.pause() : bgmStart());
const act = {
  bgm: () => { const on = bgm.paused; store.set('nhac', on); if (on) bgmStart(); else bgm.pause(); },
  about, cast, manhua, docBack,
  start: () => play(0),
  continue: () => { const n = at((store.get('auto') || {}).id); play(Math.max(0, n)); },
  chapters: () => { openPanel('Danh sách chương', true); chuong.forEach((c, k) => item(`${k + 1}. ${c.ten}`, '', () => play(at(c.tu)))); },
  log: () => { openPanel('Nhật ký'); for (const n of log.slice(-300)){ const p = document.createElement('p'), b = document.createElement('b'); b.textContent = dong[n].n || ''; if (dong[n].n) p.append(b); p.prepend(`${dong[n].so}. `); p.append(dong[n].t); el.list.append(p); } el.list.scrollTop = el.list.scrollHeight; },
  auto: () => { setSkip(false); setAuto(!auto); if (auto && !typing) done(); else if (!auto) clearTimeout(timer); },
  skip: () => { setAuto(false); setSkip(!skip); if (skip) done(); else clearTimeout(timer); },
  save: () => slots(true), load: () => slots(false), menu, close: goBack,
  full: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {})
};
document.addEventListener('click', e => {
  if (!e.target.closest('.bgm')) bgmStart();
  const b = e.target.closest('button');
  if (b) { if (b.dataset.a) { act[b.dataset.a](); b.blur(); } return; }
  if (e.target.closest('#title,#panel,#doc')) return;
  setSkip(false); next();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' && e.target.tagName !== 'BUTTON') bgmStart();
  if (e.key === 'Escape') return goBack();
  if (reading || e.target.tagName === 'BUTTON') return;
  if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); if (!e.repeat) { setSkip(false); next(); } }
});
menu(); bgmStart();
})();

(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── 내용: 문구를 바꾸려면 여기만 고치면 됩니다 ───────── */
const PRODUCTS = {
  essence: { name: '첫물 에센스', vol: '150ml', img: 'images/product-essence.jpg', alt: '연녹색 유리병에 담긴 첫물 에센스',
    one: '물처럼 가볍게 흐르는 첫 단계', lead: '봄에 처음 딴 찻잎에서 이름을 가져왔습니다. 세안 뒤 가장 먼저 닿는, 맑고 가벼운 에센스입니다.',
    tex: '물에 가까운 묽은 질감', use: '손바닥에 두세 번 덜어 얼굴을 감싸듯 눌러 주세요.', ing: '녹차', time: '아침, 저녁' },
  serum: { name: '고요 세럼', vol: '30ml', img: 'images/product-serum.jpg', alt: '스포이드가 달린 고요 세럼',
    one: '얇게 펴지는 촉촉한 한 겹', lead: '에센스와 크림 사이를 잇는 얇은 막 같은 세럼입니다. 끈적임을 덜고 촉촉함만 남겼습니다.',
    tex: '살짝 점성이 있는 투명한 질감', use: '스포이드로 두세 방울 덜어 볼에서 바깥쪽으로 펴 주세요.', ing: '어성초', time: '아침, 저녁' },
  cream: { name: '온기 크림', vol: '50ml', img: 'images/product-cream.jpg', alt: '낮은 유리 단지에 담긴 온기 크림',
    one: '체온에 녹아드는 도톰한 마무리', lead: '두 손으로 감싼 찻잔의 온기를 떠올리며 만든 크림입니다. 손끝에서 천천히 녹여 하루를 덮어 줍니다.',
    tex: '도톰하고 부드러운 크림', use: '콩알만큼 덜어 손끝에서 녹인 뒤 얼굴 전체에 감싸 바릅니다.', ing: '인삼', time: '아침, 저녁' },
  balm: { name: '쑥결 클렌징 밤', vol: '100ml', img: 'images/product-balm.jpg', alt: '뚜껑을 연 쑥결 클렌징 밤',
    one: '사르르 녹아 하루를 지우는 밤', lead: '단단한 밤이 손의 온도에 녹아 오일처럼 풀립니다. 은은한 쑥 향과 함께 하루의 화장을 지워 보세요.',
    tex: '고체에서 오일로 녹는 밤', use: '마른 얼굴에 문질러 녹인 뒤, 물을 묻혀 부드럽게 헹궈 냅니다.', ing: '쑥', time: '저녁' }
};
const ORDER = ['balm', 'essence', 'serum', 'cream'];

const INGREDIENTS = [
  { name: '녹차', img: 'images/ingredient-greentea.jpg', alt: '초록빛 어린 찻잎', bg: '#22422F', fg: '#F5F1E6', p: 'essence',
    t: '이른 봄, 가장 여린 잎', d: '곡우 무렵 돋는 어린잎은 맛도 향도 맑습니다. 다율은 뜨거운 물에 급히 우리지 않고, 시간을 들여 천천히 우려낸 찻잎의 산뜻함을 떠올렸습니다.' },
  { name: '인삼', img: 'images/ingredient-ginseng.jpg', alt: '흙을 털어낸 인삼 뿌리', bg: '#E4D8BC', fg: '#17352A', p: 'cream',
    t: '땅속에서 보낸 여러 해', d: '한 뿌리가 자라려면 몇 번의 겨울을 지나야 합니다. 쌉싸름하고 깊은 흙 향, 그 묵직함을 크림의 도톰한 질감에 담았습니다.' },
  { name: '쑥', img: 'images/ingredient-mugwort.jpg', alt: '잎이 갈라진 싱그러운 쑥', bg: '#3F574C', fg: '#F5F1E6', p: 'balm',
    t: '들판에서 가장 익숙한 향', d: '봄이면 떡으로, 국으로, 한 줌 말려 둔 다발로 곁에 있던 풀입니다. 저녁 세안 시간에 어울리는 푸근한 향을 골랐습니다.' },
  { name: '어성초', img: 'images/ingredient-houttuynia.jpg', alt: '하트 모양 잎과 흰 꽃을 피운 어성초', bg: '#D3E0CC', fg: '#17352A', p: 'serum',
    t: '그늘에서 피는 흰 꽃', d: '볕이 적은 자리에서도 하트 모양 잎을 넓게 펴고 작은 흰 꽃을 올립니다. 조용하지만 또렷한 풀, 고요 세럼의 이름이 여기서 나왔습니다.' }
];

const ROUTINE = {
  am: { note: '가볍게 깨우고 얇게 덮습니다. 세 단계면 문을 나설 준비가 끝나요.', steps: [
    ['essence', '두 손에 덜어 얼굴을 감싸고, 숨을 한 번 고릅니다.', '손바닥으로 세 번'],
    ['serum', '볼에서 이마까지 얇게 펴 바르고 잠시 기다립니다.', '두세 방울'],
    ['cream', '손끝에 녹여 가볍게 마무리합니다. 낮에는 조금만.', '콩알 반쪽']] },
  pm: { note: '먼저 하루를 지우고, 아침보다 천천히 채웁니다.', steps: [
    ['balm', '마른 얼굴에 둥글게 문질러 녹이고 미온수로 헹굽니다.', '체리 한 알'],
    ['essence', '물기가 마르기 전에 얼굴 전체를 적시듯 눌러 줍니다.', '손바닥으로 세 번'],
    ['serum', '턱에서 귀밑까지 쓸어 올리듯 펴 바릅니다.', '서너 방울'],
    ['cream', '도톰하게 덮고, 두 손의 온기로 감싼 채 마칩니다.', '콩알 하나']] }
};

const QUIZ = [
  { q: '지금 가장 필요한 시간은 언제인가요?', o: [
    ['바쁜 아침, 가볍게 시작하는 시간', { essence: 2, serum: 1 }],
    ['집에 돌아와 하루를 지우는 시간', { balm: 4 }],
    ['잠들기 전, 푹 쉬는 시간', { cream: 2, serum: 1 }]] },
  { q: '어떤 질감에 손이 가나요?', o: [
    ['물처럼 흐르는 가벼움', { essence: 3 }],
    ['얇고 촉촉하게 남는 느낌', { serum: 3 }],
    ['도톰하게 감싸는 느낌', { cream: 3, balm: 1 }]] },
  { q: '좋아하는 향에 가까운 것은요?', o: [
    ['갓 우린 찻잎처럼 맑은 향', { essence: 2 }],
    ['비 온 뒤 풀밭처럼 싱그러운 향', { serum: 2 }],
    ['마른 쑥과 흙처럼 포근한 향', { balm: 1, cream: 1 }]] }
];
/* ───────────────────────────────────────────────────────── */

/* 한국어, 영어 바꾸기 */
const EN = window.DAYUL_EN;
const KO_UI = { more: '자세히 보기', close: '닫기', next: '다음 제품, ', details: ' 자세히 보기', rows: ['질감', '사용법', '담은 원료', '쓰는 때', '용량'],
  count: ['세 질문 중 첫 번째', '세 질문 중 두 번째', '세 질문 중 세 번째'], back: '이전 질문으로', result: '고르신 취향에 가까운 제품은', again: '다시 고르기', withIng: '이 원료를 담은 제품',
  copied: '복사했습니다', copy: '메일 주소 복사', menuOpen: '메뉴 열기', menuClose: '메뉴 닫기', home: '다율 처음으로', nav: '주요 메뉴', ingTabs: '원료 선택', timeGroup: '시간대 선택',
  heroAlt: $('.hero-media img').alt, storyAlt: $('.story-pic img').alt, amAlt: $('.routine-pic .am').alt, pmAlt: $('.routine-pic .pm').alt, mail: $('[data-mail]').href };
const KO = { title: document.title, desc: $('meta[name=description]').content, text: Object.fromEntries($$('[data-i]').map(e => [e.dataset.i, e.innerHTML])) };
let lang = 'ko';
const en = () => lang === 'en' && !!EN;
const ui = () => en() ? EN.ui : KO_UI;
const P = k => en() ? { ...PRODUCTS[k], ...EN.products[k] } : PRODUCTS[k];
const I = i => en() ? { ...INGREDIENTS[i], ...EN.ingredients[i] } : INGREDIENTS[i];
const RT = t => (en() ? EN.routine : ROUTINE)[t];
const Q = i => en() ? { q: EN.quiz[i].q, o: QUIZ[i].o.map((o, n) => [EN.quiz[i].o[n], o[1]]) } : QUIZ[i];

/* 상단 메뉴 */
const top = $('.top'), burger = $('.burger');
const onScroll = () => top.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const menu = o => { top.classList.toggle('open', o); document.body.classList.toggle('lock', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? ui().menuClose : ui().menuOpen); };
burger.onclick = () => menu(!top.classList.contains('open'));
$$('#nav a').forEach(a => a.onclick = () => menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { menu(false); burger.focus(); } });
matchMedia('(min-width: 1001px)').addEventListener('change', () => menu(false));

/* 첫 화면: 작게 시작해 꽉 차고, 그다음 스크롤 한 번에 아래로 */
(() => {
  const media = $('.hero-media'), story = $('#story'); let full = calm, busy = false, y0 = null;
  const anim = () => media.getAnimations ? media.getAnimations()[0] : null;
  media.addEventListener('animationend', () => full = true);
  if (!anim()) full = true;
  const atTop = () => scrollY < 8 && !top.classList.contains('open') && !$('#detail').open;
  // 커지는 중에 스크롤하면 확대를 빠르게 끝내고, 꽉 찬 뒤에는 다음 칸으로 이동
  function next() {
    if (busy) return;
    if (!full) { const a = anim(); if (a) { if (a.effect.getComputedTiming().progress === 0 || a.currentTime < 700) a.currentTime = 700; a.playbackRate = 3.2; } else full = true; return; }
    busy = true; scrollTo({ top: story.offsetTop - 40, behavior: 'smooth' }); setTimeout(() => busy = false, 1000);
  }
  if (calm) return;
  addEventListener('wheel', e => { if (e.ctrlKey) return; if (busy) e.preventDefault(); else if (atTop() && e.deltaY > 0) { e.preventDefault(); next(); } }, { passive: false });
  addEventListener('touchstart', e => { y0 = e.touches.length === 1 && atTop() ? e.touches[0].clientY : null; }, { passive: true });
  addEventListener('touchmove', e => { if (y0 === null) return; const d = y0 - e.touches[0].clientY; if (d > 0 && e.cancelable) e.preventDefault(); if (d > 24) { y0 = null; next(); } }, { passive: false });
  addEventListener('keydown', e => { if (atTop() && ['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.target.closest('a,button')) { e.preventDefault(); next(); } });
})();

/* 제품 진열 */
const shelf = () => $('#shelf').innerHTML = ORDER.map(k => { const p = P(k); return `<button type="button" class="item" data-open="${k}" aria-haspopup="dialog"><span class="pic"><img src="${p.img}" alt="${p.alt}" loading="lazy"></span><span class="cap"><strong>${p.name}</strong><span class="vol">${p.vol}</span><span class="one">${p.one}</span><span class="more">${ui().more}</span></span></button>`; }).join('');
shelf();

/* 자세히 보기 창 */
const dlg = $('#detail'); let shown = null;
function fill(k) {
  shown = k; const p = P(k), next = ORDER[(ORDER.indexOf(k) + 1) % ORDER.length];
  const im = $('.d-pic img', dlg); im.src = p.img; im.alt = p.alt;
  $('#d-name').textContent = p.name; $('.d-lead').textContent = p.lead;
  $('dl', dlg).innerHTML = [p.tex, p.use, p.ing, p.time, p.vol].map((b, n) => [ui().rows[n], b]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  const b = $('.d-next'); b.textContent = ui().next + P(next).name; b.onclick = () => { fill(next); dlg.scrollTop = 0; $('.d-copy').scrollTop = 0; };
}
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) { fill(b.dataset.open); dlg.showModal(); document.body.style.overflow = 'hidden'; } });
$('.close').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => document.body.style.overflow = '');

/* 나에게 맞는 제품 찾기 */
const quiz = $('#quiz'); let picks = [];
const arrow = '<svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M0 6h20M15 1l5 5-5 5"/></svg>';
function ask(focus) {
  const i = picks.length;
  if (i < QUIZ.length) {
    quiz.innerHTML = `<div class="q-in"><p class="q-count" style="--p:${(i + 1) / 3 * 100}%">${ui().count[i]}</p><h3 tabindex="-1">${Q(i).q}</h3>${Q(i).o.map((o, n) => `<button type="button" class="opt" data-n="${n}">${o[0]}${arrow}</button>`).join('')}${i ? '<button type="button" class="link q-back">' + ui().back + '</button>' : ''}</div>`;
  } else {
    const s = {}; picks.forEach((n, q) => Object.entries(QUIZ[q].o[n][1]).forEach(([k, v]) => s[k] = (s[k] || 0) + v));
    const k = Object.keys(s).sort((a, b) => s[b] - s[a])[0], p = P(k);
    quiz.innerHTML = `<div class="result q-in"><img src="${p.img}" alt="${p.alt}"><div><p>${ui().result}</p><h3 tabindex="-1">${p.name}</h3><p>${p.lead}</p><div class="act"><button type="button" class="btn light" data-open="${k}">${ui().more}</button><button type="button" class="link q-re">${ui().again}</button></div></div></div>`;
  }
  if (focus) $('h3', quiz).focus({ preventScroll: true });
}
quiz.addEventListener('click', e => {
  const o = e.target.closest('.opt');
  if (o) { picks.push(+o.dataset.n); ask(true); }
  else if (e.target.closest('.q-back')) { picks.pop(); ask(true); }
  else if (e.target.closest('.q-re')) { picks = []; ask(true); }
});
ask();

/* 원료 */
const ing = $('.ing'), flood = $('.ing-flood'), tabs = $('.ing-tabs'), pics = $('.ing-pic'), panel = $('#ing-panel'); let cur = -1, ft;
const ingBase = () => { tabs.innerHTML = INGREDIENTS.map((_, i) => I(i)).map((x, i) => `<button type="button" role="tab" id="ing-${i}" aria-controls="ing-panel">${x.name}</button>`).join('');
};
pics.innerHTML = INGREDIENTS.map(x => `<img src="${x.img}" alt="${x.alt}" loading="lazy">`).join('');
ingBase();
function show(i, first) {
  if (i === cur) return; const x = I(i), im = $$('img', pics);
  clearTimeout(ft);
  if (!first && cur >= 0) { ing.style.setProperty('--bg', INGREDIENTS[cur].bg);
    flood.classList.remove('go'); flood.style.background = x.bg; void flood.offsetWidth; flood.classList.add('go');
    ft = setTimeout(() => { ing.style.setProperty('--bg', x.bg); flood.classList.remove('go'); }, 1000);
  } else ing.style.setProperty('--bg', x.bg);
  ing.style.setProperty('--fg', x.fg);
  im.forEach((m, n) => { m.classList.toggle('was', n === cur); m.classList.remove('on'); m.setAttribute('aria-hidden', n !== i); }); void pics.offsetWidth; im[i].classList.add('on');
  $$('button', tabs).forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
  panel.setAttribute('aria-labelledby', 'ing-' + i);
  panel.innerHTML = `<p class="q-in">${x.t}</p><p class="q-in">${x.d}</p><p class="in">${ui().withIng}<button type="button" data-open="${x.p}">${P(x.p).name}</button></p>`;
  cur = i;
}
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show($$('button', tabs).indexOf(b)); });
tabs.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (cur + d + 4) % 4; show(n); $$('button', tabs)[n].focus(); } });
show(0, true);

/* 사용 순서 */
const rt = $('#routine');
function time(t) {
  rt.dataset.time = t; $$('.switch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
  $('.routine-note').textContent = RT(t).note;
  $('.routine-pic .am').setAttribute('aria-hidden', t !== 'am'); $('.routine-pic .pm').setAttribute('aria-hidden', t !== 'pm');
  $('#steps').innerHTML = RT(t).steps.map(([k, d, a], i) => `<li style="--i:${i}"><button type="button" class="th" data-open="${k}" aria-label="${P(k).name}${ui().details}"><img src="${PRODUCTS[k].img}" alt=""></button><div><h3>${P(k).name}</h3><p>${d}</p><small>${a}</small></div></li>`).join('');
}
$('.switch').onclick = e => { const b = e.target.closest('button'); if (b) time(b.dataset.t); };
time('am');

/* 메일 주소 복사 */
$('.copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = ui().copied; } catch { b.textContent = b.dataset.copy; } setTimeout(() => b.textContent = ui().copy, 2600); };

/* 언어 적용 */
function setLang(l, save) {
  lang = l === 'en' && EN ? 'en' : 'ko'; const t = en() ? EN : KO, u = ui();
  document.documentElement.lang = lang; document.title = t.title; $('meta[name=description]').content = t.desc;
  $$('[data-i]').forEach(e => { e.innerHTML = t.text[e.dataset.i] ?? KO.text[e.dataset.i]; });
  $('.hero-media img').alt = u.heroAlt; $('.story-pic img').alt = u.storyAlt; $('.routine-pic .am').alt = u.amAlt; $('.routine-pic .pm').alt = u.pmAlt;
  $('.logo').setAttribute('aria-label', u.home); $('#nav').setAttribute('aria-label', u.nav); tabs.setAttribute('aria-label', u.ingTabs); $('.switch').setAttribute('aria-label', u.timeGroup);
  $('.close').setAttribute('aria-label', u.close); burger.setAttribute('aria-label', top.classList.contains('open') ? u.menuClose : u.menuOpen); $('[data-mail]').href = u.mail;
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  shelf(); ask(); const c = cur; ingBase(); $$('img', pics).forEach((m, i) => m.alt = I(i).alt); cur = -1; show(c, true); time(rt.dataset.time); if (dlg.open && shown) fill(shown);
  if (save) try { localStorage.setItem('dayul-lang', lang); } catch {}
}
$('.lang').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.lang !== lang) setLang(b.dataset.lang, true); };
{ let l = new URLSearchParams(location.search).get('lang'); if (!l) try { l = localStorage.getItem('dayul-lang'); } catch {} if (l === 'en') setLang('en'); }

/* 스크롤하면 나타나기 */
if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => { const s = [...el.parentElement.children].filter(c => c.classList.contains('rv')); el.style.setProperty('--d', Math.min(s.indexOf(el), 4) * .1 + 's'); io.observe(el); });
} else $$('.rv').forEach(el => el.classList.add('in'));

/* 풀잎과 이슬 */
(() => {
  const cv = $('.dew'), c = cv.getContext('2d'); let W, H, blades = [], falls = [], on = true, last = 0, raf;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function size() {
    const r = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0);
    const small = W < 761 || W < H, n = small ? 7 : 15, h = Math.min(H * (small ? .16 : .3), 270); blades = [];
    for (let i = 0; i < n; i++) { const t = i / n; blades.push({ x: small ? W * (.72 + t * .32) : -20 + t * W * .3, h: h * (small ? .5 + t * .7 : 1.05 - t * .85) * rnd(.7, 1.1), w: rnd(5, 11) * (small ? .7 : 1), lean: (small ? -1 : 1) * rnd(20, 95) * (small ? .5 : 1), ph: rnd(0, 6.3), g: rnd(0, 1), dew: i % 2 ? rnd(.1, .9) : -1, sp: rnd(.05, .1) }); }
    if (!small) for (let i = 0; i < 13; i++) blades.push({ x: W * (.77 + i * .02), h: H * rnd(.035, .085), w: rnd(5, 10), lean: rnd(-34, 30), ph: rnd(0, 6.3), g: rnd(0, 1), dew: i % 3 ? -1 : rnd(.1, .9), sp: rnd(.05, .1) });
    blades.sort((a, b) => b.h - a.h);
  }
  function drop(x, y, r, st = 1) {
    c.save(); c.translate(x, y); c.scale(1, st); const g = c.createRadialGradient(-r * .3, -r * .4, r * .1, 0, 0, r);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.35, 'rgba(226,240,222,.55)'); g.addColorStop(.8, 'rgba(120,160,125,.45)'); g.addColorStop(1, 'rgba(60,100,72,.55)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(-r * .32, -r * .36, r * .2, 0, 7); c.fill(); c.restore();
  }
  function draw(now) {
    const dt = Math.min((now - last) / 1000 || 0, .05); last = now; c.clearRect(0, 0, W, H); const s = now / 1000;
    for (const b of blades) {
      const sw = Math.sin(s * .7 + b.ph) * 9 + Math.sin(s * .31 + b.x * .01) * 13, y0 = H + 12, tx = b.x + b.lean + sw, ty = y0 - b.h, mx = b.x + b.lean * .15 + sw * .25, my = y0 - b.h * .62;
      const g = c.createLinearGradient(0, y0, 0, ty), k = b.g; g.addColorStop(0, `rgba(${30 + k * 24},${72 + k * 28},${46 + k * 10},.95)`); g.addColorStop(1, `rgba(${112 + k * 40},${150 + k * 26},${88 + k * 20},.9)`);
      c.fillStyle = g; c.beginPath(); c.moveTo(b.x - b.w / 2, y0); c.quadraticCurveTo(mx - b.w / 2, my, tx, ty); c.quadraticCurveTo(mx + b.w / 2, my, b.x + b.w / 2, y0); c.fill();
      if (b.dew >= 0) { b.dew += dt * b.sp; const t = b.dew;
        if (t >= 1.12) { falls.push({ x: tx, y: ty + 4, v: 0, r: 3.6 }); b.dew = 0; }
        const u = .45 + Math.min(t, 1) * .55, q = 1 - u, px = q * q * b.x + 2 * q * u * mx + u * u * tx, py = q * q * y0 + 2 * q * u * my + u * u * ty; drop(px, py, 1.4 + Math.min(t, 1) * 2.4, t > 1 ? 1 + (t - 1) * 2.5 : 1); }
    }
    falls = falls.filter(f => { f.v += 520 * dt; f.y += f.v * dt; drop(f.x, f.y, f.r, 1.25); return f.y < H + 10; });
    if (on && !calm) raf = requestAnimationFrame(draw);
  }
  size(); addEventListener('resize', () => { size(); if (calm) draw(0); });
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(draw); } }).observe(cv);
  raf = requestAnimationFrame(draw);
})();

/* ───────── 방문자 수: 페이지를 열 때마다 1씩 더합니다(같은 사람도 포함). 날짜는 한국 시간 기준 ─────────
   숫자는 외부 무료 카운터 Abacus에 저장되고, 연결되지 않으면 칸을 숨깁니다. */
(async () => {
  const box = $('#visits'), day = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
  if (!box || !location.hostname.endsWith('github.io')) return;
  const hit = async (key, cell) => {
    const r = await fetch('https://abacus.jasoncameron.dev/hit/dayul-portfolio-crazyforyou2/' + key, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(9000) });
    if (!r.ok) throw 0;
    const v = (await r.json()).value; if (!Number.isSafeInteger(v)) throw 0;
    $(`[data-c=${cell}]`, box).textContent = v.toLocaleString('ko-KR');
  };
  const out = await Promise.allSettled([hit('day-' + day, 'today'), hit('total', 'total')]);
  [...box.children].forEach((d, i) => { d.hidden = out[i].status === 'rejected'; });
  box.hidden = out.every(o => o.status === 'rejected');
})();
})();

// ===== Setup =====
const app = document.getElementById('app');
const root = document.documentElement;
const hostTheme = root.getAttribute('data-theme');
const KEY = 'csepro2027';
const DEFAULTS = { view: 'front', lang: 'en', theme: 'auto', text: 'normal', size: '20', timed: 'no' };
let S = { ...DEFAULTS };

const CATEGORY = {
  num:   { icon: '123', en: ['Numerical Ability', 'Fractions, percent, ratio, word problems'], tl: ['Numerical Ability', 'Fractions, percent, ratio, word problems'] },
  gram:  { icon: 'Aa',  en: ['English Grammar', 'Agreement, tenses, pronouns, correct usage'], tl: ['English Grammar', 'Agreement, tenses, pronouns, tamang gamit'] },
  vocab: { icon: 'ABC', en: ['Vocabulary', 'Synonyms, antonyms, idioms'], tl: ['Vocabulary', 'Synonyms, antonyms, idioms'] },
  fil:   { icon: 'Fil', en: ['Filipino Language', 'Usage, synonyms, idioms (questions in Filipino)'], tl: ['Wika at Balarila (Filipino)', 'Gamit ng salita, kasingkahulugan, sawikain'] },
  ana:   { icon: '?!',  en: ['Analytical Ability', 'Analogy, number series, logic'], tl: ['Analytical Ability', 'Analogy, number series, logic'] },
  read:  { icon: '¶',   en: ['Reading and Paragraph Organization', 'Main idea, inference, sentence order'], tl: ['Reading at Paragraph Organization', 'Main idea, inference, ayos ng pangungusap'] },
  gen:   { icon: 'PH',  en: ['General Information', 'Constitution, RA 6713, rights, environment'], tl: ['General Information', 'Konstitusyon, RA 6713, karapatan, kalikasan'] }
};

// ===== Helpers =====
const t = (en, tl) => (S.lang === 'tl' ? tl : en);
const catName = k => CATEGORY[k][S.lang][0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const total = Object.values(C).reduce((n, c) => n + c.q.length, 0);
const item = ([c, i]) => C[c].q[i];
const explain = ([c, i]) => (S.lang === 'tl' ? C[c].q[i][5] : EXPLAIN_EN[c][i]);
const daysLeft = () => Math.ceil((new Date('2027-03-14T00:00:00+08:00') - Date.now()) / 864e5);
const clock = s => {
  const h = s / 3600 | 0, m = s % 3600 / 60 | 0;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0');
};
const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const quizTitle = () =>
  S.quiz === 'mix' ? t('Mixed mock exam', 'Mixed mock exam')
  : S.quiz === 'retry' ? t('Retake of missed items', 'Ulit ng mga mali')
  : CATEGORY[S.quiz] ? catName(S.quiz) : '';

// ===== Storage and settings =====
function load() {
  try { S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) {}
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
function applySettings() {
  const theme = S.theme === 'auto' ? hostTheme : S.theme;
  theme ? root.setAttribute('data-theme', theme) : root.removeAttribute('data-theme');
  document.body.style.fontSize = S.text === 'large' ? '20px' : '';
  root.lang = S.lang === 'tl' ? 'fil' : 'en';
}

// ===== Quiz logic =====
function start(quiz, list) {
  if (!list) {
    const keys = quiz === 'mix' ? Object.keys(C) : [quiz];
    const pools = keys.map(k => shuffle(C[k].q.map((_, i) => [k, i])));
    const all = pools.flat().length;
    const n = S.size === 'all' ? all : Math.min(+S.size, all);
    // take a proportional number from each category
    const take = pools.map(p => Math.floor(n * p.length / all));
    let left = n - take.reduce((a, b) => a + b, 0);
    for (let i = 0; left > 0; i = (i + 1) % pools.length) {
      if (take[i] < pools[i].length) { take[i]++; left--; }
    }
    list = pools.flatMap((p, i) => p.slice(0, take[i]));
  }
  Object.assign(S, {
    view: 'quiz', quiz, at: 0, ask: false, filter: 'all', ans: {}, flag: {},
    set: list.map(r => ({ r, o: shuffle([0, 1, 2, 3]) })),
    end: S.timed === 'yes' ? Date.now() + list.length * 67000 : 0,
    began: Date.now()
  });
  go();
}
function submit() {
  const now = S.end ? Math.min(Date.now(), S.end) : Date.now();
  S.took = Math.round((now - S.began) / 1000);
  S.view = 'results';
  go();
}

// ===== Shared pieces =====
const nav = () => `<nav><span class="brand">CSE Pro Reviewer</span>
  <button data-a="front">${t('Home', 'Home')}</button>
  <button data-a="home">${t('Categories', 'Mga Category')}</button>
  <button data-a="settings" aria-label="${t('Settings', 'Settings')}">⚙ ${t('Settings', 'Settings')}</button>
  <button class="primary" data-a="mix">${t('Mock exam', 'Mock exam')}</button></nav>`;
const foot = () => `<footer>${t('Unofficial practice reviewer. Not affiliated with the Civil Service Commission.', 'Unofficial practice reviewer ito at hindi galing sa Civil Service Commission.')}</footer>`;
const select = (key, label, options) => `<div class="field"><label for="${key}">${label}</label>
  <select id="${key}">${options.map(([v, text]) => `<option value="${v}"${S[key] === v ? ' selected' : ''}>${text}</option>`).join('')}</select></div>`;
const quizOptions = () =>
  select('size', t('Number of items', 'Ilang items'), [['10', '10'], ['20', '20'], ['50', '50'], ['all', t('All', 'Lahat')]]) +
  select('timed', 'Timer', [['no', t('Off', 'Wala')], ['yes', t('On (67 sec per item)', 'Meron (67 sec/item)')]]);

// ===== Pages =====
function front() {
  const days = daysLeft();
  return `${nav()}<section class="hero"><div>
    ${days > 0 ? `<span class="pill">${days} ${t('days to go · March 14, 2027', 'days bago ang exam · March 14, 2027')}</span>` : ''}
    <h1>${t('Pass the CSE Professional.', 'Ipasa natin ang CSE Professional.')}</h1>
    <p class="soft">${t('Practice by category or take a mock exam. Your score and the correct answers appear after you submit.', 'Mag-practice per category o mag-mock exam. Makikita mo ang score at tamang sagot pagkatapos.')}</p>
    <div class="row"><button class="primary" data-a="home">${t('Start reviewing', 'Simulan ang review')}</button><button data-a="mix">${t('Take a mock exam', 'Mag-mock exam')}</button></div></div>
    <div class="omr" aria-hidden="true">${[1, 3, 0, 2, 1].map((on, n) => `<div><span>${n + 1}.</span>${[0, 1, 2, 3].map(i => `<i class="${i === on ? 'on' : ''}"></i>`).join('')}</div>`).join('')}</div></section>
    <div class="stats"><div><b>${total}</b>${t('questions', 'questions')}</div><div><b>${Object.keys(C).length}</b>categories</div><div><b>80%</b>target score</div></div>
    <h2>${t('Choose a category', 'Pumili ng category')}</h2>
    <div class="row">${Object.keys(C).map(k => `<button data-a="cat" data-v="${k}">${catName(k)}</button>`).join('')}</div>${foot()}`;
}

function home() {
  return `${nav()}<h2>${t('Categories', 'Mga Category')}</h2><div class="row">${quizOptions()}</div>
    <div class="grid">${Object.entries(C).map(([k, c]) => `<article class="sheet card"><span class="icon" aria-hidden="true">${CATEGORY[k].icon}</span>
      <h3>${catName(k)}</h3><p>${CATEGORY[k][S.lang][1]}<br><b>${c.q.length} questions</b></p>
      <button class="primary" data-a="cat" data-v="${k}">${t('Start', 'Simulan')}</button></article>`).join('')}</div>
    <div class="sheet mock"><div><h3>Mixed mock exam</h3><span class="soft">${t('A mix from every category.', 'Halo-halo mula sa lahat ng category.')}</span></div>
      <button class="primary" data-a="mix">${t('Start mock exam', 'Simulan ang mock exam')}</button></div>${foot()}`;
}

function settings() {
  return `${nav()}<h2>Settings</h2><p class="soft">${t('Changes are saved on this device.', 'Naka-save ang mga pagbabago sa device na ito.')}</p>
    <div class="sheet form">
    ${select('lang', 'Language', [['en', 'English'], ['tl', 'Taglish']])}
    ${select('theme', t('Theme', 'Tema'), [['auto', t('Follow device', 'Sundan ang device')], ['light', 'Light'], ['dark', 'Dark']])}
    ${select('text', t('Text size', 'Laki ng text'), [['normal', 'Normal'], ['large', t('Large', 'Malaki')]])}
    ${quizOptions()}
    <div class="row"><button data-a="reset">${t('Restore defaults', 'Ibalik sa default')}</button></div></div>${foot()}`;
}

function quiz() {
  const { set, at, ans, flag } = S;
  const q = set[at], d = item(q.r), done = Object.keys(ans).length;
  const left = S.end ? clock(Math.max(0, Math.ceil((S.end - Date.now()) / 1000))) : t('No timer', 'Walang timer');
  return `<div class="row top"><button data-a="home">${t('Exit', 'Umalis')}</button><b>${at + 1} / ${set.length}</b><b id="time">${left}</b>
      <div class="bar"><i style="width:${done / set.length * 100}%"></i></div></div>
    <section class="sheet"><p class="soft">${catName(q.r[0])}</p>${d[6] ? `<p class="passage">${esc(d[6])}</p>` : ''}<p class="q">${esc(d[0])}</p>
    ${q.o.map((o, i) => `<button class="opt" data-a="pick" data-v="${o}" aria-pressed="${ans[at] === o}"><span class="dot">${'ABCD'[i]}</span><span>${esc(d[o + 1])}</span></button>`).join('')}</section>
    <div class="row actions"><button data-a="prev"${at ? '' : ' disabled'}>${t('Previous', 'Previous')}</button>
      <button data-a="flag">${flag[at] ? t('Remove flag', 'Alisin ang flag') : t('Flag', 'I-flag')}</button>
      <button data-a="next"${at < set.length - 1 ? '' : ' disabled'}>Next</button>
      <button class="primary push" data-a="ask">${t('Submit', 'I-submit')}</button></div>
    ${S.ask ? `<div class="sheet" role="alert"><p><b>${t('Submit now?', 'I-submit na?')}</b> ${set.length - done} ${t('items are unanswered.', 'pa ang walang sagot.')}</p>
      <div class="row"><button class="primary" data-a="submit">${t('Yes, check my answers', 'Oo, i-check na')}</button><button data-a="cancel">${t('Keep answering', 'Balik muna')}</button></div></div>` : ''}
    <div class="sheet"><b>Answer sheet</b><div class="nums">${set.map((_, i) => `<button data-a="jump" data-v="${i}" class="${i in ans ? 'done' : ''} ${flag[i] ? 'flag' : ''} ${i === at ? 'now' : ''}" aria-label="Item ${i + 1}">${i + 1}</button>`).join('')}</div></div>`;
}

function results() {
  const { set, ans } = S;
  const right = i => ans[i] === 0; // index 0 is always the correct choice
  const score = set.filter((_, i) => right(i)).length;
  const pct = score / set.length * 100;
  const by = {};
  set.forEach((q, i) => {
    const b = by[q.r[0]] || (by[q.r[0]] = [0, 0]);
    b[0] += right(i); b[1]++;
  });
  const shown = set.map((_, i) => i).filter(i => S.filter === 'all' || !right(i));
  const tab = (v, label) => `<button data-a="filter" data-v="${v}" class="${S.filter === v ? 'primary' : ''}">${label}</button>`;
  return `${nav()}<p class="soft">${quizTitle()} · ${t('finished in', 'natapos sa')} ${clock(S.took)}</p>
    <div class="score ${pct >= 80 ? 'pass' : 'fail'}">${score}/${set.length}</div>
    <h2>${pct.toFixed(1)}% · ${pct >= 80 ? t('You reached the 80% target. Great job!', 'Pasado sa 80% target. Galing!') : t('Below the 80% target. Review and try again.', 'Kulang pa sa 80% target. Review ulit, kaya yan.')}</h2>
    <div class="sheet">${Object.entries(by).map(([k, [r, n]]) => `<div class="stat"><span>${catName(k)}</span><b>${r}/${n}</b><div class="bar"><i style="width:${r / n * 100}%"></i></div></div>`).join('')}</div>
    <div class="row actions"><button class="primary" data-a="home">${t('Back to categories', 'Bumalik sa categories')}</button>${score < set.length ? `<button data-a="retry">${t('Retake missed items', 'Ulitin ang mga mali')}</button>` : ''}</div>
    <h2>${t('Answers', 'Mga sagot')}</h2><div class="row">${tab('all', t('All', 'Lahat'))}${tab('wrong', t('Wrong and blank only', 'Mali at blangko lang'))}</div>
    ${shown.map(i => {
      const q = set[i], d = item(q.r);
      return `<article class="sheet rev ${right(i) ? 'ok' : ''}">${d[6] ? `<p class="passage">${esc(d[6])}</p>` : ''}<p><b>${i + 1}. ${esc(d[0])}</b></p>
        <p class="${right(i) ? 'pass' : 'fail'}">${right(i) ? '✓ ' + t('Correct', 'Tama') : '✗ ' + (i in ans ? t('Wrong', 'Mali') : t('No answer', 'Walang sagot'))}${i in ans ? ' · ' + t('Your answer: ', 'Sagot mo: ') + esc(d[ans[i] + 1]) : ''}</p>
        ${right(i) ? '' : `<p class="pass"><b>${t('Correct answer', 'Tamang sagot')}: ${esc(d[1])}</b></p>`}<p class="soft">${esc(explain(q.r))}</p></article>`;
    }).join('') || `<p class="sheet">${t('No mistakes. Perfect!', 'Walang mali. Perfect!')}</p>`}`;
}

// ===== Rendering and events =====
const PAGES = { front, home, settings, quiz, results };
function render() {
  applySettings();
  app.innerHTML = (PAGES[S.view] || front)();
}
function go() { save(); render(); scrollTo(0, 0); }

app.addEventListener('click', e => {
  const button = e.target.closest('[data-a]');
  if (!button) return;
  const { a, v } = button.dataset;
  if (a === 'mix') return start('mix');
  if (a === 'cat') return start(v);
  if (a === 'retry') return start('retry', shuffle(S.set.filter((_, i) => S.ans[i] !== 0).map(q => q.r)));
  if (a === 'submit') return submit();
  if (a === 'front' || a === 'home' || a === 'settings') { S.view = a; return go(); }
  if (a === 'prev' || a === 'next' || a === 'jump') {
    S.at = a === 'jump' ? +v : S.at + (a === 'next' ? 1 : -1);
    S.ask = false;
    return go();
  }
  if (a === 'reset') S = { ...DEFAULTS, view: 'settings' };
  if (a === 'pick') S.ans[S.at] = +v;
  if (a === 'flag') S.flag[S.at] = !S.flag[S.at];
  if (a === 'filter') S.filter = v;
  if (a === 'ask') S.ask = true;
  if (a === 'cancel') S.ask = false;
  save();
  render();
});
app.addEventListener('change', e => {
  if (e.target.tagName !== 'SELECT') return;
  S[e.target.id] = e.target.value;
  save();
  render();
});
addEventListener('keydown', e => {
  if (S.view !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toLowerCase(), i = 'abcd'.indexOf(key);
  if (key.length === 1 && i >= 0) { S.ans[S.at] = S.set[S.at].o[i]; save(); render(); }
  else if (key === 'arrowright' && S.at < S.set.length - 1) { S.at++; go(); }
  else if (key === 'arrowleft' && S.at) { S.at--; go(); }
});
setInterval(() => {
  if (S.view !== 'quiz' || !S.end) return;
  const s = Math.ceil((S.end - Date.now()) / 1000);
  if (s <= 0) return submit();
  const el = document.getElementById('time');
  if (el) el.textContent = clock(s);
}, 500);

load();
render();

// ===== Setup =====
const app = document.getElementById('app');
const root = document.documentElement;
const hostTheme = root.getAttribute('data-theme');
const KEY = 'csepro2027';
const DEFAULTS = { view: 'front', lang: 'en', theme: 'auto', text: 'normal', voice: 'off', size: '50', timed: 'no',
  name: '', accent: 'blue', motion: 'on', pitch: '1.45', rate: '1.05', secs: '67', target: '80', explain: 'on', passed: {}, topic: '', readtab: 'lessons' };
let S = { ...DEFAULTS };

const CATEGORY = {
  num:   { icon: '<path d="M9 4 7 20M17 4l-2 16M4 9h17M3 15h17"/>', en: ['Numerical Ability', 'Fractions, percent, ratio, word problems'], tl: ['Numerical Ability', 'Fractions, percent, ratio, word problems'] },
  gram:  { icon: '<path d="M4 20l6-15 6 15M6 15h8M17 8h4M19 6v4"/>',  en: ['English Grammar', 'Agreement, tenses, pronouns, correct usage'], tl: ['English Grammar', 'Agreement, tenses, pronouns, tamang gamit'] },
  vocab: { icon: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>', en: ['Vocabulary', 'Synonyms, antonyms, idioms'], tl: ['Vocabulary', 'Synonyms, antonyms, idioms'] },
  fil:   { icon: '<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>', en: ['Filipino Language', 'Usage, synonyms, idioms (questions in Filipino)'], tl: ['Wika at Balarila (Filipino)', 'Gamit ng salita, kasingkahulugan, sawikain'] },
  ana:   { icon: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 11c.8.7.5 1.500.5 1.500h6s-.3-.8.5-1.500A6 6 0 0 0 12 3z"/>',  en: ['Analytical Ability', 'Analogy, number series, logic'], tl: ['Analytical Ability', 'Analogy, number series, logic'] },
  read:  { icon: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',   en: ['Reading and Paragraph Organization', 'Main idea, inference, sentence order'], tl: ['Reading at Paragraph Organization', 'Main idea, inference, ayos ng pangungusap'] },
  gen:   { icon: '<path d="M3 9l9-5 9 5zM6 10v7M10 10v7M14 10v7M18 10v7M3 20h18"/>',  en: ['General Information', 'Constitution, RA 6713, rights, environment'], tl: ['General Information', 'Konstitusyon, RA 6713, karapatan, kalikasan'] }
};

// Mock exam lengths offered in Settings (50 is the minimum)
const MOCK_SIZES = ['50', '100', '170', 'all'];

// ===== Helpers =====
const svg = paths => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const t = (en, tl) => (S.lang === 'tl' ? tl : en);
const catName = k => CATEGORY[k][S.lang][0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const total = Object.values(C).reduce((n, c) => n + c.q.length, 0);
const item = ([c, i]) => C[c].q[i];
// Batch 1 English explanations are in EXPLAIN_EN; newer batches carry their own
const explain = ([c, i]) => {
  const d = C[c].q[i];
  return S.lang === 'tl' ? d[5] : d[7] || EXPLAIN_EN[c][i] || d[5];
};
const passed = k => S.passed[k] || 0; // number of batches passed in a category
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
  if (!MOCK_SIZES.includes(S.size)) S.size = '50'; // older saves may hold 10 or 20
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
function applySettings() {
  const theme = S.theme === 'auto' ? hostTheme : S.theme;
  theme ? root.setAttribute('data-theme', theme) : root.removeAttribute('data-theme');
  document.body.style.fontSize = { small: '15px', large: '20px' }[S.text] || '';
  root.setAttribute('data-accent', S.accent);
  root.lang = S.lang === 'tl' ? 'fil' : 'en';
}

// ===== Quiz logic =====
function start(quiz, list, batch = null) {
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
    view: 'quiz', quiz, batch, unlocked: null, at: 0, ask: false, filter: 'all', ans: {}, flag: {},
    set: list.map(r => ({ r, o: shuffle([0, 1, 2, 3]) })),
    end: S.timed === 'yes' ? Date.now() + list.length * S.secs * 1000 : 0,
    began: Date.now()
  });
  go();
}
function startBatch(key, batch) {
  const from = C[key].batches.slice(0, batch).reduce((a, b) => a + b, 0);
  const list = Array.from({ length: C[key].batches[batch] }, (_, i) => [key, from + i]);
  start(key, shuffle(list), batch);
}
// Records the answer, shows it shaded for a moment, then moves on by itself
let nextTimer;
function pick(choice) {
  clearTimeout(nextTimer);
  S.ans[S.at] = choice;
  S.ask = false;
  save();
  render();
  const answered = S.at;
  nextTimer = setTimeout(() => {
    if (S.view !== 'quiz' || S.at !== answered) return;
    if (S.at < S.set.length - 1) { S.at++; return go(); }
    S.ask = true; // last item: ask to submit
    render();
    app.querySelector('[role=alert]').scrollIntoView({ block: 'center' });
  }, 450);
}
function submit() {
  clearTimeout(nextTimer);
  S.details = false;
  // reaching the target on the newest batch unlocks the next one
  const score = S.set.filter((_, i) => S.ans[i] === 0).length;
  if (S.batch !== null && score / S.set.length * 100 >= +S.target && S.batch === passed(S.quiz)) {
    S.passed = { ...S.passed, [S.quiz]: S.batch + 1 };
    if (S.batch + 1 < C[S.quiz].batches.length) S.unlocked = S.batch + 1;
  }
  const now = S.end ? Math.min(Date.now(), S.end) : Date.now();
  S.took = Math.round((now - S.began) / 1000);
  S.view = 'results';
  go();
}

// ===== Shared pieces =====
const navButton = (view, label) => `<button data-a="${view}"${S.view === view ? ' aria-current="page"' : ''}>${label}</button>`;
const nav = () => `<nav><span class="brand">${svg('<circle cx="12" cy="12" r="10"/><path d="M7.500 12.500l3 3 6-7"/>')}CSE Pro Reviewer</span>
  ${navButton('front', 'Home')}${navButton('home', 'Quiz')}${navButton('study', 'Reviewer')}${navButton('settings', 'Settings')}
  <button class="primary" data-a="mix">Mock exam</button></nav>`;
const foot = () => `<footer>${t('Unofficial practice reviewer. Not affiliated with the Civil Service Commission.', 'Unofficial practice reviewer ito at hindi galing sa Civil Service Commission.')}</footer>`;
const select = (key, label, options) => `<div class="field"><label for="${key}">${label}</label>
  <select id="${key}">${options.map(([v, text]) => `<option value="${v}"${S[key] === v ? ' selected' : ''}>${text}</option>`).join('')}</select></div>`;

// ===== Pages =====
// ===== Front page =====
const CHEERS = [
  ['Good luck, future civil servant!', 'Good luck, future civil servant!'],
  ['One item at a time. You can do this.', 'Isa-isa lang. Kaya mo yan!'],
  ['Missed one? Now you know it.', 'May mali? At least alam mo na ngayon.'],
  ['Rest well, then review again.', 'Magpahinga rin, tapos review ulit.']
];
let cheer = 0;   // which message is showing
let typed = 0;   // how many letters of it are on screen
const canSpeak = 'speechSynthesis' in window;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// The greeting uses the reviewer's name if they set one in Settings
const message = () => (cheer === 0 && S.name ? `Good luck, ${S.name}!` : t(...CHEERS[cheer]));

// Original drawing of an examinee at a desk, holding a pencil
const STUDENT = `<svg class="student" viewBox="0 0 320 300" aria-hidden="true">
  <circle class="s-back" cx="160" cy="150" r="132"/>
  <g class="s-line">
    <path class="s-hair" d="M98 128c-8-52 22-82 64-82s70 28 62 84c-3 22 2 40 10 52-20 8-38 4-46-8H122c-10 14-28 16-42 8 14-14 20-32 18-54z"/>
    <path class="s-shirt" d="M76 262c4-52 34-76 84-76s80 24 84 76z"/>
    <path class="s-skin" d="M145 160h30v30c-8 12-22 12-30 0z"/>
    <path class="s-shirt" d="M136 188l24 18 24-18" fill="none"/>
    <ellipse class="s-skin" cx="160" cy="122" rx="46" ry="50"/>
    <path class="s-hair" d="M112 116c0-36 20-54 50-54 28 0 48 18 48 50-24-2-44-12-54-28-8 16-24 28-44 32z"/>
    <path d="M136 120q7-7 14 0M172 120q7-7 14 0" fill="none"/>
    <path class="smile" d="M143 143q17 17 36 0" fill="none"/>
    <ellipse class="mouth" cx="161" cy="150" rx="11" ry="9"/>
    <path class="s-shirt" d="M226 224c18-6 28-24 30-54l-24-4c-2 20-8 30-20 36z"/>
    <path class="s-pencil" d="M234 72h20v82h-20z"/>
    <path class="s-skin" d="M234 72l10-24 10 24z"/>
    <path d="M241 55l3-7 3 7z"/>
    <circle class="s-skin" cx="244" cy="158" r="17"/>
    <path class="s-desk" d="M24 254h272v20H24z"/>
    <path class="s-paper" d="M92 254l12-22h92l12 22z"/>
    <path d="M116 240h30M156 240h30M112 247h40M162 247h30" fill="none"/>
    <circle class="s-skin" cx="90" cy="248" r="13"/>
  </g>
</svg>`;

function front() {
  const days = daysLeft();
  const batches = Object.values(C).reduce((n, c) => n + c.batches.length, 0);
  const done = Object.keys(C).reduce((n, k) => n + passed(k), 0);
  const path = (action, icon, title, text, label, extra = '') => `<article class="path"><span class="icon">${svg(icon)}</span><h3>${title}</h3><p>${text}</p>${extra}<button data-a="${action}">${label}</button></article>`;
  return `${nav()}<section class="hero"><div>
    ${days > 0 ? `<p class="count"><b>${days}</b> ${t('days until March 14, 2027', 'days bago ang March 14, 2027')}</p>` : ''}
    <h1>${t('Pass the', 'Ipasa natin ang')} <mark>CSE Professional.</mark></h1>
    <p class="lead">${t('Practice by category, read the lessons, then test yourself with a mock exam.', 'Mag-practice per category, basahin ang mga aralin, tapos subukan ang mock exam.')}</p>
    <div class="row"><button class="cta" data-a="home">${t('Start reviewing', 'Simulan ang review')}</button></div></div>
    <div class="mascot"><div class="bubble"><span id="say">${esc(message().slice(0, typed))}</span></div>${STUDENT}
      ${canSpeak ? `<button class="voice" data-a="voice" aria-pressed="${S.voice === 'on'}">${S.voice === 'on' ? t('Turn voice off', 'Patayin ang boses') : t('Turn voice on', 'Buksan ang boses')}</button>` : ''}</div></section>
    <h2 class="section">${t('How do you want to study?', 'Paano mo gustong mag-review?')}</h2>
    <div class="paths">
      ${path('home', CATEGORY.ana.icon, 'Quiz', t('Pass a batch to unlock new questions.', 'Pumasa sa batch para ma-unlock ang bago.'), t('Open quiz', 'Buksan ang quiz'),
        `<div class="progress"><div class="bar"><i style="width:${done / batches * 100}%"></i></div><small>${done} / ${batches} batches ${t('passed', 'pasado')}</small></div>`)}
      ${path('study', CATEGORY.vocab.icon, 'Reviewer', t('Short lessons and questions with answers. No timer.', 'Maikling aralin at mga tanong na may sagot. Walang timer.'), t('Start reading', 'Magbasa'))}
      ${path('mix', CATEGORY.read.icon, 'Mock exam', t('A mix from every category, scored at the end.', 'Halo-halo sa lahat ng category, may score sa dulo.'), t('Take the exam', 'Mag-exam'))}
    </div>${foot()}`;
}

function batchButton(key, b) {
  const done = b < passed(key), locked = b > passed(key);
  const note = done ? t('Passed', 'Pasado') : locked ? 'Locked' : `${C[key].batches[b]} items`;
  return `<button class="batch ${done ? 'done' : ''}" data-a="batch" data-v="${key}" data-k="${b}"${locked ? ' disabled' : ''}><b>Batch ${b + 1}</b><small>${note}</small></button>`;
}
function home() {
  return `${nav()}<h2>Quiz</h2><p class="soft">${t(`Score ${S.target}% or higher on a batch to unlock the next one.`, `Maka-${S.target}% pataas sa isang batch para ma-unlock ang susunod.`)}</p>
    <div class="row">${select('timed', 'Timer', [['no', t('Off', 'Wala')], ['yes', t(`On (${S.secs} sec per item)`, `Meron (${S.secs} sec/item)`)]])}</div>
    <div class="grid">${Object.entries(C).map(([k, c]) => `<article class="sheet card"><span class="icon">${svg(CATEGORY[k].icon)}</span>
      <h3>${catName(k)}</h3><p>${CATEGORY[k][S.lang][1]}<br><b>${passed(k)} / ${c.batches.length} batches ${t('passed', 'pasado')}</b></p>
      <div class="batches">${c.batches.map((_, b) => batchButton(k, b)).join('')}</div></article>`).join('')}</div>
    <div class="sheet mock"><div><h3>Mixed mock exam</h3><span class="soft">${t('A mix from every category and batch.', 'Halo-halo mula sa lahat ng category at batch.')}</span></div>
      <button class="primary" data-a="mix">${t('Start mock exam', 'Simulan ang mock exam')}</button></div>${foot()}`;
}

// Read-only reviewer. Step 1: pick a category. Step 2: read it.
function study() {
  return C[S.topic] ? lessonPage(S.topic) : topicList();
}
function topicList() {
  return `${nav()}<h2>Reviewer</h2><p class="soft">${t('Choose a category to read. No score, no timer.', 'Pumili ng category na babasahin. Walang score, walang timer.')}</p>
    <div class="topics">${Object.keys(C).map(k => `<button class="topic" data-a="topic" data-v="${k}">
      <span class="icon">${svg(CATEGORY[k].icon)}</span>
      <span class="name"><b>${catName(k)}</b><small>${CATEGORY[k][S.lang][1]}</small></span>
      <span class="arrow">${svg('<path d="M9 5l7 7-7 7"/>')}</span></button>`).join('')}</div>${foot()}`;
}
function lessonPage(k) {
  const tl = S.lang === 'tl';
  // only unlocked batches, so locked questions stay new
  const unlocked = C[k].q.slice(0, C[k].batches.slice(0, passed(k) + 1).reduce((a, b) => a + b, 0));
  const tab = (v, label) => `<button data-a="readtab" data-v="${v}" aria-pressed="${S.readtab === v}">${label}</button>`;
  const lessons = () => LESSONS[k].map((l, i) => `<article class="sheet lesson"><span class="no">${i + 1}</span><div>
    <h3>${l[tl ? 1 : 0]}</h3><p>${l[tl ? 3 : 2]}</p>
    ${l[4] ? `<p class="example"><b>${t('Example', 'Halimbawa')}</b><br>${esc(l[4])}</p>` : ''}</div></article>`).join('');
  const answers = () => unlocked.map((d, i) => `<article class="sheet qa">${d[6] ? `<p class="passage">${esc(d[6])}</p>` : ''}
    <p class="question"><b>${i + 1}. ${esc(d[0])}</b></p>
    <p class="answer"><small>${t('Answer', 'Sagot')}</small>${esc(d[1])}</p>
    <p class="soft">${esc(explain([k, i]))}</p></article>`).join('');
  return `${nav()}<div class="reading">
    <button data-a="study">← ${t('All categories', 'Lahat ng category')}</button>
    <header><span class="icon">${svg(CATEGORY[k].icon)}</span><h2>${catName(k)}</h2></header>
    <div class="seg tabs">${tab('lessons', t('Lessons', 'Mga aralin'))}${tab('answers', `${t('Questions and answers', 'Tanong at sagot')} (${unlocked.length})`)}</div>
    ${S.readtab === 'answers' ? answers() : lessons()}
  </div>${foot()}`;
}

// One settings row: title, short note, and the control
const setting = (title, note, control) => `<div class="setting"><div><b>${title}</b><small>${note}</small></div>${control}</div>`;
// A row of buttons where one is selected
const choices = (key, options) => `<div class="seg" role="group">${options.map(([v, label]) =>
  `<button data-a="set" data-k="${key}" data-v="${v}" aria-pressed="${S[key] === v}">${label}</button>`).join('')}</div>`;
const swatches = () => `<div class="swatches" role="group">${['blue', 'green', 'purple', 'pink'].map(c =>
  `<button class="swatch ${c}" data-a="set" data-k="accent" data-v="${c}" aria-label="${c}" aria-pressed="${S.accent === c}"></button>`).join('')}</div>`;
const slider = (key, min, max) => `<div class="slider"><input type="range" id="${key}" min="${min}" max="${max}" step="0.05" value="${S[key]}" aria-label="${key}"><output>${(+S[key]).toFixed(2)}</output></div>`;
const group = (title, rows) => `<section class="sheet group"><h3>${title}</h3>${rows.join('')}</section>`;

function settings() {
  const onOff = () => [['on', 'On'], ['off', 'Off']];
  return `${nav()}<h2>Settings</h2><p class="soft">${t('Changes are saved on this device.', 'Naka-save ang mga pagbabago sa device na ito.')}</p>
    <div class="settings">
    ${group(t('Personal and display', 'Itsura'), [
      setting(t('Your name', 'Pangalan mo'), t('The mascot will greet you by name.', 'Babatiin ka ng mascot.'), `<input type="text" id="name" maxlength="20" value="${esc(S.name)}" placeholder="${t('Type your name', 'I-type ang pangalan')}" aria-label="Name">`),
      setting('Language', t('Buttons and explanations', 'Buttons at paliwanag'), choices('lang', [['en', 'English'], ['tl', 'Taglish']])),
      setting(t('Theme', 'Tema'), t('Auto follows your device.', 'Sumusunod sa device ang Auto.'), choices('theme', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])),
      setting(t('Color', 'Kulay'), t('Buttons and highlights', 'Buttons at highlights'), swatches()),
      setting(t('Text size', 'Laki ng text'), '', choices('text', [['small', 'Small'], ['normal', 'Normal'], ['large', 'Large']]))
    ])}
    ${group('Quiz', [
      setting(t('Number of items', 'Ilang items'), t('For the mock exam', 'Para sa mock exam'), choices('size', MOCK_SIZES.map(n => [n, n === 'all' ? t('All', 'Lahat') : n]))),
      setting('Timer', t('Submits automatically at zero', 'Kusang magsu-submit pag ubos'), choices('timed', [['no', 'Off'], ['yes', 'On']])),
      setting(t('Time per item', 'Oras bawat item'), t('Used when the timer is on', 'Gamit kapag naka-on ang timer'), choices('secs', [['45', '45s'], ['67', '67s'], ['90', '90s']])),
      setting(t('Target score', 'Target score'), t('Your personal goal', 'Sarili mong goal'), choices('target', [['75', '75%'], ['80', '80%'], ['85', '85%'], ['90', '90%']])),
      setting(t('Explanations', 'Paliwanag'), t('Shown with your results', 'Kasama ng results'), choices('explain', onOff()))
    ])}
    ${group(t('Mascot and voice', 'Mascot at boses'), [
      setting(t('Moving messages', 'Gumagalaw na mensahe'), t('Typing and changing text', 'Nagta-type at nagpapalit'), choices('motion', onOff())),
      ...(canSpeak ? [
        setting(t('Voice', 'Boses'), t('Reads the messages aloud', 'Binabasa ang mensahe'), choices('voice', onOff())),
        setting(t('Voice pitch', 'Taas ng boses'), t('Higher sounds girlier', 'Mas mataas, mas girly'), slider('pitch', 0.8, 2)),
        setting(t('Voice speed', 'Bilis ng boses'), '', slider('rate', 0.7, 1.5)),
        setting(t('Try it', 'Subukan'), t('Hear the current settings', 'Pakinggan ang settings'), `<button class="primary" data-a="test">${t('Test voice', 'I-test ang boses')}</button>`)
      ] : [])
    ])}
    <div class="row"><button data-a="reset">${t('Restore defaults', 'Ibalik sa default')}</button></div></div>${foot()}`;
}

function quiz() {
  const { set, at, ans } = S;
  const q = set[at], d = item(q.r), done = Object.keys(ans).length;
  const left = S.end ? clock(Math.max(0, Math.ceil((S.end - Date.now()) / 1000))) : t('No timer', 'Walang timer');
  return `<div class="row top"><button data-a="home">${t('Exit', 'Umalis')}</button><b>${at + 1} / ${set.length}</b><b id="time">${left}</b>
      <div class="bar"><i style="width:${done / set.length * 100}%"></i></div></div>
    <section class="sheet"><p class="soft">${catName(q.r[0])}</p>${d[6] ? `<p class="passage">${esc(d[6])}</p>` : ''}<p class="q">${esc(d[0])}</p>
    ${q.o.map((o, i) => `<button class="opt" data-a="pick" data-v="${o}" aria-pressed="${ans[at] === o}"><span class="dot">${'ABCD'[i]}</span><span>${esc(d[o + 1])}</span></button>`).join('')}</section>
    <div class="row actions"><button data-a="prev"${at ? '' : ' disabled'}>${t('Previous', 'Previous')}</button>
      <button data-a="next"${at < set.length - 1 ? '' : ' disabled'}>Next</button>
      <button class="primary push" data-a="ask">${t('Submit', 'I-submit')}</button></div>
    ${S.ask ? `<div class="sheet" role="alert"><p><b>${t('Submit now?', 'I-submit na?')}</b> ${set.length - done} ${t('items are unanswered.', 'pa ang walang sagot.')}</p>
      <div class="row"><button class="primary" data-a="submit">${t('Yes, check my answers', 'Oo, i-check na')}</button><button data-a="cancel">${t('Keep answering', 'Balik muna')}</button></div></div>` : ''}`;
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
    <div class="score ${pct >= +S.target ? 'pass' : 'fail'}">${score}/${set.length}</div>
    <h2>${pct.toFixed(1)}% · ${pct >= +S.target ? t(`You reached your ${S.target}% target. Great job!`, `Pasado sa ${S.target}% target mo. Galing!`) : t(`Below your ${S.target}% target. Review and try again.`, `Kulang pa sa ${S.target}% target mo. Review ulit, kaya yan.`)}</h2>
    <div class="sheet">${Object.entries(by).map(([k, [r, n]]) => `<div class="stat"><span>${catName(k)}</span><b>${r}/${n}</b><div class="bar"><i style="width:${r / n * 100}%"></i></div></div>`).join('')}</div>
    ${S.unlocked !== null && S.unlocked !== undefined ? `<div class="sheet mock" role="status"><b>${t(`Batch ${S.unlocked + 1} is now unlocked!`, `Na-unlock mo na ang Batch ${S.unlocked + 1}!`)}</b>
      <button class="primary" data-a="batch" data-v="${S.quiz}" data-k="${S.unlocked}">${t('Start it', 'Simulan')}</button></div>` : ''}
    <div class="row actions"><button class="primary" data-a="home">${t('Back to quiz', 'Bumalik sa quiz')}</button>${score < set.length ? `<button data-a="retry">${t('Retake missed items', 'Ulitin ang mga mali')}</button>` : ''}</div>
    <button class="primary details" data-a="details" aria-expanded="${!!S.details}">${S.details ? t('Hide answer details', 'Itago ang detalye') : t('View answers and details', 'Tingnan ang mga sagot at detalye')}</button>
    ${S.details ? `<div class="row">${tab('all', t('All', 'Lahat'))}${tab('wrong', t('Wrong and blank only', 'Mali at blangko lang'))}</div>
    ${shown.map(i => answerCard(i)).join('') || `<p class="sheet">${t('No mistakes. Perfect!', 'Walang mali. Perfect!')}</p>`}` : ''}`;
}

// One reviewed question: every choice, what you picked, the correct one, and why
function answerCard(i) {
  const q = S.set[i], d = item(q.r), mine = S.ans[i], ok = mine === 0;
  const choices = q.o.map((o, n) => {
    const tags = [o === 0 ? t('Correct answer', 'Tamang sagot') : '', o === mine ? t('Your answer', 'Sagot mo') : ''].filter(Boolean).join(' · ');
    const state = o === 0 ? 'right' : o === mine ? 'wrong' : '';
    return `<li class="${state}"><span class="dot">${'ABCD'[n]}</span><span>${esc(d[o + 1])}${tags ? `<small>${tags}</small>` : ''}</span></li>`;
  }).join('');
  return `<article class="sheet rev ${ok ? 'ok' : ''}">
    <p class="${ok ? 'pass' : 'fail'}"><b>${ok ? '✓ ' + t('Correct', 'Tama') : '✗ ' + (i in S.ans ? t('Wrong', 'Mali') : t('No answer', 'Walang sagot'))}</b></p>
    ${d[6] ? `<p class="passage">${esc(d[6])}</p>` : ''}<p><b>${i + 1}. ${esc(d[0])}</b></p>
    <ul class="choices">${choices}</ul>
    ${S.explain === 'on' ? `<p class="why"><b>${t('Explanation', 'Paliwanag')}:</b> ${esc(explain(q.r))}</p>` : ''}</article>`;
}

// ===== Talking mascot =====
// Browsers don't label voices as female or male, so we match known female voice names
const FEMALE = /female|blessica|rosa|samantha|zira|jenny|aria|ana\b|sonia|libby|karen|victoria|moira|tessa|hazel|susan|google us english|google filipino/i;
if (canSpeak) speechSynthesis.getVoices(); // some browsers load the list only after the first request

function pickVoice(lang) {
  const voices = speechSynthesis.getVoices();
  const female = prefix => voices.find(v => v.lang.toLowerCase().startsWith(prefix) && FEMALE.test(v.name));
  return (lang === 'tl' && (female('fil') || female('tl'))) || female('en') || null;
}

function speak(line, test) {
  if (!canSpeak || (S.voice !== 'on' && !test)) return;
  speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(line);
  const voice = pickVoice(S.lang);
  if (voice) speech.voice = voice;
  speech.lang = voice ? voice.lang : S.lang === 'tl' ? 'fil-PH' : 'en-US';
  speech.pitch = +S.pitch; // higher = girlier (0 to 2)
  speech.rate = +S.rate;
  speechSynthesis.speak(speech);
}

// Types the message letter by letter, pauses, then moves to the next one
setInterval(() => {
  const bubble = document.getElementById('say');
  if (!bubble) return;
  const line = message();
  if (typed === 0) speak(line);
  const still = calm.matches || S.motion === 'off';
  typed = still ? Math.max(typed + 1, line.length) : typed + 1;
  bubble.textContent = line.slice(0, typed);
  const talking = !still && typed < line.length;
  const speaking = canSpeak && S.voice === 'on' && speechSynthesis.speaking;
  document.querySelector('.student').classList.toggle('talking', talking || speaking);
  if (S.motion === 'on' && typed > line.length + 70 && !speaking) {
    cheer = (cheer + 1) % CHEERS.length;
    typed = 0;
  }
}, 50);

// ===== Rendering and events =====
const PAGES = { front, home, study, settings, quiz, results };
function render() {
  applySettings();
  app.innerHTML = (PAGES[S.view] || front)();
}
function go() {
  if (canSpeak) speechSynthesis.cancel();
  typed = 0;
  save(); render(); scrollTo(0, 0);
}

app.addEventListener('click', e => {
  const button = e.target.closest('[data-a]');
  if (!button) return;
  const { a, k, v } = button.dataset;
  if (a === 'mix') return start('mix');
  if (a === 'batch') return startBatch(v, +k);
  if (a === 'topic') { S.topic = v; S.readtab = 'lessons'; return go(); }
  if (a === 'readtab') S.readtab = v;
  if (a === 'retry') return start('retry', shuffle(S.set.filter((_, i) => S.ans[i] !== 0).map(q => q.r)));
  if (a === 'submit') return submit();
  if (a === 'study') { S.topic = ''; S.view = a; return go(); }
  if (a === 'front' || a === 'home' || a === 'settings') { S.view = a; return go(); }
  if (a === 'prev' || a === 'next' || a === 'jump') {
    S.at = a === 'jump' ? +v : S.at + (a === 'next' ? 1 : -1);
    S.ask = false;
    return go();
  }
  if (a === 'set') {
    S[k] = v;
    if (k === 'voice' && v === 'off' && canSpeak) speechSynthesis.cancel();
  }
  if (a === 'test') return speak(message(), true);
  if (a === 'reset') S = { ...DEFAULTS, view: 'settings', passed: S.passed }; // keeps unlocked batches
  if (a === 'voice') {
    S.voice = S.voice === 'on' ? 'off' : 'on';
    if (S.voice === 'off') speechSynthesis.cancel();
    typed = 0; // say the current message again from the start
  }
  if (a === 'pick') return pick(+v);
  if (a === 'details') S.details = !S.details;
  if (a === 'filter') S.filter = v;
  if (a === 'ask') S.ask = true;
  if (a === 'cancel') S.ask = false;
  save();
  render();
  if (a === 'ask') app.querySelector('[role=alert]').scrollIntoView({ block: 'center' });
});
app.addEventListener('change', e => {
  if (!['SELECT', 'INPUT'].includes(e.target.tagName)) return;
  S[e.target.id] = e.target.value.trim();
  save();
  if (e.target.id === 'pitch' || e.target.id === 'rate') e.target.nextElementSibling.textContent = (+e.target.value).toFixed(2);
  else if (e.target.id !== 'name') render();
});
addEventListener('keydown', e => {
  if (S.view !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toLowerCase(), i = 'abcd'.indexOf(key);
  if (key.length === 1 && i >= 0) pick(S.set[S.at].o[i]);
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

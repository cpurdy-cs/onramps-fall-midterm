(function () {
  'use strict';

  const css = document.createElement('style');
  css.textContent = `
    :root {
      --bg:#0f172a; --panel:#1e293b; --panel2:#273549; --border:#334155;
      --text:#f8fafc; --muted:#94a3b8; --accent:#38bdf8; --accent2:#818cf8;
      --gold:#fbbf24; --green:#22c55e; --greenBg:rgba(34,197,94,.16);
      --red:#f87171; --code:#0b1120;
      --mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;
    }
    * { box-sizing:border-box; }
    button, input, select { font:inherit; }
    button {
      cursor:pointer; border:1px solid var(--border); background:var(--panel2);
      color:var(--text); border-radius:10px; padding:.55rem 1rem; font-weight:600;
    }
    button:hover:not(:disabled) { background:#334155; border-color:#475569; }
    button:disabled { opacity:.45; cursor:not-allowed; }
    button.primary { background:var(--accent); color:#082f49; border-color:var(--accent); }
    button.primary:hover:not(:disabled) { background:#7dd3fc; }
    button.gold { background:rgba(251,191,36,.18); color:var(--gold); border-color:rgba(251,191,36,.5); }
    button.green { background:var(--green); color:#052e16; border-color:var(--green); }
    .hdr { display:flex; align-items:center; gap:.6rem; flex-wrap:wrap; }
    .pill { font-size:.85rem; color:var(--muted); background:var(--panel); border:1px solid var(--border); padding:.35rem .75rem; border-radius:999px; }
    .grid2 { display:grid; grid-template-columns:1.1fr 1fr; gap:1.25rem; }
    @media (max-width:960px) { .grid2 { grid-template-columns:1fr; } }
    .card { background:var(--panel); border:1px solid var(--border); border-radius:16px; padding:1.35rem 1.5rem; margin-bottom:1.1rem; }
    .card h2 { margin:0 0 .35rem; font-size:1.3rem; }
    .muted { color:var(--muted); margin:0 0 1rem; line-height:1.45; }
    .list { display:flex; flex-direction:column; gap:.55rem; margin-bottom:.9rem; }
    .row { display:flex; gap:.5rem; align-items:center; }
    .row input { flex:1; background:var(--code); border:1px solid var(--border); color:var(--text); border-radius:8px; padding:.55rem .8rem; font-weight:600; }
    .modes { display:grid; grid-template-columns:1fr 1fr; gap:.75rem; margin-bottom:1rem; }
    .mode { text-align:left; padding:.9rem 1rem; background:var(--code); border:2px solid var(--border); border-radius:12px; }
    .mode.on { border-color:var(--accent); background:rgba(56,189,248,.1); }
    .mode strong { display:block; font-size:1.05rem; margin-bottom:.25rem; }
    .mode span { font-size:.88rem; color:var(--muted); font-weight:400; display:block; }
    .srow { display:flex; align-items:center; justify-content:space-between; gap:1rem; padding:.65rem 0; border-top:1px solid var(--border); }
    .chips { display:flex; flex-wrap:wrap; gap:.45rem; margin-top:.75rem; max-height:210px; overflow-y:auto; }
    .chip { font-size:.82rem; padding:.35rem .65rem; border-radius:8px; background:var(--code); border:1px solid var(--border); color:var(--muted); }
    .chip.on { border-color:var(--accent); color:var(--text); background:rgba(56,189,248,.14); }
    .sectors { display:grid; grid-template-columns:repeat(4,1fr); gap:.85rem; margin-bottom:1.1rem; }
    @media (max-width:900px) { .sectors { grid-template-columns:repeat(2,1fr); } }
    .sec { background:var(--panel); border:2px solid var(--border); border-radius:14px; padding:.85rem 1rem; text-align:left; }
    .sec.on { border-color:var(--accent); box-shadow:0 0 0 2px rgba(56,189,248,.25); }
    .sec strong { font-size:1.02rem; display:block; margin-bottom:.2rem; }
    .sec span { font-size:.82rem; color:var(--muted); display:block; }
    .shdr { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; }
    .badges { display:flex; align-items:center; gap:.6rem; flex-wrap:wrap; }
    .badge { padding:.35rem .75rem; border-radius:8px; font-weight:700; font-size:.9rem; background:var(--panel2); border:1px solid var(--border); }
    .badge.pts { background:rgba(56,189,248,.16); color:var(--accent); border-color:rgba(56,189,248,.4); }
    .badge.boss { background:rgba(251,191,36,.2); color:var(--gold); border-color:rgba(251,191,36,.55); }
    .badge.type { color:#c7d2fe; background:rgba(129,140,248,.15); border-color:rgba(129,140,248,.4); }
    .tbox { display:flex; align-items:center; gap:.5rem; background:var(--code); border:1px solid var(--border); padding:.35rem .75rem; border-radius:12px; }
    .clock { font-family:var(--mono); font-size:1.55rem; font-weight:800; min-width:4.3rem; text-align:center; color:var(--accent); }
    .clock.warn { color:var(--gold); }
    .clock.exp { color:var(--red); }
    .tbar { height:6px; background:var(--code); border-radius:999px; overflow:hidden; margin:.75rem 0 1rem; }
    .tfill { height:100%; background:linear-gradient(90deg,var(--accent),var(--accent2)); transition:width .25s linear; }
    .prompt { font-size:1.45rem; font-weight:700; line-height:1.35; margin:0 0 1rem; }
    .sbody { display:grid; grid-template-columns:1.15fr 1fr; gap:1.25rem; align-items:start; }
    .sbody.one { grid-template-columns:1fr; }
    @media (max-width:1024px) { .sbody { grid-template-columns:1fr; } }
    .cpanel { background:var(--code); border:1px solid var(--border); border-radius:12px; overflow:hidden; }
    .clabel { background:#131c31; color:var(--muted); font-size:.8rem; font-weight:700; text-transform:uppercase; letter-spacing:.06em; padding:.45rem .9rem; border-bottom:1px solid var(--border); }
    pre { margin:0; padding:1rem 1.15rem; font-family:var(--mono); font-size:1.25rem; line-height:1.5; overflow-x:auto; white-space:pre-wrap; word-break:break-word; }
    .syntax-keyword { color:#c084fc; font-weight:700; }
    .syntax-builtin { color:#38bdf8; }
    .syntax-string  { color:#4ade80; }
    .syntax-number  { color:#fbbf24; }
    .syntax-comment { color:#64748b; font-style:italic; }
    .choices { display:grid; grid-template-columns:1fr 1fr; gap:.75rem; }
    .choices.stack { grid-template-columns:1fr; }
    @media (max-width:760px) { .choices { grid-template-columns:1fr; } }
    .choice { display:flex; align-items:flex-start; gap:.85rem; background:var(--code); border:2px solid var(--border); border-radius:12px; padding:.85rem 1rem; }
    .choice.ok { border-color:var(--green); background:var(--greenBg); }
    .choice.dim { opacity:.45; }
    .letter { flex-shrink:0; width:2.1rem; height:2.1rem; border-radius:8px; background:var(--panel2); border:1px solid var(--border); display:grid; place-items:center; font-weight:800; font-size:1.05rem; color:var(--accent); }
    .choice.ok .letter { background:var(--green); color:#052e16; border-color:var(--green); }
    .choice pre { padding:.1rem 0 0; font-size:1.15rem; line-height:1.4; }
    .fbox { background:var(--code); border:2px dashed var(--border); border-radius:12px; padding:1.25rem; text-align:center; color:var(--muted); font-size:1.1rem; }
    .fbox strong { color:var(--text); display:block; font-size:1.2rem; margin-bottom:.35rem; }
    .bgrp { background:var(--code); border:1px solid var(--border); border-radius:12px; padding:.75rem .95rem; margin-bottom:.65rem; }
    .btitle { font-weight:700; color:var(--accent); margin-bottom:.45rem; font-size:.98rem; }
    .bopts { display:flex; flex-wrap:wrap; gap:.5rem; }
    .bpill { background:var(--panel); border:1px solid var(--border); border-radius:8px; padding:.35rem .65rem; font-family:var(--mono); font-size:1rem; }
    .bpill.ok { border-color:var(--green); background:var(--greenBg); color:#86efac; font-weight:700; }
    .banner { margin-top:1rem; border-radius:12px; padding:1rem 1.2rem; border:1px solid var(--border); }
    .banner.hint { background:rgba(251,191,36,.12); border-color:rgba(251,191,36,.45); }
    .banner.hint h3 { margin:0 0 .3rem; color:var(--gold); font-size:1.05rem; }
    .banner.rev { background:rgba(34,197,94,.12); border-color:rgba(34,197,94,.5); }
    .banner.rev h3 { margin:0 0 .45rem; color:#4ade80; font-size:1.15rem; }
    .rans { background:var(--code); border:1px solid rgba(34,197,94,.4); border-radius:8px; padding:.65rem .9rem; margin-bottom:.6rem; }
    .rans pre { padding:0; font-size:1.25rem; color:#86efac; font-weight:700; }
    .banner p { margin:.35rem 0 0; font-size:1.05rem; line-height:1.45; }
    .abar { display:flex; align-items:center; justify-content:space-between; gap:.75rem; flex-wrap:wrap; margin-top:1.1rem; padding-top:1rem; border-top:1px solid var(--border); }
    .agrp { display:flex; gap:.65rem; flex-wrap:wrap; }
    .board { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:.85rem; }
    .tcard { background:var(--panel); border:2px solid var(--border); border-radius:14px; padding:.85rem 1rem; display:flex; flex-direction:column; gap:.55rem; }
    .tcard.turn { border-color:var(--accent2); }
    .tcard.oc { border-color:var(--gold); box-shadow:0 0 0 2px rgba(251,191,36,.22); }
    .ttop { display:flex; justify-content:space-between; align-items:baseline; gap:.5rem; }
    .tname { font-weight:700; font-size:1.08rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .ttag { font-size:.72rem; text-transform:uppercase; color:#c7d2fe; background:rgba(129,140,248,.2); padding:.15rem .45rem; border-radius:5px; }
    .tscore { font-family:var(--mono); font-size:2rem; font-weight:800; line-height:1.1; }
    .tctrls { display:flex; gap:.4rem; }
    .tctrls button { padding:.35rem .6rem; font-size:.85rem; flex:1; }
    .tctrls button.yes { background:var(--green); color:#052e16; border-color:var(--green); }
    .tctrls button.no { background:var(--red); color:#450a0a; border-color:var(--red); }
    table { width:100%; border-collapse:collapse; margin-top:.75rem; }
    th, td { text-align:left; padding:.65rem .8rem; border-bottom:1px solid var(--border); }
    th { color:var(--muted); font-size:.85rem; text-transform:uppercase; }
    .kbd { font-family:var(--mono); font-size:.78rem; background:var(--code); border:1px solid var(--border); padding:.1rem .4rem; border-radius:5px; color:var(--muted); }
  `;
  document.head.appendChild(css);

  const app = document.getElementById('app');
  const hdr = document.getElementById('header-controls');
  hdr.className = 'hdr';

  const SECTORS = [
    { id: 'ops', title: '1. Operators & Formatting', desc: 'Arithmetic, assignment, print, f-strings', ids: ['EM_01', 'EM_02', 'EM_03', 'EM_04', 'EM_05', 'EM_06'] },
    { id: 'fn',  title: '2. Functions & Return',     desc: 'Parameters, return vs print, 10-pt builders', ids: ['EM_07', 'EM_08', 'EM_09'] },
    { id: 'if',  title: '3. Conditionals & Logic',   desc: 'if-elif-else, independent ifs, simulations', ids: ['EM_10', 'EM_11', 'EM_12'] },
    { id: 'lp',  title: '4. Loops & Patterns',       desc: 'for/while tracing, nested grids', ids: ['EM_13', 'EM_14', 'EM_15', 'EM_16'] }
  ];
  const NAMES = ['Syntax Error', 'Infinite Loop', 'Off-By-One', 'Zero Index', 'Null Pointer', 'Stack Overflow', 'Edge Case', 'Runtime Panic'];
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const st = {
    screen: 'setup', mode: 'sectors', timerSec: 60, sound: true,
    topics: new Set(),
    teams: [
      { id: 1, name: 'Team 1', score: 0 },
      { id: 2, name: 'Team 2', score: 0 },
      { id: 3, name: 'Team 3', score: 0 },
      { id: 4, name: 'Team 4', score: 0 }
    ],
    nextId: 5, turn: 0, round: 0, sector: null, q: null, topic: null,
    hint: false, rev: false, oc: {}, res: {}, stats: {},
    left: 60, max: 60, running: false, iv: null
  };

  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&', '<': '<', '>': '>', '"': '"', "'": ''' }[c]));

  function highlight(code) {
    const re = /(#[^\n]*|\b(?:if|elif|else|for|while|in|not|and|or|def|return|import|as|True|False|None|break|continue)\b|\b(?:print|range|int|str|float|round|input)\b|\b\d+(?:\.\d+)?\b|(?:f)?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g;
    let out = '', last = 0;
    for (const m of code.matchAll(re)) {
      out += esc(code.slice(last, m.index));
      const t = m[0];
      const c = t.startsWith('#') ? 'comment' : /^(f?"|')/.test(t) ? 'string' : /^\d/.test(t) ? 'number' : /^(print|range|int|str|float|round|input)$/.test(t) ? 'builtin' : 'keyword';
      out += `<span class="syntax-${c}">${esc(t)}</span>`;
      last = m.index + t.length;
    }
    return out + esc(code.slice(last));
  }

  function beep(freq, dur) {
    if (!st.sound) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) {}
  }

  function stopTimer() {
    st.running = false;
    if (st.iv) { clearInterval(st.iv); st.iv = null; }
  }

  function startTimer() {
    if (st.timerSec === 0 || st.left <= 0) return;
    stopTimer();
    st.running = true;
    st.iv = setInterval(() => {
      if (st.left > 0) {
        st.left--;
        if (st.left <= 5 && st.left > 0) beep(440, 0.08);
        if (st.left === 0) { stopTimer(); beep(260, 0.35); }
        syncTimer();
      }
    }, 1000);
    syncTimer();
  }

  function fmt(sec) { return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }

  function syncTimer() {
    const c = document.getElementById('clock'), b = document.getElementById('tfill'), t = document.getElementById('ttog');
    if (c) {
      c.textContent = st.timerSec === 0 ? '∞' : fmt(st.left);
      c.className = 'clock' + (st.timerSec > 0 && st.left === 0 ? ' exp' : st.timerSec > 0 && st.left <= 10 ? ' warn' : '');
    }
    if (b) b.style.width = (st.timerSec === 0 ? 100 : Math.max(0, (st.left / st.max) * 100)) + '%';
    if (t) t.textContent = st.running ? 'Pause' : 'Start';
  }

  function commitScores() {
    if (!st.q || !st.topic) return;
    const pts = st.topic.points;
    let hits = 0;
    st.teams.forEach(t => {
      const r = st.res[t.id], o = !!st.oc[t.id];
      if (r === 'hit') { t.score += o ? pts * 2 : pts; hits++; }
      else if (r === 'miss' && o) { t.score -= pts; }
    });
    if (!st.stats[st.topic.id]) st.stats[st.topic.id] = { played: 0, hits: 0, teams: 0 };
    st.stats[st.topic.id].played++;
    st.stats[st.topic.id].hits += hits;
    st.stats[st.topic.id].teams += st.teams.length;
  }

  function nextQuestion(ids) {
    const B = window.ReviewBank;
    if (st.q && st.rev) { commitScores(); st.turn = (st.turn + 1) % st.teams.length; }
    const pool = B.topics.filter(t => ids.includes(t.id));
    const topic = pool[Math.floor(Math.random() * pool.length)];
    st.round++;
    st.topic = topic;
    st.q = B.make(topic, Math.floor(Math.random() * topic.generators.length));
    st.hint = false; st.rev = false; st.oc = {}; st.res = {};
    st.max = st.timerSec + (topic.id === 'EM_09' && st.timerSec > 0 ? 30 : 0);
    st.left = st.max;
    stopTimer();
    if (st.timerSec > 0) startTimer();
    render();
  }

  function renderHeader() {
    if (st.screen === 'setup') {
      hdr.innerHTML = `<span class="pill">Projector + Team Whiteboards</span><a href="index.html" style="color:#94a3b8;font-size:.9rem;text-decoration:none">← Student Review</a>`;
      return;
    }
    hdr.innerHTML = `<span class="pill">Round ${st.round}</span><button id="bsnd">${st.sound ? 'Sound: On' : 'Sound: Off'}</button><button id="bend">Class Breakdown</button><button id="bset">Setup</button>`;
    document.getElementById('bsnd').onclick = () => { st.sound = !st.sound; renderHeader(); };
    document.getElementById('bend').onclick = () => { if (st.q && st.rev) { commitScores(); st.q = null; } stopTimer(); st.screen = 'summary'; render(); };
    document.getElementById('bset').onclick = () => { stopTimer(); st.screen = 'setup'; render(); };
  }

  function renderSetup() {
    const B = window.ReviewBank;
    app.innerHTML = `<div class="grid2">
      <section class="card">
        <h2>1. Classroom Teams</h2>
        <p class="muted">Every team solves every round simultaneously on mini-whiteboards so nobody waits around between turns.</p>
        <div class="list">${st.teams.map((t, i) => `<div class="row">
          <input type="text" data-t="${t.id}" value="${esc(t.name)}" maxlength="24" aria-label="Team ${i + 1}">
          ${st.teams.length > 2 ? `<button data-rm="${t.id}">✕</button>` : ''}
        </div>`).join('')}</div>
        <div class="agrp">
          <button id="badd" ${st.teams.length >= 8 ? 'disabled' : ''}>+ Add Team</button>
          <button id="brnd">Randomize CS Names</button>
        </div>
      </section>
      <section class="card">
        <h2>2. Game Format & Timer</h2>
        <p class="muted">Standard topics award <strong>6 pts</strong>; <code>EM_09</code> function builders trigger <strong>10-pt Boss Rounds</strong>.</p>
        <div class="modes">
          <button class="mode ${st.mode === 'sectors' ? 'on' : ''}" id="msec"><strong>Sector Capture</strong><span>Teams take turns picking which of the 4 midterm sectors the whole class solves next.</span></button>
          <button class="mode ${st.mode === 'gauntlet' ? 'on' : ''}" id="mgau"><strong>Mixed Gauntlet</strong><span>Draws random questions across your selected learning outcomes.</span></button>
        </div>
        <div class="srow">
          <div><strong>Round Timer</strong><div style="font-size:.85rem;color:var(--muted)">Boss rounds automatically add +30s</div></div>
          <select id="tsel" style="background:var(--code);color:var(--text);border:1px solid var(--border);padding:.45rem .75rem;border-radius:8px">
            <option value="45" ${st.timerSec === 45 ? 'selected' : ''}>45 seconds</option>
            <option value="60" ${st.timerSec === 60 ? 'selected' : ''}>60 seconds</option>
            <option value="90" ${st.timerSec === 90 ? 'selected' : ''}>90 seconds</option>
            <option value="120" ${st.timerSec === 120 ? 'selected' : ''}>2 minutes</option>
            <option value="0" ${st.timerSec === 0 ? 'selected' : ''}>No timer</option>
          </select>
        </div>
        ${st.mode === 'gauntlet' ? `<div style="margin-top:.5rem">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>Active Outcomes (${st.topics.size}/${B.topics.length})</strong>
            <div class="agrp"><button id="sall" style="padding:.25rem .6rem;font-size:.8rem">All</button><button id="snon" style="padding:.25rem .6rem;font-size:.8rem">None</button></div>
          </div>
          <div class="chips">${B.topics.map(t => `<button class="chip ${st.topics.has(t.id) ? 'on' : ''}" data-top="${t.id}">${esc(t.id)} · ${esc(t.name)}</button>`).join('')}</div>
        </div>` : ''}
        <div style="margin-top:1.25rem;display:flex;justify-content:flex-end">
          <button class="primary" id="bgo" style="font-size:1.1rem;padding:.75rem 1.5rem" ${st.mode === 'gauntlet' && st.topics.size === 0 ? 'disabled' : ''}>Launch Whiteboard Game →</button>
        </div>
      </section>
    </div>`;

    app.querySelectorAll('input[data-t]').forEach(el => { el.oninput = () => { const t = st.teams.find(x => x.id === Number(el.dataset.t)); if (t) t.name = el.value; }; });
    app.querySelectorAll('button[data-rm]').forEach(el => { el.onclick = () => { st.teams = st.teams.filter(x => x.id !== Number(el.dataset.rm)); renderSetup(); }; });
    document.getElementById('badd').onclick = () => { if (st.teams.length < 8) { st.teams.push({ id: st.nextId, name: `Team ${st.nextId}`, score: 0 }); st.nextId++; renderSetup(); } };
    document.getElementById('brnd').onclick = () => { const s = [...NAMES].sort(() => Math.random() - 0.5); st.teams.forEach((t, i) => { t.name = s[i % s.length]; }); renderSetup(); };
    document.getElementById('msec').onclick = () => { st.mode = 'sectors'; renderSetup(); };
    document.getElementById('mgau').onclick = () => { st.mode = 'gauntlet'; renderSetup(); };
    document.getElementById('tsel').onchange = e => { st.timerSec = Number(e.target.value); };
    if (st.mode === 'gauntlet') {
      document.getElementById('sall').onclick = () => { B.topics.forEach(t => st.topics.add(t.id)); renderSetup(); };
      document.getElementById('snon').onclick = () => { st.topics.clear(); renderSetup(); };
      app.querySelectorAll('button[data-top]').forEach(el => { el.onclick = () => { const id = el.dataset.top; if (st.topics.has(id)) st.topics.delete(id); else st.topics.add(id); renderSetup(); }; });
    }
    document.getElementById('bgo').onclick = () => {
      st.teams.forEach((t, i) => { t.name = t.name.trim() || `Team ${i + 1}`; t.score = 0; });
      st.turn = 0; st.round = 0; st.stats = {}; st.q = null; st.screen = 'play';
      if (st.mode === 'gauntlet') nextQuestion([...st.topics]);
      else { st.sector = SECTORS[0]; nextQuestion(SECTORS[0].ids); }
    };
  }

  function renderOptions(q) {
    if (q.type === 'mc' || q.type === 'multi') {
      const stack = q.options.some(o => o.includes('\n') || o.length > 38);
      return `<div class="choices ${stack ? 'stack' : ''}">${q.options.map((o, i) => {
        const ok = q.type === 'mc' ? q.answer === o : q.answer.includes(o);
        return `<div class="choice${st.rev ? (ok ? ' ok' : ' dim') : ''}"><span class="letter">${ABC[i]}</span><pre>${esc(o)}</pre></div>`;
      }).join('')}</div>`;
    }
    if (q.type === 'drop' && q.order) {
      const pool = q.fields[0].options;
      const ord = q.answer.map(a => ABC[pool.indexOf(a)]);
      return `<div>
        <div style="font-size:.92rem;color:var(--muted);margin-bottom:.55rem">Write the letter order on your whiteboard (e.g., <code>B, A, C</code>):</div>
        <div class="choices stack">${pool.map((ln, i) => `<div class="choice"><span class="letter">${ABC[i]}</span><pre>${esc(ln)}</pre></div>`).join('')}</div>
        ${st.rev ? `<div style="margin-top:.65rem;color:#86efac;font-weight:700">Correct order: ${ord.join(' → ')}</div>` : ''}
      </div>`;
    }
    if (q.type === 'drop') {
      return `<div>${q.fields.map((f, i) => `<div class="bgrp">
        <div class="btitle">${i + 1}. ${esc(f.label)}</div>
        <div class="bopts">${f.options.map((o, j) => `<span class="bpill ${st.rev && o === f.answer ? 'ok' : ''}"><strong>${ABC[j]}:</strong> ${esc(o)}</span>`).join('')}</div>
      </div>`).join('')}</div>`;
    }
    return `<div class="fbox"><strong>Write the exact ${q.multiline ? 'multi-line output' : 'value or output'} on your whiteboard</strong><span>${q.multiline ? 'Preserve line breaks and spacing.' : 'Do not add quotes unless the code prints them.'}</span></div>`;
  }

  function formatAnswer(q) {
    if (q.type === 'mc') return `Option ${ABC[q.options.indexOf(q.answer)]}:\n${q.answer}`;
    if (q.type === 'multi') return q.answer.map(a => `[${ABC[q.options.indexOf(a)]}] ${a}`).join('\n');
    if (q.type === 'drop' && q.order) return q.answer.join('\n');
    if (q.type === 'drop') return q.fields.map((f, i) => `${i + 1}. ${f.label}: ${q.answer[i]}`).join('\n');
    return q.answer;
  }

  function renderPlay() {
    const q = st.q, top = st.topic, boss = top.id === 'EM_09', active = st.teams[st.turn];
    const labels = { mc: 'Multiple Choice · Write Letter', multi: 'Select All That Apply · Write Letters', fill: 'Free Response · Exact Trace', drop: q.order ? 'Arrange Lines · Write Order' : 'Complete the Code · Fill Blanks' };
    const leftCol = Boolean(q.code || q.target !== undefined);

    app.innerHTML = `
      ${st.mode === 'sectors' ? `<div class="sectors">${SECTORS.map(s => `<button class="sec ${st.sector?.id === s.id ? 'on' : ''}" data-sec="${s.id}"><strong>${esc(s.title)}</strong><span>${esc(s.desc)}</span></button>`).join('')}</div>` : ''}
      <section class="card">
        <div class="shdr">
          <div class="badges">
            <span class="badge ${boss ? 'boss' : 'pts'}">${boss ? '★ 10 PTS · BOSS ROUND' : `${top.points} PTS`}</span>
            <span class="badge type">${labels[q.type]}</span>
            ${st.rev ? `<span class="badge">${esc(top.id)} · ${esc(top.name)}</span>` : `<span class="badge" style="color:var(--muted)">Outcome hidden until reveal</span>`}
          </div>
          <div class="tbox">
            <span class="clock" id="clock">${st.timerSec === 0 ? '∞' : fmt(st.left)}</span>
            ${st.timerSec > 0 ? `<button id="ttog" style="padding:.35rem .65rem;font-size:.85rem">${st.running ? 'Pause' : 'Start'}</button><button id="tplus" style="padding:.35rem .55rem;font-size:.85rem">+15s</button>` : ''}
          </div>
        </div>
        <div class="tbar"><div class="tfill" id="tfill" style="width:100%"></div></div>
        <div class="prompt">${esc(q.prompt)}</div>
        <div class="sbody ${leftCol ? '' : 'one'}">
          ${leftCol ? `<div style="display:flex;flex-direction:column;gap:.85rem">
            ${q.code ? `<div class="cpanel"><div class="clabel">Python Code</div><pre>${highlight(q.code)}</pre></div>` : ''}
            ${q.target !== undefined ? `<div class="cpanel"><div class="clabel">Required Output</div><pre>${esc(q.target)}</pre></div>` : ''}
          </div>` : ''}
          <div>${renderOptions(q)}</div>
        </div>
        ${st.hint && !st.rev ? `<div class="banner hint"><h3>Hint Deployed</h3><p>${esc(window.ReviewBank.hint(q))}</p></div>` : ''}
        ${st.rev ? `<div class="banner rev"><h3>Correct Answer</h3><div class="rans"><pre>${esc(formatAnswer(q))}</pre></div><p>${esc(q.explanation)}</p></div>` : ''}
        <div class="abar">
          <div class="agrp">
            ${!st.rev
              ? `<button class="gold" id="bhint" ${st.hint ? 'disabled' : ''}>Deploy Hint <span class="kbd">H</span></button><button class="primary" id="brev">Reveal Answer <span class="kbd">R</span></button>`
              : `<button class="green" id="ball">Mark All Correct</button><button class="primary" id="bnxt">${st.mode === 'sectors' ? `Next Round (${esc(st.teams[(st.turn + 1) % st.teams.length].name)}'s Pick)` : 'Next Question'} <span class="kbd">N</span></button>`}
          </div>
          <div style="color:var(--muted);font-size:.88rem">
            ${st.mode === 'sectors' ? `Sector selector: <strong style="color:var(--text)">${esc(active.name)}</strong> (All teams play!)` : `Hotkeys: <span class="kbd">Space</span> Timer · <span class="kbd">H</span> Hint · <span class="kbd">R</span> Reveal · <span class="kbd">N</span> Next`}
          </div>
        </div>
      </section>
      <section class="board">${st.teams.map((t, i) => {
        const o = !!st.oc[t.id], r = st.res[t.id];
        const d = r === 'hit' ? (o ? top.points * 2 : top.points) : (r === 'miss' && o ? -top.points : 0);
        return `<div class="tcard ${st.mode === 'sectors' && i === st.turn ? 'turn' : ''} ${o ? 'oc' : ''}">
          <div class="ttop"><span class="tname" title="${esc(t.name)}">${esc(t.name)}</span>${st.mode === 'sectors' && i === st.turn ? `<span class="ttag">Picks Sector</span>` : ''}</div>
          <div class="tscore">${t.score + d}${d !== 0 ? `<span style="font-size:1rem;color:${d > 0 ? 'var(--green)' : 'var(--red)'}"> (${d > 0 ? '+' + d : d})</span>` : ''}</div>
          <div class="tctrls">${!st.rev
            ? `<button class="${o ? 'gold' : ''}" data-oc="${t.id}">${o ? '⚡ Overclocked (2x)' : '⚡ Overclock'}</button>`
            : `<button class="${r === 'hit' ? 'yes' : ''}" data-hit="${t.id}">✓ +${o ? top.points * 2 : top.points}</button><button class="${r === 'miss' ? 'no' : ''}" data-miss="${t.id}">✗ ${o ? '-' + top.points : '0'}</button>`}</div>
        </div>`;
      }).join('')}</section>`;

    syncTimer();
    if (st.mode === 'sectors') {
      app.querySelectorAll('button[data-sec]').forEach(el => { el.onclick = () => { st.sector = SECTORS.find(s => s.id === el.dataset.sec); nextQuestion(st.sector.ids); }; });
    }
    if (st.timerSec > 0) {
      document.getElementById('ttog').onclick = () => { if (st.running) stopTimer(); else startTimer(); syncTimer(); };
      document.getElementById('tplus').onclick = () => { st.left += 15; st.max = Math.max(st.max, st.left); syncTimer(); };
    }
    if (!st.rev) {
      document.getElementById('bhint').onclick = () => { st.hint = true; beep(660, 0.1); renderPlay(); };
      document.getElementById('brev').onclick = () => { stopTimer(); st.rev = true; beep(780, 0.16); renderPlay(); };
      app.querySelectorAll('button[data-oc]').forEach(el => { el.onclick = () => { const id = Number(el.dataset.oc); st.oc[id] = !st.oc[id]; renderPlay(); }; });
    } else {
      document.getElementById('ball').onclick = () => { st.teams.forEach(t => { st.res[t.id] = 'hit'; }); renderPlay(); };
      document.getElementById('bnxt').onclick = () => { nextQuestion(st.mode === 'sectors' ? st.sector.ids : [...st.topics]); };
      app.querySelectorAll('button[data-hit]').forEach(el => { el.onclick = () => { const id = Number(el.dataset.hit); st.res[id] = st.res[id] === 'hit' ? null : 'hit'; renderPlay(); }; });
      app.querySelectorAll('button[data-miss]').forEach(el => { el.onclick = () => { const id = Number(el.dataset.miss); st.res[id] = st.res[id] === 'miss' ? null : 'miss'; renderPlay(); }; });
    }
  }

  function renderSummary() {
    const ranked = [...st.teams].sort((a, b) => b.score - a.score);
    const played = window.ReviewBank.topics.filter(t => st.stats[t.id]);
    app.innerHTML = `<div class="grid2">
      <section class="card">
        <h2>Final Standings</h2>
        <p class="muted">Completed ${st.round} round${st.round === 1 ? '' : 's'}.</p>
        <div class="list">${ranked.map((t, i) => `<div class="choice ${i === 0 ? 'ok' : ''}" style="align-items:center;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:.85rem"><span class="letter">#${i + 1}</span><strong style="font-size:1.2rem">${esc(t.name)}</strong></div>
          <span style="font-family:var(--mono);font-size:1.5rem;font-weight:800">${t.score} pts</span>
        </div>`).join('')}</div>
        <button class="primary" id="bagain">Play Again</button>
      </section>
      <section class="card">
        <h2>Class Accuracy by Midterm Outcome</h2>
        <p class="muted">Use outcomes with lower whiteboard hit rates for a quick mini-lesson before exam day.</p>
        ${played.length ? `<table><thead><tr><th>Outcome</th><th>Rounds</th><th>Hit Rate</th></tr></thead><tbody>${played.map(t => {
          const s = st.stats[t.id], pct = Math.round((s.hits / s.teams) * 100);
          return `<tr><td><strong>${esc(t.id)}</strong> · ${esc(t.name)}</td><td>${s.played}</td><td><strong>${pct}%</strong> (${s.hits}/${s.teams})</td></tr>`;
        }).join('')}</tbody></table>` : `<p class="muted">No scored rounds recorded yet.</p>`}
      </section>
    </div>`;
    document.getElementById('bagain').onclick = () => { st.screen = 'setup'; render(); };
  }

  function render() {
    if (!window.ReviewBank || !Array.isArray(window.ReviewBank.topics)) {
      app.innerHTML = `<div class="card"><h2>Could not load bank.js</h2><p class="muted">Make sure <code>bank.js</code>, <code>game.html</code>, and <code>game.js</code> are all in the same folder.</p></div>`;
      return;
    }
    if (st.topics.size === 0) window.ReviewBank.topics.forEach(t => st.topics.add(t.id));
    renderHeader();
    if (st.screen === 'setup') renderSetup();
    else if (st.screen === 'play') renderPlay();
    else renderSummary();
  }

  document.addEventListener('keydown', e => {
    if (st.screen !== 'play' || e.target.tagName === 'INPUT') return;
    if (e.code === 'Space' && st.timerSec > 0) { e.preventDefault(); document.getElementById('ttog')?.click(); }
    else if (e.key.toLowerCase() === 'h' && !st.rev) document.getElementById('bhint')?.click();
    else if (e.key.toLowerCase() === 'r' && !st.rev) document.getElementById('brev')?.click();
    else if (e.key.toLowerCase() === 'n' && st.rev) document.getElementById('bnxt')?.click();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
/* AI Pathfinder v2 — UI */
(function () {
  const PF = window.PF;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };

  let plan = null, done = store.get('aip.done', {}), wkDone = store.get('aip.wk', {}), selWeek = 1, aiOn = false, aiModel = '';
  const isDone = id => id.startsWith('wk') ? !!wkDone[id] : !!done[id];

  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }
  const copy = (txt, msg) => navigator.clipboard.writeText(txt).then(() => toast(msg || 'Copied ✓'), () => toast('Copy failed'));
  function show(id) { ['landing', 'quiz', 'gen', 'result'].forEach(k => $('#' + k).classList.toggle('hidden', k !== id)); scrollTo(0, 0); }
  const link = (r, cls = '') => `<a class="rl2 ${cls}" href="${esc(r.u)}" target="_blank" rel="noopener"><i class="${r.k}">${r.k === 'yt' ? '▶' : '↗'}</i><span><b>${esc(r.t)}</b>${r.by ? `<em>${esc(r.by)}</em>` : ''}</span></a>`;

  /* spotlight on glass cards */
  addEventListener('pointermove', e => {
    const g = e.target.closest && e.target.closest('.glass'); if (!g) return;
    const b = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX - b.left) + 'px'); g.style.setProperty('--my', (e.clientY - b.top) + 'px');
  });

  /* =========================================================
     LANDING
  ========================================================= */
  $('#qn').textContent = PF.QUESTIONS.length;
  const resUrls = new Set(); Object.values(PF.RES).forEach(r => r.watch.concat(r.read).forEach(x => resUrls.add(x.u)));
  Object.values(PF.FIELD_RES).forEach(r => r.watch.concat(r.read, r.data).forEach(x => resUrls.add(x.u)));
  PF.LIBRARY.forEach(c => c.items.forEach(x => resUrls.add(x.u)));
  $('#stPh').dataset.n = PF.PHASES.length;
  $('#stMi').dataset.n = PF.PHASES.reduce((s, p) => s + p.missions.length, 0);
  $('#stRe').dataset.n = resUrls.size;

  const words = ['Economics', 'Accounting', 'Finance', 'Commerce', 'Business', 'Public Policy'];
  let wi = 0;
  setInterval(() => { const r = $('#rot'); r.classList.add('out'); setTimeout(() => { wi = (wi + 1) % words.length; r.textContent = words[wi]; r.classList.remove('out'); }, 300); }, 2200);

  (function demo() {
    const script = [
      ['me', 'I am in 2nd year B.Com. I have a trial balance but my totals do not match. Help?'],
      ['ai', 'Let us debug it. 1) Do total debits equal credits? 2) Check for transposed digits (e.g. 5,310 vs 5,130, differences divisible by 9). Paste the totals and I will help you narrow it down.'],
      ['me', 'Debits 8,45,230 and credits 8,45,320.'],
      ['ai', 'Difference is 90, divisible by 9, so a transposition is likely: 230 vs 320. Scan your entries for those numbers.']
    ];
    const box = $('#demo'); let i = 0;
    function next() {
      if (i >= script.length) { setTimeout(() => { box.innerHTML = ''; i = 0; next(); }, 4500); return; }
      const [who, txt] = script[i++];
      const b = document.createElement('div'); b.className = 'bub ' + who; box.appendChild(b);
      let k = 0;
      (function type() { b.textContent = txt.slice(0, k); k += who === 'ai' ? 3 : 2; if (k <= txt.length + 2) setTimeout(type, 18); else setTimeout(next, 900); })();
      box.scrollTop = box.scrollHeight;
    }
    next();
  })();

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const n = +e.target.dataset.n; let v = 0; const step = Math.max(1, Math.ceil(n / 30));
    const t = setInterval(() => { v = Math.min(n, v + step); e.target.textContent = v; if (v >= n) clearInterval(t); }, 30);
  }), { threshold: .6 });
  $$('.stats b').forEach(b => io.observe(b));

  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
  const observeReveal = r => $$('.sec h2,.sec .sub,.step,.glass,.stackrow,.job,.myth,.gcard,.flowc,.pcard2', r || $('#landing')).forEach(el => { el.classList.add('rev'); rv.observe(el); });

  /* path cards */
  $('#pathCards').innerHTML = Object.entries(PF.TRACKS).map(([k, t]) => {
    const desc = {
      boost: ['Ace exams with AI notes, flashcards and mock vivas', 'Write and research faster, in your own voice', 'About 4 to 8 weeks at 6 h/week'],
      pro: ['Excel, data and research workflows used by analysts', 'Real work samples from your field', 'Resume, interviews and a portfolio'],
      expert: ['How LLMs and ML really work', 'Python with an AI pair-programmer', 'APIs, RAG, agents and shipping an app']
    }[k];
    return `<button class="pcard2 glass" data-t="${k}" style="--c:${t.color}"><span class="pe">${t.emoji}</span><h3>${t.name}</h3><p class="pt">${t.tag}</p><ul>${desc.map(d => `<li>${d}</li>`).join('')}</ul><span class="pgo">Choose this path →</span></button>`;
  }).join('');
  $$('.pcard2').forEach(c => c.onclick = () => openQuiz(c.dataset.t));

  /* ---- Understand AI ---- */
  $('#how5').innerHTML = PF.HOW.map((h, i) => `<div class="flowc glass"><span class="fe">${h[0]}</span><em>${i + 1}</em><h4>${h[1]}</h4><p>${h[2]}</p></div>`).join('<div class="arrow">→</div>');

  (function nextDemo() {
    const box = $('#nextdemo'); let node, text;
    function reset() { node = PF.NEXT; text = PF.NEXT.start; draw(); }
    function draw() {
      const opts = node ? node.opts : null;
      box.innerHTML = `<div class="nd-text">${esc(text)}<span class="caret"></span></div>` +
        (opts ? `<p class="nd-hint">The model scores every possible next piece. <b>Pick one</b> to see how a sentence gets built:</p>
        <div class="nd-opts">${opts.map((o, i) => `<button class="nd-opt" data-i="${i}"><span class="nd-p" style="--w:${Math.max(3, o[1])}%"></span><b>${esc(o[0])}</b><i>${o[1]}%</i></button>`).join('')}</div>`
          : `<p class="nd-hint ok">✅ Done. Notice: it never looked anything up. It chained likely pieces, one at a time. That is why it can sound right and be wrong, and why you must verify.</p>`) +
        `<button class="btn btn-sm ghost" id="ndReset">↺ Start over</button>`;
      $$('.nd-opt', box).forEach(b => b.onclick = () => { const o = opts[+b.dataset.i]; text += (/^[,.]/.test(o[0]) ? '' : ' ') + o[0]; node = o[2]; draw(); });
      $('#ndReset', box).onclick = reset;
    }
    reset();
  })();

  (function stack() {
    const box = $('#stack'); const items = PF.STACK.slice().reverse();
    box.innerHTML = `<div class="stack-l">${items.map((s, i) => `<button class="stackrow ${i === 0 ? 'on' : ''}" data-i="${i}" style="--h:${200 + i * 28}"><span>${s.icon}</span><b>${s.t}</b></button>`).join('')}</div><div class="stack-d glass" id="stackD"></div>`;
    function sel(i) {
      const s = items[i]; $$('.stackrow', box).forEach((b, k) => b.classList.toggle('on', k === i));
      $('#stackD').innerHTML = `<div class="sd-i">${s.icon}</div><h4>${s.t}</h4><p>${s.d}</p><p class="analogy">💡 ${s.a}</p><p class="ex">${s.ex}</p>`;
    }
    $$('.stackrow', box).forEach(b => b.onclick = () => sel(+b.dataset.i)); sel(0);
  })();

  (function jobs() {
    const box = $('#jobs');
    box.innerHTML = `<div class="job-l">${PF.JOBS.map((j, i) => `<button class="job ${i === 0 ? 'on' : ''}" data-i="${i}">${j.j}</button>`).join('')}</div><div class="job-d glass" id="jobD"></div>`;
    function sel(i) {
      const j = PF.JOBS[i]; $$('.job', box).forEach((b, k) => b.classList.toggle('on', k === i));
      $('#jobD').innerHTML = `<small>USE</small><h4>${j.tool}</h4><p>${j.why}</p><p class="analogy">Pro tip: ${j.tip}</p><span class="chip">Tech inside: ${j.tech}</span>`;
    }
    $$('.job', box).forEach(b => b.onclick = () => sel(+b.dataset.i)); sel(0);
  })();

  $('#gloss').innerHTML = PF.GLOSSARY.map(g => `<div class="gcard glass"><b>${g[0]}</b><p>${g[1]}</p></div>`).join('');
  $('#myths').innerHTML = PF.MYTHS.map(m => `<button class="myth"><div class="mi"><div class="mf"><span>Myth</span>${m[0]}</div><div class="mb"><span>Reality</span>${m[1]}</div></div></button>`).join('');
  $$('.myth').forEach(m => m.onclick = () => m.classList.toggle('flip'));

  /* ---- Prompt Lab ---- */
  (function lab() {
    const box = $('#labBox');
    const examples = ['explain inflation', 'Act as a patient tutor. I am a B.Com student preparing for exams. Explain depreciation in under 150 words with a table of the 2 main methods, avoid jargon, and say if you are unsure.', 'help me with my project'];
    box.innerHTML = `
      <div class="lab-l">
        <label>Your prompt</label>
        <textarea id="labIn" rows="6" placeholder="Type or paste any prompt, e.g. explain inflation"></textarea>
        <div class="ex-row"><span>Try:</span>${['Lazy', 'Strong', 'Vague'].map((n, i) => `<button class="chip btn-chip" data-i="${i}">${n}</button>`).join('')}</div>
        <div class="lab-actions"><button class="btn btn-sm" id="labUp">✨ Upgrade my prompt</button><button class="btn btn-sm ghost" id="labRun">▶ Run with AI</button></div>
      </div>
      <div class="lab-r">
        <div class="meter"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="m-bg"/><circle cx="60" cy="60" r="52" class="m-fg" id="mFg"/></svg><div><b id="mNum">0</b><small>/100</small></div></div>
        <p id="mLabel" class="m-label">Type something…</p>
        <ul class="checks" id="labChecks"></ul>
      </div>
      <div class="lab-out hidden" id="labOut"></div>`;
    const inp = $('#labIn');
    function upd() {
      const r = PF.scorePrompt(inp.value);
      $('#mNum').textContent = r.score;
      $('#mFg').style.strokeDashoffset = 327 - 327 * r.score / 100;
      $('#mLabel').textContent = !inp.value.trim() ? 'Type something…' : r.score < 35 ? 'Weak: AI will guess a lot' : r.score < 65 ? 'Decent: add the missing parts' : r.score < 85 ? 'Strong prompt 💪' : 'Excellent 🔥';
      $('#mFg').style.stroke = r.score < 35 ? '#ff5c8a' : r.score < 65 ? '#ffd166' : '#c6ff3d';
      $('#labChecks').innerHTML = r.checks.map(c => `<li class="${c.ok ? 'ok' : ''}"><i>${c.ok ? '✓' : '○'}</i><div><b>${c.k}</b>${c.ok ? '' : `<span>${c.hint}</span>`}</div></li>`).join('');
    }
    inp.oninput = upd; upd();
    $$('.btn-chip', box).forEach(b => b.onclick = () => { inp.value = examples[+b.dataset.i]; upd(); });
    $('#labUp').onclick = () => { inp.value = PF.upgradePrompt(inp.value, PF.FIELDS[(plan && plan.profile.field) || 'other']); upd(); toast('Upgraded. Edit it to fit you.'); };
    $('#labRun').onclick = async () => {
      const out = $('#labOut'); out.classList.remove('hidden');
      if (!aiOn) { out.innerHTML = `<b>No local AI connected.</b> Copy the prompt and paste it into Gemini, ChatGPT or Claude. <button class="chip btn-chip" id="cpy">Copy prompt</button><br><small>Tip: install <b>Ollama</b> and run <code>ollama pull qwen2.5</code> to run a free, private AI right here.</small>`; $('#cpy').onclick = () => copy(inp.value); return; }
      out.textContent = 'Thinking…';
      await streamChat([{ role: 'user', content: inp.value }], t => out.textContent = t);
    };
  })();

  /* =========================================================
     QUIZ
  ========================================================= */
  const Q = PF.QUESTIONS; let qi = 0, ans = {};
  function openQuiz(track) { qi = 0; ans = track ? { track } : {}; show('quiz'); renderQ(); }
  ['heroStart', 'finalStart'].forEach(id => $('#' + id).onclick = () => openQuiz());
  $('#navStart').onclick = () => { if (plan) show('result'); else openQuiz(); };
  $('#qClose').onclick = () => show(plan ? 'result' : 'landing');
  $('#qBack').onclick = () => { if (qi > 0) { qi--; renderQ(-1); } else show('landing'); };

  function optNorm(o) {
    if (typeof o === 'string') return { v: o, l: o, s: '' };
    if (o.length === 2) return { v: o[0], l: o[0], s: o[1] };
    return { v: o[0], l: o[1], s: o[2] || '' };
  }

  function renderQ(dir = 1) {
    const q = Q[qi];
    $('#qBar').style.width = ((qi + 1) / Q.length * 100) + '%';
    $('#qCount').textContent = `${qi + 1} / ${Q.length}`;
    const st = $('#qStage'); let body = '', nav = '';
    if (q.type === 'text') {
      body = `<input id="qText" class="big-in" placeholder="${q.placeholder}" value="${esc(ans[q.id] || '')}" maxlength="${q.id === 'name' ? 24 : 90}" autocomplete="off">` +
        (q.chips ? `<div class="chips">${q.chips.map(c => `<button class="chip btn-chip">${c}</button>`).join('')}</div>` : '');
      nav = `<div class="qnav"><button class="btn" id="qNext">Continue →</button>${q.required ? '' : '<small>Optional. You can skip.</small>'}</div>`;
    } else if (q.type === 'number') {
      body = `<div class="numin"><button class="step-b" id="nMinus">−</button><input id="qNum" type="number" inputmode="numeric" class="big-in" min="${q.min}" max="${q.max}" placeholder="${q.placeholder}" value="${ans[q.id] || ''}"><button class="step-b" id="nPlus">+</button></div>`;
      nav = `<div class="qnav"><button class="btn" id="qNext">Continue →</button><small id="qHint"></small></div>`;
    } else if (q.type === 'single' || q.type === 'multi') {
      const cur = ans[q.id];
      body = `<div class="opts ${q.id === 'track' ? 'tracks' : q.options.length > 5 ? 'cols' : ''}">${q.options.map((o, i) => {
        const n = optNorm(o); const on = q.type === 'multi' ? (cur || []).includes(n.v) : cur === n.v;
        const tc = q.id === 'track' ? ` style="--c:${PF.TRACKS[n.v].color}"` : '';
        return `<button class="opt ${on ? 'on' : ''}" data-i="${i}"${tc}><b>${esc(n.l)}</b>${n.s ? `<span>${esc(n.s)}</span>` : ''}</button>`;
      }).join('')}</div>`;
      if (q.type === 'multi') nav = `<div class="qnav"><button class="btn" id="qNext">Continue →</button><small>${q.max ? 'Pick up to ' + q.max : 'Pick any that apply'}</small></div>`;
    } else if (q.type === 'slider') {
      const v = ans[q.id] || 3;
      body = `<div class="slider"><input type="range" id="qRange" min="1" max="5" value="${v}"><div class="sl-ticks">${[1, 2, 3, 4, 5].map(n => `<i>${n}</i>`).join('')}</div><div class="sl-label" id="slL">${q.labels[v - 1]}</div></div>`;
      nav = `<div class="qnav"><button class="btn" id="qNext">Continue →</button></div>`;
    }
    void st.offsetWidth;
    st.innerHTML = `<div class="qcard ${dir > 0 ? 'in-r' : 'in-l'}"><div class="qemo">${q.emoji}</div><h2>${q.title}</h2><p>${q.sub}</p>${body}${nav}</div>`;

    if (q.type === 'text') {
      const i = $('#qText'); i.focus(); i.onkeydown = e => { if (e.key === 'Enter') $('#qNext').click(); };
      $$('.btn-chip', st).forEach(c => c.onclick = () => { i.value = c.textContent; i.focus(); });
    }
    if (q.type === 'number') {
      const i = $('#qNum'); i.focus(); i.onkeydown = e => { if (e.key === 'Enter') $('#qNext').click(); };
      $('#nMinus').onclick = () => { i.value = Math.max(q.min, (+i.value || 20) - 1); };
      $('#nPlus').onclick = () => { i.value = Math.min(q.max, (+i.value || 19) + 1); };
    }
    if (q.type === 'slider') {
      const r = $('#qRange'); ans[q.id] = +r.value;
      r.oninput = () => { ans[q.id] = +r.value; $('#slL').textContent = q.labels[r.value - 1]; };
    }
    if (q.type === 'single') $$('.opt', st).forEach(b => b.onclick = () => {
      ans[q.id] = optNorm(q.options[+b.dataset.i]).v;
      $$('.opt', st).forEach(x => x.classList.remove('on')); b.classList.add('on');
      setTimeout(advance, 260);
    });
    if (q.type === 'multi') $$('.opt', st).forEach(b => b.onclick = () => {
      const v = optNorm(q.options[+b.dataset.i]).v; let a = ans[q.id] || [];
      if (v === 'None of these') a = a.includes(v) ? [] : [v];
      else { a = a.filter(x => x !== 'None of these'); if (a.includes(v)) a = a.filter(x => x !== v); else if (!q.max || a.length < q.max) a.push(v); else toast('Max ' + q.max + ' choices'); }
      ans[q.id] = a;
      $$('.opt', st).forEach((x, k) => x.classList.toggle('on', a.includes(optNorm(q.options[k]).v)));
    });
    const nx = $('#qNext'); if (nx) nx.onclick = () => {
      if (q.type === 'text') { const v = $('#qText').value.trim(); if (q.required && !v) { toast('Please enter a name'); return; } ans[q.id] = v; }
      if (q.type === 'number') {
        const v = +$('#qNum').value; if (!v || v < q.min || v > q.max) { toast(`Enter an age between ${q.min} and ${q.max}`); return; } ans[q.id] = v;
      }
      if (q.id === 'topics' && !(ans.topics || []).length) { toast('Pick at least one topic'); return; }
      advance();
    };
  }
  function advance() {
    if (Q[qi].id === 'used' && !ans.used) ans.used = [];
    if (qi < Q.length - 1) { qi++; renderQ(1); } else generate();
  }

  /* =========================================================
     GENERATING
  ========================================================= */
  let generating = false;
  function generate() {
    if (generating) return; generating = true;
    store.set('aip.profile', ans);
    plan = PF.build(ans); selWeek = 1;
    show('gen');
    const f = plan.field;
    const lines = ['Reading your answers', `Path: ${plan.trackInfo.name}. Level ${plan.level.n}: ${plan.level.name}`, `Aiming at: ${ans.endgoal || plan.goal.label}`, `Pulling examples from ${f.name}`, `Choosing ${plan.phases.length} phases and ${plan.phases.reduce((s, p) => s + p.missions.length, 0)} missions`, 'Picking which AI you should start with', `Planning ${plan.totalWeeks} weeks of tasks, videos and reading`, 'Drawing your skills chart'];
    const box = $('#genLines'); box.innerHTML = ''; $('#genTitle').textContent = `Building your roadmap, ${ans.name}…`;
    lines.forEach((l, i) => setTimeout(() => { const d = document.createElement('div'); d.innerHTML = `<i>✓</i>${l}`; box.appendChild(d); }, 420 * (i + 1)));
    setTimeout(() => { renderResult(); show('result'); generating = false; $('#navStart').textContent = 'My roadmap'; $('#mentorBtn').classList.toggle('hidden', !aiOn); }, 420 * (lines.length + 2));
  }

  /* =========================================================
     RESULT
  ========================================================= */
  const maxXP = () => plan.phases.reduce((s, p) => s + p.missions.length * 20 + 50, 0);
  const phaseDone = p => p.missions.filter(m => done[m.id]).length;
  const XP_NAMES = ['Rookie', 'Prompter', 'Analyst', 'Builder', 'Architect', 'AI Native'];
  const xp = () => plan.phases.reduce((s, p) => s + phaseDone(p) * 20 + (phaseDone(p) === p.missions.length ? 50 : 0), 0);
  function updXP() {
    const x = xp(), pct = x / maxXP();
    $('#xpBar').style.width = (pct * 100) + '%'; $('#xpNum').textContent = x + ' XP';
    $('#xpLevel').textContent = XP_NAMES[Math.min(5, Math.floor(pct * 5.99))];
    plan.phases.forEach(p => {
      const d = phaseDone(p), el = $(`.phase[data-id="${p.id}"]`); if (!el) return;
      $('.pp i', el).style.width = (d / p.missions.length * 100) + '%'; $('.pcount', el).textContent = `${d}/${p.missions.length}`;
      el.classList.toggle('complete', d === p.missions.length);
    });
  }

  function renderResult() {
    const p = plan.profile, f = plan.field, wk = $('#rwrap'), T = plan.trackInfo;
    const avg = o => Object.values(o).reduce((a, b) => a + b, 0) / PF.AXES.length;
    const before = Math.round(avg(plan.radar.before) * 10), after = Math.round(avg(plan.radar.after) * 10);
    const fear = PF.FEAR_NOTES[p.fear];
    const fres = PF.FIELD_RES[p.field] || PF.FIELD_RES.other;
    wk.innerHTML = `
    <nav class="secnav" id="secnav">${[['overview', 'Overview'], ['start', 'Start here'], ['goal', 'Your goal'], ['roadmap', 'Roadmap'], ['weekly', 'Weekly plan'], ['library', 'Resources'], ['download', 'Download']].map(([id, l]) => `<a href="#${id}" data-s="${id}">${l}</a>`).join('')}</nav>

    <section class="r-hero" id="overview">
      <div class="rh-main">
        <div class="pill" style="--c:${T.color}"><b style="color:${T.color}">${T.emoji} ${T.name}</b> · ${f.emoji} ${f.name} · ${esc(p.year)} · age ${p.age}</div>
        <h1>${esc(p.name)}, you are <span class="grad">${plan.persona}</span></h1>
        <p class="lead"><b>Level ${plan.level.n}: ${plan.level.name}.</b> ${plan.level.blurb} ${plan.ageNote}</p>
        <div class="goalbanner"><span>${plan.goal.icon}</span><div><small>YOUR END GOAL</small><b>${esc(p.endgoal || plan.goal.label)}</b></div></div>
        <div class="bigstats">
          <div class="bs"><b id="sWeeks">${plan.totalWeeks}</b><span>weeks</span></div>
          <div class="bs"><b>${plan.totalHours}</b><span>hours total</span></div>
          <div class="bs"><b>${plan.phases.length}</b><span>phases</span></div>
          <div class="bs wide"><b id="sFinish">${PF.fmtDate(plan.finish)}</b><span id="sStart">finish line if you start Monday ${PF.fmtDate(plan.start)}</span></div>
        </div>
        <div class="speed glass">
          <div class="sp-head"><b>⏱ What if I study more or less?</b><span id="spLabel"></span></div>
          <input type="range" id="spRange" min="2" max="25" value="${plan.hpw}">
          <div class="sp-chips" id="spChips"></div>
          <div id="paceBox"></div>
        </div>
      </div>
      <div class="rh-side glass">
        <div class="ready"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="m-bg"/><circle cx="60" cy="60" r="52" class="m-fg" id="rdFg"/></svg><div><b>${after}%</b><small>AI-ready after</small></div></div>
        <p class="ready-txt">You start at <b>${before}%</b>. Finishing this plan takes you to <b>${after}%</b>.</p>
        <svg id="radar" viewBox="-50 -20 400 340" class="radar"></svg>
        <div class="legend"><i class="l1"></i>Now <i class="l2"></i>After roadmap</div>
      </div>
    </section>

    ${fear ? `<section class="note glass"><span>💬</span><div><b>${fear[0]}</b><p>${fear[1]}</p></div></section>` : ''}

    <section class="rsec" id="start"><h2>Which AI should you start with? <small>based on your answers</small></h2>
      <div class="lineup">${plan.lineup.cards.map(c => `
        <article class="ai glass ${c.rank === 1 ? 'top' : ''}" style="--c:${c.color}">
          <div class="ai-rank">${c.rank === 1 ? '★ ' : ''}${c.label}</div>
          <div class="ai-h"><span>${c.emoji}</span><h3>${c.n}</h3></div>
          <p class="ai-best">${c.best}</p>
          ${c.why.length ? `<p class="ai-why"><b>Why for you:</b> ${c.why.join('; ')}.</p>` : ''}
          <ul>${c.use.map(u => `<li>${u}</li>`).join('')}</ul>
          <p class="ai-pick">${c.pick}</p>
          <div class="prompt"><code>${esc(PF.fill(c.first, f))}</code><button class="chip btn-chip cp">Copy</button></div>
          <div class="ai-act"><a class="btn btn-sm" href="${c.url}" target="_blank" rel="noopener">Open ${c.n} ↗</a><a class="btn btn-sm ghost" href="${c.watch}" target="_blank" rel="noopener">▶ Tutorials</a></div>
        </article>`).join('')}</div>
      <p class="fine">${PF.AI_NOTE}</p>
      <h3 class="sub2">Your first 7 days</h3>
      <div class="days">${plan.lineup.days.map((d, i) => `<div class="day glass"><em>Day ${i + 1}</em><b>${d[0]}</b><p>${d[1]}</p></div>`).join('')}</div>
    </section>

    <section class="rsec" id="goal"><h2>Your goal path <small>${plan.goal.icon} ${plan.goal.label}</small></h2>
      <div class="goalpath glass">
        <div class="gp-top"><div><small>END GOAL</small><h3>${esc(p.endgoal || plan.goal.label)}</h3></div><div class="gp-proof"><small>PROOF OF SKILL</small><p>${plan.goal.proof}</p></div></div>
        <div class="gp-steps" id="gpSteps"></div>
      </div>
    </section>

    <section class="rsec" id="roadmap"><h2>Your roadmap <small>tap a phase to open it</small></h2>
      <div class="gantt" id="gantt"></div>
      <div class="timeline" id="timeline"></div>
    </section>

    <section class="rsec" id="weekly"><h2>Weekly plan <small>missions, videos, reading and a checkpoint every week</small></h2>
      <div class="wkpick" id="wkPick"></div><div id="wkDetail"></div>
    </section>

    <section class="rsec" id="library"><h2>Resources <small>videos, courses, websites and data</small></h2>
      <div class="tabs" id="libTabs"></div><div class="libgrid" id="libGrid"></div>
    </section>

    <section class="rsec"><h2>AI superpowers for ${f.name}</h2>
      <div class="power">${f.superpowers.map((s, i) => `<div class="pw glass"><em>${String(i + 1).padStart(2, '0')}</em><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div>
    </section>

    <section class="rsec two">
      <div><h2>The 5 Golden Rules</h2><div class="rules">${PF.RULES.map((r, i) => `<div class="rule glass"><b>${i + 1}</b><div><h4>${r[0]}</h4><p>${r[1]}</p></div></div>`).join('')}</div></div>
      <div><h2>Where this leads</h2>
        <div class="glass cap"><small>CAPSTONE IDEA</small><p>${f.capstone}</p></div>
        <div class="glass cap"><small>CAREER PATHS</small><ul>${f.careers.map(c => `<li>${c}</li>`).join('')}</ul></div>
        <div class="glass cap"><small>MORE TO EXPLORE</small><p>Revisit <a href="#" id="toUnderstand">how AI works</a> or sharpen prompts in the <a href="#" id="toLab">Prompt Lab</a>.</p></div>
      </div>
    </section>

    <section class="rsec dl glass" id="download">
      <h2>Take your plan with you</h2>
      <p>Your custom plan with weekly tasks, links and your progress ticks.</p>
      <div class="dl-grid">
        <button class="dlb" data-k="pdf"><b>📄 PDF</b><span>Print or save as PDF</span></button>
        <button class="dlb" data-k="md"><b>📝 Markdown</b><span>For Notion, Obsidian, Docs</span></button>
        <button class="dlb" data-k="ics"><b>📅 Calendar</b><span>Study blocks for every week</span></button>
        <button class="dlb" data-k="copy"><b>🔗 Copy summary</b><span>Share on WhatsApp</span></button>
      </div>
    </section>`;

    $('#rdFg').style.strokeDashoffset = 327; setTimeout(() => $('#rdFg').style.strokeDashoffset = 327 - 327 * after / 100, 200);
    drawRadar();
    $('#spRange').oninput = e => { PF.schedule(plan, +e.target.value); refresh(); };
    $('#toUnderstand').onclick = e => { e.preventDefault(); goLanding('#understand'); };
    $('#toLab').onclick = e => { e.preventDefault(); goLanding('#lab'); };
    $$('.dlb').forEach(b => b.onclick = () => dl(b.dataset.k));
    $$('.ai .cp').forEach(b => b.onclick = () => copy($('code', b.parentNode).textContent, 'Prompt copied'));
    $$('#secnav a').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.s).scrollIntoView({ behavior: 'smooth' }); });
    buildLibrary(fres);
    selWeek = firstOpenWeek();
    refresh();
    spy();
  }

  function spy() {
    const links = $$('#secnav a');
    const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(a => { const s = document.getElementById(a.dataset.s); if (s) obs.observe(s); });
  }

  function firstOpenWeek() {
    const w = plan.weeks.find(w => weekItems(w).some(i => !isDone(i.id)));
    return w ? w.n : 1;
  }

  function refresh() {
    renderTop(); renderTimeline(); renderWeekly(); updXP();
  }

  function goLanding(h) { show('landing'); setTimeout(() => $(h).scrollIntoView({ behavior: 'smooth' }), 50); }
  function dl(k) {
    if (k === 'md') { PF.exportMD(plan, done); toast('Markdown downloaded'); }
    if (k === 'ics') { PF.exportICS(plan); toast('Calendar downloaded. Open it to import.'); }
    if (k === 'pdf') PF.exportPrint(plan, done);
    if (k === 'copy') copy(`${plan.profile.name}'s AI roadmap (${plan.trackInfo.name}): ${plan.totalWeeks} weeks, ${plan.phases.length} phases (${plan.phases.map(p => p.title).join(' → ')}). Goal: ${plan.profile.endgoal || plan.goal.label}. Start with ${plan.lineup.cards[0].n}. Made with AI Pathfinder.`, 'Summary copied');
  }
  $('#dlTop').onclick = () => $('#download').scrollIntoView({ behavior: 'smooth' });
  $('#retake').onclick = () => { if (confirm('Retake the questions? Your current plan will be replaced.')) openQuiz(); };

  /* top stats / pace / goal steps */
  function renderTop() {
    $('#spLabel').textContent = `${plan.hpw} h/week → ${plan.totalWeeks} weeks`;
    $('#sWeeks').textContent = plan.totalWeeks; $('#sFinish').textContent = PF.fmtDate(plan.finish);
    $('#spRange').value = plan.hpw;
    $('#spChips').innerHTML = plan.speeds.map(s => `<button class="chip ${s.h === plan.hpw ? 'on' : ''}" data-h="${s.h}">${s.h} h/wk · ${s.weeks} wks</button>`).join('');
    $$('#spChips .chip').forEach(c => c.onclick = () => { PF.schedule(plan, +c.dataset.h); refresh(); });
    const pc = plan.pace;
    $('#paceBox').innerHTML = pc ? (pc.fits
      ? `<div class="pace ok">✅ <b>On track.</b> You finish in ${plan.totalWeeks} weeks, inside your ${pc.months}-month target.</div>`
      : `<div class="pace warn">⚠️ <b>Tight.</b> To finish within ${pc.months} month${pc.months > 1 ? 's' : ''} you need about <b>${pc.need} h/week</b> (you have ${plan.hpw}). ${pc.tight ? 'That is a lot. Consider a longer deadline or the Study Booster path.' : ''} <button class="chip btn-chip" id="applyPace">Set to ${Math.max(2, Math.min(25, pc.need))} h/week</button></div>`) : '';
    const ap = $('#applyPace'); if (ap) ap.onclick = () => { PF.schedule(plan, Math.max(2, Math.min(25, plan.pace.need))); refresh(); };
    $('#gpSteps').innerHTML = plan.milestones.map((m, i) => `<div class="gps" style="--c:${m.phase.color}"><i>${i + 1}</i><div><b>${m.text}</b><small>By week ${m.week} · ${PF.fmtDate(m.date)} · ${m.phase.icon} ${m.phase.title}</small></div></div>`).join('');
  }

  /* roadmap timeline */
  function renderTimeline() {
    const open = new Set($$('.phase.open').map(e => e.dataset.id)); if (!$('#timeline .phase')) open.add(plan.phases[0].id);
    $('#gantt').innerHTML = plan.phases.map(ph => `<div class="gseg" style="flex:${ph.weekCount};--c:${ph.color}" title="${ph.title}: ${ph.weekCount} wk"><span>${ph.icon}</span><i>${ph.weekCount}w</i></div>`).join('');
    $('#timeline').innerHTML = plan.phases.map((ph, i) => `
      <article class="phase ${open.has(ph.id) ? 'open' : ''}" data-id="${ph.id}" style="--c:${ph.color}">
        <div class="node"><span>${ph.icon}</span></div>
        <div class="pcard glass">
          <button class="phead">
            <div><small>PHASE ${i + 1} · WEEKS ${ph.startWeek}${ph.endWeek > ph.startWeek ? '–' + ph.endWeek : ''} · ${ph.hours} HOURS</small><h3>${ph.title}</h3><p>${ph.tag}</p></div>
            <div class="pmeta"><b class="pcount">0/${ph.missions.length}</b><div class="pp"><i></i></div><span class="chev">⌄</span></div>
          </button>
          <div class="pbody"><div class="pin">
            <div class="cols">
              <div><h5>You will learn</h5><ul class="tl">${ph.topics.map(t => `<li>${t}</li>`).join('')}</ul>
                <h5>AI tools</h5><div class="tools">${ph.tools.map(t => `<a class="tool ${t.c}" href="${PF.TOOL_URL[t.n] || '#'}" target="_blank" rel="noopener" title="${esc(t.d)}">${t.n}</a>`).join('') || '<small>None needed</small>'}</div></div>
              <div><div class="outc"><h5>🏁 Outcome</h5><p>${ph.outcome}</p></div><div class="outc chk"><h5>✅ Checkpoint</h5><p>${ph.checkpoint}</p></div></div>
            </div>
            <h5>Missions</h5>
            ${ph.missions.map(m => `<div class="mission ${done[m.id] ? 'done' : ''}" data-m="${m.id}">
              <label class="ck"><input type="checkbox" ${done[m.id] ? 'checked' : ''}><span></span></label>
              <div class="mb2"><div class="mt"><b>${m.t}</b><i>~${m.mins} min</i></div><p>${m.how}</p>
                <details><summary>See the prompt</summary><div class="prompt"><code>${esc(m.prompt)}</code><button class="chip btn-chip cp">Copy</button></div></details></div>
            </div>`).join('')}
            <div class="cols res2"><div><h5>▶ Watch</h5><div class="rlist">${ph.watch.map(r => link(r)).join('')}</div></div><div><h5>📚 Read & practise</h5><div class="rlist">${ph.read.map(r => link(r)).join('')}</div></div></div>
          </div></div>
        </div>
      </article>`).join('');
    $$('.phead').forEach(h => h.onclick = () => h.closest('.phase').classList.toggle('open'));
    $$('#timeline .mission').forEach(m => {
      $('input', m).onchange = e => setMission(m.dataset.m, e.target.checked);
      $('.cp', m).onclick = e => { e.preventDefault(); copy($('code', m).textContent, 'Prompt copied'); };
    });
  }

  function setMission(id, v) {
    const ph = plan.phases.find(p => p.id === id.split(':')[0]), before = phaseDone(ph) === ph.missions.length;
    if (v) done[id] = true; else delete done[id];
    store.set('aip.done', done);
    renderTimeline(); renderWeekly(); updXP();
    if (v && !before && phaseDone(ph) === ph.missions.length) { confetti(); toast(`🏆 Phase complete: ${ph.title}! +50 XP`); }
    else if (v) toast('+20 XP');
  }

  /* weekly planner */
  function weekItems(w) {
    const it = [];
    w.missions.forEach(m => it.push({ id: m.id, kind: 'mission', m }));
    if (w.watch) it.push({ id: `wk${w.n}:watch`, kind: 'watch', r: w.watch });
    if (w.read) it.push({ id: `wk${w.n}:read`, kind: 'read', r: w.read });
    it.push({ id: `wk${w.n}:habit`, kind: 'habit', text: w.habit });
    it.push({ id: `wk${w.n}:check`, kind: 'check', text: w.check, last: w.last });
    const style = plan.profile.style;
    const pri = { do: ['mission', 'watch', 'read', 'habit', 'check'], watch: ['watch', 'mission', 'read', 'habit', 'check'], read: ['read', 'mission', 'watch', 'habit', 'check'], mix: ['watch', 'mission', 'read', 'habit', 'check'] }[style] || ['mission', 'watch', 'read', 'habit', 'check'];
    return it.sort((a, b) => pri.indexOf(a.kind) - pri.indexOf(b.kind));
  }
  const weekPct = w => { const it = weekItems(w); return it.filter(i => isDone(i.id)).length / it.length; };

  function renderWeekly() {
    const wkr = plan.weeks;
    if (selWeek > wkr.length) selWeek = wkr.length;
    $('#wkPick').innerHTML = wkr.map(w => `<button class="wkc ${w.n === selWeek ? 'on' : ''} ${weekPct(w) === 1 ? 'dn' : ''}" data-n="${w.n}" style="--c:${w.phase.color}"><b>W${w.n}</b><span>${w.phase.icon}</span><i style="width:${weekPct(w) * 100}%"></i></button>`).join('');
    $$('#wkPick .wkc').forEach(b => b.onclick = () => { selWeek = +b.dataset.n; renderWeekly(); });
    const onEl = $('#wkPick .on'); if (onEl && onEl.scrollIntoView) { const c = $('#wkPick'); c.scrollTo({ left: onEl.offsetLeft - c.clientWidth / 2 + 30, behavior: 'smooth' }); }
    const w = wkr[selWeek - 1], items = weekItems(w), pct = Math.round(weekPct(w) * 100);
    const ic = { mission: '🧪', watch: '▶️', read: '📚', habit: '🔁', check: w.last ? '🏁' : '✍️' };
    const lab = { mission: 'Mission', watch: 'Watch', read: 'Read', habit: 'Daily habit', check: w.last ? 'Checkpoint' : 'Mini-win' };
    $('#wkDetail').innerHTML = `
    <div class="wkd glass" style="--c:${w.phase.color}">
      <div class="wkd-h"><div><small>WEEK ${w.n} OF ${wkr.length} · STARTS ${PF.fmtDate(PF.weekDate(plan, w.n))}</small><h3>${w.phase.icon} ${w.phase.title}</h3><p>${w.phase.tag} · aim for about ${plan.hpw} hours</p></div>
        <div class="wkd-p"><b>${pct}%</b><div class="pp"><i style="width:${pct}%"></i></div></div></div>
      <div class="wk-items">${items.map(i => {
      const body = i.kind === 'mission' ? `<b>${i.m.t}</b><i class="mins">~${i.m.mins} min</i><p>${i.m.how}</p><details><summary>See the prompt</summary><div class="prompt"><code>${esc(i.m.prompt)}</code><button class="chip btn-chip cp">Copy</button></div></details>`
        : (i.kind === 'watch' || i.kind === 'read') ? link(i.r, 'inline') : `<p>${esc(i.text)}</p>`;
      return `<div class="wi ${isDone(i.id) ? 'done' : ''}" data-id="${i.id}"><label class="ck"><input type="checkbox" ${isDone(i.id) ? 'checked' : ''}><span></span></label><div class="wi-b"><small>${ic[i.kind]} ${lab[i.kind]}</small>${body}</div></div>`;
    }).join('')}</div>
      <div class="wkd-n"><button class="btn btn-sm ghost" id="wkPrev" ${selWeek === 1 ? 'disabled' : ''}>← Previous week</button><button class="btn btn-sm" id="wkNext" ${selWeek === wkr.length ? 'disabled' : ''}>Next week →</button></div>
    </div>`;
    $$('#wkDetail .wi').forEach(el => {
      $('input', el).onchange = e => {
        const id = el.dataset.id;
        if (id.startsWith('wk')) { if (e.target.checked) wkDone[id] = true; else delete wkDone[id]; store.set('aip.wk', wkDone); renderWeekly(); if (e.target.checked && weekPct(w) === 1) { toast(`✅ Week ${w.n} complete!`); } }
        else setMission(id, e.target.checked);
      };
      const cp = $('.cp', el); if (cp) cp.onclick = e => { e.preventDefault(); copy($('code', el).textContent, 'Prompt copied'); };
    });
    $('#wkPrev').onclick = () => { selWeek--; renderWeekly(); };
    $('#wkNext').onclick = () => { selWeek++; renderWeekly(); };
  }

  /* resources library */
  function buildLibrary(fres) {
    const cats = PF.LIBRARY.map(c => ({ cat: c.cat, items: c.items }));
    cats.unshift({ cat: `📊 Practice data (${plan.field.name})`, items: fres.data });
    cats.unshift({ cat: `▶ Watch (${plan.field.name})`, items: fres.watch });
    let cur = 0;
    function draw() {
      $('#libTabs').innerHTML = cats.map((c, i) => `<button class="tab ${i === cur ? 'on' : ''}" data-i="${i}">${c.cat}</button>`).join('');
      $('#libGrid').innerHTML = cats[cur].items.map(r => `<a class="lcard glass" href="${esc(r.u)}" target="_blank" rel="noopener"><i>${r.k === 'yt' ? '▶' : '↗'}</i><div><b>${esc(r.t)}</b><span>${esc(r.by || '')}</span></div></a>`).join('');
      $$('#libTabs .tab').forEach(b => b.onclick = () => { cur = +b.dataset.i; draw(); });
    }
    draw();
  }

  /* radar */
  function drawRadar() {
    const svg = $('#radar'), cx = 150, cy = 150, R = 100, n = PF.AXES.length;
    const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * v / 10, cy + Math.sin(a) * R * v / 10]; };
    let g = '';
    [2, 4, 6, 8, 10].forEach(l => g += `<polygon points="${PF.AXES.map((_, i) => pt(i, l).join(',')).join(' ')}" class="rg"/>`);
    PF.AXES.forEach(([k, lab], i) => { const e = pt(i, 10), t = pt(i, 12.8); g += `<line x1="${cx}" y1="${cy}" x2="${e[0]}" y2="${e[1]}" class="rg"/><text x="${t[0]}" y="${t[1]}" class="rl" text-anchor="${Math.abs(t[0] - cx) < 8 ? 'middle' : t[0] > cx ? 'start' : 'end'}" dy=".35em">${lab}</text>`; });
    svg.innerHTML = g + '<polygon id="rA" class="ra"/><polygon id="rB" class="rb"/>';
    const t0 = performance.now();
    (function anim(t) {
      const k = Math.min(1, (t - t0) / 1000), e = 1 - Math.pow(1 - k, 3);
      $('#rB').setAttribute('points', PF.AXES.map(([key], i) => pt(i, plan.radar.before[key]).join(',')).join(' '));
      $('#rA').setAttribute('points', PF.AXES.map(([key], i) => pt(i, plan.radar.before[key] + (plan.radar.after[key] - plan.radar.before[key]) * e).join(',')).join(' '));
      if (k < 1) requestAnimationFrame(anim);
    })(t0);
  }

  function confetti() {
    const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#c6ff3d', '#5ce1ff', '#ff5c8a', '#ffd166', '#c792ff'];
    const ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight * .4, vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 3, s: Math.random() * 7 + 4, c: cols[Math.random() * 5 | 0], r: Math.random() * 6 }));
    let f = 0;
    (function t() { x.clearRect(0, 0, c.width, c.height); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .45; p.r += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); }); if (++f < 110) requestAnimationFrame(t); else c.remove(); })();
  }

  /* =========================================================
     AI MENTOR (optional, via local Ollama)
  ========================================================= */
  async function streamChat(messages, onText) {
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages }) });
      if (!r.ok || !r.body) throw new Error('bad');
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', out = '';
      for (; ;) {
        const { value, done: d } = await rd.read(); if (d) break;
        buf += dec.decode(value, { stream: true }); let nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, nl).trim(); buf = buf.slice(nl + 1); if (!line) continue;
          try { const j = JSON.parse(line); if (j.message && j.message.content) { out += j.message.content; onText(out); } } catch (e) { }
        }
      }
      return out;
    } catch (e) { onText('Could not reach the local AI. Is Ollama running?'); return ''; }
  }

  fetch('/api/status').then(r => r.json()).then(s => { aiOn = !!s.ok; aiModel = s.model || ''; if (aiOn && plan && !$('#result').classList.contains('hidden')) $('#mentorBtn').classList.remove('hidden'); }).catch(() => { });

  const hist = [];
  $('#mentorBtn').onclick = () => { $('#mentor').classList.toggle('hidden'); if (!hist.length) addMsg('ai', `Hi ${plan ? plan.profile.name : ''}! I am your local AI mentor (${aiModel}). Ask me about any mission, or paste a prompt and I will improve it.`); };
  $('#mentorClose').onclick = () => $('#mentor').classList.add('hidden');
  function addMsg(w, t) { const d = document.createElement('div'); d.className = 'bub ' + (w === 'me' ? 'me' : 'ai'); d.textContent = t; $('#mentorLog').appendChild(d); $('#mentorLog').scrollTop = 1e6; hist.push({ role: w === 'me' ? 'user' : 'assistant', content: t }); return d; }
  $('#mentorForm').onsubmit = async e => {
    e.preventDefault(); const i = $('#mentorIn'), v = i.value.trim(); if (!v) return; i.value = '';
    addMsg('me', v);
    const f = plan.field, sys = { role: 'system', content: `You are a friendly AI mentor for ${plan.profile.name}, age ${plan.profile.age}, a ${f.name} student on the "${plan.trackInfo.name}" path (level: ${plan.level.name}). Their end goal: ${plan.profile.endgoal || plan.goal.label}. Use plain English, short answers, examples from ${f.name} in India, and no jargon. Remind them to verify facts. Never do their graded assignments for them; coach instead.` };
    const bub = addMsg('ai', '…'); hist.pop();
    const out = await streamChat([sys, ...hist.slice(-10)], t => { bub.textContent = t; $('#mentorLog').scrollTop = 1e6; });
    hist.push({ role: 'assistant', content: out });
  };

  /* =========================================================
     BOOT
  ========================================================= */
  const saved = store.get('aip.profile', null);
  if (saved && saved.field && saved.track && saved.topics) { try { plan = PF.build(saved); $('#navStart').textContent = 'My roadmap'; renderResult(); } catch (e) { console.error(e); plan = null; localStorage.removeItem('aip.profile'); } }
  observeReveal();
  window.addEventListener('afterprint', () => { $('#printArea').innerHTML = ''; });
})();

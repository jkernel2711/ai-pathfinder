/* AI Pathfinder v2 — plan engine (pure logic, no DOM) */
(function () {
  const PF = window.PF;

  PF.AXES = [
    ['prompt', 'Prompting'], ['research', 'Research'], ['data', 'Data & Excel'], ['write', 'Writing'],
    ['auto', 'Automation'], ['code', 'Code & Build'], ['crit', 'Verification']
  ];

  PF.LEVELS = [
    { name: 'Fresh Spark', blurb: 'You are at the very start, which is the best place to build good habits.' },
    { name: 'Curious Explorer', blurb: 'You have dipped your toes in. Time to learn it properly.' },
    { name: 'Rising Builder', blurb: 'You already get the basics. We will turn that into real skill.' },
    { name: 'Power User', blurb: 'You are ahead of most. We will sharpen, automate and ship.' }
  ];

  PF.ARCHETYPES = {
    study: 'The Smart Scholar', research: 'The Insight Hunter', data: 'The Spreadsheet Wizard',
    career: 'The Career Hacker', income: 'The Side-Hustle Strategist', build: 'The Tool Builder', future: 'The Future-Proofer'
  };

  PF.fill = function (s, f) {
    if (!s) return s;
    return s.replace(/\{(\w+)\}/g, (m, k) => (k === 'field' ? f.name : (f[k] !== undefined ? f[k] : m)));
  };

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uniq = a => [...new Set(a)];

  PF.goalClass = function (p) {
    const t = p.endgoal || '';
    for (const k of ['expert', 'build', 'research', 'income', 'job', 'exam', 'ahead']) if (PF.GOALS[k].re.test(t)) return k;
    return { boost: 'exam', pro: 'job', expert: 'expert' }[p.track] || 'ahead';
  };

  PF.ageNote = function (age) {
    if (age <= 17) return 'Starting this young is a real advantage. Most adults are still figuring this out.';
    if (age <= 20) return 'Perfect timing: you can build these habits before your first job or internship.';
    if (age <= 24) return 'You are at the sweet spot: close enough to the job market to use this, early enough to stand out.';
    return 'Learners with real-world experience gain the most: you already know which problems are worth solving.';
  };

  const TOOL_SETS = { py: ['Google Colab', 'ChatGPT', 'Claude', 'Gemini'], ml: ['Google Colab', 'Claude', 'ChatGPT'], apps: ['Claude', 'ChatGPT', 'Google Colab', 'Ollama (local AI)'] };

  PF.build = function (p) {
    const f = PF.FIELDS[p.field] || PF.FIELDS.other;
    const track = PF.TRACKS[p.track] ? p.track : 'pro';
    const age = +p.age || 20;
    const used = (p.used || []).filter(u => u !== 'None of these');
    const topics = p.topics || [];
    const has = t => topics.includes(t);
    const exp = +p.exp || 0, comfort = +p.comfort || 3;
    const gc = PF.goalClass(p);
    const goals = uniq([{ boost: 'study', pro: 'career', expert: 'build' }[track], ...topics.map(t => PF.TOPIC_GOAL[t])].filter(Boolean));
    if (!goals.length) goals.push('future');

    const points = exp * 3 + comfort + Math.min(used.length, 3);
    const lvl = points <= 6 ? 0 : points <= 10 ? 1 : points <= 14 ? 2 : 3;
    const level = Object.assign({ n: lvl + 1, points }, PF.LEVELS[lvl]);
    const persona = track === 'expert' ? 'The AI Engineer-in-Training' : (PF.ARCHETYPES[goals[0]] || 'The Future-Proofer');

    const finalish = /Final|Postgraduate|Working/.test(p.year || '');
    const core = ['econ', 'acct', 'fin', 'biz'].includes(p.field);
    const E = track === 'expert', B = track === 'boost';
    const include = {
      found: lvl <= 1 || has('ethics'),
      prompt: true,
      study: B || has('notes') || (exp <= 1 && !E) || gc === 'exam',
      research: has('research') || gc === 'research' || p.field === 'pol' || (finalish && !B),
      data: core || has('excel') || E || gc === 'job',
      py: E || has('python') || gc === 'expert',
      ml: E || has('how') || gc === 'expert',
      field: true,
      auto: has('auto') || E || gc === 'income' || (track === 'pro' && exp >= 2),
      apps: E || has('apps') || gc === 'build',
      career: has('interview') || has('present') || gc === 'job' || gc === 'income' || (!B && finalish) || age >= 25,
      cap: true
    };

    const base = { found: lvl === 0 ? 6 : 3, prompt: lvl <= 1 ? 8 : lvl === 2 ? 5 : 4, study: 7, research: 9, data: 12, py: 14, ml: 8, field: 14, auto: 10, apps: 14, career: 8, cap: B ? 6 : 10 };
    const factor = (comfort <= 2 ? 1.25 : comfort >= 4 ? .9 : 1) * PF.TRACKS[track].factor;
    const toolOk = t => p.budget !== 'free' || t.c === 'free';
    const fres = PF.FIELD_RES[p.field] || PF.FIELD_RES.other;

    const phases = PF.ORDER.map(id => PF.PHASES.find(x => x.id === id)).filter(ph => ph && include[ph.id]).map((ph, i) => {
      const r = PF.RES[ph.id] || { watch: [], read: [] };
      const watch = ph.id === 'field' ? fres.watch.concat(r.watch || []) : r.watch;
      const read = ph.id === 'field' ? fres.read.concat(r.read || []) : r.read;
      const tools = TOOL_SETS[ph.id]
        ? TOOL_SETS[ph.id].map(n => PF.TOOLS.find(t => t.n === n) || { n, d: '', c: 'free' }).filter(toolOk)
        : PF.TOOLS.filter(t => t.p.includes(ph.id) && toolOk(t));
      return {
        id: ph.id, idx: i, icon: ph.icon, color: ph.color, title: ph.title, tag: ph.tag, outcome: ph.outcome,
        topics: ph.topics, gains: ph.gains, watch, read, checkpoint: PF.CHECK[ph.id] || '',
        hours: Math.max(2, Math.round(base[ph.id] * factor)),
        missions: ph.missions.map((m, j) => ({ id: ph.id + ':' + j, t: PF.fill(m.t, f), how: PF.fill(m.how, f), prompt: PF.fill(m.prompt, f), mins: m.mins })),
        tools
      };
    });

    /* skills radar */
    const hasU = u => used.includes(u);
    const before = {
      prompt: 1 + exp * 2, research: 1 + Math.min(exp, 2) + (hasU('Perplexity') || hasU('NotebookLM') ? 1 : 0),
      data: 1 + (hasU('Excel formulas') ? 2 : 0) + (hasU('Python / R') ? 1 : 0) + (comfort >= 4 ? 1 : 0),
      write: 2 + exp, auto: 0.5 + (hasU('Python / R') ? 1 : 0) + (exp >= 3 ? 2 : 0),
      code: 0.5 + (hasU('Python / R') ? 2.5 : 0) + (exp >= 3 ? 1 : 0), crit: 2 + (exp >= 2 ? 1 : 0)
    };
    const after = {};
    PF.AXES.forEach(([k]) => {
      before[k] = clamp(before[k], 0.5, 8);
      after[k] = clamp(before[k] + phases.reduce((s, ph) => s + (ph.gains[k] || 0), 0), before[k], 9.6);
    });

    const plan = {
      profile: Object.assign({}, p, { track, age }), field: f, track, trackInfo: PF.TRACKS[track], gc, goal: PF.GOALS[gc],
      level, persona, phases, radar: { before, after }, ageNote: PF.ageNote(age),
      totalHours: phases.reduce((s, ph) => s + ph.hours, 0), generated: Date.now()
    };
    plan.lineup = PF.lineup(plan);
    PF.schedule(plan, +p.hours || 6);
    return plan;
  };

  /* (re)compute weeks and weekly tasks for a given hours-per-week */
  PF.schedule = function (plan, hpw) {
    plan.hpw = hpw;
    const tr = plan.track;
    const habit = { boost: '15 min daily: ask AI to quiz you on today\'s class, then verify one fact it gave.', pro: '15 min daily: do one small real task from your field with AI and note the time saved.', expert: '15 min daily: read or write a tiny piece of code with AI, then explain it back in your own words.' }[tr];
    let w = 0; plan.weeks = [];
    plan.phases.forEach(ph => {
      ph.weekCount = Math.max(1, Math.ceil(ph.hours / hpw));
      ph.startWeek = w + 1; ph.endWeek = w + ph.weekCount;
      for (let k = 0; k < ph.weekCount; k++) {
        const last = k === ph.weekCount - 1;
        plan.weeks.push({
          n: w + k + 1, phase: ph, k, last, missions: [], habit,
          watch: ph.watch.length ? ph.watch[k % ph.watch.length] : null,
          read: ph.read.length ? ph.read[k % ph.read.length] : null,
          check: last ? ph.checkpoint : 'Write 3 lines: what worked, what failed, and one thing you still need to verify.'
        });
      }
      ph.missions.forEach((m, i) => plan.weeks[w + Math.floor(i * ph.weekCount / ph.missions.length)].missions.push(m));
      w += ph.weekCount;
    });
    plan.totalWeeks = w;
    plan.start = PF.nextMonday();
    plan.finish = new Date(plan.start.getTime() + w * 7 * 864e5 - 864e5);
    plan.speeds = [3, 6, 10, 15].map(h => ({ h, weeks: plan.phases.reduce((s, ph) => s + Math.max(1, Math.ceil(ph.hours / h)), 0) }));
    plan.pace = PF.pace(plan);
    plan.milestones = PF.milestones(plan);
    return plan;
  };

  PF.pace = function (plan) {
    const m = +plan.profile.deadline;
    if (!m) return null;
    const avail = m * 4.345;
    const weeksAt = h => plan.phases.reduce((s, ph) => s + Math.max(1, Math.ceil(ph.hours / h)), 0);
    let need = 1; while (need < 25 && weeksAt(need) > avail) need++;
    return { months: m, avail: Math.floor(avail), need, fits: plan.totalWeeks <= avail, tight: need > 18 };
  };

  PF.milestones = function (plan) {
    const out = [];
    plan.goal.steps.forEach(([id, text]) => {
      const ph = plan.phases.find(x => x.id === id);
      if (ph) out.push({ text, week: ph.endWeek, date: PF.weekDate(plan, ph.endWeek + 1), phase: ph });
    });
    if (!out.length) { const l = plan.phases[plan.phases.length - 1]; out.push({ text: 'Roadmap complete', week: l.endWeek, date: plan.finish, phase: l }); }
    return out;
  };

  /* which AI should this person start with? */
  PF.lineup = function (plan) {
    const p = plan.profile, topics = p.topics || [], has = t => topics.includes(t), used = p.used || [];
    const finalish = /Final|Postgraduate/.test(p.year || '');
    const sc = { gemini: [0, []], chatgpt: [1, ['it is the most versatile all-rounder']], claude: [0, []] };
    const add = (k, n, why) => { sc[k][0] += n; if (why) sc[k][1].push(why); };
    if (p.budget === 'free') add('gemini', 2, 'you want free tools');
    if (has('notes') || has('excel')) add('gemini', 1, 'it works inside Google Docs, Sheets and NotebookLM');
    if ((+p.comfort || 3) <= 2) add('gemini', 1, 'it is easy to start inside tools you already use');
    if (has('excel') || has('python') || has('prompts')) add('chatgpt', 1, 'it handles Excel uploads, code and prompting practice well');
    if ((+p.exp || 0) === 0) add('chatgpt', 1, 'it has the most beginner tutorials');
    if (used.includes('ChatGPT')) add('chatgpt', 1, 'you already know it');
    if (has('research') || has('present') || has('python') || has('apps')) add('claude', 2, 'it excels at long documents, writing and code');
    if (plan.track === 'expert') add('claude', 2, 'it is strong for coding and structured thinking');
    if (finalish) add('claude', 1, 'thesis-style reading and writing suits it');
    if (used.includes('Claude')) add('claude', 1, 'you already know it');
    if (used.includes('Gemini')) add('gemini', 1, 'you already know it');
    const order = ['chatgpt', 'gemini', 'claude'];
    const ranked = order.slice().sort((a, b) => sc[b][0] - sc[a][0] || order.indexOf(a) - order.indexOf(b));
    const labels = ['Start here', 'Add next (week 2)', 'Add when comfortable'];
    const cards = ranked.map((k, i) => Object.assign({ key: k, rank: i + 1, label: labels[i], why: sc[k][1].slice(0, 3) }, PF.AIS[k]));
    const [a, b, c] = cards.map(x => x.n);
    const days = [
      ['Create your ' + a + ' account', 'Ask it 5 questions you already know the answers to. Count its mistakes.'],
      ['Real topic day', 'Use the starter prompt on one topic from your syllabus. Read critically and verify one fact.'],
      ['Compare: ' + b, 'Ask ' + b + ' the exact same question. Note 2 differences in style and accuracy.'],
      ['Compare: ' + c, 'Same question to ' + c + '. Decide which explains best for you.'],
      ['Chat with your notes', 'Upload one chapter to NotebookLM (free). Get a summary and 10 flashcards.'],
      ['Prompt Lab day', 'Score three of your prompts in the Prompt Lab and upgrade them to 80+.'],
      ['Choose your stack', 'Pick one main AI and one backup. Write 3 things you will use them for this month.']
    ];
    return { cards, days };
  };

  PF.nextMonday = function () {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7));
    return d;
  };
  PF.fmtDate = d => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  PF.weekDate = (plan, n) => new Date(plan.start.getTime() + (n - 1) * 7 * 864e5);

  /* ---------- Prompt Lab scoring ---------- */
  PF.scorePrompt = function (txt) {
    const t = (txt || '').trim();
    const words = t ? t.split(/\s+/).length : 0;
    const checks = [
      { k: 'Role', w: 15, hint: 'Tell AI who to be: "Act as a patient tutor…"', ok: /\b(act as|you are|as a|as an|role of|pretend)\b/i.test(t) },
      { k: 'Context', w: 20, hint: 'Say who you are and what it is for.', ok: words > 14 && /\b(i am|i\'m|my|for a|for an|because|background|studying|student|class|assignment|exam)\b/i.test(t) },
      { k: 'Task', w: 15, hint: 'Start with a clear action verb: explain, compare, draft, calculate…', ok: /\b(explain|write|summar|compare|create|analy[sz]e|build|draft|list|calculate|review|suggest|give|make|find|rewrite|critique|quiz|teach|outline|translate)\w*/i.test(t) },
      { k: 'Format', w: 20, hint: 'Ask for a shape: table, 5 bullets, under 150 words…', ok: /\b(table|bullet|steps?|words|format|paragraph|json|headings?|outline|slides?|checklist|\d+\s*(points|bullets|lines|sentences|questions|examples?))\b/i.test(t) },
      { k: 'Rules', w: 15, hint: 'Add limits: "avoid jargon", "only use data I paste"…', ok: /\b(don\'t|do not|avoid|only|must|under|at most|no more|limit|without|simple|plain|beginner)\b/i.test(t) },
      { k: 'Verify', w: 15, hint: 'Ask it to flag doubt: "say if you are unsure", "show your steps".', ok: /\b(unsure|not sure|uncertain|verify|cite|source|assumption|step by step|show (your )?(work|steps)|double-check|confidence)\b/i.test(t) }
    ];
    let score = checks.reduce((s, c) => s + (c.ok ? c.w : 0), 0);
    if (words < 6) score = Math.min(score, 25);
    return { score, checks, words };
  };

  PF.upgradePrompt = function (txt, f) {
    const raw = (txt || '').trim().replace(/\s+/g, ' ') || 'explain ' + f.topic;
    return [
      'ROLE: Act as ' + f.role + '.',
      'CONTEXT: I am an undergraduate studying ' + f.name + ' with no technical background.',
      'TASK: ' + raw.charAt(0).toUpperCase() + raw.slice(1) + (/[.?!]$/.test(raw) ? '' : '.'),
      'FORMAT: Use short headings and bullet points, under 250 words, with one real-world example from India.',
      'RULES: No jargon without a one-line explanation. Use only well-established facts.',
      'CHECK: End with 2 questions to test my understanding, and tell me which parts you are least sure about.'
    ].join('\n');
  };
})();

/* AI Pathfinder — content: fields, questions, phases, tools */
window.PF = window.PF || {};

/* ---------- FIELDS ---------- */
PF.FIELDS = {
  econ: {
    name: 'Economics', emoji: '📈',
    topic: 'inflation and monetary policy',
    data: 'India GDP growth and CPI inflation data for 2010–2024 (World Bank / RBI)',
    doc: 'a Reserve Bank of India Monetary Policy Report',
    role: 'a patient macroeconomics tutor',
    deliv: 'a one-page policy brief',
    sheet: 'year-on-year growth, a 5-year moving average and a trend chart',
    capstone: 'An AI-assisted policy brief with a live data dashboard on a real economic question (e.g. "Is India\'s inflation target working?")',
    careers: ['Policy analyst', 'Research associate', 'Data analyst', 'Economic consultant', 'Civil-services prep with AI notes'],
    superpowers: [
      ['Explain any model', 'Ask AI to explain IS-LM, Solow or game theory with Indian examples, then quiz you until it sticks.'],
      ['Data in minutes', 'Drop in World Bank / RBI / MOSPI data and get growth rates, trends and charts without coding.'],
      ['Literature reviews', 'Find and compare 20 papers on minimum wage or inflation targeting in an afternoon (and verify each one).'],
      ['Econometrics helper', 'Understand regressions in plain English; get Stata / R / Python code explained line by line.'],
      ['Policy brief drafting', 'Turn messy notes into a clean 1-page brief with a clear recommendation.'],
      ['Exam & viva practice', 'Have AI play the examiner and grill you on tricky conceptual questions.']
    ]
  },
  acct: {
    name: 'Accounting & Commerce', emoji: '🧾',
    topic: 'depreciation methods and revenue recognition',
    data: 'a trial balance of a small trading company (one year, 40 ledger accounts)',
    doc: 'a listed company\'s annual report (notes to accounts)',
    role: 'a senior chartered accountant mentoring a junior',
    deliv: 'a variance-analysis memo',
    sheet: 'a ledger summary, a bank-reconciliation check and a ratio table',
    capstone: 'An AI-assisted financial statement analyser + reconciliation workbook for one real listed company',
    careers: ['Audit associate', 'FP&A analyst', 'Tax / GST analyst', 'Forensic accounting', 'Finance automation specialist'],
    superpowers: [
      ['Standards in plain English', 'Ask AI to explain Ind AS / IFRS treatments with worked journal entries you can verify.'],
      ['Reconciliation buddy', 'Match bank statements to ledgers and flag mismatches with spreadsheet formulas AI writes for you.'],
      ['Annual-report decoder', 'Upload a 300-page report and ask "what are the red flags in the notes?".'],
      ['Ratio & trend analysis', 'Build a full ratio table and a one-paragraph commentary in minutes.'],
      ['GST & tax queries', 'Get a first-draft answer to tax scenarios, then check it against the actual provisions.'],
      ['Audit-style checks', 'Spot duplicates, outliers and round-number anomalies with AI-written formulas.']
    ]
  },
  fin: {
    name: 'Finance & Banking', emoji: '💹',
    topic: 'DCF valuation and portfolio risk',
    data: 'five years of daily NIFTY 50 stock prices for three companies',
    doc: 'a listed company\'s investor presentation',
    role: 'an equity research analyst',
    deliv: 'a two-page stock pitch',
    sheet: 'daily returns, volatility, correlation and a simple DCF',
    capstone: 'An AI-assisted stock pitch with a valuation model and a risk dashboard',
    careers: ['Equity research analyst', 'Credit analyst', 'Risk analyst', 'Investment-banking analyst', 'Fintech product roles'],
    superpowers: [
      ['Valuation walk-throughs', 'Have AI explain a DCF step by step, then build your own in a spreadsheet.'],
      ['Earnings-call summaries', 'Summarise a 90-minute call into key numbers, tone and risks.'],
      ['Risk & return maths', 'Compute volatility, beta and Sharpe with formulas AI writes and explains.'],
      ['Sector comparisons', 'Compare five banks across 12 metrics in one clean table.'],
      ['Scenario thinking', 'Ask "what if rates rise 100 bps?" and get structured bull / base / bear cases.'],
      ['Interview prep', 'Practise technical finance interview questions with an AI interviewer.']
    ]
  },
  biz: {
    name: 'Business & Management', emoji: '🏢',
    topic: 'marketing strategy and unit economics',
    data: 'twelve months of sales data from a small retail store',
    doc: 'a competitor\'s website and pricing page',
    role: 'a sharp startup consultant',
    deliv: 'a one-page go-to-market plan',
    sheet: 'monthly sales trends, best sellers and a break-even table',
    capstone: 'An AI-assisted business plan with market research, financial model and pitch deck',
    careers: ['Business analyst', 'Marketing associate', 'Operations analyst', 'Product / startup roles', 'Management consulting'],
    superpowers: [
      ['Market research fast', 'Map competitors, customers and pricing in an afternoon, not a month.'],
      ['Pitch & deck creation', 'Go from idea to a clean 10-slide deck with speaker notes.'],
      ['Customer personas', 'Generate and stress-test personas with realistic objections.'],
      ['Case-study practice', 'Run through consulting cases with an AI case partner.'],
      ['Content & campaigns', 'Draft posts, emails and ad copy, then edit them into your own voice.'],
      ['Ops automation', 'Auto-sort enquiries, summarise meetings and track tasks without code.']
    ]
  },
  pol: {
    name: 'Public Policy & Social Sciences', emoji: '🏛️',
    topic: 'public policy evaluation and welfare schemes',
    data: 'state-wise NSS survey data on rural employment',
    doc: 'a government white paper or Economic Survey chapter',
    role: 'a policy researcher at a think-tank',
    deliv: 'a policy memo for a minister',
    sheet: 'state-wise comparisons, rankings and a simple chart',
    capstone: 'An AI-assisted policy evaluation with data analysis and a stakeholder-ready memo',
    careers: ['Policy researcher', 'Think-tank associate', 'Development sector analyst', 'Civil-services prep', 'Journalism / data storytelling'],
    superpowers: [
      ['Document digestion', 'Summarise a 200-page report and pull out the actual recommendations.'],
      ['Compare policies', 'Contrast schemes across states or countries in structured tables.'],
      ['Survey data made easy', 'Clean, summarise and chart survey data without coding.'],
      ['Argument stress-testing', 'Have AI argue the opposite side to expose weak points in your essay.'],
      ['Memo drafting', 'Turn a pile of notes into a crisp memo for a decision-maker.'],
      ['Multilingual access', 'Read and translate source material across languages (and check the nuance).']
    ]
  },
  other: {
    name: 'Another non-tech subject', emoji: '🎓',
    topic: 'a topic from my syllabus',
    data: 'a small dataset related to my subject',
    doc: 'a chapter or article from my course reading',
    role: 'an expert tutor in my subject',
    deliv: 'a one-page summary report',
    sheet: 'totals, averages and a clear chart',
    capstone: 'An AI-assisted project that solves a real problem in your own subject, with data, writing and a presentation',
    careers: ['Analyst roles in your field', 'Research assistant', 'Operations / coordination', 'Communications', 'Entrepreneurship'],
    superpowers: [
      ['A tutor for everything', 'Explain any concept at your level, in your style, as many times as you need.'],
      ['Study system', 'Notes to flashcards to practice questions in minutes.'],
      ['Research helper', 'Find, read and compare sources faster, then verify them.'],
      ['Writing coach', 'Better structure and clarity without losing your own voice.'],
      ['Spreadsheet help', 'Formulas, charts and clean-up explained in plain English.'],
      ['Career prep', 'Mock interviews, resume polish and portfolio ideas.']
    ]
  }
};

/* ---------- QUESTIONS ---------- */
PF.QUESTIONS = [
  { id: 'name', type: 'text', emoji: '👋', title: 'First, what should we call you?', sub: 'Just a first name is fine. Nothing leaves your device.', placeholder: 'Your name' },
  { id: 'age', type: 'single', emoji: '🎂', title: 'How old are you?', sub: 'This helps us set the right pace and career tips.',
    options: [['17–18', 'Just starting college'], ['19–20', ''], ['21–22', ''], ['23–25', ''], ['26+', 'Mature learner / working']] },
  { id: 'field', type: 'single', emoji: '🎓', title: 'What are you studying?', sub: 'Your roadmap will use examples from your own subject.',
    options: [
      ['econ', '📈 Economics', 'Micro, macro, econometrics'],
      ['acct', '🧾 Accounting & Commerce', 'B.Com, CA / CMA track'],
      ['fin', '💹 Finance & Banking', 'Markets, valuation, risk'],
      ['biz', '🏢 Business & Management', 'BBA, marketing, HR, ops'],
      ['pol', '🏛️ Public Policy & Social Sci.', 'Political science, sociology'],
      ['other', '🎓 Something else', 'Any non-tech subject']
    ] },
  { id: 'year', type: 'single', emoji: '📚', title: 'Which year are you in?', sub: '',
    options: [['1st year', ''], ['2nd year', ''], ['3rd year', ''], ['Final year', 'Thesis / placements coming'], ['Postgraduate', 'Masters / MBA']] },
  { id: 'exp', type: 'single', emoji: '🧠', title: 'Be honest: how much do you know about AI?', sub: 'There is no wrong answer. This is where your path starts.',
    options: [
      [0, 'Basically nothing', 'I have heard of ChatGPT, that is it'],
      [1, 'I have tried it a few times', 'Mostly asking random questions'],
      [2, 'I use it regularly', 'For assignments, ideas, summaries'],
      [3, 'I am pretty advanced', 'I write detailed prompts and combine tools']
    ] },
  { id: 'used', type: 'multi', emoji: '🧰', title: 'Which of these have you touched?', sub: 'Tap all that apply. Skip if none.',
    options: ['ChatGPT', 'Gemini', 'Claude', 'Copilot', 'Perplexity', 'NotebookLM', 'Excel formulas', 'Python / R', 'None of these'] },
  { id: 'comfort', type: 'slider', emoji: '💻', title: 'How comfortable are you with tech in general?', sub: 'Slide to pick. Low is completely fine, we will adapt.',
    labels: ['Tech makes me nervous', 'I manage with help', 'Comfortable with apps', 'I learn new tools fast', 'I tinker for fun'] },
  { id: 'goals', type: 'multi', max: 3, emoji: '🎯', title: 'What do you want AI to do for you?', sub: 'Pick up to 3. The first one you tap becomes your main focus.',
    options: [
      ['study', '📝 Study smarter & score better'],
      ['research', '🔬 Research, thesis & writing'],
      ['data', '📊 Excel & data skills'],
      ['career', '💼 Internships & jobs'],
      ['income', '💸 Side income & freelancing'],
      ['build', '🛠️ Build my own tools'],
      ['future', '🛡️ Not get left behind']
    ] },
  { id: 'hours', type: 'single', emoji: '⏱️', title: 'How much time can you give per week?', sub: 'Be realistic. Consistency beats intensity.',
    options: [[3, '3 hours', 'A relaxed trickle'], [6, '6 hours', 'Steady and sustainable'], [10, '10 hours', 'Serious about it'], [15, '15 hours', 'Full sprint']] },
  { id: 'style', type: 'single', emoji: '🎧', title: 'How do you learn best?', sub: 'We will shape the missions around it.',
    options: [['watch', '🎬 Watching', 'Videos and demos'], ['read', '📖 Reading', 'Guides and notes'], ['do', '🧪 Doing', 'Hands-on from minute one'], ['mix', '🌀 A bit of everything', '']] },
  { id: 'budget', type: 'single', emoji: '💰', title: 'What is your budget for tools?', sub: 'You can go very far for free.',
    options: [['free', 'Free only', 'Students first!'], ['small', 'Small budget', 'About ₹2,000 / month'], ['flex', 'Flexible', 'If it is worth it']] },
  { id: 'fear', type: 'single', emoji: '😬', title: 'Last one. What worries you most about AI?', sub: 'We will address it directly in your plan.',
    options: [
      ['jobs', 'It will take my future job', ''],
      ['cheat', 'I will get accused of cheating', ''],
      ['tech', 'It is too technical for me', ''],
      ['start', 'I do not know where to start', ''],
      ['wrong', 'It gives wrong answers', '']
    ] }
];

PF.FEAR_NOTES = {
  jobs: ['AI will not replace you. A person who uses AI well will replace a person who does not.', 'Accountants, economists and analysts who can direct AI tools are exactly who employers want. This plan makes you that person.'],
  cheat: ['Using AI is not cheating. Hiding it or copying blindly is.', 'Your plan includes the 5 Golden Rules: how to use AI as a tutor, how to disclose it, and how to keep your own voice.'],
  tech: ['You do not need to code. Every skill here works by typing plain English.', 'We start with zero jargon and add only what you need, when you need it.'],
  start: ['That is what this roadmap is for. You only need to do the next mission.', 'Phase 1 gives you a real win in under 30 minutes.'],
  wrong: ['You are right to worry. AI does make things up with total confidence.', 'That is why "Verify Everything" is built into every phase, with real checking techniques.']
};

/* ---------- PHASES ----------
   Tokens in prompts: {topic} {data} {doc} {role} {deliv} {sheet} {field}  */
PF.PHASES = [
  {
    id: 'found', icon: '🌱', color: '#7CFFB2', title: 'Foundations', tag: 'Understand what AI really is',
    topics: ['What a chatbot actually does (and does not)', 'Why AI "hallucinates" and how to spot it', 'Privacy: what never to paste', 'Your first 5 free tools'],
    outcome: 'You can explain AI to a friend, use it safely, and get useful answers on day one.',
    gains: { crit: 2, prompt: 1 },
    missions: [
      { t: 'Meet your AI: ask it 5 questions you already know the answer to', mins: 25, how: 'This tests honesty. Count how many it gets wrong.', prompt: 'I am a {field} student new to AI. I will ask you questions I already know the answers to, to test you. First, tell me honestly what you are good at and what you often get wrong.' },
      { t: 'Catch a hallucination', mins: 30, how: 'Ask for sources on a niche topic, then try to find them on Google Scholar. See what is real.', prompt: 'Give me 3 academic references on {topic}. Include author, year and journal for each.' },
      { t: 'Write your personal AI safety rules', mins: 20, how: 'Three things you will never paste: passwords, ID numbers, unpublished work you do not own.', prompt: 'Help me write a 5-line personal AI safety checklist for a university student. Keep it simple.' }
    ]
  },
  {
    id: 'prompt', icon: '🗣️', color: '#5CE1FF', title: 'Prompting Mastery', tag: 'Talk to AI so it actually helps',
    topics: ['The 5-part prompt: Role, Context, Task, Format, Rules', 'Give examples to get your style', 'Follow-ups and iteration', 'Saving your own prompt library'],
    outcome: 'Your answers go from vague to sharp. You own 10 reusable prompts for your subject.',
    gains: { prompt: 5, crit: 1 },
    missions: [
      { t: 'Upgrade a lazy prompt using the Prompt Lab below', mins: 25, how: 'Take "explain {topic}" and rebuild it with all 5 parts. Compare answers side by side.', prompt: 'Act as {role}. I am a {field} undergraduate with no technical background. Explain {topic} using one Indian example, in under 200 words, with a 3-question quiz at the end. If you are unsure of something, say so.' },
      { t: 'Teach it your style', mins: 30, how: 'Paste a paragraph you wrote, ask AI to describe your writing style, then reuse that description.', prompt: 'Here is a paragraph I wrote: [paste]. Describe my writing style in 5 bullet points so I can ask you to write like me later.' },
      { t: 'Build your Top-10 prompt library', mins: 40, how: 'Save prompts that worked in a Notes app or Google Doc, labelled by task.', prompt: 'Help me create a reusable prompt template for: summarising a reading, explaining a concept, and making practice questions for {field}.' }
    ]
  },
  {
    id: 'study', icon: '📝', color: '#FFD166', title: 'Study Superpowers', tag: 'Learn faster, retain more',
    topics: ['AI as a personal tutor (not an answer machine)', 'Notes to flashcards to practice exams', 'NotebookLM: chat with your own syllabus', 'Spaced repetition made easy'],
    outcome: 'A repeatable study system for any subject that saves hours every week.',
    gains: { write: 1, research: 1, crit: 1, prompt: 1 },
    missions: [
      { t: 'Turn one lecture into a full study kit', mins: 45, how: 'Paste your notes (or upload to NotebookLM) and generate a summary, flashcards and 10 exam-style questions.', prompt: 'Here are my class notes on {topic}: [paste]. Create (1) a 10-line summary, (2) 15 flashcards as Q/A, (3) 5 exam-style questions with model answers.' },
      { t: 'Run the Feynman test', mins: 30, how: 'Explain the concept in your own words and have AI find the gaps.', prompt: 'I will explain {topic} as if teaching a 15-year-old. Point out any mistakes, missing pieces or unclear steps, and then ask me 3 follow-up questions.' },
      { t: 'Hold a mock viva', mins: 30, how: 'Let AI play a tough examiner.', prompt: 'Act as a strict examiner for {field}. Ask me one question at a time on {topic}, wait for my answer, then grade it out of 10 with feedback.' }
    ]
  },
  {
    id: 'research', icon: '🔬', color: '#C792FF', title: 'Research & Writing', tag: 'Papers, essays and a thesis without panic',
    topics: ['AI research tools: Perplexity, Elicit, Consensus', 'Summarising papers and reports', 'Drafting without losing your voice', 'Citing correctly and verifying every source'],
    outcome: 'You can scope a topic, find real sources, and draft cleaner work in far less time.',
    gains: { research: 4, write: 3, crit: 2 },
    missions: [
      { t: 'Digest a long document in 10 minutes', mins: 35, how: 'Upload {doc} to NotebookLM or paste key sections.', prompt: 'Summarise {doc}. Give me: the 5 key claims, the evidence for each, and 3 things the author may be glossing over.' },
      { t: 'Build a mini literature map', mins: 50, how: 'Use Elicit / Consensus / Perplexity to find 8 real papers, open each one to confirm it exists.', prompt: 'I am researching {topic}. Suggest 5 research questions suitable for an undergraduate paper and the data I would need for each.' },
      { t: 'Draft, then humanise', mins: 45, how: 'Write your own outline first. Use AI only to challenge structure and polish clarity.', prompt: 'Here is my outline for an essay on {topic}: [paste]. Critique the structure and logic. Do not rewrite it, only list the weak points and suggest fixes.' },
      { t: 'The citation audit', mins: 30, how: 'For every source AI gave you: find the original, confirm the claim, fix the citation.', prompt: 'Here are my references: [paste]. Format them in APA 7 and list any that look incomplete or suspicious so I can check them manually.' }
    ]
  },
  {
    id: 'data', icon: '📊', color: '#FF8A5C', title: 'Data & Spreadsheets', tag: 'Excel and Sheets with an AI co-pilot',
    topics: ['Formulas explained in plain English', 'Cleaning messy data', 'Pivot tables and charts on demand', 'Spotting errors and outliers'],
    outcome: 'You can analyse a real dataset and make charts that look professional, with no coding.',
    gains: { data: 5, crit: 1 },
    missions: [
      { t: 'Never Google a formula again', mins: 30, how: 'Describe what you want in words, paste the formula, then test it on 3 rows by hand.', prompt: 'In Excel, I have dates in column A and amounts in column B. Write a formula to total amounts for one month, and explain every part of it like I am a beginner.' },
      { t: 'Clean a messy dataset', mins: 45, how: 'Take {data} (or any dataset you like) and fix duplicates, blanks and inconsistent labels.', prompt: 'I have a spreadsheet with {data}. List the 8 most common data-quality problems to check for, and the exact Excel steps to fix each one.' },
      { t: 'From raw data to insight', mins: 50, how: 'Ask for {sheet}, then ask AI "what is surprising here?".', prompt: 'I have {data} in columns. Tell me how to calculate {sheet} in Excel, step by step, then suggest 3 insights I should look for.' },
      { t: 'Chart that tells a story', mins: 35, how: 'One chart, one message, one headline.', prompt: 'Suggest the best chart type to show {sheet} to a non-expert audience. Give me a headline, axis labels and one sentence of takeaway.' }
    ]
  },
  {
    id: 'field', icon: '🎯', color: '#FF5C8A', title: 'Your Field Lab', tag: 'AI applied to your own subject',
    topics: ['Real workflows used in your profession', 'Case study with real data', 'Domain-specific prompts and checks', 'Where AI is weak in your field'],
    outcome: 'You can do 5 real tasks from your field faster and better, and explain exactly where to trust AI and where not.',
    gains: { data: 2, research: 1, crit: 1, prompt: 1 },
    missions: [
      { t: 'The 30-minute analyst', mins: 45, how: 'Go from raw data to a 5-bullet insight summary.', prompt: 'Act as {role}. I have {data}. Walk me through a 5-step analysis, tell me what to compute, and what a sensible conclusion might look like. Flag any assumptions.' },
      { t: 'Explain to a client', mins: 30, how: 'Translate jargon into plain English for a non-expert.', prompt: 'Explain {topic} to a small-business owner with no finance background. Use one analogy and one example in rupees. Max 150 words.' },
      { t: 'Spot the red flags', mins: 40, how: 'Review {doc} for risks, inconsistencies and missing information.', prompt: 'Review {doc}. List 7 things a careful {field} professional would question or double-check, and why.' },
      { t: 'Write {deliv}', mins: 60, how: 'Your thinking, AI as editor. Make AI critique, not author.', prompt: 'I am drafting {deliv} on {topic}. Here are my notes: [paste]. Suggest a structure, then after I write each section, give me feedback on clarity and logic.' },
      { t: 'Verify it by hand', mins: 40, how: 'Pick one number AI gave you and recompute it yourself. Always keep this habit.', prompt: 'Show every step and formula you used to calculate that figure so I can check it by hand and in Excel.' }
    ]
  },
  {
    id: 'auto', icon: '⚙️', color: '#5CFFD9', title: 'Automation & Custom Assistants', tag: 'Make AI work while you sleep',
    topics: ['Custom GPTs / Claude Projects / Gems', 'No-code automation (Zapier, Make, Apps Script)', 'Meeting and email workflows', 'Intro to AI agents, in plain English'],
    outcome: 'You build your own personal AI assistant and one automation that saves you real time.',
    gains: { auto: 5, prompt: 1 },
    missions: [
      { t: 'Create your own {field} study buddy', mins: 45, how: 'Build a custom assistant with fixed instructions and your own notes attached.', prompt: 'You are my personal {field} tutor. Always explain with Indian examples, ask me a check question after every explanation, keep answers under 200 words, and warn me when you are unsure.' },
      { t: 'Automate one boring task', mins: 60, how: 'Example: auto-summarise new emails or sort expenses into categories, using a no-code tool.', prompt: 'I want to automate this task: [describe]. Suggest a no-code workflow using free tools, step by step, with the trigger, action and a test plan.' },
      { t: 'Agent thinking exercise', mins: 30, how: 'Design (on paper) an AI agent that does a multi-step job in your field.', prompt: 'Explain what an AI agent is in simple terms, and design one for a {field} student that does a weekly task end-to-end. List the steps, tools and risks.' }
    ]
  },
  {
    id: 'career', icon: '💼', color: '#FFB86B', title: 'Career & Portfolio', tag: 'Turn skills into opportunities',
    topics: ['AI-polished resume and LinkedIn', 'Interview practice with AI', 'Showcasing your projects', 'Freelancing and side-income ideas'],
    outcome: 'A resume, a profile and a mini-portfolio that show you as an AI-fluent graduate.',
    gains: { write: 2, prompt: 1 },
    missions: [
      { t: 'Resume rebuild', mins: 40, how: 'Rewrite bullets using the "action + result + number" pattern. Keep every claim true.', prompt: 'Here are my resume bullets: [paste]. Rewrite each as Action + Result + Metric where the facts allow, and flag any that need real numbers from me.' },
      { t: 'Mock interview x3', mins: 45, how: 'Practice technical, behavioural and "why AI?" questions.', prompt: 'Act as an interviewer for a {field} internship. Ask me 8 questions one at a time, including 2 about how I use AI responsibly. Score each answer.' },
      { t: 'Publish a proof-of-skill post', mins: 35, how: 'Share one project or learning on LinkedIn.', prompt: 'Help me write a LinkedIn post (under 150 words) about what I learned analysing {data} with AI, in an honest, non-cringe tone.' }
    ]
  },
  {
    id: 'cap', icon: '🏆', color: '#FFE45C', title: 'Capstone Project', tag: 'Prove it with something real',
    topics: ['Pick a real problem', 'Plan, build, verify', 'Present it with a story', 'Reflect: what AI did vs. what you did'],
    outcome: 'One finished project you can show in interviews, with an honest AI-usage note.',
    gains: { data: 1, research: 1, write: 1, auto: 1, prompt: 1, crit: 1 },
    missions: [
      { t: 'Choose and scope the project', mins: 45, how: 'Capstone idea for you: {capstone}', prompt: 'Help me scope a 2-week capstone project: {capstone}. Break it into milestones with clear deliverables.' },
      { t: 'Build and verify', mins: 120, how: 'Do the work. Log what AI did and what you checked.', prompt: 'Act as my project mentor. I will report progress daily. Challenge my assumptions, check my logic and tell me what is still missing.' },
      { t: 'Present it', mins: 60, how: 'Three slides: problem, method, finding. Add a slide on how you used AI.', prompt: 'Turn my project notes into a 5-slide outline with a story arc, speaker notes and 3 likely questions from an audience.' }
    ]
  }
];

/* ---------- TOOLS ---------- */
PF.TOOLS = [
  { n: 'ChatGPT', d: 'All-round chat, writing, analysis', c: 'free', p: ['found', 'prompt', 'study', 'field'] },
  { n: 'Claude', d: 'Long documents, careful writing', c: 'free', p: ['research', 'field', 'cap'] },
  { n: 'Gemini', d: 'Google-integrated, Sheets and Docs', c: 'free', p: ['found', 'data', 'study'] },
  { n: 'Microsoft Copilot', d: 'Free chat, Word / Excel add-ins', c: 'free', p: ['found', 'data'] },
  { n: 'Perplexity', d: 'Search with sources you can click', c: 'free', p: ['research', 'found'] },
  { n: 'NotebookLM', d: 'Chat with your own notes and PDFs', c: 'free', p: ['study', 'research'] },
  { n: 'Elicit', d: 'Find and compare academic papers', c: 'free', p: ['research'] },
  { n: 'Consensus', d: 'Answers backed by studies', c: 'free', p: ['research'] },
  { n: 'Google Sheets', d: 'Free spreadsheets with built-in AI help', c: 'free', p: ['data', 'field'] },
  { n: 'Google Colab', d: 'Optional: run Python with AI help', c: 'free', p: ['field', 'cap'] },
  { n: 'Zotero', d: 'Free reference manager', c: 'free', p: ['research'] },
  { n: 'Zapier / Make', d: 'No-code automations', c: 'free', p: ['auto'] },
  { n: 'Gamma', d: 'AI slide decks', c: 'free', p: ['career', 'cap'] },
  { n: 'Excel + Copilot', d: 'AI inside Excel (paid plan)', c: 'paid', p: ['data', 'field'] },
  { n: 'Custom GPTs / Projects', d: 'Your own tailored assistant', c: 'paid', p: ['auto'] },
  { n: 'Ollama (local AI)', d: 'Private AI running on your own laptop', c: 'free', p: ['auto', 'found'] }
];

PF.MYTHS = [
  ['"I need to know coding."', 'Nope. Plain English is the programming language here. Coding is optional, never required.'],
  ['"AI is always right."', 'It is confidently wrong more often than you think. Verify every number and every source.'],
  ['"Using AI is cheating."', 'Copying is cheating. Using AI as a tutor, with disclosure, is a skill employers want.'],
  ['"It is only for tech people."', 'Finance, accounting and economics are the most AI-affected fields. You are in the front row.'],
  ['"I will fall behind if I am not an expert."', 'You need about 100 focused hours to be better than most of your batch. That is this roadmap.']
];

PF.RULES = [
  ['Verify', 'Every number, name and citation gets checked against a real source before it leaves your laptop.'],
  ['Protect', 'No passwords, ID numbers, client data or unpublished work in public AI tools.'],
  ['Disclose', 'Follow your college policy. When in doubt, add a one-line note on how you used AI.'],
  ['Keep your voice', 'Think first, draft yourself, use AI to challenge and polish, not to replace your thinking.'],
  ['Stay the pilot', 'AI suggests, you decide. You own every answer you submit.']
];

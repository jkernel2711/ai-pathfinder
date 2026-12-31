/* AI Pathfinder v2 — questions, paths, extra phases, resources, AI lineup, goals */
(function () {
  const PF = window.PF;
  const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const V = (t, q, by) => ({ t, u: yt(q), by: by || 'YouTube search', k: 'yt' });
  const CH = (t, u, by) => ({ t, u, by: by || 'YouTube channel', k: 'yt' });
  const L = (t, u, by) => ({ t, u, by: by || '', k: 'link' });
  PF.yt = yt;

  /* ---------- PATHS ---------- */
  PF.TRACKS = {
    boost: { name: 'Study Booster', emoji: '🚀', color: '#5CE1FF', tag: 'Use AI to learn faster and score higher', factor: .85 },
    pro: { name: 'Career Pro', emoji: '💼', color: '#C6FF3D', tag: 'Become the AI-skilled analyst in your field', factor: 1 },
    expert: { name: 'AI Expert', emoji: '🧠', color: '#C792FF', tag: 'Go deep: how it works, code a little, build with it', factor: 1.1 }
  };

  /* ---------- QUESTIONS (override) ---------- */
  PF.QUESTIONS = [
    { id: 'name', type: 'text', emoji: '👋', title: 'First, what should we call you?', sub: 'Just a first name. Nothing leaves your device.', placeholder: 'Your name', required: true },
    { id: 'track', type: 'single', emoji: '🧭', title: 'Which path sounds like you?', sub: 'This decides how deep and technical your roadmap gets. You can always retake it.',
      options: [
        ['boost', '🚀 Level up my studies', 'I just want to use AI to learn, write and score better. Keep it practical.'],
        ['pro', '💼 Be AI-skilled in my career', 'I want to use AI like a pro analyst in my field and stand out in jobs.'],
        ['expert', '🧠 Become an AI expert', 'I want to understand how it works, code a little and build my own AI tools.']
      ] },
    { id: 'age', type: 'number', emoji: '🎂', title: 'How old are you?', sub: 'Type your age. We use it to set your pace, tone and career tips.', placeholder: 'e.g. 20', min: 14, max: 70 },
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
      options: [['1st year', ''], ['2nd year', ''], ['3rd year', ''], ['Final year', 'Thesis / placements coming'], ['Postgraduate', 'Masters / MBA'], ['Working / other', 'Not in college right now']] },
    { id: 'exp', type: 'single', emoji: '🧠', title: 'Be honest: how much do you know about AI?', sub: 'No wrong answer. This is where your path starts.',
      options: [
        [0, 'Basically nothing', 'I have heard of ChatGPT, that is it'],
        [1, 'I have tried it a few times', 'Mostly asking random questions'],
        [2, 'I use it regularly', 'For assignments, ideas, summaries'],
        [3, 'I am pretty advanced', 'I write detailed prompts and combine tools']
      ] },
    { id: 'used', type: 'multi', emoji: '🧰', title: 'Which of these have you touched?', sub: 'Tap all that apply. Skip if none.',
      options: ['ChatGPT', 'Gemini', 'Claude', 'Copilot', 'Perplexity', 'NotebookLM', 'Excel formulas', 'Python / R', 'None of these'] },
    { id: 'comfort', type: 'slider', emoji: '💻', title: 'How comfortable are you with tech in general?', sub: 'Low is completely fine, we will adapt.',
      labels: ['Tech makes me nervous', 'I manage with help', 'Comfortable with apps', 'I learn new tools fast', 'I tinker for fun'] },
    { id: 'topics', type: 'multi', max: 4, emoji: '🎯', title: 'What exactly do you want to learn?', sub: 'Pick up to 4. Your roadmap and weekly tasks will focus on these first.',
      options: [
        ['prompts', '✍️ Writing better prompts'], ['notes', '📝 Notes, exams & revision'], ['research', '🔬 Research papers & thesis'],
        ['excel', '📊 Excel & data analysis'], ['present', '🎤 Presentations & reports'], ['interview', '💼 Resume & interview prep'],
        ['how', '🧠 How AI actually works'], ['python', '🐍 Python & coding with AI'], ['auto', '⚙️ Automating boring tasks'],
        ['apps', '🛠️ Building AI apps & agents'], ['ethics', '⚖️ Using AI honestly & safely']
      ] },
    { id: 'endgoal', type: 'text', emoji: '🏁', title: 'What is your end goal?', sub: 'Type it in your own words, or tap a suggestion. We steer everything toward it.', placeholder: 'e.g. Get an internship at a Big 4 firm', required: false,
      chips: ['Ace my exams', 'Land an internship', 'Write a great thesis', 'Start freelancing', 'Get an AI-related job', 'Build my own AI product', 'Stay ahead of my batch'] },
    { id: 'deadline', type: 'single', emoji: '📅', title: 'By when do you want to reach it?', sub: 'We will tell you honestly if your plan fits.',
      options: [[1, 'In 1 month', 'Fast and focused'], [3, 'In 3 months', ''], [6, 'In 6 months', ''], [12, 'In a year', ''], [0, 'No rush', 'Learn at my pace']] },
    { id: 'hours', type: 'single', emoji: '⏱️', title: 'How much time can you give per week?', sub: 'Be realistic. Consistency beats intensity.',
      options: [[3, '3 hours', 'A relaxed trickle'], [6, '6 hours', 'Steady and sustainable'], [10, '10 hours', 'Serious about it'], [15, '15 hours', 'Full sprint']] },
    { id: 'style', type: 'single', emoji: '🎧', title: 'How do you learn best?', sub: 'We order your weekly tasks around it.',
      options: [['watch', '🎬 Watching', 'Videos first'], ['read', '📖 Reading', 'Guides first'], ['do', '🧪 Doing', 'Hands-on first'], ['mix', '🌀 A bit of everything', '']] },
    { id: 'budget', type: 'single', emoji: '💰', title: 'What is your budget for tools?', sub: 'You can go very far for free.',
      options: [['free', 'Free only', 'Students first!'], ['small', 'Small budget', 'About ₹2,000 / month'], ['flex', 'Flexible', 'If it is worth it']] },
    { id: 'fear', type: 'single', emoji: '😬', title: 'Last one. What worries you most about AI?', sub: 'We will address it directly in your plan.',
      options: [['jobs', 'It will take my future job', ''], ['cheat', 'I will get accused of cheating', ''], ['tech', 'It is too technical for me', ''], ['start', 'I do not know where to start', ''], ['wrong', 'It gives wrong answers', '']] }
  ];

  /* topic -> internal goal */
  PF.TOPIC_GOAL = { prompts: 'study', notes: 'study', research: 'research', excel: 'data', present: 'career', interview: 'career', how: 'future', python: 'build', auto: 'build', apps: 'build', ethics: 'future' };

  /* ---------- EXTRA PHASES ---------- */
  PF.PHASES.push(
    {
      id: 'py', icon: '🐍', color: '#7CD6FF', title: 'Python with an AI Pair-Programmer', tag: 'Code without being a "coder"',
      topics: ['Google Colab: Python in your browser, zero install', 'Reading code (no need to memorise it)', 'pandas: tables, filters, group-by', 'Charts and fixing errors with AI'],
      outcome: 'You can load a dataset, clean it, analyse it and chart it in Python, with AI writing the code and you understanding it.',
      gains: { code: 5, data: 3, crit: 1 },
      missions: [
        { t: 'Set up Google Colab and run your first cell', mins: 30, how: 'Open colab.research.google.com, sign in, run print("Hello"). Ask AI what each line does.', prompt: 'I have never coded. Explain what Google Colab is and walk me through running my first Python cell, step by step.' },
        { t: 'Load and explore {data}', mins: 50, how: 'Ask AI for pandas code to load a CSV and summarise every column. Run it, then ask AI to explain each line.', prompt: 'Write beginner-friendly pandas code to load a CSV of {data}, show the first 5 rows, check missing values and describe each column. Comment every line in plain English.' },
        { t: 'Analyse and chart it', mins: 60, how: 'Calculate {sheet} in Python and make one clean chart.', prompt: 'Using pandas and matplotlib, write code to calculate {sheet} from my dataframe and plot it with a title and axis labels. Explain what the chart shows.' },
        { t: 'Debug like a pro', mins: 40, how: 'Break the code on purpose, paste the error to AI, and ask why. Reading errors is the real skill.', prompt: 'Here is my code and the error message: [paste both]. Explain what the error means in plain English, then show the fix and why it works.' }
      ]
    },
    {
      id: 'ml', icon: '🧬', color: '#B7A1FF', title: 'How AI & Machine Learning Really Work', tag: 'See inside the black box',
      topics: ['Training vs inference, parameters, tokens', 'Supervised learning: predict a number or a label', 'Overfitting, bias and evaluation', 'Why models hallucinate and how to measure it'],
      outcome: 'You can explain how a model learns, train a tiny one yourself, and judge when to trust it.',
      gains: { crit: 3, research: 1, code: 2 },
      missions: [
        { t: 'Watch and teach back: neural networks', mins: 40, how: 'Watch the 3Blue1Brown neural network videos, then explain them back to AI in your own words.', prompt: 'I will explain how a neural network learns in my own words. Point out anything wrong or missing, then ask me 3 harder questions.' },
        { t: 'Train a tiny prediction model', mins: 70, how: 'Use Colab and {data}. Ask AI to guide a simple regression to predict one variable.', prompt: 'Guide me step by step, in Google Colab, through building a simple linear regression on {data} using scikit-learn. Explain train/test split and how to read the error.' },
        { t: 'Measure hallucinations', mins: 45, how: 'Ask 20 factual questions in your field to two different AIs. Score each answer. Which is better, and where?', prompt: 'I am testing AI accuracy. Give me 20 factual questions about {topic} with answers I can verify, from easy to hard.' },
        { t: 'Spot bias and limits', mins: 30, how: 'Find one example where an AI is biased or outdated and write 5 lines on why.', prompt: 'Explain with examples how training data can make an AI biased or outdated, and how I can test for that in the field of {field}.' }
      ]
    },
    {
      id: 'apps', icon: '🚀', color: '#FF9CF0', title: 'Build with APIs, RAG & Agents', tag: 'Make your own AI tool',
      topics: ['What an API key is and how to keep it safe', 'RAG: AI that answers from your documents', 'Tool use and simple agents', 'Shipping a small app with Streamlit'],
      outcome: 'You ship a small working AI app that answers questions about your own documents.',
      gains: { code: 4, auto: 3, prompt: 1 },
      missions: [
        { t: 'Call an AI model from Python', mins: 50, how: 'Get an API key from a provider, store it as a secret, and send your first request from Colab.', prompt: 'Write beginner-friendly Python to call an AI chat model API, with the API key stored as a secret and not in the code. Explain every line.' },
        { t: 'Build a "chat with my documents" tool (RAG)', mins: 90, how: 'Split a document into chunks, find the best chunks for a question, and hand them to the AI.', prompt: 'Explain RAG simply, then give me minimal Python that loads a text file of {doc}, finds the 3 most relevant chunks for a question, and sends them to an AI model.' },
        { t: 'Design an agent for your field', mins: 45, how: 'Pick a multi-step job such as a weekly report. List steps, tools, and where a human must approve.', prompt: 'Design a simple AI agent that does a weekly {field} task end-to-end. List steps, tools needed, failure modes and where a human must check.' },
        { t: 'Put a face on it with Streamlit', mins: 80, how: 'Wrap your tool in a simple web page others can use.', prompt: 'Turn this Python function into a simple Streamlit app with a text box and a result area. Show the exact commands to run it.' }
      ]
    }
  );
  PF.PHASES.find(p => p.id === 'career').missions.push({ t: 'Turn your analysis into a 5-slide deck', mins: 45, how: 'Story first, slides second. Try Gamma or Google Slides.', prompt: 'Turn these findings into a 5-slide outline: problem, data, method, insight, recommendation. Add speaker notes. Findings: [paste]' });
  PF.ORDER = ['found', 'prompt', 'study', 'research', 'data', 'py', 'ml', 'field', 'auto', 'apps', 'career', 'cap'];

  /* ---------- CHECKPOINTS (end-of-phase deliverable) ---------- */
  PF.CHECK = {
    found: 'Write 5 lines: what AI is good at, what it gets wrong, and your own safety rules.',
    prompt: 'Save your best 5 prompts in a doc, each scoring 80+ in the Prompt Lab.',
    study: 'Make a full study kit (summary, flashcards, mock questions) for one real chapter.',
    research: 'Produce a one-page mini literature map with 5 sources you personally verified.',
    data: 'Finish one clean dataset, one chart and one 3-line insight.',
    py: 'Run a notebook that loads, cleans, analyses and charts a dataset, and explain it aloud.',
    ml: 'Write a one-page "how this model works and where it fails" note.',
    field: 'Deliver one real piece of work from your field with an AI-usage note.',
    auto: 'One automation or custom assistant running, with a note on time saved.',
    apps: 'A working app or notebook someone else can try, with a short README.',
    career: 'Updated resume, one LinkedIn post, and a 5-slide project deck.',
    cap: 'Present your capstone to a friend and write what AI did vs what you did.'
  };

  /* ---------- WEEKLY RESOURCES PER PHASE ---------- */
  PF.RES = {
    found: {
      watch: [CH('Neural networks, visually explained (3Blue1Brown)', 'https://www.youtube.com/@3blue1brown', '3Blue1Brown'), V('Intro to Large Language Models, 1-hour talk (Andrej Karpathy)', 'Andrej Karpathy intro to large language models'), V('What is AI? Explained simply for beginners', 'what is artificial intelligence explained for beginners no coding')],
      read: [L('Google AI Essentials', 'https://grow.google/ai-essentials/', 'Google'), L('Elements of AI (free course)', 'https://www.elementsofai.com/', 'University of Helsinki'), L('AI For Everyone', 'https://www.coursera.org/learn/ai-for-everyone', 'Andrew Ng, Coursera')]
    },
    prompt: {
      watch: [V('Prompt engineering for beginners', 'prompt engineering for beginners ChatGPT Claude Gemini tutorial'), V('Role, Context, Task, Format: the prompt framework', 'how to write better prompts framework role context task format'), V('Google Prompting Essentials walkthrough', 'Google prompting essentials explained')],
      read: [L('Google Prompting Essentials', 'https://grow.google/prompting-essentials/', 'Google'), L('Learn Prompting', 'https://learnprompting.org/', 'Free guide'), L('OpenAI Academy', 'https://academy.openai.com/', 'OpenAI')]
    },
    study: {
      watch: [V('NotebookLM tutorial for students', 'NotebookLM tutorial for students'), V('Study with AI: active recall and flashcards', 'how to study with AI active recall flashcards Feynman technique'), V('Gemini and ChatGPT study mode tutorial', 'ChatGPT study mode Gemini guided learning tutorial')],
      read: [L('NotebookLM', 'https://notebooklm.google.com/', 'Google'), L('Khan Academy: Economics & Finance', 'https://www.khanacademy.org/economics-finance-domain', 'Free lessons')]
    },
    research: {
      watch: [V('Elicit, Consensus and Perplexity for literature reviews', 'Elicit Consensus Perplexity literature review tutorial'), V('Avoid fake citations when using AI', 'how to use AI for research without fake citations hallucinated references'), V('Zotero tutorial for beginners', 'Zotero tutorial for beginners')],
      read: [L('Elicit', 'https://elicit.com/', 'AI research assistant'), L('Consensus', 'https://consensus.app/', 'Answers from studies'), L('Semantic Scholar', 'https://www.semanticscholar.org/', 'Free paper search'), L('Purdue OWL: writing and citing', 'https://owl.purdue.edu/', 'Purdue University')]
    },
    data: {
      watch: [CH('Excel tutorials (Leila Gharani)', 'https://www.youtube.com/@LeilaGharani', 'Leila Gharani'), CH('Excel for analysis (ExcelIsFun)', 'https://www.youtube.com/@excelisfun', 'ExcelIsFun'), V('Use ChatGPT for Excel formulas and data cleaning', 'ChatGPT Excel formulas data cleaning tutorial'), V('Copilot in Excel tutorial', 'Copilot in Excel tutorial data analysis')],
      read: [L('ExcelJet: formula guides', 'https://exceljet.net/', 'Formula reference'), L('Chandoo.org', 'https://chandoo.org/', 'Excel and dashboards'), L('Excel Easy', 'https://www.excel-easy.com/', 'Step-by-step basics')]
    },
    py: {
      watch: [V('Python for beginners with an AI pair-programmer', 'Python for beginners with ChatGPT pair programming'), CH('freeCodeCamp: full Python courses', 'https://www.youtube.com/@freecodecamp', 'freeCodeCamp'), V('Google Colab and pandas for beginners', 'Google Colab pandas tutorial for beginners')],
      read: [L('Python for Everybody', 'https://www.py4e.com/', 'Free book and course'), L('pandas: getting started', 'https://pandas.pydata.org/docs/getting_started/', 'Official docs'), L('Kaggle Learn', 'https://www.kaggle.com/learn', 'Free micro-courses'), L('Google Colab', 'https://colab.research.google.com/', 'Free notebooks')]
    },
    ml: {
      watch: [CH('3Blue1Brown: neural networks series', 'https://www.youtube.com/@3blue1brown', '3Blue1Brown'), CH('Andrej Karpathy', 'https://www.youtube.com/@AndrejKarpathy', 'Andrej Karpathy'), V('Machine learning explained for non-programmers', 'machine learning explained for non programmers'), CH('Two Minute Papers', 'https://www.youtube.com/@TwoMinutePapers', 'Research made watchable')],
      read: [L('Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'Google'), L('Practical Deep Learning (fast.ai)', 'https://course.fast.ai/', 'fast.ai'), L('Hugging Face Learn', 'https://huggingface.co/learn', 'Hugging Face')]
    },
    auto: {
      watch: [V('Zapier tutorial: no-code automation for beginners', 'Zapier tutorial for beginners no code automation'), V('Make.com automation tutorial', 'Make.com automation tutorial beginners'), V('Google Apps Script with AI to automate Sheets', 'Google Apps Script ChatGPT automate Google Sheets beginners')],
      read: [L('Zapier Learn', 'https://zapier.com/learn', 'Zapier'), L('Make Academy', 'https://www.make.com/en/academy', 'Make')]
    },
    apps: {
      watch: [V('Build a RAG app with Python (beginner)', 'build RAG app Python beginners tutorial'), V('Claude API tutorial for beginners', 'Claude API Python tutorial beginners'), V('Streamlit tutorial: build an AI app', 'Streamlit tutorial build AI app')],
      read: [L('Streamlit docs', 'https://docs.streamlit.io/', 'Streamlit'), L('Claude API docs', 'https://docs.anthropic.com/', 'Anthropic'), L('OpenAI API docs', 'https://platform.openai.com/docs', 'OpenAI'), L('Hugging Face Learn', 'https://huggingface.co/learn', 'Hugging Face')]
    },
    career: {
      watch: [V('AI resume and LinkedIn tips for freshers', 'AI resume LinkedIn tips for freshers India'), V('Mock interview with ChatGPT voice mode', 'mock interview with ChatGPT voice mode tutorial'), V('Build a portfolio as an entry-level analyst', 'portfolio projects for entry level analyst finance economics')],
      read: [L('Gamma: AI presentations', 'https://gamma.app/', 'Gamma'), L('Kaggle datasets for portfolio projects', 'https://www.kaggle.com/datasets', 'Kaggle')]
    },
    cap: {
      watch: [V('How to present a data project in interviews', 'how to present a data project in interviews'), V('Data storytelling for beginners', 'data storytelling for beginners')],
      read: [L('data.gov.in: Indian open data', 'https://data.gov.in/', 'Government of India'), L('Our World in Data', 'https://ourworldindata.org/', 'Charts and datasets')]
    }
  };

  /* field-specific resources for the Field Lab phase */
  PF.FIELD_RES = {
    econ: {
      watch: [V('Crash Course Economics', 'Crash Course Economics macroeconomics'), V('Khan Academy: inflation and monetary policy', 'Khan Academy macroeconomics inflation monetary policy'), V('Econometrics and regression explained simply', 'econometrics regression explained simply for beginners')],
      read: [L('Marginal Revolution University', 'https://mru.org/', 'Free economics videos'), L('NPTEL courses', 'https://nptel.ac.in/', 'IITs and IISc'), L('FRED economic data', 'https://fred.stlouisfed.org/', 'St. Louis Fed')],
      data: [L('World Bank Open Data', 'https://data.worldbank.org/'), L('RBI: publications and data', 'https://www.rbi.org.in/'), L('MoSPI', 'https://mospi.gov.in/'), L('FRED', 'https://fred.stlouisfed.org/')]
    },
    acct: {
      watch: [V('Financial accounting basics and Ind AS explained', 'financial accounting basics Ind AS explained'), V('Excel for accountants: bank reconciliation', 'Excel for accountants bank reconciliation tutorial'), V('GST basics explained for beginners India', 'GST basics explained India')],
      read: [L('ICAI', 'https://www.icai.org/', 'Institute of Chartered Accountants'), L('Khan Academy: Finance and capital markets', 'https://www.khanacademy.org/economics-finance-domain/core-finance', 'Free lessons'), L('ExcelJet', 'https://exceljet.net/', 'Formula guides')],
      data: [L('Screener: company financials', 'https://www.screener.in/'), L('BSE: annual reports', 'https://www.bseindia.com/'), L('data.gov.in', 'https://data.gov.in/')]
    },
    fin: {
      watch: [V('DCF valuation explained step by step in Excel', 'DCF valuation explained step by step Excel'), V('Beta, volatility and Sharpe ratio explained', 'beta volatility sharpe ratio explained simply'), V('How to read an annual report like an analyst', 'how to read annual report equity research analyst')],
      read: [L('Zerodha Varsity', 'https://zerodha.com/varsity/', 'Free market modules'), L('Corporate Finance Institute resources', 'https://corporatefinanceinstitute.com/resources/', 'CFI'), L('Investopedia', 'https://www.investopedia.com/', 'Definitions')],
      data: [L('Screener', 'https://www.screener.in/'), L('NSE India', 'https://www.nseindia.com/'), L('RBI: publications and data', 'https://www.rbi.org.in/')]
    },
    biz: {
      watch: [V('Go-to-market strategy explained', 'go to market strategy explained startups'), V('Unit economics: CAC and LTV explained', 'unit economics CAC LTV explained'), V('Market research with AI tools', 'market research with AI tools tutorial')],
      read: [L('Google Trends', 'https://trends.google.com/', 'Demand signals'), L('Gamma', 'https://gamma.app/', 'AI decks'), L('Harvard Business Review', 'https://hbr.org/', 'Case ideas')],
      data: [L('Kaggle datasets', 'https://www.kaggle.com/datasets'), L('data.gov.in', 'https://data.gov.in/'), L('Our World in Data', 'https://ourworldindata.org/')]
    },
    pol: {
      watch: [V('Public policy analysis for beginners', 'public policy analysis for beginners'), V('How to read the Economic Survey of India', 'how to read Economic Survey of India'), V('Policy memo writing explained', 'how to write a policy memo')],
      read: [L('PRS Legislative Research', 'https://prsindia.org/', 'Bills and policy explainers'), L('MoSPI', 'https://mospi.gov.in/', 'Survey data'), L('Our World in Data', 'https://ourworldindata.org/', 'Global comparisons')],
      data: [L('data.gov.in', 'https://data.gov.in/'), L('MoSPI', 'https://mospi.gov.in/'), L('World Bank Open Data', 'https://data.worldbank.org/')]
    },
    other: {
      watch: [V('How to learn anything faster with AI', 'how to learn anything faster with AI'), V('Using AI as a tutor', 'using AI as a personal tutor tutorial')],
      read: [L('Khan Academy', 'https://www.khanacademy.org/', 'Free lessons'), L('NPTEL courses', 'https://nptel.ac.in/', 'IITs and IISc'), L('SWAYAM', 'https://swayam.gov.in/', 'Free Indian MOOCs')],
      data: [L('data.gov.in', 'https://data.gov.in/'), L('Kaggle datasets', 'https://www.kaggle.com/datasets'), L('Our World in Data', 'https://ourworldindata.org/')]
    }
  };

  /* ---------- TOOL LINKS ---------- */
  PF.TOOL_URL = {
    'ChatGPT': 'https://chatgpt.com/', 'Claude': 'https://claude.ai/', 'Gemini': 'https://gemini.google.com/', 'Microsoft Copilot': 'https://copilot.microsoft.com/',
    'Perplexity': 'https://www.perplexity.ai/', 'NotebookLM': 'https://notebooklm.google.com/', 'Elicit': 'https://elicit.com/', 'Consensus': 'https://consensus.app/',
    'Google Sheets': 'https://sheets.google.com/', 'Google Colab': 'https://colab.research.google.com/', 'Zotero': 'https://www.zotero.org/', 'Zapier / Make': 'https://zapier.com/',
    'Gamma': 'https://gamma.app/', 'Ollama (local AI)': 'https://ollama.com/'
  };

  /* ---------- THE BIG THREE: which AI to start with ---------- */
  PF.AIS = {
    gemini: {
      n: 'Gemini', emoji: '✨', url: 'https://gemini.google.com/', color: '#7CA9FF',
      best: 'A generous free tier and deep links into Google Docs, Sheets, Drive and Gmail. Pairs with NotebookLM for studying your own notes.',
      use: ['Summarise and ask questions about files in Google Drive', 'Formulas and clean-up inside Google Sheets', 'Quick explanations and quizzes for revision', 'Image and chart understanding'],
      pick: 'Start here if you want free access and already live in Google tools.',
      first: 'I am a {field} student. Explain {topic} in simple words with one Indian example, then quiz me with 3 questions.',
      watch: yt('Gemini tutorial for students')
    },
    chatgpt: {
      n: 'ChatGPT', emoji: '💬', url: 'https://chatgpt.com/', color: '#7CFFB2',
      best: 'The most versatile all-rounder. Strong explanations, voice mode for practising interviews, file upload to analyse an Excel sheet, and Custom GPTs.',
      use: ['Explaining a concept in different ways', 'Uploading a spreadsheet and asking for analysis', 'Voice mock interviews and viva practice', 'Building your own custom study assistant'],
      pick: 'Start here if you want one tool that does a bit of everything and has the biggest community and tutorials.',
      first: 'Act as {role}. Teach me {topic} step by step. After each step, ask me one question before moving on.',
      watch: yt('ChatGPT tutorial for students beginners')
    },
    claude: {
      n: 'Claude', emoji: '🧡', url: 'https://claude.ai/', color: '#FFB86B',
      best: 'Excellent at reading long documents and careful, natural writing. Strong at coding and structured reasoning. Projects let you keep your notes in one place.',
      use: ['Reading and critiquing long reports and papers', 'Editing essays while keeping your own voice', 'Explaining code and Excel formulas line by line', 'Thinking through a tricky case or argument'],
      pick: 'Start here if your work is heavy on reading, writing, a thesis or coding.',
      first: 'Here is a passage from {doc}: [paste]. Summarise it in 5 bullets, then list 3 claims I should double-check.',
      watch: yt('Claude AI tutorial for beginners students')
    }
  };
  PF.AI_NOTE = 'Free plans have usage limits and features change often, so check each site. Use 2 to 3 tools, not 10.';

  /* ---------- GOAL TYPES ---------- */
  PF.GOALS = {
    exam: { label: 'Score higher', icon: '📝', re: /exam|score|grade|marks|cgpa|gpa|pass|rank|topper/i, proof: 'A set of AI-made flashcards plus a mock paper you took and graded.',
      steps: [['study', 'Your AI study system is running'], ['prompt', 'You can make AI quiz, mark and coach you'], ['cap', 'A full revision cycle done with AI']] },
    job: { label: 'Get a job or internship', icon: '💼', re: /intern|job|placement|career|hired|campus|big ?4|consult|bank|analyst|work at|offer/i, proof: 'A portfolio project, an AI-polished resume and a mock-interview log.',
      steps: [['prompt', 'You are AI-fluent'], ['data', 'You are analyst-ready: Excel plus AI'], ['field', 'You can do real work from your field'], ['career', 'Resume, interviews and portfolio are live']] },
    research: { label: 'Research & thesis', icon: '🔬', re: /thesis|dissertation|research|paper|publish|journal|project report/i, proof: 'A verified literature map and a draft chapter with an AI-usage note.',
      steps: [['research', 'You can find and verify sources'], ['data', 'You can analyse your own data'], ['cap', 'A thesis chapter drafted and checked']] },
    income: { label: 'Freelance & side income', icon: '💸', re: /freelanc|income|earn|side|money|clients?|gig|upwork|fiverr/i, proof: 'One paid-ready service offer and a small sample project to show clients.',
      steps: [['prompt', 'You can deliver fast, quality outputs'], ['auto', 'You automate the repeatable parts'], ['career', 'Your offer and samples are live']] },
    build: { label: 'Build an AI product', icon: '🛠️', re: /product|startup|build|app|launch|founder|saas|business idea|agent/i, proof: 'A working demo of your product and a one-page pitch.',
      steps: [['field', 'You know the real problem in your domain'], ['apps', 'You can build with APIs and RAG'], ['cap', 'A demo others can try']] },
    expert: { label: 'Become an AI expert', icon: '🧠', re: /expert|engineer|data scien|machine learning|ml\b|phd|masters in ai|ai job|ai-related|ai career|researcher/i, proof: 'A GitHub-ready project that trains or uses a model, with a clear write-up.',
      steps: [['py', 'You can code data work with AI help'], ['ml', 'You understand how models learn and fail'], ['apps', 'You can ship an AI app'], ['cap', 'A project that proves it']] },
    ahead: { label: 'Stay ahead of my batch', icon: '🛡️', re: /ahead|batch|future|left behind|relevant|stand out|edge/i, proof: 'Three real workflows that you do faster and better with AI.',
      steps: [['prompt', 'You prompt better than most of your batch'], ['field', 'You use AI in your subject daily'], ['cap', 'You can show what you built']] }
  };

  /* ---------- LIBRARY ---------- */
  PF.LIBRARY = [
    { cat: '🎓 Free courses', items: [
      L('Google AI Essentials', 'https://grow.google/ai-essentials/', 'Beginner. No coding.'), L('Google Prompting Essentials', 'https://grow.google/prompting-essentials/', 'Beginner. Prompts.'),
      L('Elements of AI', 'https://www.elementsofai.com/', 'Beginner. Concepts.'), L('AI For Everyone', 'https://www.coursera.org/learn/ai-for-everyone', 'Beginner. Business view.'),
      L('OpenAI Academy', 'https://academy.openai.com/', 'Beginner to intermediate.'), L('Kaggle Learn', 'https://www.kaggle.com/learn', 'Python, pandas, ML. Hands-on.'),
      L('Google ML Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'Intermediate.'), L('Practical Deep Learning (fast.ai)', 'https://course.fast.ai/', 'Advanced.'),
      L('Hugging Face Learn', 'https://huggingface.co/learn', 'Advanced. Build with models.'), L('NPTEL', 'https://nptel.ac.in/', 'IIT/IISc courses, free.'), L('SWAYAM', 'https://swayam.gov.in/', 'Free Indian MOOCs.'), L('Khan Academy', 'https://www.khanacademy.org/', 'Economics, finance, maths.')
    ] },
    { cat: '▶️ YouTube channels', items: [
      CH('3Blue1Brown', 'https://www.youtube.com/@3blue1brown', 'Maths and neural nets, visually.'), CH('Andrej Karpathy', 'https://www.youtube.com/@AndrejKarpathy', 'How LLMs really work.'),
      CH('Leila Gharani', 'https://www.youtube.com/@LeilaGharani', 'Excel and Power tools.'), CH('ExcelIsFun', 'https://www.youtube.com/@excelisfun', 'Excel for finance and accounting.'),
      CH('freeCodeCamp', 'https://www.youtube.com/@freecodecamp', 'Full free coding courses.'), CH('Two Minute Papers', 'https://www.youtube.com/@TwoMinutePapers', 'AI research made watchable.')
    ] },
    { cat: '🧰 AI tools to know', items: [
      L('Gemini', 'https://gemini.google.com/', 'Free-friendly, Google tools.'), L('ChatGPT', 'https://chatgpt.com/', 'All-rounder.'), L('Claude', 'https://claude.ai/', 'Long docs and writing.'),
      L('Perplexity', 'https://www.perplexity.ai/', 'Search with sources.'), L('NotebookLM', 'https://notebooklm.google.com/', 'Chat with your notes.'), L('Elicit', 'https://elicit.com/', 'Paper search.'),
      L('Consensus', 'https://consensus.app/', 'Study-backed answers.'), L('Microsoft Copilot', 'https://copilot.microsoft.com/', 'Free chat, Office.'), L('Gamma', 'https://gamma.app/', 'AI slide decks.'), L('Zotero', 'https://www.zotero.org/', 'References.')
    ] },
    { cat: '🏗️ Build & automate', items: [
      L('Google Colab', 'https://colab.research.google.com/', 'Python in your browser.'), L('Python for Everybody', 'https://www.py4e.com/', 'Free Python course.'), L('Streamlit docs', 'https://docs.streamlit.io/', 'Turn scripts into apps.'),
      L('Zapier Learn', 'https://zapier.com/learn', 'No-code automation.'), L('Make Academy', 'https://www.make.com/en/academy', 'No-code automation.'), L('Ollama', 'https://ollama.com/', 'Private AI on your laptop.')
    ] }
  ];
})();

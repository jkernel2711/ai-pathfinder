/* AI Pathfinder — "Understand AI" content: how it works, the tech stack, which AI for which job */
window.PF = window.PF || {};

/* The tech stack, bottom to top */
PF.STACK = [
  { icon: '🗃️', t: 'Data', d: 'Books, websites, code, papers and conversations: trillions of words.', a: 'Like every book in the world piled in one library.', ex: 'Why AI knows the Companies Act but not yesterday\'s news.' },
  { icon: '🔌', t: 'Chips (GPUs)', d: 'Special processors that do millions of tiny sums at once. Training takes thousands of them for weeks.', a: 'Like a stadium of calculators working in sync.', ex: 'This is why AI companies spend billions and why tools have usage limits.' },
  { icon: '🧠', t: 'Neural network (Transformer)', d: 'A giant maths structure with billions of adjustable dials called parameters. Training turns the dials until it predicts text well.', a: 'Like tuning a huge sound mixer until the music sounds right.', ex: '"Transformer" is the 2017 design behind ChatGPT, Claude and Gemini.' },
  { icon: '📚', t: 'Foundation model (LLM)', d: 'The trained result: a model that reads your words and predicts the best next piece, over and over, to write answers.', a: 'Like the world\'s most well-read autocomplete.', ex: 'GPT, Claude, Gemini and Llama are LLMs.' },
  { icon: '🧰', t: 'Tools around the model', d: 'Search, file upload, calculators, spreadsheets and memory. These give the model fresh facts and the ability to act.', a: 'Like giving a smart intern a browser, a calculator and your files.', ex: 'Perplexity = LLM + live search. NotebookLM = LLM + your documents (RAG).' },
  { icon: '💬', t: 'You and your prompt', d: 'Clear instructions, good context and a final human check. This is the layer you control, and it matters most.', a: 'Same intern, very different results depending on the brief you give.', ex: 'This is what the roadmap trains.' }
];

/* How an LLM answers: 5 steps */
PF.HOW = [
  ['✍️', 'You type a prompt', 'Your words are the only thing the model sees, plus whatever you attach.'],
  ['🧩', 'Split into tokens', 'Text is cut into small pieces (about ¾ of a word each) and turned into numbers.'],
  ['🎲', 'Predict the next token', 'The model scores every possible next piece and picks a likely one.'],
  ['🔁', 'Repeat until done', 'It adds that piece, then predicts again, hundreds of times, to build a full answer.'],
  ['🕵️', 'You verify', 'It predicts what sounds right, not what is verified. That is why checking is your job.']
];

/* Next-word demo: tree of choices with rough illustrative probabilities */
PF.NEXT = {
  start: 'When interest rates rise, borrowing becomes',
  opts: [
    ['more expensive', 62, {
      opts: [[', which usually slows', 48, { opts: [['spending and investment.', 71, null], ['economic growth.', 21, null], ['inflation.', 8, null]] }],
             ['for households and', 31, { opts: [['businesses alike.', 66, null], ['firms with debt.', 34, null]] }],
             ['and savings become', 21, { opts: [['more attractive.', 80, null], ['less common.', 20, null]] }]]
    }],
    ['costlier', 17, { opts: [['for companies, so', 55, { opts: [['they often delay hiring.', 60, null], ['investment falls.', 40, null]] }], ['and demand', 45, { opts: [['for loans falls.', 100, null]] }]] }],
    ['a banana', 0.4, { opts: [['republic.', 100, null]] }]
  ]
};

/* Which AI for which job */
PF.JOBS = [
  { j: 'Explain a concept I do not get', tool: 'ChatGPT, Claude or Gemini', why: 'General chat models are great tutors.', tip: 'Ask for an example from your own subject, then ask it to quiz you.', tech: 'LLM' },
  { j: 'Find real, citable sources', tool: 'Perplexity, Consensus or Elicit', why: 'They search first, then answer, with links you can open.', tip: 'Open every link. If you cannot find the claim in the source, drop it.', tech: 'LLM + live search' },
  { j: 'Study from my own notes or PDFs', tool: 'NotebookLM', why: 'Answers come only from your uploaded files, with citations to the page.', tip: 'Ask for a study guide, flashcards and an audio overview.', tech: 'LLM + RAG' },
  { j: 'Do maths and spreadsheets', tool: 'Excel Copilot, Gemini in Sheets, ChatGPT for formulas', why: 'The AI writes formulas, the spreadsheet does the actual calculating.', tip: 'Never trust mental maths from a chatbot. Let the spreadsheet compute and test on 3 rows.', tech: 'LLM + code / formulas' },
  { j: 'Summarise a long report', tool: 'Claude, NotebookLM or Gemini', why: 'They handle very long documents in one go.', tip: 'Ask "what is missing or weak?" as well as "what is in it?".', tech: 'LLM + long context' },
  { j: 'Make slides or a poster', tool: 'Gamma, Canva Magic, Copilot in PowerPoint', why: 'You supply the story; AI lays it out.', tip: 'Write the 5-line story first. AI layouts follow your structure.', tech: 'LLM + image models' },
  { j: 'Automate a repetitive task', tool: 'Zapier / Make with an AI step', why: 'Triggers and actions link apps together without code.', tip: 'Start with one tiny workflow, such as sorting emails into labels.', tech: 'LLM + automation' },
  { j: 'Keep my data private', tool: 'Ollama (runs on your laptop) or college-approved tools', why: 'Local models never send your text to a server.', tip: 'Slower and less smart, but private. Great for sensitive notes.', tech: 'Local LLM' },
  { j: 'Practise interviews', tool: 'ChatGPT voice mode or Gemini Live', why: 'You can talk and get instant feedback.', tip: 'Ask it to be strict and score each answer.', tech: 'LLM + speech' }
];

PF.GLOSSARY = [
  ['Prompt', 'The instruction you type.'],
  ['Token', 'A small chunk of text the model reads (about ¾ of a word).'],
  ['LLM', 'Large Language Model: the engine behind chatbots.'],
  ['Parameters', 'The billions of dials adjusted during training.'],
  ['Training', 'Showing the model huge amounts of text so it learns patterns.'],
  ['Context window', 'How much text the model can "see" at once. Beyond it, it forgets.'],
  ['Hallucination', 'A confident answer that is simply wrong or invented.'],
  ['RAG', 'Retrieval: the AI looks up your documents first, then answers from them.'],
  ['Fine-tuning', 'Extra training so a model gets better at a specific job.'],
  ['Agent', 'An AI that plans steps and uses tools to finish a task, not just chat.'],
  ['Multimodal', 'Understands text, images, audio and sometimes video.'],
  ['Open vs closed', 'Open models you can run yourself; closed ones live behind a company\'s app.']
];

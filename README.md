<div align="center">

# AI Pathfinder

**A few questions, then a personal plan for learning AI without code.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)

<img src="docs/screenshot.jpg" width="860" alt="AI Pathfinder">

</div>

Most "learn AI" guides assume you can code. This one is for economics, accounting, finance and business students who can't, and don't want to start there.

## What you get
- **Fifteen questions, about two minutes.** Your field, your goal, the time you have and what you already use.
- **A plan built from your answers**, with weekly tasks, videos and reading, on one of three tracks:

| Track | For |
|---|---|
| Study Booster | Learning faster and scoring higher |
| Career Pro | Becoming the AI-skilled analyst in your field |
| AI Expert | Going deep: how it works, a little code, building with it |

- **Which AI tool to start with**, and the reason it was picked for you.
- **A plain-English explainer** of how AI works, and a prompt lab to practise in.
- **An AI mentor**, if you have [Ollama](https://ollama.com) running. Everything else works without it.
- **Download the plan** and keep it. Your answers stay in your browser.

## Quick start
```bash
git clone https://github.com/jkernel2711/ai-pathfinder.git
cd ai-pathfinder
node server.js
```
Open http://localhost:7460. Opening `index.html` on its own also works, without the mentor.

On a Mac you can double-click **`OPEN.command`** instead. Needs Node.js.

## Inside
| | |
|---|---|
| `js/engine.js` | Turns answers into a plan |
| `js/data.js`, `js/resources.js`, `js/learn.js` | Questions, tracks, lessons and links |
| `js/export.js` | The downloadable plan |
| `server.js` | Serves the page and passes mentor questions to Ollama |

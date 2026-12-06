# Langkah: one step a day

A 26-week path from Python beginner to interview-ready, built for 30–60 minutes a day.

## How to open it

**Double-click `start.command`.** Your browser opens at `http://localhost:5517` and a small Terminal window stays open. Close that window when you're done.

- The first time, macOS may ask whether to open it. Choose **Open**. If it refuses, right-click the file and choose **Open**.
- Always open the site this way. Progress is saved in your browser *for this address*, so always using the same address keeps it in one place.
- You need internet the first time (it downloads Python-in-the-browser, about 10 MB). After that it's cached.

## Your daily routine

1. **Today** page: do the review cards first (2–5 min)
2. Start the lesson: **Learn → Practice → Challenge → Reflect**
3. Still fresh? Press **Keep going** and do the next lesson. One a day is the minimum; there's no maximum.

## When you finish a batch of lessons

1. Go to **Journal** and press **Copy summary for Claude**
2. Paste it into a chat with Claude and ask for the next batch of lessons
3. The new lessons arrive as a new file, `curriculum/week3.js` and so on, plus a line in `index.html`

## Back up your progress

Go to **Settings → Download backup** every week or so. Restore it the same way if you switch browsers or computers.

## What's inside (for later, when you can read code)

| File | What it is |
|---|---|
| `index.html` | The page skeleton |
| `styles.css` | All the design (colors, layout, light/dark mode) |
| `js/app.js` | The app: pages, progress, review cards |
| `js/runner.js` | Runs your Python in the browser (Pyodide) |
| `curriculum/roadmap.js` | The 26-week plan and the "Start here" page |
| `curriculum/week1.js`, `week2.js` | Lessons, exercises, checks and flashcards |

It's plain HTML, CSS and JavaScript with no build step. In week 20 you'll put it on GitHub, and you can publish it for free with GitHub Pages.

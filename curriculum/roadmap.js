// The full 26-week path. Lessons for each week live in curriculum/weekN.js
// and are added in batches as you go.
window.LANGKAH = {
  phases: [
    { id: 1, color: 'p1', title: 'Python foundations', why: 'The language itself. Everything else is built from these pieces.' },
    { id: 2, color: 'p2', title: 'Problem-solving habits', why: 'How engineers think: tracing, debugging, and measuring how fast code is.' },
    { id: 3, color: 'p3', title: 'Data structures', why: 'The containers for data. Choosing the right one is half of every LeetCode problem.' },
    { id: 4, color: 'p4', title: 'Patterns', why: 'The ~8 recurring tricks behind most interview problems. This is where LeetCode starts to make sense.' },
    { id: 5, color: 'p5', title: 'Real engineering + your finance tool', why: 'Git, testing, files, and building your personal finance planner (idea 2) as a portfolio project.' },
    { id: 6, color: 'p6', title: 'Interview mode', why: 'Timed practice, explaining your thinking out loud, behavioral stories, CV.' },
  ],
  weeks: [
    { n: 1, phase: 1, title: 'Talking to the computer', goal: 'Print, store values, do math, handle text, make decisions, repeat things.', topics: ['print', 'variables', 'types', 'operators', 'strings', 'if / else', 'loops'] },
    { n: 2, phase: 1, title: 'Building blocks', goal: 'Functions and the four core containers. Your first real LeetCode problems.', topics: ['functions', 'lists', 'dictionaries', 'sets', 'tuples', 'Two Sum'] },
    { n: 3, phase: 1, title: 'Thinking in loops', goal: 'Nested loops, while loops, break/continue, and heavier string processing.', topics: ['nested loops', 'while', 'break / continue', 'string building', 'comprehensions'] },
    { n: 4, phase: 1, title: 'Organizing code', goal: 'Scope, sorting, error handling, and just enough classes to read any LeetCode answer.', topics: ['scope', 'default arguments', 'sorting with key', 'try / except', 'classes basics'] },
    { n: 5, phase: 2, title: 'Debugging & tools', goal: 'Set up VS Code on your Mac, read errors calmly, trace code by hand, find edge cases.', topics: ['VS Code', 'Terminal', 'reading tracebacks', 'tracing tables', 'edge cases'] },
    { n: 6, phase: 2, title: 'How fast is my code? (Big-O)', goal: 'Count steps, compare solutions, and explain time and space complexity.', topics: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)', 'space complexity'] },
    { n: 7, phase: 3, title: 'Arrays & strings deep dive', goal: 'In-place changes, prefix sums, and the most common array tricks.', topics: ['in-place', 'prefix sums', 'matrix / 2D lists', 'string tricks'] },
    { n: 8, phase: 3, title: 'Hash maps & sets', goal: 'The #1 interview tool: trading memory for speed.', topics: ['frequency maps', 'Two Sum family', 'grouping', 'seen-sets'] },
    { n: 9, phase: 3, title: 'Stacks & queues', goal: 'Last-in-first-out and first-in-first-out, and the problems they solve.', topics: ['stack', 'queue', 'deque', 'valid parentheses', 'monotonic stack'] },
    { n: 10, phase: 3, title: 'Linked lists', goal: 'Nodes and pointers. Like wiring components together one by one.', topics: ['nodes', 'traversal', 'reverse a list', 'fast & slow pointers'] },
    { n: 11, phase: 3, title: 'Recursion', goal: 'Functions that call themselves, base cases, and the call stack.', topics: ['base case', 'call stack', 'recursion vs loops', 'memoization intro'] },
    { n: 12, phase: 3, title: 'Trees', goal: 'Binary trees, traversals, and binary search trees.', topics: ['binary tree', 'DFS traversals', 'level order', 'BST'] },
    { n: 13, phase: 3, title: 'Heaps & graphs intro', goal: 'Priority queues and representing networks.', topics: ['heapq', 'top-k', 'adjacency list', 'grids as graphs'] },
    { n: 14, phase: 4, title: 'Two pointers', goal: 'Walk inward or side by side to avoid nested loops.', topics: ['opposite ends', 'same direction', 'sorted arrays', 'palindromes'] },
    { n: 15, phase: 4, title: 'Sliding window', goal: 'Track a moving range in one pass.', topics: ['fixed window', 'variable window', 'substring problems'] },
    { n: 16, phase: 4, title: 'Binary search', goal: 'Halve the search space each step, like a successive-approximation ADC.', topics: ['classic search', 'boundaries', 'search on answer'] },
    { n: 17, phase: 4, title: 'BFS & DFS', goal: 'Explore graphs and grids systematically.', topics: ['BFS', 'DFS', 'islands', 'shortest path in grid'] },
    { n: 18, phase: 4, title: 'Backtracking', goal: 'Try, undo, try again: subsets, permutations, combinations.', topics: ['subsets', 'permutations', 'combination sum', 'pruning'] },
    { n: 19, phase: 4, title: 'Dynamic programming intro', goal: 'Remember answers to smaller problems to solve bigger ones.', topics: ['climbing stairs', '1D DP', 'house robber', 'coin change'] },
    { n: 20, phase: 5, title: 'Git, GitHub & testing', goal: 'Version control, a GitHub profile, and automated tests with pytest.', topics: ['git basics', 'GitHub', 'branches', 'pytest'] },
    { n: 21, phase: 5, title: 'Finance tool: your data', goal: 'Read your Money Lover export and Excel file with Python (pandas).', topics: ['files & CSV', 'pandas', 'cleaning data', 'IDR monthly summary'] },
    { n: 22, phase: 5, title: 'Finance tool: projections', goal: 'Cash flow, savings rate, net worth over time, Monte Carlo retirement odds.', topics: ['scenarios', 'inflation', 'compound growth', 'Monte Carlo'] },
    { n: 23, phase: 5, title: 'Finance tool: ship it', goal: 'Charts, a simple interface, a README, and publishing it on GitHub.', topics: ['charts', 'simple UI', 'README', 'portfolio'] },
    { n: 24, phase: 6, title: 'Interview method', goal: 'Solve out loud with a repeatable method under a timer.', topics: ['UMPIRE method', 'thinking aloud', 'timed practice'] },
    { n: 25, phase: 6, title: 'Mock interviews', goal: 'Mixed problems, behavioral questions, STAR stories from your EE background.', topics: ['mixed mocks', 'behavioral', 'STAR stories'] },
    { n: 26, phase: 6, title: 'Go to market', goal: 'CV, LinkedIn, GitHub profile, and an application plan.', topics: ['CV', 'LinkedIn', 'GitHub profile', 'applying'] },
  ],
  days: [],
  startHere: `
    <h1>Start here</h1>
    <p class="muted">Read this once. It takes 5 minutes, and it answers "what should I study next?" for the next 6 months.</p>

    <div class="card">
      <h2>What a software engineer actually does</h2>
      <p>A software engineer turns a problem ("people need to track their spending") into precise instructions a computer can follow. Writing code is maybe a third of the job. The rest is <b>understanding the problem, breaking it into small steps, testing, and fixing mistakes</b>.</p>
      <p>You already did this as an electronics engineer. You took a requirement, designed a circuit from blocks, tested it, and debugged it with a multimeter. Software is the same way of thinking, with different materials.</p>
    </div>

    <div class="card">
      <h2>Why experts sound confusing (and why that's okay)</h2>
      <p>Experts skip steps because they no longer notice them. When a video says "just use a hash map, it's O(1)", it hides about 4 weeks of learning behind 5 words. That's not a sign you're slow. You simply haven't reached those weeks yet.</p>
      <div class="callout tip"><b>Your rule for the next 6 months:</b> this site is your <b>only main path</b>. Don't jump between random tutorials. If you get curious and watch something, great, but don't let it change your plan. When something confuses you, write it in your daily reflection. The next batch of lessons will fix it.</div>
    </div>

    <div class="card">
      <h2>How every day works (~45 min)</h2>
      <div class="table-wrap"><table class="plain">
        <tr><th>Step</th><th>Time</th><th>What you do</th></tr>
        <tr><td><b>0. Review</b></td><td>2–5 min</td><td>Flashcards of older topics. They come back right before you'd forget them.</td></tr>
        <tr><td><b>1. Learn</b></td><td>10 min</td><td>Short explanation with examples you can edit and run.</td></tr>
        <tr><td><b>2. Practice</b></td><td>15 min</td><td>Small exercises with automatic checks. Hints are there if you're stuck.</td></tr>
        <tr><td><b>3. Challenge</b></td><td>15 min</td><td>One harder problem. From Day 8 these are real LeetCode problems.</td></tr>
        <tr><td><b>4. Reflect</b></td><td>2 min</td><td>One honest sentence about what was confusing.</td></tr>
      </table></div>
      <p class="small muted"><b>The minimum is one lesson a day. There is no maximum.</b> Still fresh after finishing? Press "Keep going" and do the next one. Busy day? Just do the review cards. That still keeps your streak and your memory alive.</p>
    </div>

    <div class="card">
      <h2>The 6-month plan</h2>
      <ul class="clean">
        <li><b>Weeks 1–4: Python foundations.</b> The language itself.</li>
        <li><b>Weeks 5–6: Problem-solving habits.</b> Debugging, tools on your Mac, Big-O (how fast code is).</li>
        <li><b>Weeks 7–13: Data structures.</b> Lists, hash maps, stacks, trees, graphs.</li>
        <li><b>Weeks 14–19: Patterns.</b> The recurring tricks behind most LeetCode problems.</li>
        <li><b>Weeks 20–23: Real engineering.</b> Git, testing, and your personal finance tool as a portfolio project.</li>
        <li><b>Weeks 24–26: Interview mode.</b> Mock interviews, behavioral prep, CV.</li>
      </ul>
      <p class="muted small">Lessons arrive in batches of 2–3 weeks. When you finish a batch, go to <b>Journal → Copy summary for Claude</b> and paste it into a chat with Claude. Your next lessons will be shaped around your reflections and the exercises you needed help with.</p>
    </div>

    <div class="card">
      <h2>Your electronics background is an advantage</h2>
      <p>Look for the purple <span class="pill ee">⚡ EE bridge</span> boxes in lessons. They connect new ideas to things you already know:</p>
      <div class="table-wrap"><table class="plain">
        <tr><th>You know (EE)</th><th>Software version</th></tr>
        <tr><td>Register / memory cell</td><td>Variable</td></tr>
        <tr><td>Logic gates AND / OR / NOT</td><td><code>and</code> / <code>or</code> / <code>not</code></td></tr>
        <tr><td>Comparator</td><td><code>if x > 5:</code></td></tr>
        <tr><td>Clock cycles, counters</td><td>Loops</td></tr>
        <tr><td>IC chip (inputs → output pins)</td><td>Function</td></tr>
        <tr><td>Memory array with addresses</td><td>List with indexes</td></tr>
        <tr><td>Lookup table / address decoder</td><td>Dictionary</td></tr>
        <tr><td>Multimeter / oscilloscope probing</td><td><code>print()</code> debugging</td></tr>
      </table></div>
    </div>

    <div class="card">
      <h2>Three habits that matter most</h2>
      <ul class="clean">
        <li><b>Type the code yourself.</b> Never copy-paste a solution. Typing it builds memory.</li>
        <li><b>Being stuck is the lesson.</b> Try for 5 minutes, then take one hint. Then another. Taking hints is not cheating.</li>
        <li><b>Short and daily beats long and rare.</b> 30 minutes every day is better than 4 hours on Sunday.</li>
      </ul>
      <div class="btn-row" style="margin-top:16px"><button class="btn primary big" id="startGo">I'm ready, take me to my lesson →</button></div>
    </div>`,
};

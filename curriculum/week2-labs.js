// Week 2 practice labs: written 2026-11-14 from the Days 8–14 reflections.
// Targets: where the empty list / seen = set() / {} goes, build vs filter vs find loops,
// dict counters, "seen" checks, where return goes, and planning text problems
// (clean first, then count or compare, then answer).
// Add <script src="curriculum/week2-labs.js"></script> after week2.js in index.html.
window.LANGKAH.days.push(
{
  id: 14.1, week: 2, minutes: 40, label: 'Lab D', short: 'D',
  title: 'Lab D: Lists: build, filter, find',
  goal: 'Settle the list patterns from Days 9–10: where the empty starting value goes, and the three loops you keep reusing (build, filter, find).',
  ee: 'An accumulator is a <b>register with a reset value</b>. You set it once, before the clock starts ticking. If you reset it on every tick, it can never remember anything. In code, the reset value (<code>0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>) goes <b>before</b> the loop.',
  learn: [
    { h: 'Four containers, four starting values',
      html: `<p>Every loop that "collects" something starts with an <b>empty version of what it is collecting</b>. Ask yourself one question first: <b>"what am I building?"</b></p>
             <div class="table-wrap"><table class="plain"><tr><th>I am building…</th><th>Start with</th><th>Update with</th></tr>
             <tr><td>a total (number)</td><td><code>total = 0</code></td><td><code>total += n</code></td></tr>
             <tr><td>some text</td><td><code>word = ""</code></td><td><code>word += ch</code></td></tr>
             <tr><td>a list of things</td><td><code>result = []</code></td><td><code>result.append(x)</code></td></tr>
             <tr><td>a tally per key</td><td><code>counts = {}</code></td><td><code>counts[k] = counts.get(k, 0) + 1</code></td></tr></table></div>`,
      code: `total = 0
word = ""
evens = []
counts = {}
for n in [1, 2, 3, 4]:
    total += n
    word += str(n)
    if n % 2 == 0:
        evens.append(n)
    counts[n] = 1
print(total, word, evens, counts)` },
    { h: 'Why before the loop? Watch the reset bug',
      html: `<p>If the starting value sits <b>inside</b> the loop, it is reset on every lap, so only the last lap survives. Run both versions and compare.</p>`,
      code: `nums = [5, 10, 20]

# Correct: reset once, before the loop
total = 0
for n in nums:
    total += n
print("before the loop:", total)

# Bug: reset on every lap
for n in nums:
    total = 0
    total += n
print("inside the loop:", total)`,
      after: `<div class="callout tip"><b>Rule:</b> the empty container goes <b>above</b> the <code>for</code> line, at the same indentation as the <code>for</code>. This is exactly your Day 12 question about "where to put the fix list". The answer is always: above the loop.</div>` },
    { h: 'Three list patterns, three templates ⭐',
      html: `<p>Most list problems are one of these three. Before you type anything, say which one it is out loud.</p>
             <div class="table-wrap"><table class="plain"><tr><th>Pattern</th><th>Question it answers</th><th>Shape</th></tr>
             <tr><td><b>Build</b></td><td>"Give me one new item for every old item."</td><td>start <code>[]</code>, <code>append</code> every lap</td></tr>
             <tr><td><b>Filter</b></td><td>"Keep only the items that pass a test."</td><td>start <code>[]</code>, <code>append</code> only inside an <code>if</code></td></tr>
             <tr><td><b>Find</b></td><td>"Where is it?" or "which one is it?"</td><td><code>enumerate</code> + <code>if</code>, then <code>return</code> the position</td></tr></table></div>`,
      code: `nums = [3, 8, 5, 12, 7]

# BUILD: one new item per old item
doubled = []
for n in nums:
    doubled.append(n * 2)
print(doubled)

# FILTER: keep only some
big = []
for n in nums:
    if n > 6:
        big.append(n)
print(big)

# FIND: where is 12?
for i, n in enumerate(nums):
    if n == 12:
        print("found at index", i)`,
      after: `<p>Look at the difference between build and filter: the only change is that <code>append</code> moved <b>inside an if</b>. <code>enumerate(nums)</code> hands you the index <code>i</code> and the value <code>n</code> together, so you don't need <code>range(len(nums))</code>.</p>` },
    { h: 'Trace a running total',
      html: `<p>A running total is a build where each new item depends on the <b>accumulator so far</b>. Write the trace table before the code, just like Lab B.</p>
             <div class="table-wrap"><table class="plain"><tr><th>lap</th><th>n</th><th>total after adding</th><th>result so far</th></tr>
             <tr><td>1</td><td>3</td><td>3</td><td><code>[3]</code></td></tr>
             <tr><td>2</td><td>1</td><td>4</td><td><code>[3, 4]</code></td></tr>
             <tr><td>3</td><td>6</td><td>10</td><td><code>[3, 4, 10]</code></td></tr></table></div>`,
      code: `nums = [3, 1, 6]
total = 0
result = []
for n in nums:
    total += n
    result.append(total)
    print("n =", n, " total =", total, " result =", result)` },
    { h: 'Where does return go in a search?',
      html: `<p>From your Day 12 reflection ("return true/false, return in general"). A search has two outcomes: <b>found</b> (stop immediately) and <b>not found</b> (only after checking <i>everyone</i>). So <code>return i</code> goes <b>inside</b> the loop, and <code>return -1</code> goes <b>after</b> it.</p>`,
      code: `def find_index(nums, target):
    for i, n in enumerate(nums):
        if n == target:
            return i        # found: stop right now
    return -1               # only reached if the loop ended

print(find_index([4, 9, 7], 7))
print(find_index([4, 9, 7], 5))

def broken(nums, target):
    for i, n in enumerate(nums):
        if n == target:
            return i
        else:
            return -1       # BUG: gives up after the first item

print(broken([4, 9, 7], 7))   # -1, but 7 is in there!`,
      after: `<p>Rule: <b>an early "yes" goes inside the loop. A "no" can only be said after everyone has been checked.</b></p>` },
    { h: 'Lists inside lists: when resetting is right',
      html: `<p>A bank has several customers, each with several accounts: <code>[[1, 5], [7, 3]]</code>. One customer's wealth is the sum of one inner list. Here the inner total <b>must</b> restart for each customer, so it is created inside the outer loop. The "best so far" lives outside.</p>`,
      code: `accounts = [[1, 5], [7, 3], [2, 2]]
best = 0                      # best so far: outside everything
for customer in accounts:
    wealth = 0                # per customer: reset each lap on purpose
    for money in customer:
        wealth += money
    if wealth > best:
        best = wealth
print(best)`,
      after: `<p>So the real rule is: <b>create the container at the level where it should start fresh</b>. A grand total starts once. A per-customer total starts once per customer.</p>` },
  ],
  practice: [
    { id: 'd141e1', title: 'Double every item',
      prompt: `<p><b>Name the pattern first</b> (build, filter or find?). Then write <code>doubled(nums)</code> that returns a <b>new</b> list with every number multiplied by 2.</p><p>[1, 2, 3] → [2, 4, 6]</p>`,
      starter: `def doubled(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3] → [2, 4, 6]', code: `__check(doubled([1, 2, 3]), [2, 4, 6])` },
        { name: 'Negatives: [-5, 0, 4] → [-10, 0, 8]', code: `__check(doubled([-5, 0, 4]), [-10, 0, 8])` },
        { name: 'Empty → []', code: `__check(doubled([]), [])` },
        { name: 'Does not change the input list', code: `src = [1, 2]\ndoubled(src)\n__check(src, [1, 2])` },
      ],
      hints: ['It is a <b>build</b>: one output item for every input item. Start with an empty list above the loop.', '<code>result = []</code>, then <code>for n in nums:</code> and <code>result.append(n * 2)</code>. Put <code>return result</code> <b>after</b> the loop (same indentation as <code>for</code>).'],
      solution: `def doubled(nums):
    result = []
    for n in nums:
        result.append(n * 2)
    return result` },
    { id: 'd141e2', title: 'Keep the odds',
      prompt: `<p><b>Name the pattern first.</b> Write <code>keep_odds(nums)</code> that returns a new list holding only the odd numbers, in the same order.</p><p>[1, 2, 3, 4, 5] → [1, 3, 5]</p>`,
      starter: `def keep_odds(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3, 4, 5] → [1, 3, 5]', code: `__check(keep_odds([1, 2, 3, 4, 5]), [1, 3, 5])` },
        { name: 'No odds → []', code: `__check(keep_odds([2, 4, 6]), [])` },
        { name: 'Negative odds count too: [-3, -2, 7]', code: `__check(keep_odds([-3, -2, 7]), [-3, 7])` },
        { name: 'Empty → []', code: `__check(keep_odds([]), [])` },
      ],
      hints: ['It is a <b>filter</b>: same as the build, but the <code>append</code> sits inside an <code>if</code>.', 'A number is odd when <code>n % 2 == 1</code> (it works for negatives in Python too). Or use <code>n % 2 != 0</code>.'],
      solution: `def keep_odds(nums):
    result = []
    for n in nums:
        if n % 2 == 1:
            result.append(n)
    return result` },
    { id: 'd141e3', title: 'Find the position',
      prompt: `<p><b>Name the pattern first.</b> Write <code>find_index(nums, target)</code> that returns the index of the <b>first</b> item equal to <code>target</code>, or <code>-1</code> if it is not there. Don't use <code>.index()</code>. Build it yourself with <code>enumerate</code>.</p><p>([4, 9, 7], 7) → 2</p>`,
      starter: `def find_index(nums, target):
    pass
`,
      tests: [
        { name: '([4, 9, 7], 7) → 2', code: `__check(find_index([4, 9, 7], 7), 2)` },
        { name: 'First match wins: ([5, 1, 5], 5) → 0', code: `__check(find_index([5, 1, 5], 5), 0)` },
        { name: 'Missing → -1', code: `__check(find_index([4, 9, 7], 5), -1)` },
        { name: 'Empty → -1', code: `__check(find_index([], 3), -1)` },
        { name: 'No .index()', code: `assert ".index(" not in __code__, "build it yourself with enumerate"` },
      ],
      hints: ['It is a <b>find</b>: <code>for i, n in enumerate(nums):</code> gives you the index and the value together.', 'Inside the loop: <code>if n == target: return i</code>. Then <b>after</b> the loop (not inside it): <code>return -1</code>.'],
      solution: `def find_index(nums, target):
    for i, n in enumerate(nums):
        if n == target:
            return i
    return -1` },
    { id: 'd141e4', title: 'Running total',
      prompt: `<p>Write <code>running_total(nums)</code> that returns a list where each item is the sum of everything up to and including that position.</p><p>[3, 1, 6] → [3, 4, 10]</p><p><b>Name the pattern</b>: this is a build that also carries a number accumulator. That means <b>two</b> things start before the loop.</p>`,
      starter: `def running_total(nums):
    pass
`,
      tests: [
        { name: '[3, 1, 6] → [3, 4, 10]', code: `__check(running_total([3, 1, 6]), [3, 4, 10])` },
        { name: '[1, 1, 1, 1] → [1, 2, 3, 4]', code: `__check(running_total([1, 1, 1, 1]), [1, 2, 3, 4])` },
        { name: 'Negatives: [5, -2, -4] → [5, 3, -1]', code: `__check(running_total([5, -2, -4]), [5, 3, -1])` },
        { name: 'Empty → []', code: `__check(running_total([]), [])` },
      ],
      hints: ['Two starting values above the loop: <code>total = 0</code> and <code>result = []</code>. Look at the trace table in the lesson.', 'Each lap: add to the total first (<code>total += n</code>), then <code>result.append(total)</code>. Return <code>result</code> after the loop.'],
      solution: `def running_total(nums):
    total = 0
    result = []
    for n in nums:
        total += n
        result.append(total)
    return result` },
  ],
  challenge: {
    id: 'd141c', title: 'Richest Customer Wealth',
    leetcode: { num: 1672, difficulty: 'Easy', url: 'https://leetcode.com/problems/richest-customer-wealth/' },
    prompt: `<p>You redo this one from scratch, because you opened the solution on Day 10. <code>accounts[i][j]</code> is the money customer <code>i</code> has in bank <code>j</code>. Return the <b>wealth of the richest customer</b> (the biggest sum of one row).</p><p><b>Example:</b> accounts = [[1, 5], [7, 3], [3, 5]] → 10 (the second customer: 7 + 3).</p><p>Before coding, write down in plain words: <i>which total restarts for every customer, and which value is "best so far"?</i></p>`,
    starter: `class Solution:
    def maximumWealth(self, accounts: List[List[int]]) -> int:
        pass
`,
    tests: [
      { name: '[[1, 2, 3], [3, 2, 1]] → 6', code: `__check(Solution().maximumWealth([[1, 2, 3], [3, 2, 1]]), 6)` },
      { name: '[[1, 5], [7, 3], [3, 5]] → 10', code: `__check(Solution().maximumWealth([[1, 5], [7, 3], [3, 5]]), 10)` },
      { name: '[[2, 8, 7], [7, 1, 3], [1, 9, 5]] → 17', code: `__check(Solution().maximumWealth([[2, 8, 7], [7, 1, 3], [1, 9, 5]]), 17)` },
      { name: 'One customer: [[4, 4]] → 8', code: `__check(Solution().maximumWealth([[4, 4]]), 8)` },
    ],
    hints: ['Two levels. Outer loop: each customer (a row). Inner step: add up that row. Then compare it to the best so far.', 'Put <code>best = 0</code> above everything, and <code>wealth = 0</code> at the start of each customer\'s lap. After adding up the row: <code>if wealth &gt; best: best = wealth</code>.', 'You may use <code>sum(row)</code> for the inner part: <code>for row in accounts: best = max(best, sum(row))</code> is the short version. Try the long version first.'],
    solution: `class Solution:
    def maximumWealth(self, accounts: List[List[int]]) -> int:
        best = 0
        for row in accounts:
            wealth = 0
            for money in row:
                wealth += money
            if wealth > best:
                best = wealth
        return best`,
    approach: 'Name the patterns out loud: <b>accumulator</b> (wealth, restarted per customer) plus <b>best so far</b> (peak detector from Lab C, started once). Nothing new. The only skill is deciding <b>at which level each starting value lives</b>. Then submit it on LeetCode.',
  },
  cards: [
    { q: 'Where does the empty starting value (<code>0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>) go, and why?', a: '<b>Above the loop.</b> If it is inside, it resets on every lap and only the last lap survives. (Exception: a per-row total in a loop-inside-a-loop restarts once per row, on purpose.)' },
    { q: 'Name the three list patterns and what each starts with.', a: '<b>Build</b>: <code>[]</code>, append every lap. <b>Filter</b>: <code>[]</code>, append inside an <code>if</code>. <b>Find</b>: <code>enumerate</code> + <code>if</code>, then return the index.' },
    { q: 'In a search loop, where do <code>return i</code> and <code>return -1</code> go?', a: '<code>return i</code> <b>inside</b> the loop (found: stop now). <code>return -1</code> <b>after</b> the loop (only after checking everyone).' },
    { q: 'Find the biggest in a list: which value do you start with, and why not <code>0</code>?', a: 'Start with the first item, <code>best = nums[0]</code>. Starting at <code>0</code> gives the wrong answer when every number is negative.' },
  ],
  reflect: 'For each of the 4 exercises, could you name the pattern (build, filter, find) before typing? Where did the empty list or <code>return</code> go wrong, if it did? Which one still needed hints?',
},
{
  id: 14.2, week: 2, minutes: 40, label: 'Lab E', short: 'E',
  title: 'Lab E: Dictionaries and sets: count and seen',
  goal: 'Settle Days 11–12: when to reach for a dict (look up, count) or a set (have I seen it?), and exactly where each one is created and returned.',
  ee: 'A dict is a <b>look-up table in ROM</b>: put in an address (the key), get back what is stored there. A set is a <b>presence flag</b> per address: seen, or not seen. Both start empty, before the loop, like every other register.',
  learn: [
    { h: 'A dict is a look-up table',
      html: `<p>Use a dict when you have <b>pairs</b>: a name and its price, a letter and its count. <code>prices[item]</code> looks the item up. <code>prices.get(item, 0)</code> does the same, but returns <code>0</code> instead of crashing when the item is missing.</p>`,
      code: `prices = {"pen": 3000, "book": 25000}
cart = ["pen", "book", "pen", "gum"]

total = 0
for item in cart:
    total += prices.get(item, 0)   # unknown item costs 0
print(total)` },
    { h: 'Counting: read it as a tally sheet ⭐',
      html: `<p><code>counts[k] = counts.get(k, 0) + 1</code> looks scary, but read it <b>right to left</b>: "get the old tally for <code>k</code> (or <code>0</code> if there is none), add 1, write it back."</p>`,
      code: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
    print(ch, "->", counts)`,
      after: `<p>Watch the output: every lap changes exactly one tally. Same template every time: <code>counts = {}</code> above the loop, one line inside.</p>` },
    { h: 'Most common = count first, then best so far',
      html: `<p>This is <b>two loops in a row</b>, and the order matters: you can only pick a winner after everyone has been counted.</p>`,
      code: `nums = [1, 3, 2, 3, 3, 1]

# Phase 1: count
counts = {}
for n in nums:
    counts[n] = counts.get(n, 0) + 1

# Phase 2: best so far, over the counts
best_key = None
best_count = 0
for key in counts:
    if counts[key] > best_count:
        best_key = key
        best_count = counts[key]
print(best_key, best_count)`,
      after: `<p>Phase 2 is the peak detector from Lab C. You already know it. With a tie, the key counted <b>first</b> wins, because only a strictly bigger count (<code>&gt;</code>) replaces it.</p>` },
    { h: 'The "seen" pattern: ask first, then write down ⭐',
      html: `<p>Use a <b>set</b> when you only care about <i>"have I met this before?"</i>, not how many times. <code>seen = set()</code> goes above the loop. Inside: <b>ask</b> (<code>if x in seen</code>), then <b>write down</b> (<code>seen.add(x)</code>), always in that order.</p>`,
      code: `def has_duplicate(nums):
    seen = set()
    for n in nums:
        if n in seen:        # 1. ask
            return True
        seen.add(n)          # 2. write down
    return False

print(has_duplicate([1, 2, 3, 1]))
print(has_duplicate([1, 2, 3]))

def broken(nums):
    seen = set()
    for n in nums:
        seen.add(n)          # wrote down first...
        if n in seen:        # ...so it always "finds" itself
            return True
    return False

print(broken([1, 2, 3]))     # True, but there are no duplicates!`,
      after: `<p>And the return rule from Lab D applies again: the early <b>True</b> goes <b>inside</b> the loop. The <b>False</b> goes <b>after</b> it, because "no duplicates" can only be said after checking everyone.</p>` },
    { h: 'dict or set? One question decides',
      html: `<div class="table-wrap"><table class="plain"><tr><th>Question</th><th>Use</th><th>Example</th></tr>
             <tr><td>"How many?"</td><td>dict counter</td><td>most common number, anagram, good pairs</td></tr>
             <tr><td>"What goes with what?"</td><td>dict look-up</td><td>item → price</td></tr>
             <tr><td>"Have I seen it?" / "is it in there?"</td><td>set</td><td>duplicates, jewels in stones</td></tr>
             <tr><td>"Unique values only"</td><td>set</td><td><code>len(set(nums))</code></td></tr></table></div>`,
      code: `a = [1, 2, 2, 3]
b = [2, 3, 4]
print(set(a))                    # duplicates vanish
print(len(set(a)))               # count unique
print(set(a) & set(b))           # in both
print(sorted(set(a) & set(b)))   # as a sorted list` },
    { h: 'Tuples: return two things at once',
      html: `<p>From Day 12 ("min and max together"): a function can return two values as a tuple, and the caller can unpack them.</p>`,
      code: `def min_max(nums):
    lo = nums[0]
    hi = nums[0]
    for n in nums:
        if n < lo:
            lo = n
        if n > hi:
            hi = n
    return lo, hi

low, high = min_max([4, 9, 2, 7])
print(low, high)`,
      after: `<p>Two "best so far" variables inside one loop, and <b>two separate ifs</b> (not <code>elif</code>), because both checks must happen for every number.</p>` },
  ],
  practice: [
    { id: 'd142e1', title: 'Shopping total',
      prompt: `<p>Write <code>cart_total(prices, cart)</code>. <code>prices</code> is a dict (item → price) and <code>cart</code> is a list of item names, which may repeat. Return the total price. An item that is not in <code>prices</code> costs 0.</p><p><b>Which container is the look-up? Which accumulator starts at 0?</b></p>`,
      starter: `def cart_total(prices, cart):
    pass
`,
      tests: [
        { name: 'pen twice + book → 31000', code: `__check(cart_total({"pen": 3000, "book": 25000}, ["pen", "book", "pen"]), 31000)` },
        { name: 'Unknown item costs 0', code: `__check(cart_total({"pen": 3000}, ["pen", "gum"]), 3000)` },
        { name: 'Empty cart → 0', code: `__check(cart_total({"pen": 3000}, []), 0)` },
      ],
      hints: ['One accumulator: <code>total = 0</code> above the loop. Loop over the <b>cart</b>, not over the prices.', '<code>total += prices.get(item, 0)</code> handles the missing-item case without any if. <code>return total</code> goes after the loop.'],
      solution: `def cart_total(prices, cart):
    total = 0
    for item in cart:
        total += prices.get(item, 0)
    return total` },
    { id: 'd142e2', title: 'Most common number',
      prompt: `<p>Write <code>most_common(nums)</code> that returns the number appearing most often (the list is never empty). If two numbers tie, return the one that <b>appeared first</b>.</p><p>[1, 3, 2, 3, 3, 1] → 3. [4, 4, 7, 7] → 4.</p><p><b>Two phases:</b> count, then best so far.</p>`,
      starter: `def most_common(nums):
    pass
`,
      tests: [
        { name: '[1, 3, 2, 3, 3, 1] → 3', code: `__check(most_common([1, 3, 2, 3, 3, 1]), 3)` },
        { name: 'Single item: [5] → 5', code: `__check(most_common([5]), 5)` },
        { name: 'Tie goes to the first: [4, 4, 7, 7] → 4', code: `__check(most_common([4, 4, 7, 7]), 4)` },
        { name: 'Negatives: [-1, -1, 2] → -1', code: `__check(most_common([-1, -1, 2]), -1)` },
      ],
      hints: ['Phase 1 is the counting template: <code>counts = {}</code> and <code>counts[n] = counts.get(n, 0) + 1</code>.', 'Phase 2: a second loop over <code>counts</code>. Hold <code>best_key = None</code> and <code>best_count = 0</code>, and replace them when <code>counts[key] &gt; best_count</code>.', 'Use <code>&gt;</code>, not <code>&gt;=</code>. Then ties keep the earlier key. Both loops are at the same indentation, one after the other. <code>return best_key</code> goes last.'],
      solution: `def most_common(nums):
    counts = {}
    for n in nums:
        counts[n] = counts.get(n, 0) + 1
    best_key = None
    best_count = 0
    for key in counts:
        if counts[key] > best_count:
            best_key = key
            best_count = counts[key]
    return best_key` },
    { id: 'd142e3', title: 'First repeat',
      prompt: `<p>Write <code>first_repeat(nums)</code> that walks left to right and returns the first number that you have <b>already seen earlier</b>. If there is none, return <code>None</code>.</p><p>[2, 5, 1, 2, 3, 5] → 2. [2, 5, 5, 2] → 5 (the 5 repeats before the 2 does).</p><p>Pattern: <b>seen</b>. Ask first, then write down.</p>`,
      starter: `def first_repeat(nums):
    pass
`,
      tests: [
        { name: '[2, 5, 1, 2, 3, 5] → 2', code: `__check(first_repeat([2, 5, 1, 2, 3, 5]), 2)` },
        { name: 'Earliest repeat wins: [2, 5, 5, 2] → 5', code: `__check(first_repeat([2, 5, 5, 2]), 5)` },
        { name: 'No repeat → None', code: `__check(first_repeat([1, 2, 3]), None)` },
        { name: '[7, 7] → 7', code: `__check(first_repeat([7, 7]), 7)` },
        { name: 'Empty → None', code: `__check(first_repeat([]), None)` },
      ],
      hints: ['Same shape as <code>has_duplicate</code> in the lesson: <code>seen = set()</code> above the loop, then <code>if n in seen</code>, then <code>seen.add(n)</code>.', 'Instead of <code>return True</code>, return the number itself: <code>return n</code>. After the loop: <code>return None</code>.'],
      solution: `def first_repeat(nums):
    seen = set()
    for n in nums:
        if n in seen:
            return n
        seen.add(n)
    return None` },
    { id: 'd142e4', title: 'Jewels and stones',
      prompt: `<p>Write <code>count_jewels(jewels, stones)</code>. <code>jewels</code> is a string where each letter is a type of jewel. <code>stones</code> is a string of the stones you own. Return how many of your stones are jewels. Letters are case sensitive.</p><p>("aA", "aAAbbbb") → 3</p><p>Pattern: <b>"is it in there?"</b> is a set question, and a counter goes with it.</p>`,
      starter: `def count_jewels(jewels, stones):
    pass
`,
      tests: [
        { name: '("aA", "aAAbbbb") → 3', code: `__check(count_jewels("aA", "aAAbbbb"), 3)` },
        { name: 'Case sensitive: ("z", "ZZ") → 0', code: `__check(count_jewels("z", "ZZ"), 0)` },
        { name: 'No stones → 0', code: `__check(count_jewels("abc", ""), 0)` },
        { name: 'Repeated stones count each time', code: `__check(count_jewels("b", "bbbb"), 4)` },
      ],
      hints: ['Make the look-up once, above the loop: <code>jewel_set = set(jewels)</code>. And a counter: <code>count = 0</code>.', 'Loop over <code>stones</code>: <code>if ch in jewel_set: count += 1</code>. Return after the loop.'],
      solution: `def count_jewels(jewels, stones):
    jewel_set = set(jewels)
    count = 0
    for ch in stones:
        if ch in jewel_set:
            count += 1
    return count` },
  ],
  challenge: {
    id: 'd142c', title: 'Number of Good Pairs',
    leetcode: { num: 1512, difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-good-pairs/' },
    prompt: `<p>Redo this one from scratch (you opened the solution on Day 11). A pair <code>(i, j)</code> is <b>good</b> if <code>nums[i] == nums[j]</code> and <code>i &lt; j</code>. Return the number of good pairs.</p><p><b>Example:</b> nums = [1, 2, 3, 1, 1, 3] → 4. The pairs are (0,3), (0,4), (3,4) and (2,5).</p><p>Say the plan in plain words first: <i>"Walking left to right, when I meet a number that appeared k times before, it makes k new pairs."</i></p>`,
    starter: `class Solution:
    def numIdenticalPairs(self, nums: List[int]) -> int:
        pass
`,
    tests: [
      { name: '[1, 2, 3, 1, 1, 3] → 4', code: `__check(Solution().numIdenticalPairs([1, 2, 3, 1, 1, 3]), 4)` },
      { name: '[1, 1, 1, 1] → 6', code: `__check(Solution().numIdenticalPairs([1, 1, 1, 1]), 6)` },
      { name: '[1, 2, 3] → 0', code: `__check(Solution().numIdenticalPairs([1, 2, 3]), 0)` },
      { name: 'Single item → 0', code: `__check(Solution().numIdenticalPairs([9]), 0)` },
    ],
    hints: ['Two things above the loop: <code>pairs = 0</code> and <code>counts = {}</code> (how many times each number has been seen so far).', 'Each lap: first <code>pairs += counts.get(n, 0)</code> (the number of earlier copies), <b>then</b> <code>counts[n] = counts.get(n, 0) + 1</code>.', 'Order matters, just like "ask first, then write down" in the seen pattern. If you update the tally first, every number would pair with itself.'],
    solution: `class Solution:
    def numIdenticalPairs(self, nums: List[int]) -> int:
        pairs = 0
        counts = {}
        for n in nums:
            pairs += counts.get(n, 0)
            counts[n] = counts.get(n, 0) + 1
        return pairs`,
    approach: 'This is the <b>seen</b> pattern with a counter instead of a set: <b>ask first</b> (how many earlier copies?), <b>then write down</b> (count this one). Brute force with two nested loops also works. The dict version is the one interviewers want to see after it.',
  },
  cards: [
    { q: 'Read <code>counts[k] = counts.get(k, 0) + 1</code> in plain words.', a: 'Get the old tally for <code>k</code> (<code>0</code> if there is none), add 1, and write it back.' },
    { q: 'What does <code>seen = set()</code> do, and why does it go before the loop?', a: 'It creates an empty "have I met this?" list. It must be above the loop, otherwise it is emptied on every lap and remembers nothing.' },
    { q: 'In a "seen" loop, do you check first or add first?', a: '<b>Check first</b> (<code>if x in seen</code>), then <code>seen.add(x)</code>. Adding first makes every item "find" itself.' },
    { q: 'Asking "does any item match?": where do <code>return True</code> and <code>return False</code> go?', a: '<code>return True</code> <b>inside</b> the loop (an early yes). <code>return False</code> <b>after</b> the loop (a no needs everyone checked).' },
    { q: 'Dict or set: what is the deciding question?', a: '"How many / what goes with what?" → dict. "Have I seen it / is it in there?" → set.' },
  ],
  reflect: 'Which one still feels shaky: the counting line, the "seen" order, or where <code>return</code> goes? Write the exact line or exercise that made you stop and think.',
},
{
  id: 14.3, week: 2, minutes: 45, label: 'Lab F', short: 'F',
  title: 'Lab F: Strings + dicts: what to handle first',
  goal: 'Fix the "structure" problem from Days 13–14: plan in plain words, clean the text first, count or compare second, answer last.',
  ee: 'In a signal chain you <b>condition the signal first</b> (filter, clamp) and only then measure it. You never measure a noisy signal and try to clean it afterwards. Text problems work the same way: <b>clean → count or compare → answer</b>.',
  learn: [
    { h: 'Plan in comments, then fill in ⭐',
      html: `<p>Your Day 13 reflection: <i>"identify which one is first to handle and which one can be done later"</i>. That is step 3 of the 5-step method (<b>plan in plain words</b>). Write the plan as comments first. Then each comment becomes a few lines of code.</p>`,
      code: `def is_palindrome(s):
    # 1. clean: lowercase, keep only letters and digits
    cleaned = ""
    for ch in s.lower():
        if ch.isalnum():
            cleaned += ch
    # 2. reverse the cleaned text
    backwards = cleaned[::-1]
    # 3. compare, and return the answer
    return cleaned == backwards

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("race a car"))`,
      after: `<p>The order is forced: you cannot compare before cleaning, because <code>"Panama,"</code> and <code>"amanaP"</code> would never match. <b>Whatever changes the data goes first. Whatever reads the data goes last.</b></p>` },
    { h: 'Chains run left to right',
      html: `<p>From your review card: what does <code>s.strip().lower()</code> do, and in what order? Python runs a chain <b>left to right</b>. <code>strip()</code> first removes the outer spaces, and then <code>lower()</code> works on that result.</p>`,
      code: `raw = "   HeLLo  "
step1 = raw.strip()
step2 = step1.lower()
print(repr(step1))
print(repr(step2))
print(repr(raw.strip().lower()))   # same result, one line` },
    { h: 'split, change each, join',
      html: `<p>For "capitalize every word": <b>split</b> the text into a list of words, <b>build</b> a new list of changed words (the build pattern from Lab D), then <b>join</b> them back into text.</p>`,
      code: `s = "hello big wORLD"
words = s.split()               # ['hello', 'big', 'wORLD']
result = []
for w in words:
    result.append(w.capitalize())
print(" ".join(result))         # Hello Big World`,
      after: `<p><code>" ".join(list)</code> glues a list of strings with a space between them. Think of the quotes as the "glue". <code>"".join(list)</code> glues with nothing.</p>` },
    { h: 'Dict of lists: create the list the first time',
      html: `<p>Grouping means each key holds a <b>list</b>. The first time you meet a key, it has no list yet. So: <b>ask, create if missing, then append</b>.</p>`,
      code: `words = ["apple", "avocado", "banana", "blueberry", "cherry"]
groups = {}
for w in words:
    first = w[0]
    if first not in groups:
        groups[first] = []      # first time: create the empty list
    groups[first].append(w)
print(groups)`,
      after: `<p>The same shape as <code>counts.get(k, 0) + 1</code>, only the value is a list instead of a number. The empty list is created <b>inside</b> the if, because each key needs its own.</p>` },
    { h: 'Two passes: count first, scan second',
      html: `<p>"First unique character" cannot be answered while counting, because a letter that looks unique now may appear again later. So: <b>pass 1</b> counts everything. <b>Pass 2</b> walks the string in order and returns the first one whose count is 1.</p>`,
      code: `s = "loveleetcode"
counts = {}
for ch in s:                       # pass 1: count
    counts[ch] = counts.get(ch, 0) + 1

for i, ch in enumerate(s):         # pass 2: scan in original order
    if counts[ch] == 1:
        print(i, ch)
        break`,
      after: `<p>Pass 2 loops over the <b>string</b>, not over the dict, because the string keeps the original order. In a function, replace <code>print + break</code> with <code>return i</code>, and put <code>return -1</code> after the loop.</p>` },
    { h: 'Anagram = same counts',
      html: `<p>Two words are anagrams when they use the same letters the same number of times. Count each word with the same template and compare the two tally sheets: <code>==</code> on dicts compares their contents.</p>`,
      code: `def count_letters(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    return counts

print(count_letters("rat") == count_letters("tar"))
print(count_letters("rat") == count_letters("car"))`,
      after: `<p>Notice the helper function: it removes repeated code, and the main function shrinks to a single comparison. A function calling a function, like <code>c_to_f</code> from Day 14.</p>` },
  ],
  practice: [
    { id: 'd143e1', title: 'Capitalize every word',
      prompt: `<p>Write <code>title_case(s)</code> that capitalizes the first letter of every word and lowercases the rest. Words are separated by spaces. Don't use <code>.title()</code>.</p><p>"hello big wORLD" → "Hello Big World"</p><p>Plan in comments first: <i>split → build a list → join</i>.</p>`,
      starter: `def title_case(s):
    pass
`,
      tests: [
        { name: '"hello big wORLD" → "Hello Big World"', code: `__check(title_case("hello big wORLD"), "Hello Big World")` },
        { name: 'One word: "pYTHON" → "Python"', code: `__check(title_case("pYTHON"), "Python")` },
        { name: 'Extra spaces collapse: "  a   b " → "A B"', code: `__check(title_case("  a   b "), "A B")` },
        { name: 'Empty → ""', code: `__check(title_case(""), "")` },
        { name: 'No .title()', code: `assert ".title(" not in __code__, "build it yourself: split, capitalize each word, join"` },
      ],
      hints: ['Plan: <code>words = s.split()</code>, then a <b>build</b> loop with <code>result = []</code>, then <code>" ".join(result)</code>.', 'Inside the loop: <code>result.append(w.capitalize())</code>. <code>capitalize()</code> already lowercases the rest of the word.'],
      solution: `def title_case(s):
    words = s.split()
    result = []
    for w in words:
        result.append(w.capitalize())
    return " ".join(result)` },
    { id: 'd143e2', title: 'Group by first letter',
      prompt: `<p>Write <code>group_by_first(words)</code> that returns a dict mapping each first letter to the list of words starting with it, in their original order. (It is Day 14's "group by length" with a different key.)</p><p>["apple", "avocado", "banana"] → {"a": ["apple", "avocado"], "b": ["banana"]}</p>`,
      starter: `def group_by_first(words):
    pass
`,
      tests: [
        { name: 'Basic grouping', code: `__check(group_by_first(["apple", "avocado", "banana", "blueberry", "cherry"]), {"a": ["apple", "avocado"], "b": ["banana", "blueberry"], "c": ["cherry"]})` },
        { name: 'Order kept inside a group', code: `__check(group_by_first(["bo", "ba", "be"]), {"b": ["bo", "ba", "be"]})` },
        { name: 'Empty → {}', code: `__check(group_by_first([]), {})` },
      ],
      hints: ['The dict\'s values are lists. The key is <code>w[0]</code>.', '<code>if key not in groups: groups[key] = []</code> first, and <b>then</b> <code>groups[key].append(w)</code>. The empty dict <code>groups = {}</code> is above the loop.'],
      solution: `def group_by_first(words):
    groups = {}
    for w in words:
        key = w[0]
        if key not in groups:
            groups[key] = []
        groups[key].append(w)
    return groups` },
    { id: 'd143e3', title: 'Clean palindrome',
      prompt: `<p>Write <code>is_palindrome(s)</code> that returns True when the text reads the same forwards and backwards, <b>ignoring upper/lower case and ignoring everything that is not a letter or digit</b>. (LeetCode #125.)</p><p>"A man, a plan, a canal: Panama" → True. "race a car" → False.</p><p>Write the plan as three comments first. Which step goes first, and why?</p>`,
      starter: `def is_palindrome(s):
    # 1. clean
    # 2. reverse
    # 3. compare
    pass
`,
      tests: [
        { name: '"A man, a plan, a canal: Panama" → True', code: `__check(is_palindrome("A man, a plan, a canal: Panama"), True)` },
        { name: '"race a car" → False', code: `__check(is_palindrome("race a car"), False)` },
        { name: 'Only symbols → True (empty after cleaning)', code: `__check(is_palindrome(" ,. "), True)` },
        { name: 'Digits count: "0P" → False', code: `__check(is_palindrome("0P"), False)` },
        { name: 'Simple: "level" → True', code: `__check(is_palindrome("level"), True)` },
      ],
      hints: ['Cleaning comes first. Build a new string: <code>cleaned = ""</code> above the loop.', 'Loop over <code>s.lower()</code>: <code>if ch.isalnum(): cleaned += ch</code>.', 'Then <code>return cleaned == cleaned[::-1]</code>. The comparison is already True or False, so you can return it directly.'],
      solution: `def is_palindrome(s):
    cleaned = ""
    for ch in s.lower():
        if ch.isalnum():
            cleaned += ch
    return cleaned == cleaned[::-1]` },
    { id: 'd143e4', title: 'Anagram check',
      prompt: `<p>Write <code>is_anagram(s, t)</code> that returns True when <code>t</code> uses exactly the same letters as <code>s</code>, the same number of times. Practice the <b>counting pattern</b> here, so don't use <code>sorted()</code> in this one.</p><p>("anagram", "nagaram") → True. ("rat", "car") → False.</p>`,
      starter: `def is_anagram(s, t):
    pass
`,
      tests: [
        { name: '("anagram", "nagaram") → True', code: `__check(is_anagram("anagram", "nagaram"), True)` },
        { name: '("rat", "car") → False', code: `__check(is_anagram("rat", "car"), False)` },
        { name: 'Different lengths: ("ab", "a") → False', code: `__check(is_anagram("ab", "a"), False)` },
        { name: 'Same letters, different counts: ("aab", "abb") → False', code: `__check(is_anagram("aab", "abb"), False)` },
        { name: 'Both empty → True', code: `__check(is_anagram("", ""), True)` },
        { name: 'No sorted()', code: `assert "sorted(" not in __code__, "practice the counting pattern this time (sorted is fine later)"` },
      ],
      hints: ['Write a small helper <code>count_letters(text)</code> with the counting template, like in the lesson.', '<code>return count_letters(s) == count_letters(t)</code>. A dict equals another dict when they hold the same keys and values.'],
      solution: `def count_letters(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    return counts

def is_anagram(s, t):
    return count_letters(s) == count_letters(t)` },
  ],
  challenge: {
    id: 'd143c', title: 'First Unique Character in a String',
    leetcode: { num: 387, difficulty: 'Easy', url: 'https://leetcode.com/problems/first-unique-character-in-a-string/' },
    prompt: `<p>Redo this one from scratch (you opened the solution on Day 14). Return the <b>index</b> of the first character that appears only once in <code>s</code>, or <code>-1</code> if there is none.</p><p><b>Example:</b> "leetcode" → 0. "loveleetcode" → 2. "aabb" → -1.</p><p>Plan first, in two comments: <i>pass 1: ___, pass 2: ___</i>.</p>`,
    starter: `class Solution:
    def firstUniqChar(self, s: str) -> int:
        pass
`,
    tests: [
      { name: '"leetcode" → 0', code: `__check(Solution().firstUniqChar("leetcode"), 0)` },
      { name: '"loveleetcode" → 2', code: `__check(Solution().firstUniqChar("loveleetcode"), 2)` },
      { name: '"aabb" → -1', code: `__check(Solution().firstUniqChar("aabb"), -1)` },
      { name: '"z" → 0', code: `__check(Solution().firstUniqChar("z"), 0)` },
      { name: 'Unique at the end: "aabbc" → 4', code: `__check(Solution().firstUniqChar("aabbc"), 4)` },
    ],
    hints: ['Two passes. Pass 1 counts every character (counting template, <code>counts = {}</code> above the loop).', 'Pass 2 loops with <code>for i, ch in enumerate(s):</code> and checks <code>if counts[ch] == 1</code>.', 'Inside pass 2: <code>return i</code>. After pass 2 ends without a match: <code>return -1</code>. Remember: early answer inside, "none found" after.'],
    solution: `class Solution:
    def firstUniqChar(self, s: str) -> int:
        counts = {}
        for ch in s:
            counts[ch] = counts.get(ch, 0) + 1
        for i, ch in enumerate(s):
            if counts[ch] == 1:
                return i
        return -1`,
    approach: 'Three patterns, in order: <b>count</b> (dict), <b>find</b> (enumerate), and <b>return placement</b> (early inside, "none" after). If you could name all three before typing, you have this chapter. Then submit it on LeetCode.',
  },
  cards: [
    { q: 'What are the 5 problem-solving steps?', a: '1) Understand 2) Example by hand 3) Plan in plain words (comments) 4) Code 5) Test, including edge cases.' },
    { q: 'What does <code>s.strip().lower()</code> do, and in what order?', a: 'Left to right. <code>strip()</code> removes the outer spaces first, then <code>lower()</code> lowercases that result.' },
    { q: 'For a text problem, what is the usual order of work?', a: '<b>Clean</b> first (anything that changes the data), then <b>count or compare</b>, then <b>return the answer</b>.' },
    { q: 'Grouping into a dict of lists: what do you do with a key you have not seen yet?', a: '<code>if key not in groups: groups[key] = []</code>, then <code>groups[key].append(item)</code>.' },
    { q: 'Why does "first unique character" need two passes?', a: 'A letter that looks unique so far may appear again later. Pass 1 counts everything. Pass 2 walks the string in order and returns the first with count 1.' },
  ],
  reflect: 'Week 2 labs done! Before typing, could you write the plan as comments (clean → count or compare → answer)? Which exercise was the hardest to plan, and what made it hard?',
}
);

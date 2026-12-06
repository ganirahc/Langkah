// Week 3: Thinking in loops. Day 15 written 2026-11-18.
// Add <script src="curriculum/week3.js"></script> after week2-labs2.js in index.html.
window.LANGKAH.days.push(
{
  id: 15, week: 3, minutes: 50,
  title: 'Loops inside loops, and leaving early',
  goal: 'Use a loop inside a loop (nested loops), check every pair brute-force, and stop early with break and continue.',
  ee: 'A nested loop is a <b>cascaded counter</b>, like the digits of an odometer. The inner loop is the fast ones-digit: it runs through a full cycle before the outer loop, the tens-digit, ticks once. <code>break</code> is an emergency stop on the inner counter.',
  learn: [
    { h: 'A loop inside a loop',
      html: `<p>For each lap of the <b>outer</b> loop, the <b>inner</b> loop runs completely from start to finish. Run this and watch the order.</p>`,
      code: `for i in range(1, 4):
    for j in range(1, 4):
        print("i =", i, " j =", j)`,
      after: `<p>9 lines: 3 outer laps × 3 inner laps. <code>j</code> changes fastest, like the last digit of an odometer.</p>` },
    { h: 'Trace it: a times table',
      html: `<p>Trace tables work for nested loops too. Each row is one <b>inner</b> lap. Notice that <code>row</code> is created inside the outer loop: it must <b>restart for every row</b>. This is the Lab D rule again: create the container at the level where it starts fresh.</p>
             <div class="table-wrap"><table class="plain"><tr><th>i</th><th>j</th><th>i × j</th><th>row so far</th></tr>
             <tr><td>1</td><td>1</td><td>1</td><td><code>[1]</code></td></tr>
             <tr><td>1</td><td>2</td><td>2</td><td><code>[1, 2]</code></td></tr>
             <tr><td>2</td><td>1</td><td>2</td><td><code>[2]</code> (restarted)</td></tr>
             <tr><td>2</td><td>2</td><td>4</td><td><code>[2, 4]</code></td></tr></table></div>`,
      code: `rows = []
for i in range(1, 4):
    row = []                       # restarts for every i
    for j in range(1, 4):
        row.append(str(i * j))
    rows.append(" ".join(row))     # glue one row into text
print(rows)
for line in rows:
    print(line)` },
    { h: 'Every pair, once ⭐',
      html: `<p>"Does any <b>pair</b> of numbers add up to the target?" The brute-force way is to check every pair. The trick is the inner loop's starting point: <code>range(i + 1, len(nums))</code>. That means every pair is visited once, and no number is paired with itself.</p>
             <div class="table-wrap"><table class="plain"><tr><th>i</th><th>j goes over…</th><th>pairs</th></tr>
             <tr><td>0</td><td>1, 2, 3</td><td>(0,1) (0,2) (0,3)</td></tr>
             <tr><td>1</td><td>2, 3</td><td>(1,2) (1,3)</td></tr>
             <tr><td>2</td><td>3</td><td>(2,3)</td></tr>
             <tr><td>3</td><td>(nothing)</td><td>-</td></tr></table></div>`,
      code: `nums = [2, 7, 11, 15]
target = 9
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        print("checking", i, j, "->", nums[i] + nums[j])
        if nums[i] + nums[j] == target:
            print("found!", i, j)`,
      after: `<p>This is the "brute force" from Day 14's Two Sum. Interviewers like it as your <b>first</b> answer, as long as you then say how to improve it.</p>` },
    { h: 'break and continue',
      html: `<p><code>break</code> leaves the <b>whole loop</b> immediately. <code>continue</code> skips the <b>rest of this lap</b> and goes on to the next item. Inside a function, <code>return</code> also leaves the loop, and the whole function with it.</p>`,
      code: `total = 0
for n in [4, 7, -1, 9]:
    if n < 0:
        break            # stop the whole loop
    total += n
print("break:", total)   # 11

total = 0
for n in [4, -7, 3]:
    if n < 0:
        continue         # skip just this item
    total += n
print("continue:", total)  # 7`,
      after: `<p>In a <b>nested</b> loop, <code>break</code> only leaves the <b>inner</b> loop. If you want to leave everything, use <code>return</code> inside a function.</p>` },
    { h: 'Brute force vs one pass',
      html: `<p>Nested loops are easy to think about but slow for long lists: for 1000 numbers they check about 500,000 pairs. The dict version from Day 14 looks at each number once. Run both and compare how much work they do.</p>`,
      code: `def pair_brute(nums, target):
    steps = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            steps += 1
            if nums[i] + nums[j] == target:
                return (i, j), steps
    return None, steps

def pair_dict(nums, target):
    steps = 0
    seen = {}
    for i, n in enumerate(nums):
        steps += 1
        if target - n in seen:
            return (seen[target - n], i), steps
        seen[n] = i
    return None, steps

nums = list(range(1000))
print(pair_brute(nums, 1997))
print(pair_dict(nums, 1997))`,
      after: `<p>Same answer, wildly different step counts. In week 6 you'll learn the name for this (Big-O). For now: <b>say the brute force first, then improve it</b>.</p>` },
  ],
  practice: [
    { id: 'd15e1', title: 'Times table rows',
      prompt: `<p>Write <code>times_table(n)</code>, which returns a list of <code>n</code> strings. Row <code>i</code> holds <code>i × 1</code> up to <code>i × n</code>, separated by spaces.</p><p>n = 3 → ["1 2 3", "2 4 6", "3 6 9"]</p><p>Plan first: which container restarts for every row?</p>`,
      starter: `def times_table(n):
    pass
`,
      tests: [
        { name: 'n=3', code: `__check(times_table(3), ["1 2 3", "2 4 6", "3 6 9"])` },
        { name: 'n=1 → ["1"]', code: `__check(times_table(1), ["1"])` },
        { name: 'n=4, last row', code: `__check(times_table(4)[-1], "4 8 12 16")` },
        { name: 'n=0 → []', code: `__check(times_table(0), [])` },
      ],
      hints: ['Two levels: the list of <b>rows</b> starts once, above everything. A <b>row</b> restarts inside the outer loop.', 'Outer: <code>for i in range(1, n + 1):</code>, then <code>row = []</code>. Inner: <code>for j in range(1, n + 1): row.append(str(i * j))</code>.', 'After the inner loop: <code>rows.append(" ".join(row))</code>. After the outer loop: <code>return rows</code>.'],
      solution: `def times_table(n):
    rows = []
    for i in range(1, n + 1):
        row = []
        for j in range(1, n + 1):
            row.append(str(i * j))
        rows.append(" ".join(row))
    return rows` },
    { id: 'd15e2', title: 'All pairs that add up',
      prompt: `<p>Write <code>pairs_with_sum(nums, target)</code>, which returns a list of <b>every</b> pair of indexes <code>(i, j)</code> with <code>i &lt; j</code> where <code>nums[i] + nums[j] == target</code>, as tuples, in the order you find them.</p><p>([1, 2, 3, 4], 5) → [(0, 3), (1, 2)]</p>`,
      starter: `def pairs_with_sum(nums, target):
    pass
`,
      tests: [
        { name: '([1, 2, 3, 4], 5) → [(0, 3), (1, 2)]', code: `__check(pairs_with_sum([1, 2, 3, 4], 5), [(0, 3), (1, 2)])` },
        { name: 'No pair → []', code: `__check(pairs_with_sum([1, 2], 10), [])` },
        { name: 'Repeated values: ([3, 3, 3], 6)', code: `__check(pairs_with_sum([3, 3, 3], 6), [(0, 1), (0, 2), (1, 2)])` },
        { name: 'Empty → []', code: `__check(pairs_with_sum([], 4), [])` },
      ],
      hints: ['The skeleton is a <b>filter</b> over pairs: <code>result = []</code> above, then two loops, then an <code>if</code> before the <code>append</code>.', 'Outer <code>for i in range(len(nums))</code>, inner <code>for j in range(i + 1, len(nums))</code>.', '<code>if nums[i] + nums[j] == target: result.append((i, j))</code>. Return after both loops.'],
      solution: `def pairs_with_sum(nums, target):
    result = []
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                result.append((i, j))
    return result` },
    { id: 'd15e3', title: 'Sum until the first zero',
      prompt: `<p>Write <code>sum_until_zero(nums)</code>, which adds up the numbers from the start of the list and <b>stops at the first zero</b>, using <code>break</code>.</p><p>[3, 4, 0, 9] → 7</p>`,
      starter: `def sum_until_zero(nums):
    pass
`,
      tests: [
        { name: '[3, 4, 0, 9] → 7', code: `__check(sum_until_zero([3, 4, 0, 9]), 7)` },
        { name: 'Zero first: [0, 5] → 0', code: `__check(sum_until_zero([0, 5]), 0)` },
        { name: 'No zero: [1, 2] → 3', code: `__check(sum_until_zero([1, 2]), 3)` },
        { name: 'Empty → 0', code: `__check(sum_until_zero([]), 0)` },
        { name: 'Uses break', code: `assert "break" in __code__, "use break to leave the loop"` },
      ],
      hints: ['START: <code>total = 0</code> above the loop. EACH ITEM: if it is zero, <code>break</code>. Otherwise add it.', '<code>for n in nums:</code>, then <code>if n == 0: break</code>, then <code>total += n</code>. Return after the loop.'],
      solution: `def sum_until_zero(nums):
    total = 0
    for n in nums:
        if n == 0:
            break
        total += n
    return total` },
    { id: 'd15e4', title: 'Equal pairs, the slow way',
      prompt: `<p>This is Lab E's "Number of Good Pairs", but this time use <b>two nested loops</b> instead of a dict. Write <code>count_equal_pairs(nums)</code>, which returns how many pairs <code>(i, j)</code> with <code>i &lt; j</code> have <code>nums[i] == nums[j]</code>.</p><p>[1, 2, 3, 1, 1, 3] → 4</p>`,
      starter: `def count_equal_pairs(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3, 1, 1, 3] → 4', code: `__check(count_equal_pairs([1, 2, 3, 1, 1, 3]), 4)` },
        { name: '[1, 1, 1, 1] → 6', code: `__check(count_equal_pairs([1, 1, 1, 1]), 6)` },
        { name: 'No pairs → 0', code: `__check(count_equal_pairs([1, 2, 3]), 0)` },
        { name: 'Empty → 0', code: `__check(count_equal_pairs([]), 0)` },
        { name: 'Two loops, no dict', code: `assert "get(" not in __code__, "use nested loops this time, not a dict counter"` },
      ],
      hints: ['START: <code>count = 0</code> above both loops. Pattern: a number accumulator over every pair.', 'Same pair loops as the lesson: <code>for i in range(len(nums)):</code> and <code>for j in range(i + 1, len(nums)):</code>.', '<code>if nums[i] == nums[j]: count += 1</code>. <code>return count</code> after both loops.'],
      solution: `def count_equal_pairs(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                count += 1
    return count` },
  ],
  challenge: {
    id: 'd15c', title: "Pascal's Triangle",
    leetcode: { num: 118, difficulty: 'Easy', url: 'https://leetcode.com/problems/pascals-triangle/' },
    prompt: `<p>Return the first <code>numRows</code> rows of Pascal's triangle, as a list of lists. Each row starts and ends with <code>1</code>, and every <b>inner</b> number is the sum of the two numbers just above it.</p><p><b>Example:</b> numRows = 5 →</p><pre><code>[[1],
 [1, 1],
 [1, 2, 1],
 [1, 3, 3, 1],
 [1, 4, 6, 4, 1]]</code></pre><p>This is the hardest one this week, so it is completely fine to climb the hint ladder. Start by writing rows 4 and 5 by hand, and look at how row 5 comes from row 4.</p>`,
    starter: `class Solution:
    def generate(self, numRows: int) -> List[List[int]]:
        pass
`,
    tests: [
      { name: 'numRows = 5', code: `__check(Solution().generate(5), [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]])` },
      { name: 'numRows = 1 → [[1]]', code: `__check(Solution().generate(1), [[1]])` },
      { name: 'numRows = 3', code: `__check(Solution().generate(3), [[1], [1, 1], [1, 2, 1]])` },
      { name: 'numRows = 6, last row', code: `__check(Solution().generate(6)[-1], [1, 5, 10, 10, 5, 1])` },
    ],
    hints: ['Plan: START with an empty list <code>triangle = []</code>. EACH ROW: build a new row, then append it to <code>triangle</code>. END: return <code>triangle</code>.', 'Row number <code>i</code> (counting from 0) has <code>i + 1</code> numbers. You can start it as all ones: <code>row = [1] * (i + 1)</code>. Only the inner positions <code>1 … i - 1</code> need to change.', 'For an inner position <code>j</code>: <code>row[j] = triangle[i - 1][j - 1] + triangle[i - 1][j]</code>. That is the previous row, the left neighbour plus the one straight above. Use <code>for j in range(1, i):</code> (it is empty for the first two rows, which is exactly right).'],
    solution: `class Solution:
    def generate(self, numRows: int) -> List[List[int]]:
        triangle = []
        for i in range(numRows):
            row = [1] * (i + 1)
            for j in range(1, i):
                row[j] = triangle[i - 1][j - 1] + triangle[i - 1][j]
            triangle.append(row)
        return triangle`,
    approach: 'Plan in three lines: the <b>list of rows</b> starts once (above), a <b>row</b> starts fresh each outer lap, and each inner number is built from the previous row, which is already in <code>triangle</code>. It is a nested loop, a build, and "use an earlier result", all patterns you have. Then submit it on LeetCode.',
  },
  cards: [
    { q: 'In a nested loop, what happens to the inner loop on each lap of the outer loop?', a: 'It runs <b>completely from start to finish</b>, then the outer loop moves on one step (like the fast and slow digits of an odometer).' },
    { q: 'To check every pair once, what range does the inner loop use, and why?', a: '<code>range(i + 1, len(nums))</code>. It never pairs a number with itself, and never visits the same pair twice.' },
    { q: 'break vs continue vs return?', a: '<code>break</code>: leave this loop. <code>continue</code>: skip the rest of this lap. <code>return</code>: leave the whole function with an answer.' },
    { q: 'Building rows of text in a nested loop: where does the row start?', a: '<b>Inside</b> the outer loop (<code>row = []</code> for each row). The list of all rows starts <b>once</b>, above everything.' },
  ],
  reflect: 'Did the plan format (START / EACH ITEM / END) help with the nested loops? Which of the four exercises did you start without opening any hint? Which container was hardest to place: the list of rows, or the row?',
}
);

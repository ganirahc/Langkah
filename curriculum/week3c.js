// Week 3, part 3: written 2026-12-13 from the Day 16, Day 17 and Lab K/L reflections.
// Streak 11, hints are going down. Remaining gaps: the double loop inside a comprehension
// (Shuffle the Array), and ten review cards that keep coming back.
// Lab M  (id 17.1): two loops in one line (comprehension order), plus a one-page card sheet.
// Day 18 (id 18):   slicing and searching text ("heavier string processing", roadmap week 3).
// Day 19 (id 19):   characters as numbers (ord/chr), lookup tables, and looking at the next item.
// Add <script src="curriculum/week3c.js"></script> after week3b.js in index.html.
window.LANGKAH.days.push(
{
  id: 17.1, week: 3, minutes: 35, label: 'Lab M', short: 'M',
  title: 'Lab M: Two loops in one line',
  goal: 'Read and write comprehensions that have two for-parts, by always starting from the long-hand nested loops. Plus a one-page sheet for the cards that keep coming back.',
  ee: 'A comprehension with two <code>for</code>s is the same <b>cascaded counter</b> as a nested loop, drawn on one line. The <b>first</b> <code>for</code> is the slow digit (outer loop), the <b>second</b> <code>for</code> is the fast digit (inner loop). The order never changes.',
  learn: [
    { h: 'The rule: the for-parts keep the long-hand order ⭐',
      html: `<p>From your Day 17 reflection: the double loop in the short Shuffle answer was something you "just knew". Here is a way to <b>build it yourself</b> every time, in three steps:</p>
             <ol><li>Write the <b>long-hand nested loops</b> with an <code>append</code> at the bottom.</li>
             <li>Move the thing being appended to the <b>front</b> of the brackets.</li>
             <li>Write the <code>for</code> parts after it in the <b>same order, top to bottom → left to right</b>.</li></ol>`,
      code: `grid = [[1, 2], [3], [4, 5, 6]]

# step 1: long-hand
flat = []
for row in grid:          # outer loop: first for
    for x in row:         # inner loop: second for
        flat.append(x)    # the thing appended

# steps 2 and 3: one line
flat2 = [x for row in grid for x in row]

print(flat, flat2, flat == flat2)`,
      after: `<p>Read the one-liner as a story: "<code>x</code> <b>for</b> every <code>row</code> in <code>grid</code>, <b>for</b> every <code>x</code> in that <code>row</code>". The first <code>for</code> runs slowest.</p>` },
    { h: 'Decode your Shuffle line',
      html: `<p>Your line was <code>[nums[i + j*n] for i in range(n) for j in range(2)]</code>. Use the rule backwards: first <code>for</code> = outer, second <code>for</code> = inner. Long-hand:</p>
             <div class="table-wrap"><table class="plain"><tr><th>i (outer)</th><th>j (inner)</th><th>index = i + j·n</th><th>which half</th></tr>
             <tr><td>0</td><td>0</td><td>0</td><td>x-half: the first of the pair</td></tr>
             <tr><td>0</td><td>1</td><td>3</td><td>y-half: the partner</td></tr>
             <tr><td>1</td><td>0</td><td>1</td><td>x-half</td></tr>
             <tr><td>1</td><td>1</td><td>4</td><td>y-half</td></tr></table></div>
             <p>(That table is for n = 3.) <code>j</code> is a switch: 0 picks the first half, 1 picks the second half, because <code>j * n</code> jumps over the whole first half.</p>`,
      code: `nums = [2, 5, 1, 3, 4, 7]
n = 3

# long-hand
result = []
for i in range(n):
    for j in range(2):
        result.append(nums[i + j * n])
print(result)

# one line
print([nums[i + j * n] for i in range(n) for j in range(2)])` },
    { h: 'Brackets inside brackets = a list of lists',
      html: `<p>Careful, there are <b>two different shapes</b>:</p>
             <ul class="clean"><li><b>Two <code>for</code>s in one bracket</b> → one flat list. <code>[x for row in grid for x in row]</code></li>
             <li><b>A bracket inside a bracket</b> → a list of lists (rows). <code>[[i * j for j in range(1, 4)] for i in range(1, 4)]</code>. The inner bracket builds <b>one row</b>, the outer one collects the rows.</li></ul>`,
      code: `flat = [i * j for i in range(1, 4) for j in range(1, 4)]
rows = [[i * j for j in range(1, 4)] for i in range(1, 4)]
print(flat)
print(rows)

# a filter goes at the very end
grid = [[1, 2], [3, 4]]
print([x for row in grid for x in row if x % 2 == 0])`,
      after: `<p>Rows (the nested bracket) mirror your Day 15 times table: <code>row = []</code> restarts for each outer lap. Same idea, fewer lines.</p>` },
    { h: 'When to stop shrinking',
      html: `<p>If you cannot say the comprehension as a sentence in one breath, <b>go back to the long-hand loops</b>. A correct long version beats a clever short one, and interviewers can follow it. Today's skill is <b>reading</b> two-for comprehensions, not writing them everywhere.</p>` },
    { h: 'The cards, one line of code each',
      html: `<p>These ten cards keep coming back in your Review. Don't re-read the lesson: <b>cover the right column, say the answer aloud, then check</b>.</p>
             <div class="table-wrap"><table class="plain"><tr><th>Card</th><th>The answer in one line</th></tr>
             <tr><td>Biggest without <code>max()</code></td><td><code>top = nums[0]</code>, then <code>if x &gt; top: top = x</code></td></tr>
             <tr><td>print vs return</td><td>print = the LED (shows). return = the output pin (hands the value back).</td></tr>
             <tr><td>Parameter vs argument</td><td><code>def f(<b>a</b>)</code> a is the parameter. <code>f(<b>5</b>)</code> 5 is the argument.</td></tr>
             <tr><td>Add to the end of a list</td><td><code>items.append(x)</code></td></tr>
             <tr><td>Why dicts in interviews</td><td>They find a key in <b>one step</b>, instead of scanning the whole list.</td></tr>
             <tr><td>Return two values</td><td><code>return lo, hi</code> and <code>low, high = f(nums)</code></td></tr>
             <tr><td>Letter or digit?</td><td><code>ch.isalnum()</code></td></tr>
             <tr><td>Two Sum: what to look up</td><td><code>target - n</code>, asked <b>before</b> writing <code>n</code> down</td></tr>
             <tr><td>5 steps to read a LeetCode problem</td><td><b>I</b>nput, <b>O</b>utput, <b>E</b>xamples by hand, <b>B</b>rute force, then <b>I</b>mprove. (IOEBI: "In Order, Examine Before Improving")</td></tr>
             <tr><td>Rows of text in nested loops</td><td>The row restarts <b>inside the outer loop</b>; the list of rows starts once, above.</td></tr></table></div>` },
  ],
  practice: [
    { id: 'd171e1', title: 'Flatten a grid',
      prompt: `<p>Write <code>flatten(grid)</code>, which returns all the items of a list of lists as one flat list, row by row. Use a comprehension with <b>two</b> <code>for</code> parts.</p><p>[[1, 2], [3], [4, 5, 6]] → [1, 2, 3, 4, 5, 6]</p><p>Do the long-hand version on paper first, then move the <code>append</code> part to the front.</p>`,
      starter: `def flatten(grid):
    pass
`,
      tests: [
        { name: '[[1, 2], [3], [4, 5, 6]] → [1, 2, 3, 4, 5, 6]', code: `__check(flatten([[1, 2], [3], [4, 5, 6]]), [1, 2, 3, 4, 5, 6])` },
        { name: 'Empty rows are fine: [[], [1]] → [1]', code: `__check(flatten([[], [1]]), [1])` },
        { name: 'Empty → []', code: `__check(flatten([]), [])` },
        { name: 'Two fors, no append', code: `assert "append" not in __code__ and __code__.count(" for ") >= 2, "use one comprehension with two for-parts"` },
      ],
      hints: ['Long-hand: <code>for row in grid:</code> then <code>for x in row:</code> then <code>flat.append(x)</code>.', 'Move <code>x</code> to the front, keep the two <code>for</code> parts in the same order: <code>[x for row in grid for x in row]</code>.'],
      solution: `def flatten(grid):
    return [x for row in grid for x in row]` },
    { id: 'd171e2', title: 'All pairs from two lists',
      prompt: `<p>Write <code>all_pairs(a, b)</code>, which returns a list of tuples <code>(x, y)</code> with every <code>x</code> from <code>a</code> paired with every <code>y</code> from <code>b</code>. Go through <code>a</code> in the <b>outer</b> position.</p><p>([1, 2], ["a", "b"]) → [(1, "a"), (1, "b"), (2, "a"), (2, "b")]</p>`,
      starter: `def all_pairs(a, b):
    pass
`,
      tests: [
        { name: '([1, 2], ["a", "b"])', code: `__check(all_pairs([1, 2], ["a", "b"]), [(1, "a"), (1, "b"), (2, "a"), (2, "b")])` },
        { name: 'One item each', code: `__check(all_pairs([5], [6]), [(5, 6)])` },
        { name: 'An empty list → []', code: `__check(all_pairs([1, 2], []), [])` },
        { name: 'Two fors, no append', code: `assert "append" not in __code__ and __code__.count(" for ") >= 2, "use one comprehension with two for-parts"` },
      ],
      hints: ['Long-hand: <code>for x in a:</code> (outer), <code>for y in b:</code> (inner), <code>pairs.append((x, y))</code>.', '<code>[(x, y) for x in a for y in b]</code>. The first <code>for</code> is the slow one.'],
      solution: `def all_pairs(a, b):
    return [(x, y) for x in a for y in b]` },
    { id: 'd171e3', title: 'Times table as rows',
      prompt: `<p>Write <code>times_rows(n)</code>, which returns a list of <code>n</code> rows (lists), where row <code>i</code> holds <code>i × 1</code> up to <code>i × n</code>. Use a <b>bracket inside a bracket</b>.</p><p>n = 3 → [[1, 2, 3], [2, 4, 6], [3, 6, 9]]</p>`,
      starter: `def times_rows(n):
    pass
`,
      tests: [
        { name: 'n=3', code: `__check(times_rows(3), [[1, 2, 3], [2, 4, 6], [3, 6, 9]])` },
        { name: 'n=1 → [[1]]', code: `__check(times_rows(1), [[1]])` },
        { name: 'n=0 → []', code: `__check(times_rows(0), [])` },
        { name: 'No append', code: `assert "append" not in __code__, "use a comprehension"` },
      ],
      hints: ['The inner bracket builds <b>one row</b>: <code>[i * j for j in range(1, n + 1)]</code>.', 'The outer bracket collects the rows: <code>[[i * j for j in range(1, n + 1)] for i in range(1, n + 1)]</code>.'],
      solution: `def times_rows(n):
    return [[i * j for j in range(1, n + 1)] for i in range(1, n + 1)]` },
    { id: 'd171e4', title: 'Even numbers in a grid',
      prompt: `<p>Write <code>evens_in_grid(grid)</code>, which returns all the <b>even</b> numbers from a list of lists, row by row. A filter goes at the very end.</p><p>[[1, 2], [3, 4], [6]] → [2, 4, 6]</p>`,
      starter: `def evens_in_grid(grid):
    pass
`,
      tests: [
        { name: '[[1, 2], [3, 4], [6]] → [2, 4, 6]', code: `__check(evens_in_grid([[1, 2], [3, 4], [6]]), [2, 4, 6])` },
        { name: 'None → []', code: `__check(evens_in_grid([[1, 3], [5]]), [])` },
        { name: 'Empty → []', code: `__check(evens_in_grid([]), [])` },
      ],
      hints: ['Start from the flatten line: <code>[x for row in grid for x in row]</code>.', 'Add the filter at the <b>end</b>: <code>if x % 2 == 0</code>.'],
      solution: `def evens_in_grid(grid):
    return [x for row in grid for x in row if x % 2 == 0]` },
    { id: 'd171e5', title: 'Weave two lists',
      prompt: `<p>Write <code>interleave(a, b)</code>, which weaves two lists of the <b>same length</b>: first of <code>a</code>, first of <code>b</code>, second of <code>a</code>, and so on. (It is the Shuffle the Array idea with two separate lists.)</p><p>([1, 2, 3], [4, 5, 6]) → [1, 4, 2, 5, 3, 6]</p>`,
      starter: `def interleave(a, b):
    pass
`,
      tests: [
        { name: '([1, 2, 3], [4, 5, 6]) → [1, 4, 2, 5, 3, 6]', code: `__check(interleave([1, 2, 3], [4, 5, 6]), [1, 4, 2, 5, 3, 6])` },
        { name: 'One each: ([9], [8]) → [9, 8]', code: `__check(interleave([9], [8]), [9, 8])` },
        { name: 'Empty → []', code: `__check(interleave([], []), [])` },
      ],
      hints: ['It is a <b>build</b>: loop over the positions <code>for i in range(len(a)):</code> and append two things per lap: <code>a[i]</code> and <code>b[i]</code>.', 'One-line version, once the long one passes: <code>[x for i in range(len(a)) for x in (a[i], b[i])]</code>. The inner <code>for</code> walks over the pair.'],
      solution: `def interleave(a, b):
    result = []
    for i in range(len(a)):
        result.append(a[i])
        result.append(b[i])
    return result` },
  ],
  challenge: {
    id: 'd171c', title: 'Concatenation of Array',
    leetcode: { num: 1929, difficulty: 'Easy', url: 'https://leetcode.com/problems/concatenation-of-array/' },
    prompt: `<p>Return a list that is <code>nums</code> followed by <code>nums</code> again (length <code>2n</code>).</p><p><b>Example:</b> [1, 2, 1] → [1, 2, 1, 1, 2, 1].</p><p>Write it long-hand with <b>two nested loops</b> (outer: do it twice; inner: each item) and then shrink it with the rule from the lesson. <code>nums + nums</code> also works, but practise the loops first.</p>`,
    starter: `class Solution:
    def getConcatenation(self, nums: List[int]) -> List[int]:
        pass
`,
    tests: [
      { name: '[1, 2, 1] → [1, 2, 1, 1, 2, 1]', code: `__check(Solution().getConcatenation([1, 2, 1]), [1, 2, 1, 1, 2, 1])` },
      { name: '[1, 3, 2, 1] → [1, 3, 2, 1, 1, 3, 2, 1]', code: `__check(Solution().getConcatenation([1, 3, 2, 1]), [1, 3, 2, 1, 1, 3, 2, 1])` },
      { name: 'One item: [7] → [7, 7]', code: `__check(Solution().getConcatenation([7]), [7, 7])` },
    ],
    hints: ['A <b>build</b> with two levels: the outer loop runs <b>2 times</b> (<code>for _ in range(2):</code>), the inner loop walks over <code>nums</code>.', 'Long-hand: <code>ans = []</code> above; <code>for _ in range(2): for x in nums: ans.append(x)</code>; <code>return ans</code>.', 'Short: <code>[x for _ in range(2) for x in nums]</code>. The first <code>for</code> is the slow one.'],
    solution: `class Solution:
    def getConcatenation(self, nums: List[int]) -> List[int]:
        ans = []
        for _ in range(2):
            for x in nums:
                ans.append(x)
        return ans`,
    approach: 'Pattern: <b>build</b>, with a loop inside a loop. If you can write the long-hand one and then produce the one-liner by moving <code>x</code> to the front, you have the rule. (<code>_</code> is just a name for "a loop counter I don\'t use".) Submit it on LeetCode.',
  },
  cards: [
    { q: 'In a comprehension with two <code>for</code> parts, which one is the outer loop?', a: 'The <b>first</b> <code>for</code> is the outer (slow) loop. The parts keep the same order as the long-hand loops, top to bottom → left to right.' },
    { q: 'How do you turn nested loops with <code>append</code> into a comprehension?', a: '1) Write the long-hand loops. 2) Move the appended item to the front of the brackets. 3) Keep the <code>for</code> parts in the same order. A filter <code>if</code> goes at the very end.' },
    { q: 'Two <code>for</code>s in one bracket versus a bracket inside a bracket?', a: 'Two fors in one bracket → one <b>flat</b> list. A bracket inside a bracket → a <b>list of lists</b> (the inner bracket builds one row).' },
    { q: 'What are the 5 steps for reading a LeetCode problem?', a: '<b>I</b>nput, <b>O</b>utput, <b>E</b>xamples by hand, <b>B</b>rute force first, then <b>I</b>mprove (often with a dict or set). "In Order, Examine Before Improving".' },
    { q: 'Building rows of text in a nested loop: where does the row start?', a: '<b>Inside</b> the outer loop (a fresh row for each lap). The list of all rows starts <b>once</b>, above everything.' },
  ],
  reflect: 'Could you produce the one-liner from the long-hand loops, or did you only manage to read it? Which of the ten cards in the sheet could you say aloud before looking at the right column?',
},
{
  id: 18, week: 3, minutes: 45,
  title: 'Slicing and searching text',
  goal: 'Cut text with slices, search it with find and count, and walk it from both ends. These are the string moves behind many interview problems.',
  ee: 'A slice is a <b>window</b> on a signal: start sample, end sample (not included), optional step. <code>s[2:5]</code> grabs samples 2, 3 and 4. A negative index counts from the end, like reading a buffer backwards.',
  learn: [
    { h: 'Indexes and slices ⭐',
      html: `<p><b>Hook:</b> a slice <code>s[a:b]</code> <b>includes a and excludes b</b>, exactly like <code>range(a, b)</code>. Leaving a side empty means "from the start" or "to the end". Negative numbers count from the end: <code>s[-1]</code> is the last character.</p>
             <div class="table-wrap"><table class="plain"><tr><th>Write</th><th>On "python"</th><th>Meaning</th></tr>
             <tr><td><code>s[0]</code></td><td>p</td><td>first character</td></tr>
             <tr><td><code>s[-1]</code></td><td>n</td><td>last character</td></tr>
             <tr><td><code>s[1:4]</code></td><td>yth</td><td>positions 1, 2, 3</td></tr>
             <tr><td><code>s[:2]</code></td><td>py</td><td>the first 2</td></tr>
             <tr><td><code>s[2:]</code></td><td>thon</td><td>everything from position 2</td></tr>
             <tr><td><code>s[::-1]</code></td><td>nohtyp</td><td>reversed</td></tr>
             <tr><td><code>s[::2]</code></td><td>pto</td><td>every second character</td></tr></table></div>`,
      code: `s = "python"
print(s[0], s[-1])
print(s[1:4], s[:2], s[2:])
print(s[::-1], s[::2])
print(len(s[1:4]))        # b - a characters` },
    { h: 'Strings cannot be edited: build a new one',
      html: `<p>You cannot change one character in place (<code>s[0] = "X"</code> gives an error). Instead, <b>build a new string</b> from slices and pieces. Slicing makes this easy: take the part before, add the new bit, add the part after.</p>`,
      code: `s = "python"
t = "J" + s[1:]               # replace the first letter
print(t)

k = 2
rotated = s[k:] + s[:k]       # move the first k letters to the back
print(rotated)

print(s[:3] + "-" + s[3:])    # insert a dash at position 3` },
    { h: 'Searching: in, find, startswith, replace',
      html: `<p>These ask questions about the text. Notice what each one <b>returns</b>:</p>
             <ul class="clean"><li><code>"yth" in s</code> → <code>True</code> or <code>False</code></li>
             <li><code>s.find("yth")</code> → the <b>index</b> where it starts, or <code>-1</code> if missing</li>
             <li><code>s.startswith("py")</code>, <code>s.endswith("on")</code> → True / False</li>
             <li><code>s.replace("t", "T")</code> → a <b>new</b> string (the original is unchanged)</li>
             <li><code>s.count("o")</code> → how many times (non-overlapping)</li></ul>`,
      code: `s = "banana"
print("nan" in s, s.find("nan"), s.find("xyz"))
print(s.startswith("ban"), s.endswith("na"))
print(s.replace("a", "o"), s)
print(s.count("ana"))           # 1: counting skips overlaps` },
    { h: 'Windows: check every slice',
      html: `<p>To search by hand (for example, count overlapping matches), slide a window of the right size along the text. For a word of length <code>k</code>, the window starts at positions <code>0 … len(s) - k</code>.</p>`,
      code: `s = "aaaa"
sub = "aa"
k = len(sub)
count = 0
for i in range(len(s) - k + 1):    # +1 so the last window is included
    if s[i:i + k] == sub:
        count += 1
print(count)                       # 3 windows: overlaps counted`,
      after: `<p>Same <code>+ 1</code> you learned for <code>range(1, n + 1)</code>: you want the last valid start position <b>included</b>.</p>` },
    { h: 'Two ends at once',
      html: `<p>To check a palindrome <b>without reversing</b>, compare the character at position <code>i</code> with the one at <code>-1 - i</code> and stop in the middle. This is a first taste of the <b>two pointers</b> idea from Week 8.</p>`,
      code: `def is_pal(s):
    for i in range(len(s) // 2):      # only the first half needs checking
        if s[i] != s[-1 - i]:
            return False              # early "no"
    return True                       # "yes" only after everyone is checked

print(is_pal("level"), is_pal("abca"), is_pal(""))` },
  ],
  practice: [
    { id: 'd18e1', title: 'Rotate left',
      prompt: `<p>Write <code>rotate_left(s, k)</code>, which moves the first <code>k</code> characters to the end. <code>k</code> is between 0 and <code>len(s)</code>.</p><p>("abcdef", 2) → "cdefab"</p>`,
      starter: `def rotate_left(s, k):
    pass
`,
      tests: [
        { name: '("abcdef", 2) → "cdefab"', code: `__check(rotate_left("abcdef", 2), "cdefab")` },
        { name: 'k = 0 → unchanged', code: `__check(rotate_left("abc", 0), "abc")` },
        { name: 'k = length → unchanged', code: `__check(rotate_left("abc", 3), "abc")` },
        { name: 'Empty → ""', code: `__check(rotate_left("", 0), "")` },
      ],
      hints: ['Two slices: the part <b>from k to the end</b> and the part <b>before k</b>.', '<code>return s[k:] + s[:k]</code>'],
      solution: `def rotate_left(s, k):
    return s[k:] + s[:k]` },
    { id: 'd18e2', title: 'Count overlapping matches',
      prompt: `<p>Write <code>count_overlaps(s, sub)</code>, which counts how many times <code>sub</code> appears in <code>s</code>, <b>including overlapping</b> matches. Slide a window; don't use <code>.count()</code>.</p><p>("aaaa", "aa") → 3. ("banana", "ana") → 2.</p>`,
      starter: `def count_overlaps(s, sub):
    pass
`,
      tests: [
        { name: '("aaaa", "aa") → 3', code: `__check(count_overlaps("aaaa", "aa"), 3)` },
        { name: '("banana", "ana") → 2', code: `__check(count_overlaps("banana", "ana"), 2)` },
        { name: 'Not found → 0', code: `__check(count_overlaps("hello", "xyz"), 0)` },
        { name: 'Sub longer than s → 0', code: `__check(count_overlaps("ab", "abc"), 0)` },
        { name: 'No .count()', code: `assert ".count(" not in __code__, "slide a window instead of using .count()"` },
      ],
      hints: ['START: <code>count = 0</code>. The window has length <code>k = len(sub)</code>. Start positions: <code>range(len(s) - k + 1)</code>.', '<code>if s[i:i + k] == sub: count += 1</code>. Return after the loop. (If <code>sub</code> is longer than <code>s</code> the range is empty, so you get 0.)'],
      solution: `def count_overlaps(s, sub):
    k = len(sub)
    count = 0
    for i in range(len(s) - k + 1):
        if s[i:i + k] == sub:
            count += 1
    return count` },
    { id: 'd18e3', title: 'Palindrome from both ends',
      prompt: `<p>Write <code>is_palindrome_ends(s)</code>, which returns <code>True</code> if <code>s</code> reads the same forwards and backwards. Compare characters from <b>both ends</b>: don't reverse the string.</p><p>"level" → True. "abca" → False.</p>`,
      starter: `def is_palindrome_ends(s):
    pass
`,
      tests: [
        { name: '"level" → True', code: `__check(is_palindrome_ends("level"), True)` },
        { name: '"abca" → False', code: `__check(is_palindrome_ends("abca"), False)` },
        { name: 'Even length: "abba" → True', code: `__check(is_palindrome_ends("abba"), True)` },
        { name: 'Empty and single: "" and "x" → True', code: `__check((is_palindrome_ends(""), is_palindrome_ends("x")), (True, True))` },
        { name: 'No reversing', code: `assert "[::-1]" not in __code__ and not __calls("reversed"), "compare from both ends instead of reversing"` },
      ],
      hints: ['You only need to check the <b>first half</b>: <code>for i in range(len(s) // 2):</code>.', '<code>if s[i] != s[-1 - i]: return False</code> inside the loop. <code>return True</code> after the loop.'],
      solution: `def is_palindrome_ends(s):
    for i in range(len(s) // 2):
        if s[i] != s[-1 - i]:
            return False
    return True` },
    { id: 'd18e4', title: 'Reverse the order of the words',
      prompt: `<p>Write <code>reverse_words(s)</code>, which returns the words in reverse order, separated by single spaces. Extra spaces at the ends or in between should disappear.</p><p>"the sky is blue" → "blue is sky the"</p>`,
      starter: `def reverse_words(s):
    pass
`,
      tests: [
        { name: '"the sky is blue" → "blue is sky the"', code: `__check(reverse_words("the sky is blue"), "blue is sky the")` },
        { name: 'Extra spaces: "  hello   world " → "world hello"', code: `__check(reverse_words("  hello   world "), "world hello")` },
        { name: 'One word', code: `__check(reverse_words("hi"), "hi")` },
        { name: 'Empty → ""', code: `__check(reverse_words(""), "")` },
      ],
      hints: ['Plan: <b>split</b> into words (<code>s.split()</code> ignores extra spaces), reverse the list, <b>join</b> with a space.', '<code>words = s.split()</code>, then <code>" ".join(words[::-1])</code>.'],
      solution: `def reverse_words(s):
    words = s.split()
    return " ".join(words[::-1])` },
  ],
  challenge: {
    id: 'd18c', title: 'Reverse Words in a String III',
    leetcode: { num: 557, difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-words-in-a-string-iii/' },
    prompt: `<p>Reverse the characters of <b>each word</b>, but keep the words in their original order. Words are separated by a single space.</p><p><b>Example:</b> "Let's take LeetCode contest" → "s'teL ekat edoCteeL tsetnoc".</p><p>Plan first: <i>split → build a list of reversed words → join</i>. Which two skills from today do you combine?</p>`,
    starter: `class Solution:
    def reverseWords(self, s: str) -> str:
        pass
`,
    tests: [
      { name: '"Let\'s take LeetCode contest"', code: `__check(Solution().reverseWords("Let's take LeetCode contest"), "s'teL ekat edoCteeL tsetnoc")` },
      { name: '"Mr Ding" → "rM gniD"', code: `__check(Solution().reverseWords("Mr Ding"), "rM gniD")` },
      { name: 'One word: "a" → "a"', code: `__check(Solution().reverseWords("a"), "a")` },
      { name: 'One longer word: "abc" → "cba"', code: `__check(Solution().reverseWords("abc"), "cba")` },
    ],
    hints: ['Split the sentence into words. Build a new list with each word <b>reversed</b> (<code>w[::-1]</code>), then glue the list back with <code>" ".join(...)</code>.', '<code>result = []</code>, <code>for w in s.split():</code>, <code>result.append(w[::-1])</code>, then <code>return " ".join(result)</code>.', 'Short version (Day 17): <code>return " ".join([w[::-1] for w in s.split()])</code>.'],
    solution: `class Solution:
    def reverseWords(self, s: str) -> str:
        result = []
        for w in s.split():
            result.append(w[::-1])
        return " ".join(result)`,
    approach: 'Pattern: <b>build</b> (one reversed word per word), wrapped in <b>split … join</b>. The slice <code>[::-1]</code> does the reversing. Compare with <code>reverse_words</code> in the exercises: there you reversed the <b>list</b>, here you reverse <b>each item</b>. Submit it on LeetCode.',
  },
  cards: [
    { q: 'Does a slice <code>s[a:b]</code> include <code>a</code> and <code>b</code>?', a: 'It includes <code>a</code> and <b>excludes</b> <code>b</code>, like <code>range(a, b)</code>. The length is <code>b - a</code>.' },
    { q: 'How do you reverse a string, and how do you get its last character?', a: 'Reverse: <code>s[::-1]</code>. Last character: <code>s[-1]</code>.' },
    { q: 'What does <code>s.find("x")</code> return when "x" is not there?', a: '<code>-1</code>. (When found, it returns the <b>index</b> where it starts.)' },
    { q: 'Can you change one character of a string in place?', a: 'No, strings cannot be edited. Build a new string from slices: <code>"J" + s[1:]</code>.' },
    { q: 'How do you check a palindrome from both ends, and why only half?', a: 'Compare <code>s[i]</code> with <code>s[-1 - i]</code> for <code>i</code> in <code>range(len(s) // 2)</code>. The second half is the same pairs again.' },
  ],
  reflect: 'Which slice did you have to work out on paper (the end position, the step, the negative index)? Which exercise could you have solved with a built-in, and why did we avoid it?',
},
{
  id: 19, week: 3, minutes: 50,
  title: 'Characters as numbers, and looking at the next item',
  goal: 'Turn letters into numbers with ord and chr, use a list as a tiny lookup table, and safely compare each item with the next one.',
  ee: 'To a computer, a letter is just a <b>code on a bus</b>. <code>"a"</code> is 97, <code>"b"</code> is 98, and so on. Shifting letters is addition, and wrapping around the alphabet is a <b>modulo-26 counter</b>, like a counter that rolls over.',
  learn: [
    { h: 'ord and chr ⭐',
      html: `<p><code>ord("a")</code> gives the number of a character (97). <code>chr(97)</code> turns a number back into a character. Letters are in order, so <code>ord("c") - ord("a")</code> is 2: <b>the position of a letter in the alphabet</b>, counting from 0.</p>`,
      code: `print(ord("a"), ord("b"), ord("z"))
print(chr(97), chr(100))
print(ord("c") - ord("a"))       # 2: position of c
print(chr(ord("a") + 5))         # f: five letters after a

for ch in "cab":
    print(ch, ord(ch) - ord("a"))` },
    { h: 'A list as a tiny dictionary',
      html: `<p>For lowercase letters there are exactly 26 possible keys, so a <b>list of 26 counters</b> works like a dict: slot <code>0</code> is for "a", slot <code>1</code> for "b". The slot number comes from <code>ord(ch) - ord("a")</code>.</p>
             <p>Dict or list? Both work. The dict is more general; the 26-list is shorter to compare and a bit faster.</p>`,
      code: `counts = [0] * 26
for ch in "banana":
    counts[ord(ch) - ord("a")] += 1
print(counts[:3])              # a, b, c
print(counts[0], counts[1], counts[13])   # a, b, n

# the same with a dict
d = {}
for ch in "banana":
    d[ch] = d.get(ch, 0) + 1
print(d)` },
    { h: 'Shifting letters and wrapping with %',
      html: `<p>To shift a letter forward by <code>k</code>: turn it into a position, add <code>k</code>, <b>wrap with <code>% 26</code></b>, and turn it back. The <code>%</code> is the rollover: position 26 becomes 0 again.</p>
             <div class="table-wrap"><table class="plain"><tr><th>letter</th><th>position</th><th>+ 3</th><th>% 26</th><th>new letter</th></tr>
             <tr><td>b</td><td>1</td><td>4</td><td>4</td><td>e</td></tr>
             <tr><td>y</td><td>24</td><td>27</td><td>1</td><td>b</td></tr></table></div>`,
      code: `def shift(ch, k):
    pos = ord(ch) - ord("a")
    new_pos = (pos + k) % 26
    return chr(new_pos + ord("a"))

print(shift("b", 3), shift("y", 3), shift("z", 1))` },
    { h: 'Looking at the next item (safely)',
      html: `<p>Some problems compare each item with the <b>next</b> one. The danger is the last item: it has no next one, and <code>nums[i + 1]</code> would crash. Two safe ways:</p>
             <ul class="clean"><li><b>Stop one early:</b> <code>for i in range(len(nums) - 1):</code></li>
             <li><b>Guard it:</b> <code>if i + 1 &lt; len(nums) and ...</code>. The <code>and</code> checks the first part first, so the crash never happens.</li></ul>`,
      code: `nums = [1, 3, 2, 4, 6]

rises = 0
for i in range(len(nums) - 1):        # last item has no "next"
    if nums[i] < nums[i + 1]:
        rises += 1
print(rises)

# the guard version
for i in range(len(nums)):
    if i + 1 < len(nums) and nums[i] < nums[i + 1]:
        print("rise at", i)` },
    { h: 'A lookup table plus the next item',
      html: `<p>You often combine a <b>dict as a lookup table</b> with the "next item" check. For example, a code where some symbols mean <i>add</i> normally, but mean <i>subtract</i> when a bigger one follows. The decision for each position is: <b>compare this value with the next value</b>.</p>`,
      code: `values = {"a": 1, "b": 10, "c": 100}

def read(s):
    total = 0
    for i in range(len(s)):
        v = values[s[i]]
        if i + 1 < len(s) and v < values[s[i + 1]]:
            total -= v          # smaller before bigger: subtract
        else:
            total += v
    return total

print(read("ab"), read("ba"), read("cab"))   # 9, 11, 109` },
  ],
  practice: [
    { id: 'd19e1', title: 'Letter counts in a list',
      prompt: `<p>Write <code>letter_counts(s)</code>, which returns a list of 26 numbers: how many times each lowercase letter appears in <code>s</code>. Position 0 is for "a", position 1 for "b", and so on. Use <code>ord</code>. Ignore anything that is not a lowercase letter.</p><p>"abca" → [2, 1, 1, 0, 0, …, 0]</p>`,
      starter: `def letter_counts(s):
    pass
`,
      tests: [
        { name: '"abca" → a:2, b:1, c:1', code: `r = letter_counts("abca")\n__check((len(r), r[0], r[1], r[2], sum(r)), (26, 2, 1, 1, 4))` },
        { name: 'Empty → 26 zeros', code: `__check(letter_counts(""), [0] * 26)` },
        { name: 'Last letter: "zz" → z:2', code: `r = letter_counts("zz")\n__check((r[25], sum(r)), (2, 2))` },
        { name: 'Ignores spaces and capitals: "a b A" → a:1, b:1', code: `r = letter_counts("a b A")\n__check((r[0], r[1], sum(r)), (1, 1, 2))` },
        { name: 'Uses ord', code: `assert __calls("ord"), "use ord(ch) - ord(\\"a\\") for the slot"` },
      ],
      hints: ['START: <code>counts = [0] * 26</code> above the loop.', 'For each <code>ch</code>: if it is between "a" and "z" (<code>"a" &lt;= ch &lt;= "z"</code>), then <code>counts[ord(ch) - ord("a")] += 1</code>. Return <code>counts</code>.'],
      solution: `def letter_counts(s):
    counts = [0] * 26
    for ch in s:
        if "a" <= ch <= "z":
            counts[ord(ch) - ord("a")] += 1
    return counts` },
    { id: 'd19e2', title: 'Caesar shift',
      prompt: `<p>Write <code>caesar(s, k)</code>, which shifts every lowercase letter forward by <code>k</code> places, wrapping from "z" back to "a". Leave everything else (spaces, punctuation) unchanged.</p><p>("abc", 1) → "bcd". ("xyz", 3) → "abc". ("hi there", 2) → "jk vjgtg".</p>`,
      starter: `def caesar(s, k):
    pass
`,
      tests: [
        { name: '("abc", 1) → "bcd"', code: `__check(caesar("abc", 1), "bcd")` },
        { name: 'Wraps: ("xyz", 3) → "abc"', code: `__check(caesar("xyz", 3), "abc")` },
        { name: 'Keeps other characters: ("hi there", 2) → "jk vjgtg"', code: `__check(caesar("hi there", 2), "jk vjgtg")` },
        { name: 'k = 0 and k = 26 change nothing', code: `__check((caesar("abc", 0), caesar("abc", 26)), ("abc", "abc"))` },
        { name: 'Empty → ""', code: `__check(caesar("", 5), "")` },
      ],
      hints: ['A text accumulator: <code>result = ""</code>. For each <code>ch</code>: letters get shifted, anything else is added as it is.', 'For a letter: <code>pos = ord(ch) - ord("a")</code>, then <code>new_pos = (pos + k) % 26</code>, then <code>result += chr(new_pos + ord("a"))</code>.'],
      solution: `def caesar(s, k):
    result = ""
    for ch in s:
        if "a" <= ch <= "z":
            pos = ord(ch) - ord("a")
            result += chr((pos + k) % 26 + ord("a"))
        else:
            result += ch
    return result` },
    { id: 'd19e3', title: 'Count the rises',
      prompt: `<p>Write <code>count_rises(nums)</code>, which counts the places where a number is <b>smaller than the one right after it</b>.</p><p>[1, 3, 2, 4, 6] → 3 (1&lt;3, 2&lt;4, 4&lt;6)</p>`,
      starter: `def count_rises(nums):
    pass
`,
      tests: [
        { name: '[1, 3, 2, 4, 6] → 3', code: `__check(count_rises([1, 3, 2, 4, 6]), 3)` },
        { name: 'Falling: [3, 2, 1] → 0', code: `__check(count_rises([3, 2, 1]), 0)` },
        { name: 'Equal does not count: [2, 2] → 0', code: `__check(count_rises([2, 2]), 0)` },
        { name: 'One item and empty → 0', code: `__check((count_rises([5]), count_rises([])), (0, 0))` },
      ],
      hints: ['START: <code>count = 0</code>. The last item has no "next", so stop one early: <code>for i in range(len(nums) - 1):</code>.', '<code>if nums[i] &lt; nums[i + 1]: count += 1</code>. Return after the loop. (For an empty list, <code>range(-1)</code> is simply empty.)'],
      solution: `def count_rises(nums):
    count = 0
    for i in range(len(nums) - 1):
        if nums[i] < nums[i + 1]:
            count += 1
    return count` },
    { id: 'd19e4', title: 'Is it a pangram?',
      prompt: `<p>Write <code>is_pangram(s)</code>, which returns <code>True</code> if the lowercase text contains <b>every letter from a to z</b> at least once. Ignore spaces and other characters. (LeetCode #1832.)</p><p>"thequickbrownfoxjumpsoverthelazydog" → True. "leetcode" → False.</p>`,
      starter: `def is_pangram(s):
    pass
`,
      tests: [
        { name: 'The classic sentence → True', code: `__check(is_pangram("thequickbrownfoxjumpsoverthelazydog"), True)` },
        { name: 'With spaces → True', code: `__check(is_pangram("the quick brown fox jumps over the lazy dog"), True)` },
        { name: '"leetcode" → False', code: `__check(is_pangram("leetcode"), False)` },
        { name: 'One letter missing → False', code: `__check(is_pangram("abcdefghijklmnopqrstuvwxy"), False)` },
        { name: 'Empty → False', code: `__check(is_pangram(""), False)` },
      ],
      hints: ['Which pattern is it? "Have I seen each letter?" is <b>seen</b>. A set remembers the letters: <code>seen = set()</code>.', 'Add each letter that is between "a" and "z" to the set. At the end, a pangram has <b>26</b> different letters: <code>return len(seen) == 26</code>.'],
      solution: `def is_pangram(s):
    seen = set()
    for ch in s:
        if "a" <= ch <= "z":
            seen.add(ch)
    return len(seen) == 26` },
  ],
  challenge: {
    id: 'd19c', title: 'Roman to Integer',
    leetcode: { num: 13, difficulty: 'Easy', url: 'https://leetcode.com/problems/roman-to-integer/' },
    prompt: `<p>Roman numerals use these values: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Normally you add them from left to right (<code>VIII</code> = 8). But when a <b>smaller symbol comes before a bigger one</b>, you <b>subtract</b> the smaller one (<code>IV</code> = 4, <code>IX</code> = 9, <code>XL</code> = 40, <code>CM</code> = 900). Convert a Roman numeral to an integer.</p><p><b>Examples:</b> "III" → 3. "LVIII" → 58. "MCMXCIV" → 1994 (1000 + (1000-100) + (100-10) + (5-1)).</p><p>Plan: <i>what is the lookup table? what do you compare each symbol with?</i></p>`,
    starter: `class Solution:
    def romanToInt(self, s: str) -> int:
        pass
`,
    tests: [
      { name: '"III" → 3', code: `__check(Solution().romanToInt("III"), 3)` },
      { name: '"LVIII" → 58', code: `__check(Solution().romanToInt("LVIII"), 58)` },
      { name: '"MCMXCIV" → 1994', code: `__check(Solution().romanToInt("MCMXCIV"), 1994)` },
      { name: '"IV" → 4 and "IX" → 9', code: `__check((Solution().romanToInt("IV"), Solution().romanToInt("IX")), (4, 9))` },
      { name: '"XL" → 40', code: `__check(Solution().romanToInt("XL"), 40)` },
      { name: '"CDXLIV" → 444', code: `__check(Solution().romanToInt("CDXLIV"), 444)` },
    ],
    hints: ['A <b>dict</b> is the lookup table: <code>values = {"I": 1, "V": 5, ...}</code>. START with <code>total = 0</code>.', 'Loop over positions: <code>for i in range(len(s)):</code>. For each symbol, compare its value with the value of the <b>next</b> symbol.', 'If there is a next symbol and <code>values[s[i]] &lt; values[s[i + 1]]</code>, then <code>total -= values[s[i]]</code>. Otherwise <code>total += values[s[i]]</code>. Guard with <code>i + 1 &lt; len(s)</code> first.'],
    solution: `class Solution:
    def romanToInt(self, s: str) -> int:
        values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
        total = 0
        for i in range(len(s)):
            v = values[s[i]]
            if i + 1 < len(s) and v < values[s[i + 1]]:
                total -= v
            else:
                total += v
        return total`,
    approach: 'Patterns: <b>dict as a lookup table</b> + <b>accumulator</b> + <b>look at the next item with a guard</b>. The rule "smaller before bigger means subtract" is just an <code>if</code> comparing <code>v</code> with the next value. Do one example by hand first (MCMXCIV), as in Lab L. Submit it on LeetCode.',
  },
  cards: [
    { q: 'What do <code>ord</code> and <code>chr</code> do?', a: '<code>ord("a")</code> turns a character into its number (97). <code>chr(97)</code> turns the number back into a character.' },
    { q: 'How do you get the position of a lowercase letter in the alphabet (0 to 25)?', a: '<code>ord(ch) - ord("a")</code>. ("a" → 0, "z" → 25.)' },
    { q: 'Why <code>% 26</code> when shifting letters?', a: 'It wraps around: position 26 becomes 0 again, like a counter that rolls over. <code>(pos + k) % 26</code>.' },
    { q: 'How do you compare an item with the next one without crashing on the last item?', a: 'Stop one early (<code>range(len(nums) - 1)</code>), or guard it: <code>if i + 1 &lt; len(nums) and ...</code>.' },
    { q: 'Roman numerals: when do you subtract a symbol?', a: 'When its value is <b>smaller than the next symbol\'s value</b> (IV = 4). Otherwise you add it.' },
  ],
  reflect: 'Did you write the 5-step reading (input, output, examples, brute force, improve) for Roman to Integer before coding? What was the lookup table and what did you compare each symbol with? Which exercise made ord and chr finally make sense?',
}
);

// Week 3, part 4: written 2026-12-18 from the Lab M, Day 18 and Day 19 reflections.
// Streak 15, 32/32 done, hints are mostly 2 per exercise now. Gaps this time:
//   - slices like s[i:i] and s[i:i+k] ("had to open a browser tab")
//   - the chained check "a" <= ch <= "z" was new
//   - "two things per lap" (Weave two lists) felt confusing
//   - letters-as-numbers exercises still needed hints
// Lab N  (id 19.1): slices, windows and chained checks.
// Day 20 (id 20):   loop tools: zip, any / all, sum over a comprehension, sorted.
// Day 21 (id 21):   Week 3 mastery check.
// Add <script src="curriculum/week3d.js"></script> after week3c.js in index.html.
window.LANGKAH.days.push(
{
  id: 19.1, week: 3, minutes: 40, label: 'Lab N', short: 'N',
  title: 'Lab N: Slices, windows and chained checks',
  goal: 'Make slices like s[i:i+k] feel obvious by picturing the gaps between letters, use a chained check like "a" <= ch <= "z" on purpose, and practise putting two or three things into a list on each lap.',
  ee: 'A slice is a <b>window on a signal</b>. The numbers in <code>s[a:b]</code> are <b>cut marks between samples</b>, not the samples themselves. Cut at the same place twice and the window is empty: nothing between the marks.',
  learn: [
    { h: 'Slice numbers are the gaps between letters ⭐',
      html: `<p>You wrote that <code>s[i:i]</code> sent you to a browser tab. Here is the picture that makes every slice readable. Think of the numbers as the <b>gaps</b>, and the letters as sitting <b>between</b> the gaps:</p>
             <p><code>0 p 1 y 2 t 3 h 4 o 5 n 6</code></p>
             <p><code>s[a:b]</code> means "cut at gap <code>a</code>, cut at gap <code>b</code>, keep what is between". From that picture:</p>
             <ul class="clean"><li><code>s[2:2]</code> → cut at gap 2 and again at gap 2: <b>nothing between</b>, so it is the empty string <code>""</code>.</li>
             <li><code>s[2:3]</code> → one letter, <code>"t"</code>. That is the same as <code>s[2]</code>.</li>
             <li><code>s[i:i+k]</code> → <b>exactly k letters</b> starting at <code>i</code>. This is "the window of size k at position i".</li>
             <li>The length is always <code>b - a</code>.</li></ul>
             <p>One more thing: a <b>slice never crashes</b> when it runs past the end, it just stops. A single index does crash.</p>`,
      code: `s = "python"
print(repr(s[2:2]), repr(s[2:3]), repr(s[2:5]))
print(len(s[2:5]))             # 5 - 2 = 3 letters
print(repr(s[4:100]))          # past the end: just stops, no crash
# print(s[10])                 # a single index would crash

for i in range(4):
    print(i, repr(s[i:i + 3]))  # a window of 3 sliding along` },
    { h: 'The last window: why the + 1',
      html: `<p>For a window of size <code>k</code> in a text of length <code>n</code>, the <b>last</b> start position is <code>n - k</code>, because that window ends exactly at gap <code>n</code>. So the starts are <code>range(n - k + 1)</code>. Same <code>+ 1</code> as <code>range(1, n + 1)</code>: you want the last one <b>included</b>.</p>`,
      code: `s = "abcde"
k = 3
n = len(s)
print(list(range(n - k + 1)))        # [0, 1, 2]

for i in range(n - k + 1):
    print(i, s[i:i + k])             # abc, bcd, cde` },
    { h: 'The trap: -k is not the same as "k from the end" when k is 0',
      html: `<p>To cut <code>k</code> letters from <b>both ends</b>, <code>s[k:-k]</code> looks right. But when <code>k</code> is 0, <code>-0</code> is just <code>0</code>, and <code>s[0:0]</code> is empty. Use <code>len(s) - k</code> instead: it works for every <code>k</code>.</p>`,
      code: `s = "abcdef"
print(s[1:-1])                 # bcde  fine
print(repr(s[0:-0]))           # '' (surprise!)
print(s[0:len(s) - 0])         # abcdef, correct
print(s[2:len(s) - 2])         # cd` },
    { h: 'Chained checks ⭐',
      html: `<p>You found <code>"a" &lt;= ch &lt;= "z"</code> in Day 19. It is Python's way of writing a range check the way you write it in maths: <code>a ≤ x ≤ b</code>. It means the same as <code>"a" &lt;= ch and ch &lt;= "z"</code>, just shorter and easier to read. You will use it three ways:</p>
             <ul class="clean"><li><b>Letter range:</b> <code>"a" &lt;= ch &lt;= "z"</code> (lowercase only, because capitals have smaller codes)</li>
             <li><b>Value range:</b> <code>lo &lt;= x &lt;= hi</code></li>
             <li><b>Safe index:</b> <code>0 &lt;= i &lt; len(nums)</code></li></ul>`,
      code: `ch = "m"
print("a" <= ch <= "z", "a" <= "M" <= "z")   # True False: M is a capital

x = 5
print(0 <= x < 10, 0 <= 12 < 10)

nums = [1, 2, 3]
for i in (-1, 0, 2, 3):
    print(i, 0 <= i < len(nums))               # a safe-index check`,
      after: `<p>Why is <code>"M"</code> not between "a" and "z"? Capitals have <b>smaller</b> codes (<code>ord("M")</code> is 77, <code>ord("a")</code> is 97). That is also why this check keeps lowercase letters only.</p>` },
    { h: 'Two things per lap (the Weave problem)',
      html: `<p>You wrote that Weave two lists confused you a bit. The idea: <b>each lap of the loop puts more than one thing into the answer</b>. Nothing else changes: the empty list is above the loop, <code>return</code> is below it. Trace it with a table:</p>
             <div class="table-wrap"><table class="plain"><tr><th>lap (i)</th><th>a[i]</th><th>b[i]</th><th>result after the lap</th></tr>
             <tr><td>0</td><td>1</td><td>4</td><td>[1, 4]</td></tr>
             <tr><td>1</td><td>2</td><td>5</td><td>[1, 4, 2, 5]</td></tr>
             <tr><td>2</td><td>3</td><td>6</td><td>[1, 4, 2, 5, 3, 6]</td></tr></table></div>`,
      code: `a = [1, 2, 3]
b = [4, 5, 6]
result = []
for i in range(len(a)):
    result.append(a[i])      # thing 1 of this lap
    result.append(b[i])      # thing 2 of this lap
    print(i, result)` },
    { h: 'You "just knew" nums * 2: keep that, and keep the loop too',
      html: `<p>In Lab M you spotted that <code>nums * 2</code> solves Concatenation of Array. That is exactly how good solvers think: <b>look for the shortcut</b>. On LeetCode, use it. But the interviewer's next question is often "now do it without the shortcut", and the <b>next problem won't have one</b>. So the habit is: write the loop first (it always works), then check whether a shortcut does the same thing.</p>`,
      code: `nums = [1, 2, 1]
print(nums * 2, nums + nums)     # the shortcuts
print("ab" * 3)

ans = []
for _ in range(2):               # the loop version, always available
    for x in nums:
        ans.append(x)
print(ans == nums * 2)` },
    { h: 'Two-minute warm-up for the cards',
      html: `<p>The same ten cards keep showing up in your Review. Re-reading them does not work (you said so yourself in Lab E). Try this instead, <b>at the start of each session</b>: open Review, read only the <b>question</b>, say the answer aloud or type it into the Python box as code, then flip the card. Two minutes, ten cards. If you miss one, it comes back tomorrow, which is the point.</p>` },
  ],
  practice: [
    { id: 'd191e1', title: 'All the windows',
      prompt: `<p>Write <code>windows(s, k)</code>, which returns a list of every slice of <code>s</code> that has exactly <code>k</code> letters, from left to right.</p><p>("abcd", 2) → ["ab", "bc", "cd"]. If <code>k</code> is bigger than the text, the answer is <code>[]</code>.</p>`,
      starter: `def windows(s, k):
    pass
`,
      tests: [
        { name: '("abcd", 2) → ["ab", "bc", "cd"]', code: `__check(windows("abcd", 2), ["ab", "bc", "cd"])` },
        { name: 'Whole text: ("abc", 3) → ["abc"]', code: `__check(windows("abc", 3), ["abc"])` },
        { name: 'Too big: ("abc", 4) → []', code: `__check(windows("abc", 4), [])` },
        { name: 'k = 1: ("abc", 1) → ["a", "b", "c"]', code: `__check(windows("abc", 1), ["a", "b", "c"])` },
        { name: 'Empty text → []', code: `__check(windows("", 2), [])` },
      ],
      hints: ['It is a <b>build</b>: <code>result = []</code> above, <code>return result</code> below. The start positions are <code>range(len(s) - k + 1)</code>.', 'For each start <code>i</code>: <code>result.append(s[i:i + k])</code>. When <code>k</code> is too big the range is empty, so you get <code>[]</code> for free.'],
      solution: `def windows(s, k):
    result = []
    for i in range(len(s) - k + 1):
        result.append(s[i:i + k])
    return result` },
    { id: 'd191e2', title: 'Count the ones in range',
      prompt: `<p>Write <code>count_in_range(nums, lo, hi)</code>, which counts how many numbers are <b>between lo and hi, both included</b>. Use a chained check.</p><p>([1, 5, 10, 15], 5, 10) → 2</p>`,
      starter: `def count_in_range(nums, lo, hi):
    pass
`,
      tests: [
        { name: '([1, 5, 10, 15], 5, 10) → 2', code: `__check(count_in_range([1, 5, 10, 15], 5, 10), 2)` },
        { name: 'Both ends count: ([3], 3, 3) → 1', code: `__check(count_in_range([3], 3, 3), 1)` },
        { name: 'None inside → 0', code: `__check(count_in_range([1, 2], 5, 9), 0)` },
        { name: 'Empty → 0', code: `__check(count_in_range([], 0, 1), 0)` },
        { name: 'A chained check', code: `assert __code__.count("<=") >= 2, "write it as lo <= x <= hi"` },
      ],
      hints: ['Pattern: <b>count</b>. <code>count = 0</code> above the loop.', '<code>if lo &lt;= x &lt;= hi: count += 1</code>. Return after the loop.'],
      solution: `def count_in_range(nums, lo, hi):
    count = 0
    for x in nums:
        if lo <= x <= hi:
            count += 1
    return count` },
    { id: 'd191e3', title: 'Keep only lowercase letters',
      prompt: `<p>Write <code>lowercase_letters(s)</code>, which returns a string with only the lowercase letters a to z of <code>s</code>, in the same order. Use a chained check, not <code>isalpha()</code> or <code>islower()</code>.</p><p>"Hello, World!" → "elloorld"</p>`,
      starter: `def lowercase_letters(s):
    pass
`,
      tests: [
        { name: '"Hello, World!" → "elloorld"', code: `__check(lowercase_letters("Hello, World!"), "elloorld")` },
        { name: 'Digits go: "a1b2" → "ab"', code: `__check(lowercase_letters("a1b2"), "ab")` },
        { name: 'All capitals → ""', code: `__check(lowercase_letters("ABC"), "")` },
        { name: 'Empty → ""', code: `__check(lowercase_letters(""), "")` },
        { name: 'A chained check', code: `assert "<=" in __code__ and "isalpha" not in __code__ and "islower" not in __code__, "use \\"a\\" <= ch <= \\"z\\""` },
      ],
      hints: ['A text accumulator: <code>result = ""</code> above the loop.', '<code>for ch in s:</code>, then <code>if "a" &lt;= ch &lt;= "z": result += ch</code>. Return <code>result</code> after the loop.'],
      solution: `def lowercase_letters(s):
    result = ""
    for ch in s:
        if "a" <= ch <= "z":
            result += ch
    return result` },
    { id: 'd191e4', title: 'Weave three lists',
      prompt: `<p>Write <code>weave3(a, b, c)</code>, which weaves three lists of the <b>same length</b>: first of <code>a</code>, first of <code>b</code>, first of <code>c</code>, then the seconds, and so on.</p><p>([1, 2], [3, 4], [5, 6]) → [1, 3, 5, 2, 4, 6]</p><p>Same idea as Weave two lists: <b>three things per lap</b>.</p>`,
      starter: `def weave3(a, b, c):
    pass
`,
      tests: [
        { name: '([1, 2], [3, 4], [5, 6]) → [1, 3, 5, 2, 4, 6]', code: `__check(weave3([1, 2], [3, 4], [5, 6]), [1, 3, 5, 2, 4, 6])` },
        { name: 'One each: ([9], [8], [7]) → [9, 8, 7]', code: `__check(weave3([9], [8], [7]), [9, 8, 7])` },
        { name: 'Empty → []', code: `__check(weave3([], [], []), [])` },
      ],
      hints: ['Draw the trace table first: lap 0 gives <code>a[0], b[0], c[0]</code>, lap 1 gives <code>a[1], b[1], c[1]</code>.', '<code>result = []</code> above; <code>for i in range(len(a)):</code> with three <code>append</code> lines inside; <code>return result</code> below.'],
      solution: `def weave3(a, b, c):
    result = []
    for i in range(len(a)):
        result.append(a[i])
        result.append(b[i])
        result.append(c[i])
    return result` },
    { id: 'd191e5', title: 'Cut both ends',
      prompt: `<p>Write <code>drop_ends(s, k)</code>, which removes the first <code>k</code> and the last <code>k</code> letters. If nothing is left, return <code>""</code>. <code>k</code> can be 0.</p><p>("abcdef", 2) → "cd". ("abc", 2) → "". ("abcdef", 0) → "abcdef".</p>`,
      starter: `def drop_ends(s, k):
    pass
`,
      tests: [
        { name: '("abcdef", 2) → "cd"', code: `__check(drop_ends("abcdef", 2), "cd")` },
        { name: 'k = 0 keeps everything: ("abcdef", 0)', code: `__check(drop_ends("abcdef", 0), "abcdef")` },
        { name: 'Too much cut: ("abc", 2) → ""', code: `__check(drop_ends("abc", 2), "")` },
        { name: 'Way too much: ("ab", 5) → ""', code: `__check(drop_ends("ab", 5), "")` },
        { name: '("abcde", 1) → "bcd"', code: `__check(drop_ends("abcde", 1), "bcd")` },
      ],
      hints: ['Picture the gaps: you want to start at gap <code>k</code> and stop at gap <code>len(s) - k</code>.', '<code>return s[k:len(s) - k]</code>. Why not <code>s[k:-k]</code>? When <code>k</code> is 0, <code>-0</code> is <code>0</code> and the result is empty. Slices that run backwards or past the end just give <code>""</code>, no crash.'],
      solution: `def drop_ends(s, k):
    return s[k:len(s) - k]` },
  ],
  challenge: {
    id: 'd191c', title: 'Find the Index of the First Occurrence in a String',
    leetcode: { num: 28, difficulty: 'Easy', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
    prompt: `<p>Return the index of the <b>first</b> place where <code>needle</code> appears inside <code>haystack</code>, or <code>-1</code> if it is not there.</p><p><b>Examples:</b> ("sadbutsad", "sad") → 0. ("leetcode", "leeto") → -1. ("mississippi", "issip") → 4.</p><p><code>haystack.find(needle)</code> does this in one call, but today the point is the <b>window</b>: slide a window of the needle's size along the haystack and compare. (The tests below don't allow <code>find</code> or <code>index</code>, so you practise the slice.)</p>`,
    starter: `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        pass
`,
    tests: [
      { name: '("sadbutsad", "sad") → 0', code: `__check(Solution().strStr("sadbutsad", "sad"), 0)` },
      { name: '("leetcode", "leeto") → -1', code: `__check(Solution().strStr("leetcode", "leeto"), -1)` },
      { name: '("mississippi", "issip") → 4', code: `__check(Solution().strStr("mississippi", "issip"), 4)` },
      { name: 'Needle at the very end: ("abc", "c") → 2', code: `__check(Solution().strStr("abc", "c"), 2)` },
      { name: 'Same text: ("a", "a") → 0', code: `__check(Solution().strStr("a", "a"), 0)` },
      { name: 'Needle longer: ("a", "abc") → -1', code: `__check(Solution().strStr("a", "abc"), -1)` },
      { name: 'No find() or index()', code: `assert ".find(" not in __code__ and ".index(" not in __code__, "slide a window instead of using find()"` },
    ],
    hints: ['This is the <b>find</b> pattern: return <b>inside</b> the loop the moment you find it, return <code>-1</code> <b>after</b> the loop. The window size is <code>k = len(needle)</code>.', 'Start positions: <code>for i in range(len(haystack) - k + 1):</code>. If the needle is longer than the haystack, the range is empty and you reach <code>return -1</code>.', '<code>if haystack[i:i + k] == needle: return i</code>'],
    solution: `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        k = len(needle)
        for i in range(len(haystack) - k + 1):
            if haystack[i:i + k] == needle:
                return i
        return -1`,
    approach: 'Pattern: <b>find</b> with a <b>window</b>. The <code>+ 1</code> makes the last window count, and <code>return -1</code> goes after the loop because "not found" is only known once every window has been checked. Compare it with <code>count_overlaps</code> from Day 18: same windows, but there you counted and here you return early. Submit it on LeetCode.',
  },
  cards: [
    { q: 'What does <code>s[i:i]</code> give, and what does <code>s[i:i + k]</code> give?', a: '<code>s[i:i]</code> is the empty string (cut at the same gap twice). <code>s[i:i + k]</code> is a window of <b>exactly k letters</b> starting at <code>i</code>.' },
    { q: 'For a window of size k in a text of length n, what are the start positions?', a: '<code>range(n - k + 1)</code>. The <code>+ 1</code> includes the last window, which starts at <code>n - k</code>.' },
    { q: 'What does <code>"a" &lt;= ch &lt;= "z"</code> mean, and does it accept capitals?', a: 'It is a chained check, the same as <code>"a" &lt;= ch and ch &lt;= "z"</code>. It accepts <b>lowercase letters only</b>, because capitals have smaller codes.' },
    { q: 'Why can <code>s[k:-k]</code> be wrong, and what is the safe version?', a: 'When <code>k</code> is 0, <code>-0</code> is <code>0</code> and the slice is empty. Use <code>s[k:len(s) - k]</code>.' },
    { q: 'A loop that adds several items to the list on every lap: where do <code>result = []</code> and <code>return</code> go?', a: '<code>result = []</code> <b>above</b> the loop, <code>return result</code> <b>below</b> it. Only the number of <code>append</code> lines inside the loop changes.' },
  ],
  reflect: 'Can you now say what s[i:i+k] gives without opening a browser tab? Which one made you reach for the gaps picture: windows, drop_ends or the strStr challenge? Did you try the card warm-up (question only, answer aloud) before looking?',
},
{
  id: 20, week: 3, minutes: 45,
  title: 'Loop tools: zip, any and all',
  goal: 'Walk two lists side by side with zip, answer "is any / are all" questions in one line, and add up a comprehension without building a list first.',
  ee: '<code>zip</code> is a <b>two-channel scope</b>: it reads channel A and channel B at the same instant, sample by sample. <code>any</code> is an <b>OR gate</b> over many inputs, <code>all</code> is an <b>AND gate</b> over many inputs.',
  learn: [
    { h: 'zip: two lists, side by side ⭐',
      html: `<p>When you loop over two lists at the same positions, you have been writing <code>for i in range(len(a)):</code> and then <code>a[i]</code>, <code>b[i]</code>. <code>zip(a, b)</code> hands you the <b>pairs</b> directly: <code>for x, y in zip(a, b):</code>. The pair is a tuple (Day 12) and Python unpacks it into two names. If the lists have different lengths, <code>zip</code> <b>stops at the shorter one</b>.</p>`,
      code: `a = [1, 2, 3]
b = [4, 5, 6]

for x, y in zip(a, b):
    print(x, y)

print(list(zip(a, [9, 9])))      # stops at the shorter list

# Weave two lists, the zip way
result = []
for x, y in zip(a, b):
    result.append(x)
    result.append(y)
print(result)`,
      after: `<p>Compare with Lab N's Weave: the same two <code>append</code> lines, but no <code>[i]</code> and no <code>range(len(...))</code>. Use <code>zip</code> when you only need the <b>values</b>. Keep <code>range(len(...))</code> when you need the <b>position</b> too.</p>` },
    { h: 'zip with an offset list: this one and the next one',
      html: `<p>A very useful trick from Day 19: "compare each item with the next". <code>nums[1:]</code> is the list <b>without its first item</b>, so zipping <code>nums</code> with <code>nums[1:]</code> gives every <b>(this, next)</b> pair, and it stops by itself before the last item has no next. No <code>len(nums) - 1</code>, no guard.</p>`,
      code: `nums = [1, 3, 2, 4, 6]
print(list(zip(nums, nums[1:])))

rises = 0
for this, nxt in zip(nums, nums[1:]):
    if this < nxt:
        rises += 1
print(rises)                      # same answer as Day 19's count_rises` },
    { h: 'dict from two lists',
      html: `<p>Keys in one list, values in another: <code>zip</code> pairs them, and <code>dict(...)</code> turns the pairs into a dictionary. Or build it with a loop, which is the same thing spelled out.</p>`,
      code: `keys = ["a", "b", "c"]
values = [1, 2, 3]

print(dict(zip(keys, values)))

d = {}
for k, v in zip(keys, values):
    d[k] = v
print(d)` },
    { h: 'any and all: the OR gate and the AND gate',
      html: `<p>Remember the <b>find</b> pattern: loop, <code>if</code> something is true, return <code>True</code> early, otherwise <code>False</code> after the loop. That is exactly <code>any(...)</code>. And "is every item OK" is <code>all(...)</code>. They take a comprehension <b>without the square brackets</b>:</p>
             <ul class="clean"><li><code>any(x &gt; 5 for x in nums)</code> → <code>True</code> if <b>at least one</b> item passes</li>
             <li><code>all(x &gt; 0 for x in nums)</code> → <code>True</code> if <b>every</b> item passes</li></ul>
             <p>Edge case to remember: on an <b>empty</b> list, <code>any</code> is <code>False</code> (no input is high) and <code>all</code> is <code>True</code> (nothing breaks the rule).</p>`,
      code: `nums = [3, 8, 1]
print(any(x > 5 for x in nums), all(x > 0 for x in nums))
print(any(x > 50 for x in nums), all(x > 5 for x in nums))
print(any([]), all([]))

# the long-hand version of any(...)
def has_big(nums):
    for x in nums:
        if x > 5:
            return True      # early yes, inside the loop
    return False             # no only after everyone was checked
print(has_big(nums))` },
    { h: 'sum, min and max over a comprehension',
      html: `<p>Same trick, without brackets: the comprehension feeds its items straight into <code>sum</code>, <code>min</code> or <code>max</code>. A very short way to count: <code>sum(1 for x in nums if condition)</code>, one 1 for every item that passes.</p>`,
      code: `nums = [1, 2, 3, 4]
print(sum(x * x for x in nums))            # 30: sum of squares
print(sum(1 for x in nums if x % 2 == 0))  # 2: how many evens

words = ["hi", "hello", "hey"]
print(max(len(w) for w in words))          # 5: the longest length` },
    { h: 'sorted: a new, ordered list',
      html: `<p><code>sorted(items)</code> returns a <b>new</b> list in order and leaves the original alone. On a string it returns a list of its letters in order. A quick anagram test: two words are anagrams if their sorted letters are equal.</p>`,
      code: `print(sorted([3, 1, 2]))
print(sorted("listen"))
print(sorted("listen") == sorted("silent"))
print(sorted("abc") == sorted("abd"))`,
      after: `<p>You solved Valid Anagram with a dict count (Day 13). Both are right: the sorted version is shorter, the dict count is faster on long text. Know both.</p>` },
    { h: 'Which tool for which question?',
      html: `<div class="table-wrap"><table class="plain"><tr><th>The question sounds like</th><th>Reach for</th></tr>
             <tr><td>"is there any / does at least one..."</td><td><code>any(...)</code> or the <b>find</b> pattern</td></tr>
             <tr><td>"are all / is every..."</td><td><code>all(...)</code></td></tr>
             <tr><td>"two lists at the same position"</td><td><code>zip(a, b)</code></td></tr>
             <tr><td>"each item and the next one"</td><td><code>zip(nums, nums[1:])</code></td></tr>
             <tr><td>"how many..."</td><td>the <b>count</b> pattern, or <code>sum(1 for ...)</code></td></tr>
             <tr><td>"the position of..."</td><td><code>enumerate</code> or <code>range(len(...))</code></td></tr></table></div>
             <p>As on Day 17: if you cannot say it in one breath, go back to the long-hand loop. A correct long version always beats a clever short one.</p>` },
  ],
  practice: [
    { id: 'd20e1', title: 'Count the matching positions',
      prompt: `<p>Write <code>count_matches(a, b)</code>, which counts how many positions have the <b>same value</b> in both lists. Use <code>zip</code>. If the lists have different lengths, only compare as far as the shorter one goes.</p><p>([1, 2, 3], [1, 5, 3]) → 2</p>`,
      starter: `def count_matches(a, b):
    pass
`,
      tests: [
        { name: '([1, 2, 3], [1, 5, 3]) → 2', code: `__check(count_matches([1, 2, 3], [1, 5, 3]), 2)` },
        { name: 'No matches → 0', code: `__check(count_matches([1], [2]), 0)` },
        { name: 'Different lengths: ([1, 2], [1, 2, 3]) → 2', code: `__check(count_matches([1, 2], [1, 2, 3]), 2)` },
        { name: 'Empty → 0', code: `__check(count_matches([], []), 0)` },
        { name: 'Uses zip', code: `assert __calls("zip"), "use zip(a, b)"` },
      ],
      hints: ['Pattern: <b>count</b>. <code>count = 0</code> above the loop.', '<code>for x, y in zip(a, b):</code> then <code>if x == y: count += 1</code>. Return after the loop.'],
      solution: `def count_matches(a, b):
    count = 0
    for x, y in zip(a, b):
        if x == y:
            count += 1
    return count` },
    { id: 'd20e2', title: 'Are they all positive?',
      prompt: `<p>Write <code>all_positive(nums)</code>, which returns <code>True</code> if <b>every</b> number is greater than 0. Use <code>all</code>.</p><p>[1, 2, 3] → True. [1, 0] → False. An empty list → True.</p>`,
      starter: `def all_positive(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3] → True', code: `__check(all_positive([1, 2, 3]), True)` },
        { name: '[1, 0] → False', code: `__check(all_positive([1, 0]), False)` },
        { name: '[-1] → False', code: `__check(all_positive([-1]), False)` },
        { name: 'Empty → True', code: `__check(all_positive([]), True)` },
        { name: 'Uses all', code: `assert __calls("all"), "use all(...)"` },
      ],
      hints: ['The rule for one item is <code>x &gt; 0</code>. "Every item" means <code>all</code>.', '<code>return all(x &gt; 0 for x in nums)</code>'],
      solution: `def all_positive(nums):
    return all(x > 0 for x in nums)` },
    { id: 'd20e3', title: 'Is there a long word?',
      prompt: `<p>Write <code>has_long_word(words, n)</code>, which returns <code>True</code> if <b>at least one</b> word is <b>longer than</b> <code>n</code> letters. Use <code>any</code>.</p><p>(["a", "abcd"], 3) → True. (["abc"], 3) → False (not <i>longer</i>). An empty list → False.</p>`,
      starter: `def has_long_word(words, n):
    pass
`,
      tests: [
        { name: '(["a", "abcd"], 3) → True', code: `__check(has_long_word(["a", "abcd"], 3), True)` },
        { name: 'None long enough → False', code: `__check(has_long_word(["ab", "cd"], 3), False)` },
        { name: 'Exactly n is not longer: (["abc"], 3) → False', code: `__check(has_long_word(["abc"], 3), False)` },
        { name: 'Empty → False', code: `__check(has_long_word([], 0), False)` },
        { name: 'Uses any', code: `assert __calls("any"), "use any(...)"` },
      ],
      hints: ['The rule for one word is <code>len(w) &gt; n</code>. "At least one" means <code>any</code>.', '<code>return any(len(w) &gt; n for w in words)</code>'],
      solution: `def has_long_word(words, n):
    return any(len(w) > n for w in words)` },
    { id: 'd20e4', title: 'Make a dict from two lists',
      prompt: `<p>Write <code>make_dict(keys, values)</code>, which returns a dictionary pairing each key with the value at the same position. If one list is longer, ignore the extra items.</p><p>(["a", "b"], [1, 2]) → {"a": 1, "b": 2}</p>`,
      starter: `def make_dict(keys, values):
    pass
`,
      tests: [
        { name: '(["a", "b"], [1, 2]) → {"a": 1, "b": 2}', code: `__check(make_dict(["a", "b"], [1, 2]), {"a": 1, "b": 2})` },
        { name: 'Empty → {}', code: `__check(make_dict([], []), {})` },
        { name: 'Extra keys ignored', code: `__check(make_dict(["x", "y", "z"], [1, 2]), {"x": 1, "y": 2})` },
        { name: 'Uses zip', code: `assert __calls("zip"), "use zip(keys, values)"` },
      ],
      hints: ['Pattern: <b>build</b>, with a dict: <code>d = {}</code> above the loop, <code>return d</code> below.', '<code>for k, v in zip(keys, values):</code> then <code>d[k] = v</code>. (Or in one line: <code>dict(zip(keys, values))</code>.)'],
      solution: `def make_dict(keys, values):
    d = {}
    for k, v in zip(keys, values):
        d[k] = v
    return d` },
    { id: 'd20e5', title: 'Sum of the odd squares',
      prompt: `<p>Write <code>odd_square_sum(nums)</code>, which returns the sum of the <b>squares of the odd numbers</b>. Use <code>sum</code> with a comprehension.</p><p>[1, 2, 3] → 10 (1 + 9). [2, 4] → 0.</p>`,
      starter: `def odd_square_sum(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3] → 10', code: `__check(odd_square_sum([1, 2, 3]), 10)` },
        { name: 'No odds: [2, 4] → 0', code: `__check(odd_square_sum([2, 4]), 0)` },
        { name: 'One item: [5] → 25', code: `__check(odd_square_sum([5]), 25)` },
        { name: 'Empty → 0', code: `__check(odd_square_sum([]), 0)` },
        { name: 'Uses sum', code: `assert __calls("sum"), "use sum(...)"` },
      ],
      hints: ['Say it as a sentence: "the sum of <code>x * x</code> for every <code>x</code> in <code>nums</code> if <code>x</code> is odd".', '<code>return sum(x * x for x in nums if x % 2 == 1)</code>'],
      solution: `def odd_square_sum(nums):
    return sum(x * x for x in nums if x % 2 == 1)` },
  ],
  challenge: {
    id: 'd20c', title: 'Monotonic Array',
    leetcode: { num: 896, difficulty: 'Easy', url: 'https://leetcode.com/problems/monotonic-array/' },
    prompt: `<p>An array is <b>monotonic</b> if it is entirely non-decreasing (never goes down) or entirely non-increasing (never goes up). Return <code>True</code> if <code>nums</code> is monotonic.</p><p><b>Examples:</b> [1, 2, 2, 3] → True. [6, 5, 4, 4] → True. [1, 3, 2] → False.</p><p>Plan: <i>what are the two questions? "does it never go down?" and "does it never go up?". Which gate joins them?</i> And which tool gives you every (this, next) pair?</p>`,
    starter: `class Solution:
    def isMonotonic(self, nums: List[int]) -> bool:
        pass
`,
    tests: [
      { name: '[1, 2, 2, 3] → True', code: `__check(Solution().isMonotonic([1, 2, 2, 3]), True)` },
      { name: '[6, 5, 4, 4] → True', code: `__check(Solution().isMonotonic([6, 5, 4, 4]), True)` },
      { name: '[1, 3, 2] → False', code: `__check(Solution().isMonotonic([1, 3, 2]), False)` },
      { name: 'One item: [1] → True', code: `__check(Solution().isMonotonic([1]), True)` },
      { name: 'All equal: [3, 3, 3] → True', code: `__check(Solution().isMonotonic([3, 3, 3]), True)` },
      { name: 'Down then up: [3, 1, 2, 1, 5] → False', code: `__check(Solution().isMonotonic([3, 1, 2, 1, 5]), False)` },
    ],
    hints: ['Two questions: <b>never goes down</b> (every item is <code>&lt;=</code> the next) and <b>never goes up</b> (every item is <code>&gt;=</code> the next). The array passes if <b>either</b> is true.', 'Every (this, next) pair: <code>zip(nums, nums[1:])</code>. Each question is an <code>all(...)</code> over those pairs.', '<code>up = all(a &lt;= b for a, b in zip(nums, nums[1:]))</code>, <code>down = all(a &gt;= b for ...)</code>, then <code>return up or down</code>.'],
    solution: `class Solution:
    def isMonotonic(self, nums: List[int]) -> bool:
        up = all(a <= b for a, b in zip(nums, nums[1:]))
        down = all(a >= b for a, b in zip(nums, nums[1:]))
        return up or down`,
    approach: 'Patterns: <b>all</b> (the AND gate) over <b>(this, next) pairs</b>, with an <b>OR</b> to join the two directions. A one-item list has no pairs, and <code>all</code> of nothing is <code>True</code>, so the edge case is handled for free. Submit it on LeetCode.',
  },
  cards: [
    { q: 'What does <code>zip(a, b)</code> give you, and what if the lists have different lengths?', a: 'The pairs <code>(a[0], b[0])</code>, <code>(a[1], b[1])</code>, and so on. It <b>stops at the shorter</b> list.' },
    { q: 'How do you get every (this, next) pair of a list?', a: '<code>zip(nums, nums[1:])</code>. <code>nums[1:]</code> is the list without its first item, so the last item never needs a "next".' },
    { q: 'What do <code>any</code> and <code>all</code> return on an empty list?', a: '<code>any([])</code> is <code>False</code> (nothing is true). <code>all([])</code> is <code>True</code> (nothing breaks the rule).' },
    { q: 'What is a short way to count items that pass a test?', a: '<code>sum(1 for x in nums if condition)</code>. One 1 for each item that passes.' },
    { q: 'How do you test if two words are anagrams using <code>sorted</code>?', a: '<code>sorted(a) == sorted(b)</code>. Two anagrams have the same letters in order once sorted.' },
  ],
  reflect: 'Which tool felt natural (zip, any, all, sum) and which one did you have to look up? For Monotonic Array: could you say the two questions in words before writing any code?',
},
{
  id: 21, week: 3, minutes: 75,
  title: 'Week 3 mastery check',
  goal: 'Prove to yourself that you can pick the pattern and write the solution with little help. One problem per Week 3 idea, nothing new to learn.',
  ee: 'A <b>commissioning test</b> before sign-off: every block of the circuit gets tested once, with no one holding your hand. A failed test is not a disaster, it is the exact list of blocks to rework next week.',
  learn: [
    { h: 'How to do this check',
      html: `<p>Same rules as Day 7 and Day 14:</p>
             <ol><li><b>Name the pattern first</b>, in a comment, before any code (build, filter, find, count, seen, best so far, window, two-for, while, lookup table).</li>
             <li><b>Write a 3-line plan</b>: START / EACH ITEM / END.</li>
             <li><b>Try for 10 minutes</b> before opening a hint. Every hint you open is useful information, not a failure.</li>
             <li>Don't open a solution during the first pass. If you get stuck, move on and come back.</li></ol>
             <p>The journal counts your hints. A good result is <b>at most one hint per exercise</b>. More than that just tells us what Week 4 should practise.</p>` },
    { h: 'Name the pattern: warm-up',
      html: `<p>Cover the right column and say the pattern for each sentence.</p>
             <div class="table-wrap"><table class="plain"><tr><th>The problem says</th><th>Pattern and skeleton</th></tr>
             <tr><td>"the longest run of..." / "compare with the previous item"</td><td><b>best so far</b> plus a <b>current run</b> counter that resets</td></tr>
             <tr><td>"repeat until it is a single digit"</td><td><b>while</b> loop (you don't know how many laps)</td></tr>
             <tr><td>"every pair of items"</td><td><b>nested loops</b>, inner starts after the outer</td></tr>
             <tr><td>"flip rows and columns"</td><td><b>bracket inside a bracket</b> comprehension, or a nested loop that builds each row</td></tr>
             <tr><td>"the most common letter"</td><td><b>count</b> in a 26-slot list or dict, then <b>best so far</b></td></tr>
             <tr><td>"squeeze repeated letters"</td><td><b>text accumulator</b> plus a <b>run</b> (an inner while)</td></tr>
             <tr><td>"common start of all the words"</td><td><b>shrink</b> a candidate until every word starts with it</td></tr></table></div>` },
    { h: 'Tools checklist (no new ideas)',
      html: `<ul class="clean"><li><b>Loops:</b> <code>for</code>, <code>range(1, n + 1)</code>, <code>while</code>, <code>break</code>, <code>continue</code></li>
             <li><b>Text:</b> slices <code>s[i:i + k]</code>, <code>startswith</code>, <code>ord</code> / <code>chr</code>, <code>"a" &lt;= ch &lt;= "z"</code></li>
             <li><b>Collections:</b> <code>append</code>, dict counter <code>d.get(k, 0) + 1</code>, <code>set</code> as "seen"</li>
             <li><b>Shortcuts:</b> comprehensions, <code>zip</code>, <code>any</code> / <code>all</code>, <code>sum</code></li></ul>
             <p>If you get stuck, the first move is <b>always the same</b>: work the example by hand, writing down every variable after every lap. The code is just that table, written in Python.</p>` },
  ],
  practice: [
    { id: 'd21e1', title: 'Pairs that add up',
      prompt: `<p>Write <code>count_pairs_sum(nums, target)</code>, which counts the pairs of <b>different positions</b> <code>i &lt; j</code> where <code>nums[i] + nums[j] == target</code>.</p><p>([1, 2, 3, 4], 5) → 2 (1+4 and 2+3). ([2, 2, 2], 4) → 3.</p>`,
      starter: `def count_pairs_sum(nums, target):
    pass
`,
      tests: [
        { name: '([1, 2, 3, 4], 5) → 2', code: `__check(count_pairs_sum([1, 2, 3, 4], 5), 2)` },
        { name: '([2, 2, 2], 4) → 3', code: `__check(count_pairs_sum([2, 2, 2], 4), 3)` },
        { name: 'No pair: ([1, 2], 10) → 0', code: `__check(count_pairs_sum([1, 2], 10), 0)` },
        { name: 'One item and empty → 0', code: `__check((count_pairs_sum([1], 2), count_pairs_sum([], 1)), (0, 0))` },
      ],
      hints: ['Pattern: <b>count</b> with <b>nested loops</b>. <code>count = 0</code> above everything.', 'Outer: <code>for i in range(len(nums)):</code>. Inner starts after it: <code>for j in range(i + 1, len(nums)):</code>.', '<code>if nums[i] + nums[j] == target: count += 1</code> inside the inner loop. Return after both loops.'],
      solution: `def count_pairs_sum(nums, target):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                count += 1
    return count` },
    { id: 'd21e2', title: 'Digit root',
      prompt: `<p>Write <code>digit_root(n)</code>: keep adding the digits of <code>n</code> until only <b>one digit</b> is left, and return it. Use <code>while</code>.</p><p>38 → 3 + 8 = 11 → 1 + 1 = 2. 999 → 27 → 9. 12345 → 15 → 6.</p>`,
      starter: `def digit_root(n):
    pass
`,
      tests: [
        { name: '38 → 2', code: `__check(digit_root(38), 2)` },
        { name: '999 → 9', code: `__check(digit_root(999), 9)` },
        { name: '12345 → 6', code: `__check(digit_root(12345), 6)` },
        { name: 'One digit stays: 9 → 9, 0 → 0', code: `__check((digit_root(9), digit_root(0)), (9, 0))` },
        { name: '10 → 1', code: `__check(digit_root(10), 1)` },
        { name: 'Uses while', code: `assert "while" in __code__, "use a while loop"` },
      ],
      hints: ['You do not know how many rounds it takes, so <b>while</b>. The outer loop runs <code>while n &gt;= 10</code>.', 'Inside it: <code>total = 0</code>, then an inner <code>while n &gt; 0:</code> that does <code>total += n % 10</code> and <code>n //= 10</code>.', 'After the inner loop: <code>n = total</code>. Return <code>n</code> after the outer loop.'],
      solution: `def digit_root(n):
    while n >= 10:
        total = 0
        while n > 0:
            total += n % 10
            n //= 10
        n = total
    return n` },
    { id: 'd21e3', title: 'Flip rows and columns',
      prompt: `<p>Write <code>transpose(grid)</code>, which flips a rectangular grid so the rows become columns. Every row has the same length, and the grid has at least one row.</p><p>[[1, 2, 3], [4, 5, 6]] → [[1, 4], [2, 5], [3, 6]]</p>`,
      starter: `def transpose(grid):
    pass
`,
      tests: [
        { name: '[[1, 2, 3], [4, 5, 6]] → [[1, 4], [2, 5], [3, 6]]', code: `__check(transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]])` },
        { name: 'One cell: [[1]] → [[1]]', code: `__check(transpose([[1]]), [[1]])` },
        { name: 'A column becomes a row: [[1], [2]] → [[1, 2]]', code: `__check(transpose([[1], [2]]), [[1, 2]])` },
        { name: 'Square: [[1, 2], [3, 4]] → [[1, 3], [2, 4]]', code: `__check(transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]])` },
      ],
      hints: ['The new grid has <code>len(grid[0])</code> rows. New row <code>j</code> is made of <code>row[j]</code> from every old row.', 'Long-hand: <code>result = []</code>; <code>for j in range(len(grid[0])):</code>; <code>new_row = []</code> <b>inside</b> the outer loop; <code>for row in grid: new_row.append(row[j])</code>; then <code>result.append(new_row)</code>.', 'Short: <code>[[row[j] for row in grid] for j in range(len(grid[0]))]</code>.'],
      solution: `def transpose(grid):
    result = []
    for j in range(len(grid[0])):
        new_row = []
        for row in grid:
            new_row.append(row[j])
        result.append(new_row)
    return result` },
    { id: 'd21e4', title: 'Most common letter',
      prompt: `<p>Write <code>most_common_letter(s)</code>, which returns the lowercase letter that appears <b>most often</b> in <code>s</code>. If there is a tie, return the one that comes <b>first in the alphabet</b>. Ignore everything that is not a lowercase letter. The text has at least one lowercase letter.</p><p>"banana" → "a". "bbaa" → "a". "zzy" → "z".</p>`,
      starter: `def most_common_letter(s):
    pass
`,
      tests: [
        { name: '"banana" → "a"', code: `__check(most_common_letter("banana"), "a")` },
        { name: 'Tie goes to the earlier letter: "bbaa" → "a"', code: `__check(most_common_letter("bbaa"), "a")` },
        { name: '"zzy" → "z"', code: `__check(most_common_letter("zzy"), "z")` },
        { name: 'Ignores other characters: "A1 b b" → "b"', code: `__check(most_common_letter("A1 b b"), "b")` },
        { name: 'One letter: "q" → "q"', code: `__check(most_common_letter("q"), "q")` },
      ],
      hints: ['Two patterns in a row: first <b>count</b> (a 26-slot list: <code>counts = [0] * 26</code>, slot <code>ord(ch) - ord("a")</code>), then <b>best so far</b> over the 26 slots.', 'Best so far: <code>best = 0</code>, <code>for i in range(26): if counts[i] &gt; counts[best]: best = i</code>. Using <code>&gt;</code> (not <code>&gt;=</code>) keeps the earlier letter on a tie.', 'Turn the slot back into a letter: <code>return chr(best + ord("a"))</code>.'],
      solution: `def most_common_letter(s):
    counts = [0] * 26
    for ch in s:
        if "a" <= ch <= "z":
            counts[ord(ch) - ord("a")] += 1
    best = 0
    for i in range(26):
        if counts[i] > counts[best]:
            best = i
    return chr(best + ord("a"))` },
    { id: 'd21e5', title: 'Longest climb',
      prompt: `<p>Write <code>longest_rise_streak(nums)</code>, which returns the length of the longest run of numbers that go <b>strictly up</b>, one after another, in neighbouring positions. An empty list gives 0.</p><p>[1, 2, 3, 1, 2] → 3 (1, 2, 3). [5, 4, 3] → 1. [2, 2] → 1.</p>`,
      starter: `def longest_rise_streak(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3, 1, 2] → 3', code: `__check(longest_rise_streak([1, 2, 3, 1, 2]), 3)` },
        { name: 'Falling: [5, 4, 3] → 1', code: `__check(longest_rise_streak([5, 4, 3]), 1)` },
        { name: 'Equal is not a rise: [2, 2] → 1', code: `__check(longest_rise_streak([2, 2]), 1)` },
        { name: 'One item → 1, empty → 0', code: `__check((longest_rise_streak([7]), longest_rise_streak([])), (1, 0))` },
        { name: 'Climb at the end: [3, 1, 2, 3, 4] → 4', code: `__check(longest_rise_streak([3, 1, 2, 3, 4]), 4)` },
      ],
      hints: ['Pattern: <b>best so far</b> plus a <b>current streak</b> counter. Handle the empty list first: <code>if not nums: return 0</code>. Then <code>best = 1</code> and <code>current = 1</code>.', 'Compare each item with the one <b>before</b> it: <code>for i in range(1, len(nums)):</code>. If <code>nums[i] &gt; nums[i - 1]</code>, then <code>current += 1</code>, otherwise <code>current = 1</code> (the streak resets).', 'After updating <code>current</code> on each lap, <code>if current &gt; best: best = current</code>. Return <code>best</code> after the loop.'],
      solution: `def longest_rise_streak(nums):
    if not nums:
        return 0
    best = 1
    current = 1
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            current += 1
        else:
            current = 1
        if current > best:
            best = current
    return best` },
    { id: 'd21e6', title: 'Squeeze repeated letters',
      prompt: `<p>Write <code>compress(s)</code>, which replaces every run of the same letter with the letter followed by the run length.</p><p>"aaabcc" → "a3b1c2". "aab" → "a2b1". "" → "".</p>`,
      starter: `def compress(s):
    pass
`,
      tests: [
        { name: '"aaabcc" → "a3b1c2"', code: `__check(compress("aaabcc"), "a3b1c2")` },
        { name: '"aab" → "a2b1"', code: `__check(compress("aab"), "a2b1")` },
        { name: 'One letter: "a" → "a1"', code: `__check(compress("a"), "a1")` },
        { name: 'Empty → ""', code: `__check(compress(""), "")` },
        { name: 'Same letter apart: "abab" → "a1b1a1b1"', code: `__check(compress("abab"), "a1b1a1b1")` },
        { name: 'A long run: "xxxxxxxxxxxx" (12) → "x12"', code: `__check(compress("x" * 12), "x12")` },
      ],
      hints: ['Pattern: <b>text accumulator</b> (<code>result = ""</code>) plus a <b>run</b>. Use a position <code>i = 0</code> and <code>while i &lt; len(s):</code>.', 'Inside: <code>j = i</code>, then <code>while j &lt; len(s) and s[j] == s[i]: j += 1</code>. Now <code>j - i</code> is the run length. (The guard <code>j &lt; len(s)</code> goes <b>first</b>, so it never crashes.)', '<code>result += s[i] + str(j - i)</code>, then jump: <code>i = j</code>. Return <code>result</code> after the loop.'],
      solution: `def compress(s):
    result = ""
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        result += s[i] + str(j - i)
        i = j
    return result` },
  ],
  challenge: {
    id: 'd21c', title: 'Longest Common Prefix',
    leetcode: { num: 14, difficulty: 'Easy', url: 'https://leetcode.com/problems/longest-common-prefix/' },
    prompt: `<p>Return the longest string that <b>every</b> word in the list starts with. If there is none, return <code>""</code>.</p><p><b>Examples:</b> ["flower", "flow", "flight"] → "fl". ["dog", "racecar", "car"] → "". ["abc", "ab", "abcd"] → "ab".</p><p>Name the pattern and write the 3-line plan first. A way in: take the <b>first word</b> as your candidate prefix, then <b>shrink it</b> until each other word starts with it.</p>`,
    starter: `class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        pass
`,
    tests: [
      { name: '["flower", "flow", "flight"] → "fl"', code: `__check(Solution().longestCommonPrefix(["flower", "flow", "flight"]), "fl")` },
      { name: '["dog", "racecar", "car"] → ""', code: `__check(Solution().longestCommonPrefix(["dog", "racecar", "car"]), "")` },
      { name: 'One word: ["a"] → "a"', code: `__check(Solution().longestCommonPrefix(["a"]), "a")` },
      { name: 'Same words: ["ab", "ab"] → "ab"', code: `__check(Solution().longestCommonPrefix(["ab", "ab"]), "ab")` },
      { name: 'Shortest word decides: ["abc", "ab", "abcd"] → "ab"', code: `__check(Solution().longestCommonPrefix(["abc", "ab", "abcd"]), "ab")` },
      { name: 'Empty word: [""] → ""', code: `__check(Solution().longestCommonPrefix([""]), "")` },
    ],
    hints: ['Plan: START <code>prefix = strs[0]</code>. EACH OTHER WORD: while the word does not start with <code>prefix</code>, cut one letter off the end of <code>prefix</code>. END: return <code>prefix</code>.', '<code>for w in strs[1:]:</code> (every word except the first), then <code>while not w.startswith(prefix):</code>, then <code>prefix = prefix[:-1]</code>.', 'When <code>prefix</code> becomes <code>""</code>, <code>w.startswith("")</code> is <code>True</code>, so the <code>while</code> stops by itself. No extra check needed.'],
    solution: `class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        prefix = strs[0]
        for w in strs[1:]:
            while not w.startswith(prefix):
                prefix = prefix[:-1]
        return prefix`,
    approach: 'Patterns: a <b>candidate that shrinks</b> inside a <b>while</b> (you don\'t know how many cuts it takes), plus a <b>slice</b> (<code>prefix[:-1]</code>) and <code>startswith</code>. A second way to solve it is to compare letter by letter across the words, which is a nested loop with an early return. Submit it on LeetCode, then try the other way too.',
  },
  cards: [
    { q: 'How do you track "the longest run" of something while scanning a list?', a: 'Two variables: <code>current</code> (the run now) and <code>best</code> (the longest so far). When the run continues, <code>current += 1</code>. When it breaks, <code>current = 1</code>. After each lap, update <code>best</code> if <code>current</code> is bigger.' },
    { q: 'When should you use a <code>while</code> loop instead of <code>for</code>?', a: 'When you <b>don\'t know in advance how many laps</b> it takes ("until it is a single digit", "until the word starts with the prefix").' },
    { q: 'In <code>while j &lt; len(s) and s[j] == s[i]</code>, why does the order matter?', a: '<code>and</code> stops at the first false part. Checking <code>j &lt; len(s)</code> <b>first</b> means <code>s[j]</code> is never read past the end, so it never crashes.' },
    { q: 'How do you flip the rows and columns of a grid?', a: 'New row <code>j</code> holds <code>row[j]</code> from every old row: <code>[[row[j] for row in grid] for j in range(len(grid[0]))]</code>.' },
    { q: 'What is your first move on a problem you cannot see how to start?', a: 'Work the example <b>by hand</b>, writing down every variable after every lap. The code is that table, written in Python. Name the pattern, then write the 3-line plan.' },
  ],
  reflect: 'Count your hints per exercise. Which patterns did you name correctly before coding? Which exercise needed the most help (that is the first thing to practise in Week 4)? What would you tell yourself on Day 1 about how to study?',
}
);

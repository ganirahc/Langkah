// Week 2 practice labs, part 3: written 2026-11-25 from the Lab G and Lab H reflections.
// Progress: the solutions are coming, but "choosing a pattern" is still the slow step, and ten
// review cards from Weeks 1-2 keep coming back as forgotten.
// Lab I turns those forgotten cards into small applied drills.
// Lab J trains the one skill that is still slow (picking the pattern) on its own, without solving.
// Add <script src="curriculum/week2-labs3.js"></script> after week2-labs2.js in index.html.
window.LANGKAH.days.push(
{
  id: 14.6, week: 2, minutes: 35, label: 'Lab I', short: 'I',
  title: 'Lab I: The cards you keep forgetting',
  goal: 'Turn your ten forgotten review cards into small code drills, each with a memory hook, so the answers stick because you used them.',
  ee: 'You remember the resistor colour code because you read real resistors, not because you stared at the chart. A review card is the chart. These drills are the real resistors.',
  learn: [
    { h: 'range(1, n + 1): the end is left out',
      html: `<p><b>Hook:</b> <code>range</code> works like slicing: it stops <b>before</b> the end value. So to include <code>n</code>, ask for <code>n + 1</code>.</p>`,
      code: `n = 5
print(list(range(1, n)))        # 1 to 4: n is missing
print(list(range(1, n + 1)))    # 1 to 5: n included

total = 0
for i in range(1, n + 1):
    total += i
print(total)` },
    { h: 'Best so far, and the three-step swap',
      html: `<p><b>Hook for best so far:</b> a peak detector holds the highest voltage it has seen. Start it with the <b>first reading</b>, not with <code>0</code>, because every reading might be negative.</p>
             <p><b>Hook for swap:</b> you need a <b>spare cup</b>. Pour a into the spare, b into a, the spare into b.</p>`,
      code: `nums = [-8, -3, -5]
biggest = nums[0]          # not 0! these are all negative
for x in nums:
    if x > biggest:
        biggest = x
print(biggest)

a = "coffee"
b = "tea"
spare = a
a = b
b = spare
print(a, b)` },
    { h: '= stores, == asks, and chains read left to right',
      html: `<p><b>Hook:</b> one <code>=</code> <b>stores</b>, two <code>==</code> <b>ask a question</b>. Read <code>same = a == b</code> from the right: "ask if a equals b, and store the answer in same".</p>
             <p>In <code>s.strip().lower()</code>, Python works <b>left to right</b>: <code>strip()</code> removes the outer spaces first, then <code>lower()</code> lowercases that result.</p>`,
      code: `a = " Hello "
b = "hello"
same = a.strip().lower() == b.strip().lower()
print(same)

print(repr(a.strip()))
print(repr(a.strip().lower()))` },
    { h: 'Functions: return, None, parameter, argument, self',
      html: `<p><b>Hook:</b> <code>print</code> is an LED: it shows something to a person. <code>return</code> is the output pin: it hands the value to the rest of the circuit. A function with no <code>return</code> gives back <code>None</code>.</p>
             <p><b>Parameter</b> = the input pin's name in <code>def</code>. <b>Argument</b> = the signal you connect when you call it. <code>self</code> in LeetCode code: leave it as the first parameter and ignore it.</p>`,
      code: `def add(a, b):          # a and b: PARAMETERS
    print(a + b)        # shows it, gives back nothing

x = add(2, 3)           # 2 and 3: ARGUMENTS
print(x)                # None

def add_ok(a, b):
    return a + b
print(add_ok(2, 3) * 10)   # 50: a returned value can be used

class Solution:
    def twice(self, n):    # self: ignore it
        return n * 2
print(Solution().twice(4))`,
      after: `<div class="callout tip"><b>Daily warm-up (2 minutes):</b> before each lesson, say these four hooks out loud without looking: "range stops before the end", "peak detector: start with the first reading", "= stores, == asks", "print is the LED, return is the output pin". Then check them. It is the same as a review card, only faster.</div>` },
  ],
  practice: [
    { id: 'd146e1', title: 'Sum from 1 to n',
      prompt: `<p>Write <code>sum_to(n)</code>, which returns <code>1 + 2 + … + n</code>. Use a loop with <code>range</code> (not the formula).</p><p>sum_to(5) → 15</p>`,
      starter: `def sum_to(n):
    pass
`,
      tests: [
        { name: 'sum_to(5) → 15', code: `__check(sum_to(5), 15)` },
        { name: 'sum_to(1) → 1', code: `__check(sum_to(1), 1)` },
        { name: 'sum_to(10) → 55', code: `__check(sum_to(10), 55)` },
        { name: 'sum_to(0) → 0', code: `__check(sum_to(0), 0)` },
      ],
      hints: ['START: <code>total = 0</code> above the loop. The loop must include <code>n</code> itself.', '<code>for i in range(1, n + 1): total += i</code>. Then <code>return total</code> after the loop.'],
      solution: `def sum_to(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total` },
    { id: 'd146e2', title: 'Biggest without max()',
      prompt: `<p>Write <code>biggest(nums)</code>, which returns the largest number in a non-empty list, <b>without</b> <code>max()</code>. Watch the all-negative case.</p><p>[3, 9, 4] → 9. [-8, -3, -5] → -3.</p>`,
      starter: `def biggest(nums):
    pass
`,
      tests: [
        { name: '[3, 9, 4] → 9', code: `__check(biggest([3, 9, 4]), 9)` },
        { name: 'All negative: [-8, -3, -5] → -3', code: `__check(biggest([-8, -3, -5]), -3)` },
        { name: 'One item: [7] → 7', code: `__check(biggest([7]), 7)` },
        { name: 'Biggest first: [9, 1, 2] → 9', code: `__check(biggest([9, 1, 2]), 9)` },
        { name: 'No max()', code: `assert not __calls("max"), "build it yourself without max()"` },
      ],
      hints: ['Hold the <b>first</b> value: <code>top = nums[0]</code>. Not <code>0</code>, because of the negative case.', '<code>for x in nums: if x &gt; top: top = x</code>. <code>return top</code> after the loop.'],
      solution: `def biggest(nums):
    top = nums[0]
    for x in nums:
        if x > top:
            top = x
    return top` },
    { id: 'd146e3', title: 'Swap the ends',
      prompt: `<p>Write <code>swap_ends(items)</code>, which returns a <b>new</b> list where the first and last items trade places. Use the three-step swap with a spare variable. A list with fewer than 2 items is returned unchanged. Do not change the original list.</p><p>[1, 2, 3, 4] → [4, 2, 3, 1]</p>`,
      starter: `def swap_ends(items):
    pass
`,
      tests: [
        { name: '[1, 2, 3, 4] → [4, 2, 3, 1]', code: `__check(swap_ends([1, 2, 3, 4]), [4, 2, 3, 1])` },
        { name: 'Two items: [1, 2] → [2, 1]', code: `__check(swap_ends([1, 2]), [2, 1])` },
        { name: 'One item: [5] → [5]', code: `__check(swap_ends([5]), [5])` },
        { name: 'Empty → []', code: `__check(swap_ends([]), [])` },
        { name: 'Original list is not changed', code: `src = [1, 2, 3]\nswap_ends(src)\n__check(src, [1, 2, 3])` },
      ],
      hints: ['Start with a copy so the original stays safe: <code>result = items[:]</code>.', 'Only swap when <code>len(result) &gt;= 2</code>. Spare cup: <code>spare = result[0]</code>, then <code>result[0] = result[-1]</code>, then <code>result[-1] = spare</code>. <code>return result</code>.'],
      solution: `def swap_ends(items):
    result = items[:]
    if len(result) >= 2:
        spare = result[0]
        result[0] = result[-1]
        result[-1] = spare
    return result` },
    { id: 'd146e4', title: 'Same text?',
      prompt: `<p>Write <code>same_text(a, b)</code>, which returns <code>True</code> when the two texts are equal after removing outer spaces and ignoring upper/lower case. Store the answer in a variable called <code>same</code> first, then return it.</p><p>(" Hello ", "hello") → True</p>`,
      starter: `def same_text(a, b):
    pass
`,
      tests: [
        { name: '(" Hello ", "hello") → True', code: `__check(same_text(" Hello ", "hello"), True)` },
        { name: '("Cat", "dog") → False', code: `__check(same_text("Cat", "dog"), False)` },
        { name: '("  a", "A  ") → True', code: `__check(same_text("  a", "A  "), True)` },
        { name: 'Spaces inside still count: ("a b", "ab") → False', code: `__check(same_text("a b", "ab"), False)` },
      ],
      hints: ['Chain on each text: <code>a.strip().lower()</code>, left to right.', '<code>same = a.strip().lower() == b.strip().lower()</code>, then <code>return same</code>. The comparison is already True or False.'],
      solution: `def same_text(a, b):
    same = a.strip().lower() == b.strip().lower()
    return same` },
    { id: 'd146e5', title: 'It prints it. Why do the checks fail?',
      prompt: `<p>This function <i>shows</i> the right number, but the checks fail. Fix it so it <b>hands the answer back</b>.</p>`,
      starter: `def average(nums):
    total = 0
    for n in nums:
        total += n
    print(total / len(nums))

average([2, 4, 6])`,
      tests: [
        { name: 'average([2, 4, 6]) returns 4', code: `__close(average([2, 4, 6]), 4)` },
        { name: 'average([1, 2]) returns 1.5', code: `__close(average([1, 2]), 1.5)` },
        { name: 'average([5]) returns 5', code: `__close(average([5]), 5)` },
      ],
      hints: ['What does the function give <b>back</b>? Try <code>print(average([2, 4, 6]))</code>. It shows <code>None</code>.', 'Replace the <code>print(...)</code> line inside the function with <code>return ...</code>.'],
      solution: `def average(nums):
    total = 0
    for n in nums:
        total += n
    return total / len(nums)

print(average([2, 4, 6]))` },
  ],
  challenge: {
    id: 'd146c', title: 'Running Sum of 1d Array',
    leetcode: { num: 1480, difficulty: 'Easy', url: 'https://leetcode.com/problems/running-sum-of-1d-array/' },
    prompt: `<p>You opened the solution to this one on Day 9. Today it is the <b>same logic as Lab D's "Running total"</b>, only wrapped in a LeetCode class. Return the running sum: item <code>i</code> is the sum of <code>nums[0]</code> up to <code>nums[i]</code>.</p><p><b>Example:</b> [1, 2, 3, 4] → [1, 3, 6, 10].</p><p>Write your 3-line plan (START / EACH ITEM / END) before the code. Remember what to do with <code>self</code>.</p>`,
    starter: `class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        pass
`,
    tests: [
      { name: '[1, 2, 3, 4] → [1, 3, 6, 10]', code: `__check(Solution().runningSum([1, 2, 3, 4]), [1, 3, 6, 10])` },
      { name: '[1, 1, 1, 1, 1] → [1, 2, 3, 4, 5]', code: `__check(Solution().runningSum([1, 1, 1, 1, 1]), [1, 2, 3, 4, 5])` },
      { name: '[3, 1, 2, 10, 1] → [3, 4, 6, 16, 17]', code: `__check(Solution().runningSum([3, 1, 2, 10, 1]), [3, 4, 6, 16, 17])` },
      { name: 'One item: [5] → [5]', code: `__check(Solution().runningSum([5]), [5])` },
    ],
    hints: ['Two things start above the loop: <code>total = 0</code> and <code>result = []</code>. It is a build that carries a number.', 'Each lap: <code>total += n</code>, then <code>result.append(total)</code>. <code>return result</code> after the loop.'],
    solution: `class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        total = 0
        result = []
        for n in nums:
            total += n
            result.append(total)
        return result`,
    approach: 'If you could write this without opening Lab D, that is real progress: the logic <b>transferred</b> into a different wrapper. If you needed Lab D, that is fine too. Note it, and retype it from memory tomorrow. Then submit it on LeetCode.',
  },
  cards: [
    { q: 'Why do we write <code>range(1, n + 1)</code>?', a: '<code>range</code> stops <b>before</b> the end value, like slicing. To include <code>n</code>, ask for <code>n + 1</code>.' },
    { q: 'Say <code>same = a == b</code> in plain words.', a: '"Ask whether a equals b, and store the answer (True or False) in <code>same</code>." One <code>=</code> stores, two <code>==</code> ask.' },
    { q: 'What does <code>s.strip().lower()</code> do, and in what order?', a: 'Left to right: <code>strip()</code> removes the outer spaces first, then <code>lower()</code> lowercases that result.' },
    { q: 'Biggest value without <code>max()</code>: what do you start with, and when do you replace it?', a: 'Start with the <b>first item</b> (not 0). Replace it whenever an item is <b>bigger</b>. (The peak detector.)' },
    { q: 'What are the 3 steps of a swap?', a: '<code>spare = a</code>, <code>a = b</code>, <code>b = spare</code>. (The spare cup.)' },
  ],
  reflect: 'Which of the five drills could you do with no peeking? Which hook helped you the most? Is there still a card where you could not say the answer out loud before checking it?',
},
{
  id: 14.7, week: 2, minutes: 40, label: 'Lab J', short: 'J',
  title: 'Lab J: The pattern sorting hat',
  goal: 'Get faster at the one step that is still slow: choosing the pattern. First sort ten problem sentences without solving them, then solve a few.',
  ee: 'An experienced engineer looks at a requirement and says "that is a low-pass filter" within seconds, before touching a component. They are fast because they practise <b>classifying</b>, not because they design faster. Today you practise only the classifying.',
  learn: [
    { h: 'Speed comes from sorting, not from solving',
      html: `<p>You wrote that choosing the pattern still takes a long time. That is the right thing to practise on its own. In the exercises below you will sort <b>ten problems into patterns without writing any solution</b>. Ten sorts take about ten minutes, and each one builds the same skill as a full problem, without the typing.</p>
             <div class="callout tip">If you sort a sentence wrongly, that is useful: read the answer, say <i>why</i> out loud, and move on. Don't solve it.</div>` },
    { h: 'Look at the OUTPUT first ⭐',
      html: `<p>Don't start from the input. Start from <b>what the function returns</b>. The output type narrows the choice a lot:</p>
             <div class="table-wrap"><table class="plain"><tr><th>It returns…</th><th>Likely pattern</th><th>Then ask</th></tr>
             <tr><td>a <b>list</b></td><td>build or filter</td><td>One per item (build), or only some (filter)?</td></tr>
             <tr><td>an <b>index</b> / position</td><td>find</td><td>First or last match? (first: early return; last: keep updating)</td></tr>
             <tr><td><b>True / False</b></td><td>seen, or compare</td><td>"Any / repeated" (seen)? "Same as" (clean, then compare)?</td></tr>
             <tr><td>a <b>number</b></td><td>accumulator, count or best</td><td>Total (accumulator)? How many (count)? Biggest/longest (best)?</td></tr>
             <tr><td>a <b>dict</b></td><td>count or group</td><td>Number per key (count)? List per key (group)?</td></tr></table></div>` },
    { h: 'When two patterns are needed, the order is forced',
      html: `<p>Some sentences need two patterns. The order is never a choice: <b>whatever produces information goes first</b>.</p>
             <ul class="clean"><li><b>count → find:</b> "first letter that appears only once". You cannot find until everything is counted.</li>
             <li><b>count → best:</b> "the number that appears most often". You cannot pick a winner until everything is counted.</li>
             <li><b>clean → compare:</b> "reads the same backwards, ignoring punctuation". You cannot compare until the text is cleaned.</li></ul>`,
      code: `def first_letter_once(s):
    # step 1: COUNT
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    # step 2: FIND (walk the text again, in order)
    for ch in s:
        if counts[ch] == 1:
            return ch
    return None

print(first_letter_once("swiss"))
print(first_letter_once("aabb"))` },
    { h: 'The 30-second routine for any new problem',
      html: `<ol><li><b>Underline</b> the verb and the question word ("return", "how many", "first", "any").</li>
             <li>Say the <b>output type</b>: list, index, True/False, number or dict.</li>
             <li>Pick the pattern from the table. If two fit, put the information-producing one first.</li>
             <li><b>Only then</b> write START / EACH ITEM / END as comments.</li></ol>
             <p>If you can say the pattern aloud in 30 seconds, you have done the hardest part. The code is the same skeleton you have typed many times.</p>` },
  ],
  practice: [
    { id: 'd147e1', title: 'Sorting hat: ten sentences',
      prompt: `<p><b>No solving.</b> Fill in <code>answers</code> with the pattern for each sentence. Allowed values: <code>"build"</code>, <code>"filter"</code>, <code>"find"</code>, <code>"count"</code>, <code>"seen"</code>, <code>"best"</code>, <code>"count then find"</code>, <code>"count then best"</code>, <code>"clean then compare"</code>. Use the output type first. Try it with a 3-minute timer.</p>
             <ol><li>Return a list with the square of every number.</li>
             <li>Return only the words longer than 4 letters.</li>
             <li>Return the index of the first space in the text.</li>
             <li>Return True if the text has any repeated letter.</li>
             <li>Return how many times each letter appears.</li>
             <li>Return the longest word in the list.</li>
             <li>Return the first letter that appears only once.</li>
             <li>Return True if two texts are made of exactly the same letters.</li>
             <li>Return the number that appears most often.</li>
             <li>Return True if the text reads the same backwards, ignoring spaces and punctuation.</li></ol>`,
      starter: `answers = {
    1: "",
    2: "",
    3: "",
    4: "",
    5: "",
    6: "",
    7: "",
    8: "",
    9: "",
    10: "",
}
`,
      tests: [
        { name: 'Sentence 1', code: `assert answers.get(1) == "build", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 2', code: `assert answers.get(2) == "filter", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 3', code: `assert answers.get(3) == "find", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 4', code: `assert answers.get(4) == "seen", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 5', code: `assert answers.get(5) == "count", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 6', code: `assert answers.get(6) == "best", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 7', code: `assert answers.get(7) == "count then find", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 8', code: `assert answers.get(8) == "count", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 9', code: `assert answers.get(9) == "count then best", "Look at the output type again. What is returned?"` },
        { name: 'Sentence 10', code: `assert answers.get(10) == "clean then compare", "Look at the output type again. What is returned?"` },
      ],
      hints: ['Say the output type for each sentence: list, index, True/False, number or dict. Then use the table in the lesson.', 'Sentences 7 and 9 need two patterns in a row. Ask: what must be known <b>before</b> the second step can work?', 'Sentence 8 returns True/False, but it needs "how many of each letter". Which pattern gives that? Sentence 4 only needs "have I seen it", not "how many".'],
      solution: `answers = {
    1: "build",
    2: "filter",
    3: "find",
    4: "seen",
    5: "count",
    6: "best",
    7: "count then find",
    8: "count",
    9: "count then best",
    10: "clean then compare",
}` },
    { id: 'd147e2', title: 'Now solve sentence 1',
      prompt: `<p>Write <code>squares(nums)</code>, which returns a list with the square of every number (sentence 1). Plan in comments first.</p><p>[1, 2, 3] → [1, 4, 9]</p>`,
      starter: `def squares(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3] → [1, 4, 9]', code: `__check(squares([1, 2, 3]), [1, 4, 9])` },
        { name: 'Negatives: [-3, 0] → [9, 0]', code: `__check(squares([-3, 0]), [9, 0])` },
        { name: 'Empty → []', code: `__check(squares([]), [])` },
      ],
      hints: ['It is the <b>build</b> skeleton: <code>result = []</code>, a loop, <code>result.append(...)</code>, <code>return result</code>.', '<code>result.append(n * n)</code>'],
      solution: `def squares(nums):
    result = []
    for n in nums:
        result.append(n * n)
    return result` },
    { id: 'd147e3', title: 'Now solve sentence 3',
      prompt: `<p>Write <code>first_space(text)</code>, which returns the index of the first space in the text, or <code>-1</code> if there is none (sentence 3).</p><p>"hi there" → 2</p>`,
      starter: `def first_space(text):
    pass
`,
      tests: [
        { name: '"hi there" → 2', code: `__check(first_space("hi there"), 2)` },
        { name: 'First one counts: "a b c" → 1', code: `__check(first_space("a b c"), 1)` },
        { name: 'No space → -1', code: `__check(first_space("hello"), -1)` },
        { name: 'Empty → -1', code: `__check(first_space(""), -1)` },
      ],
      hints: ['It is the <b>find</b> skeleton: <code>for i, ch in enumerate(text):</code>.', '<code>if ch == " ": return i</code> inside the loop. <code>return -1</code> after the loop.'],
      solution: `def first_space(text):
    for i, ch in enumerate(text):
        if ch == " ":
            return i
    return -1` },
    { id: 'd147e4', title: 'Now solve sentence 6',
      prompt: `<p>Write <code>longest_word(words)</code>, which returns the longest word in a non-empty list (sentence 6). If two words tie, return the one that comes <b>first</b>.</p><p>["hi", "python", "cat"] → "python"</p>`,
      starter: `def longest_word(words):
    pass
`,
      tests: [
        { name: '["hi", "python", "cat"] → "python"', code: `__check(longest_word(["hi", "python", "cat"]), "python")` },
        { name: 'Tie goes to the first: ["ab", "cd"] → "ab"', code: `__check(longest_word(["ab", "cd"]), "ab")` },
        { name: 'One word: ["x"] → "x"', code: `__check(longest_word(["x"]), "x")` },
        { name: 'Longest last: ["a", "bb", "ccc"] → "ccc"', code: `__check(longest_word(["a", "bb", "ccc"]), "ccc")` },
      ],
      hints: ['It is the <b>best so far</b> skeleton: hold the first word, <code>top = words[0]</code>.', 'Replace it only when a word is <b>strictly longer</b>: <code>if len(w) &gt; len(top): top = w</code>. Using <code>&gt;</code> (not <code>&gt;=</code>) keeps the first one on a tie.'],
      solution: `def longest_word(words):
    top = words[0]
    for w in words:
        if len(w) > len(top):
            top = w
    return top` },
  ],
  challenge: {
    id: 'd147c', title: 'Single Number',
    leetcode: { num: 136, difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/' },
    prompt: `<p>Every number in <code>nums</code> appears <b>twice</b>, except one that appears <b>once</b>. Return that single number.</p><p><b>Examples:</b> [2, 2, 1] → 1. [4, 1, 2, 1, 2] → 4.</p><p>Before any code, run the 30-second routine and write the answer as a comment: <i>what is the output type, and which pattern(s), in which order?</i> (Hint: look at sentence 7.)</p>`,
    starter: `class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        pass
`,
    tests: [
      { name: '[2, 2, 1] → 1', code: `__check(Solution().singleNumber([2, 2, 1]), 1)` },
      { name: '[4, 1, 2, 1, 2] → 4', code: `__check(Solution().singleNumber([4, 1, 2, 1, 2]), 4)` },
      { name: 'One item: [1] → 1', code: `__check(Solution().singleNumber([1]), 1)` },
      { name: 'Negatives: [-1, -1, -2] → -2', code: `__check(Solution().singleNumber([-1, -1, -2]), -2)` },
    ],
    hints: ['"How many times does each number appear?" is the count skeleton. Then you need "the one with count 1", which is a find.', 'Pass 1: <code>counts = {}</code> and the counting line. Pass 2: <code>for n in counts:</code> then <code>if counts[n] == 1: return n</code>.', 'Another way, with the seen idea: add a number to a set when you meet it, and remove it when you meet it again. What is left is the single number.'],
    solution: `class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        counts = {}
        for n in nums:
            counts[n] = counts.get(n, 0) + 1
        for n in counts:
            if counts[n] == 1:
                return n`,
    approach: 'Output is <b>one number</b>, and the wording is <b>"appears once"</b>: <b>count, then find</b>. It is the same shape as "first unique character", but with numbers. There is a clever follow-up that uses no extra memory. You do not need it yet. Submit this version on LeetCode.',
  },
  cards: [
    { q: 'You see a new problem. What do you look at <b>first</b> to choose the pattern?', a: 'The <b>output type</b>: list (build/filter), index (find), True/False (seen or compare), number (accumulator, count or best), dict (count or group).' },
    { q: 'What is the 30-second routine for any new problem?', a: '1) Underline the verb and the question word. 2) Say the output type. 3) Pick the pattern (two? information-producing one first). 4) Only then write START / EACH ITEM / END.' },
    { q: 'Give three problems that need two patterns, with the order.', a: '<b>count → find</b> (first unique, single number). <b>count → best</b> (most common). <b>clean → compare</b> (palindrome ignoring punctuation).' },
    { q: 'A True/False problem: how do you choose between "seen" and "compare"?', a: '"Any / repeated / already there" → <b>seen</b> (a set). "Same as / reads the same / anagram" → <b>compare</b> (clean first, or compare two counts).' },
  ],
  reflect: 'Time yourself: how long did the ten sentences take, and how many did you get right the first time? Which sentence fooled you, and which word in it should have told you the pattern?',
}
);

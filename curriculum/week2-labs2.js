// Week 2 practice labs, part 2: written 2026-11-18 from the Lab D, E and F reflections.
// Lab D went well ("easier for me to comprehend which one for what"). Labs E and F did not:
// the solutions are forgotten and re-checked from old lessons, and the steps are hard to start.
// So: Lab G trains "which pattern is it?" and rebuilding skeletons from memory,
// Lab H trains plan-first with scaffolding that fades away.
// Add <script src="curriculum/week2-labs2.js"></script> after week2-labs.js in index.html.
window.LANGKAH.days.push(
{
  id: 14.4, week: 2, minutes: 40, label: 'Lab G', short: 'G',
  title: 'Lab G: Which pattern is it?',
  goal: 'Stop re-reading old lessons. Learn to spot the pattern from the wording of a problem, and rebuild the six skeletons from memory.',
  ee: 'When you design a circuit you don\'t re-derive a low-pass filter every time. You read the requirement, think "that\'s a low-pass", and reach for the <b>standard circuit</b>, only changing the component values. The patterns are your standard circuits. You only need to memorise <b>six skeletons</b>, not twenty solutions.',
  learn: [
    { h: 'The six skeletons ⭐',
      html: `<p>Almost every problem in Weeks 1–2 is one of these six, or two of them in a row. Run this code, read it, then cover it and try to retype it (more on that below).</p>`,
      code: `items = [3, 8, 5, 8]

def build(items):                  # one new item per old item
    result = []
    for x in items:
        result.append(x * 2)
    return result

def filter_big(items):             # keep only some
    result = []
    for x in items:
        if x > 4:
            result.append(x)
    return result

def find(items, target):           # where is it?
    for i, x in enumerate(items):
        if x == target:
            return i
    return -1

def count(items):                  # how many of each?
    counts = {}
    for x in items:
        counts[x] = counts.get(x, 0) + 1
    return counts

def has_repeat(items):             # have I seen it before?
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False

def best(items):                   # the biggest so far
    top = items[0]
    for x in items:
        if x > top:
            top = x
    return top

print(build(items), filter_big(items), find(items, 5))
print(count(items), has_repeat(items), best(items))`,
      after: `<p>Look at what is the <b>same</b> in all six: something is created <b>above</b> the loop, one loop runs over the items, and the <code>return</code> comes <b>after</b> the loop (except for the early "found it" returns). That shared shape is what you are really learning.</p>` },
    { h: 'Read the question word: trigger words → pattern',
      html: `<p>You don't choose a pattern by remembering old problems. You choose it from the <b>words in the question</b>. Underline the verb and the question word.</p>
             <div class="table-wrap"><table class="plain"><tr><th>The problem says…</th><th>Trigger</th><th>Pattern</th></tr>
             <tr><td>"Return the <b>lengths</b> of all words"</td><td>one answer per item</td><td><b>build</b></td></tr>
             <tr><td>"Return <b>only</b> the even numbers"</td><td>keep some, drop others</td><td><b>filter</b></td></tr>
             <tr><td>"Return the <b>index</b> of the <b>first</b>…"</td><td>position / first that</td><td><b>find</b></td></tr>
             <tr><td>"<b>How many</b> times does each…", "most common", "anagram"</td><td>tally per item</td><td><b>count</b> (dict)</td></tr>
             <tr><td>"Is there a <b>duplicate</b>?", "<b>already seen</b>", "is it in…"</td><td>have I met it before</td><td><b>seen</b> (set)</td></tr>
             <tr><td>"Return the <b>biggest / longest / best</b>…"</td><td>one winner</td><td><b>best so far</b></td></tr></table></div>
             <p>Some problems need <b>two in a row</b>. "First unique character" says <i>how many</i> (count) and then <i>first</i> (find): pass 1 is count, pass 2 is find. "Most common" is count, then best so far.</p>` },
    { h: 'Write the skeleton once, reuse it',
      html: `<p>From your Lab E reflection: <i>"I keep forgetting the exact solution"</i>. The trick is that you don't have 20 solutions to remember. The <b>count</b> skeleton below solves four different problems from Week 2. Only what happens <b>after</b> the counting changes.</p>`,
      code: `def count_items(items):
    counts = {}
    for x in items:
        counts[x] = counts.get(x, 0) + 1
    return counts

# 1. letters in a word
print(count_items("banana"))

# 2. anagram: compare two tally sheets
print(count_items("rat") == count_items("tar"))

# 3. first unique character: count, then find
s = "loveleetcode"
c = count_items(s)
for i, ch in enumerate(s):
    if c[ch] == 1:
        print("first unique at", i)
        break

# 4. most common: count, then best so far
nums = [1, 3, 2, 3, 3, 1]
c = count_items(nums)
best_key = None
best_count = 0
for k in c:
    if c[k] > best_count:
        best_key = k
        best_count = c[k]
print("most common:", best_key)`,
      after: `<p>Same four lines every time, then a different ending. Memorise the four lines, not the four problems.</p>` },
    { h: 'Why re-reading does not fix forgetting',
      html: `<p>You wrote that you re-typed the code in the lessons, and you still check them many times when a new problem comes. That is completely normal, and it has a clear cause: <b>looking at an answer feels like learning, but your brain only stores what you pull out of it yourself.</b> It is like learning the resistor colour code: you don't learn it by staring at the chart, you learn it by reading real resistors and checking afterwards.</p>
             <p>So use this routine for every exercise from now on:</p>
             <ol><li><b>Name the pattern</b> out loud from the trigger words. (This lab trains exactly that.)</li>
             <li><b>Blank page, 5 minutes.</b> Write the skeleton from memory, even if it is wrong or incomplete.</li>
             <li><b>Stuck?</b> Don't open the old lesson. Open <b>hint 1 only</b>, then try again for 3 minutes.</li>
             <li><b>Next day:</b> press ↺ Reset on yesterday's exercise and retype it from memory.</li></ol>
             <div class="callout tip">Getting a skeleton wrong from memory and then fixing it teaches you <b>more</b> than copying it correctly. Wrong attempts are the training.</div>` },
  ],
  practice: [
    { id: 'd144e1', title: 'Lengths of words',
      prompt: `<p>Set <code>pattern</code> to one of <code>"build"</code>, <code>"filter"</code>, <code>"find"</code>, <code>"count"</code> or <code>"seen"</code> (read the trigger words!). Then write <code>word_lengths(words)</code>, which returns the length of every word, in order.</p><p>["hi", "cat", ""] → [2, 3, 0]</p>`,
      starter: `pattern = ""

def word_lengths(words):
    pass
`,
      tests: [
        { name: 'Pattern named correctly', code: `__check(pattern, "build")` },
        { name: '["hi", "cat", ""] → [2, 3, 0]', code: `__check(word_lengths(["hi", "cat", ""]), [2, 3, 0])` },
        { name: 'Empty → []', code: `__check(word_lengths([]), [])` },
      ],
      hints: ['Trigger: "the length of <b>every</b> word", one answer per item.', 'Skeleton: <code>result = []</code>, <code>for w in words:</code>, <code>result.append(len(w))</code>, then <code>return result</code> after the loop.'],
      solution: `pattern = "build"

def word_lengths(words):
    result = []
    for w in words:
        result.append(len(w))
    return result` },
    { id: 'd144e2', title: 'Short words only',
      prompt: `<p>Name the <code>pattern</code>, then write <code>short_words(words)</code>, which returns only the words with <b>3 letters or fewer</b>, in order.</p><p>["hi", "python", "cat", "ab"] → ["hi", "cat", "ab"]</p>`,
      starter: `pattern = ""

def short_words(words):
    pass
`,
      tests: [
        { name: 'Pattern named correctly', code: `__check(pattern, "filter")` },
        { name: '["hi", "python", "cat", "ab"] → ["hi", "cat", "ab"]', code: `__check(short_words(["hi", "python", "cat", "ab"]), ["hi", "cat", "ab"])` },
        { name: 'None short → []', code: `__check(short_words(["python", "snake"]), [])` },
        { name: 'Empty → []', code: `__check(short_words([]), [])` },
      ],
      hints: ['Trigger: "<b>only</b> the words that…". Keep some, drop others.', 'Same as the build, but the <code>append</code> is inside <code>if len(w) &lt;= 3:</code>.'],
      solution: `pattern = "filter"

def short_words(words):
    result = []
    for w in words:
        if len(w) <= 3:
            result.append(w)
    return result` },
    { id: 'd144e3', title: 'Position of the first negative',
      prompt: `<p>Name the <code>pattern</code>, then write <code>first_negative_index(nums)</code>, which returns the <b>index</b> of the first number below zero, or <code>-1</code> if there is none. (Zero is not negative.)</p><p>[3, 5, -2, -7] → 2</p>`,
      starter: `pattern = ""

def first_negative_index(nums):
    pass
`,
      tests: [
        { name: 'Pattern named correctly', code: `__check(pattern, "find")` },
        { name: '[3, 5, -2, -7] → 2', code: `__check(first_negative_index([3, 5, -2, -7]), 2)` },
        { name: 'None → -1', code: `__check(first_negative_index([1, 2]), -1)` },
        { name: 'Zero is not negative: [0, -1] → 1', code: `__check(first_negative_index([0, -1]), 1)` },
        { name: 'Empty → -1', code: `__check(first_negative_index([]), -1)` },
      ],
      hints: ['Trigger: "the <b>index</b> of the <b>first</b>…". Use <code>enumerate</code>.', '<code>return i</code> inside the loop when <code>n &lt; 0</code>. <code>return -1</code> after the loop.'],
      solution: `pattern = "find"

def first_negative_index(nums):
    for i, n in enumerate(nums):
        if n < 0:
            return i
    return -1` },
    { id: 'd144e4', title: 'Word tally',
      prompt: `<p>Name the <code>pattern</code>, then write <code>word_tally(words)</code>, which returns a dict showing how many times each word appears. Case matters: <code>"A"</code> and <code>"a"</code> are different.</p><p>["a", "b", "a"] → {"a": 2, "b": 1}</p>`,
      starter: `pattern = ""

def word_tally(words):
    pass
`,
      tests: [
        { name: 'Pattern named correctly', code: `__check(pattern, "count")` },
        { name: '["a", "b", "a"] → {"a": 2, "b": 1}', code: `__check(word_tally(["a", "b", "a"]), {"a": 2, "b": 1})` },
        { name: 'Case matters', code: `__check(word_tally(["A", "a"]), {"A": 1, "a": 1})` },
        { name: 'Empty → {}', code: `__check(word_tally([]), {})` },
      ],
      hints: ['Trigger: "<b>how many</b> times <b>each</b>". That is a tally sheet, so a dict.', '<code>counts = {}</code> above the loop. Inside: <code>counts[w] = counts.get(w, 0) + 1</code>. <code>return counts</code> after the loop.'],
      solution: `pattern = "count"

def word_tally(words):
    counts = {}
    for w in words:
        counts[w] = counts.get(w, 0) + 1
    return counts` },
    { id: 'd144e5', title: 'Any repeated letter?',
      prompt: `<p>Name the <code>pattern</code>, then write <code>has_repeated_letter(s)</code>, which returns <code>True</code> if any character appears more than once, otherwise <code>False</code>.</p><p>"hello" → True. "world" → False.</p>`,
      starter: `pattern = ""

def has_repeated_letter(s):
    pass
`,
      tests: [
        { name: 'Pattern named correctly', code: `__check(pattern, "seen")` },
        { name: '"hello" → True', code: `__check(has_repeated_letter("hello"), True)` },
        { name: '"world" → False', code: `__check(has_repeated_letter("world"), False)` },
        { name: '"aa" → True', code: `__check(has_repeated_letter("aa"), True)` },
        { name: 'Empty → False', code: `__check(has_repeated_letter(""), False)` },
      ],
      hints: ['Trigger: "<b>appears more than once</b>", "have I met it before". Not "how many", so a set is enough.', '<code>seen = set()</code> above the loop. Inside: <code>if ch in seen: return True</code>, then <code>seen.add(ch)</code>. <code>return False</code> after the loop.'],
      solution: `pattern = "seen"

def has_repeated_letter(s):
    seen = set()
    for ch in s:
        if ch in seen:
            return True
        seen.add(ch)
    return False` },
  ],
  challenge: {
    id: 'd144c', title: 'Ransom Note',
    leetcode: { num: 383, difficulty: 'Easy', url: 'https://leetcode.com/problems/ransom-note/' },
    prompt: `<p>Can you build the ransom note <code>ransomNote</code> by cutting letters out of <code>magazine</code>? Each letter in the magazine can be used <b>once</b>. Return <code>True</code> or <code>False</code>.</p><p><b>Examples:</b> ("a", "b") → False. ("aa", "ab") → False. ("aa", "aab") → True.</p><p>Before coding, write one comment with the pattern name and the trigger words that told you.</p>`,
    starter: `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        pass
`,
    tests: [
      { name: '("a", "b") → False', code: `__check(Solution().canConstruct("a", "b"), False)` },
      { name: '("aa", "ab") → False', code: `__check(Solution().canConstruct("aa", "ab"), False)` },
      { name: '("aa", "aab") → True', code: `__check(Solution().canConstruct("aa", "aab"), True)` },
      { name: '("abc", "cba") → True', code: `__check(Solution().canConstruct("abc", "cba"), True)` },
      { name: 'Note longer than magazine → False', code: `__check(Solution().canConstruct("aaa", "aa"), False)` },
    ],
    hints: ['Trigger: "each letter can be used <b>once</b>", so you need <b>how many</b> of each letter the magazine has. That is the count skeleton.', 'Step 1: count the magazine letters (<code>counts = {}</code> and the usual line). Step 2: loop over the ransom note and use up one letter at a time.', 'In step 2: if <code>counts.get(ch, 0) == 0</code>, return <code>False</code> right away (inside the loop). Otherwise <code>counts[ch] -= 1</code>. After the loop: <code>return True</code>.'],
    solution: `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        counts = {}
        for ch in magazine:
            counts[ch] = counts.get(ch, 0) + 1
        for ch in ransomNote:
            if counts.get(ch, 0) == 0:
                return False
            counts[ch] -= 1
        return True`,
    approach: 'Pattern: <b>count</b>, then <b>use up</b>. Same count skeleton as the anagram, but the second loop <b>subtracts</b>. Early <code>return False</code> inside, <code>return True</code> after the loop, exactly the rule from Lab D. Submit it on LeetCode when it passes.',
  },
  cards: [
    { q: 'Name the six skeletons from Lab G.', a: '<b>build</b>, <b>filter</b>, <b>find</b>, <b>count</b> (dict), <b>seen</b> (set), <b>best so far</b>.' },
    { q: 'Which trigger words mean "count" (a dict)?', a: '"How many times each", "most common", "frequency", "anagram". Anything that needs a <b>tally per item</b>.' },
    { q: 'Which trigger words mean "seen" (a set)?', a: '"Duplicate", "appears more than once", "have I met it", "is it in…". You only need <b>yes or no</b>, not how many.' },
    { q: 'Some problems need two patterns. Give two examples.', a: '<b>First unique character</b>: count, then find. <b>Most common number</b>: count, then best so far.' },
    { q: 'You are stuck on a problem. What is the routine <b>before</b> opening an old lesson?', a: 'Name the pattern. 5 minutes on a blank page, writing the skeleton from memory. Open <b>hint 1 only</b>, then 3 more minutes. Tomorrow, retype it from memory.' },
  ],
  reflect: 'For each of the 5 exercises, could you name the pattern from the trigger words <b>before</b> opening a hint? Which trigger words fooled you? Did you open an old lesson, and if so, at what point?',
},
{
  id: 14.5, week: 2, minutes: 45, label: 'Lab H', short: 'H',
  title: 'Lab H: Plan first, then the training wheels come off',
  goal: 'Practise the 5-step method with scaffolding that fades: exercise 1 gives you the plan, exercise 2 gives only the headings, exercise 3 gives nothing but the function name.',
  ee: 'Before you solder anything you draw a <b>block diagram</b>: input stage, processing stage, output stage. You test each block separately, and you never start with a blank board and a hot iron. A code plan is a block diagram written as three comments.',
  learn: [
    { h: 'Three questions before any code ⭐',
      html: `<p>From your Lab F reflection: <i>"focus on the steps to produce the resolution"</i>. For every list, string or dict problem, answer these three questions <b>in plain words, as comments</b>. They turn into code almost line by line.</p>
             <div class="table-wrap"><table class="plain"><tr><th>Question</th><th>Becomes</th></tr>
             <tr><td><b>START:</b> what do I create before the loop?</td><td><code>0</code>, <code>""</code>, <code>[]</code>, <code>{}</code> or <code>set()</code>, <b>above</b> the loop</td></tr>
             <tr><td><b>EACH ITEM:</b> what do I do with one item?</td><td>the loop body (maybe with an <code>if</code>)</td></tr>
             <tr><td><b>END:</b> what do I return, and when?</td><td><code>return</code> after the loop (or an early one inside)</td></tr></table></div>`,
      code: `def sum_evens(nums):
    # START: a number accumulator, so 0
    total = 0
    # EACH ITEM: only if it is even, add it
    for n in nums:
        if n % 2 == 0:
            total += n
    # END: return after the loop
    return total

print(sum_evens([1, 2, 3, 4]))` },
    { h: 'The 5 steps on a real problem, thinking aloud',
      html: `<p>Problem: <i>"Group words by their first letter."</i> This is what the thinking looks like, before a single line of code.</p>
             <ol><li><b>Understand.</b> Input: a list of words. Output: a dict. Each key is a letter, each value is a <b>list</b> of words.</li>
             <li><b>Example by hand.</b> ["apple", "banana", "avocado"]. apple → 'a', so a: [apple]. banana → 'b', so b: [banana]. avocado → 'a' again, so a: [apple, avocado].</li>
             <li><b>Plan.</b> START: <code>groups = {}</code>. EACH ITEM: take the first letter; if it is new, create its empty list; append the word. END: return <code>groups</code>.</li>
             <li><b>Code.</b> Turn each plan line into code.</li>
             <li><b>Test.</b> Normal input, empty input, one tricky input.</li></ol>`,
      code: `def group_by_first(words):
    # START
    groups = {}
    # EACH ITEM
    for w in words:
        key = w[0]
        if key not in groups:
            groups[key] = []
        groups[key].append(w)
    # END
    return groups

print(group_by_first(["apple", "banana", "avocado"]))`,
      after: `<p>Steps 1 to 3 took no code at all, and by step 4 there was nothing left to figure out. That is why the plan makes the "hard part" feel smaller.</p>` },
    { h: 'Test with three inputs, every time',
      html: `<p>Step 5 is not "run it once and hope". Pick <b>three</b> inputs on purpose:</p>
             <ul class="clean"><li><b>Normal:</b> the example from the problem.</li>
             <li><b>Smallest:</b> empty list, empty string, one item.</li>
             <li><b>Tricky:</b> duplicates, ties, negatives, or "nothing found".</li></ul>`,
      code: `def first_unique(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1

print(first_unique("loveleetcode"))   # normal: 2
print(first_unique("z"))              # smallest: 0
print(first_unique(""))               # smallest: -1
print(first_unique("aabb"))           # tricky, nothing unique: -1`,
      after: `<p>Do the three inputs <b>by hand first</b>, then run the code. If your hand answer and the code's answer differ, you have found your bug before LeetCode did.</p>` },
    { h: 'The stuck ladder',
      html: `<p>When a problem will not start, climb one rung at a time and <b>stop as soon as you can move</b>:</p>
             <ol><li>Re-read the question. Underline the verb and the question word (Lab G).</li>
             <li>Do the example <b>by hand</b> on paper. What did your hand do first?</li>
             <li>Write START / EACH ITEM / END as comments, even badly.</li>
             <li>Open <b>hint 1</b> only. Set a 3-minute timer and try again.</li>
             <li>Hint 2, then hint 3. Last of all, the solution. Tomorrow, retype it from memory.</li></ol>
             <div class="callout tip">Hints are information, not failure. The point is to climb in order, so that each rung teaches you something. Most people open the solution at rung 1.</div>` },
    { h: 'Training wheels, coming off',
      html: `<p>The four exercises below take the support away slowly:</p>
             <ul class="clean"><li><b>1.</b> The plan is written for you. You only write the code.</li>
             <li><b>2.</b> Only the three headings are given. You fill them in with your own words, then code.</li>
             <li><b>3.</b> Only the function name. You write the plan yourself first.</li>
             <li><b>4.</b> A nested loop. Plan first, and decide which total restarts where.</li></ul>
             <p>Use the same plan format every time, even when it feels like too much for an easy problem.</p>` },
  ],
  practice: [
    { id: 'd145e1', title: 'Total of the evens',
      prompt: `<p>Write <code>sum_evens(nums)</code>, which returns the sum of the even numbers. The plan is already written in the comments. Turn it into code.</p><p>[1, 2, 3, 4] → 6</p>`,
      starter: `def sum_evens(nums):
    # START: a number accumulator, so 0
    # EACH ITEM: only if it is even, add it
    # END: return the total after the loop
    pass
`,
      tests: [
        { name: '[1, 2, 3, 4] → 6', code: `__check(sum_evens([1, 2, 3, 4]), 6)` },
        { name: 'No evens → 0', code: `__check(sum_evens([1, 3, 5]), 0)` },
        { name: 'Negatives: [-2, 3] → -2', code: `__check(sum_evens([-2, 3]), -2)` },
        { name: 'Empty → 0', code: `__check(sum_evens([]), 0)` },
      ],
      hints: ['START line: <code>total = 0</code>. EACH ITEM: <code>for n in nums:</code> then an <code>if</code>.', '<code>if n % 2 == 0: total += n</code>. Then <code>return total</code> at the same indentation as <code>for</code>.'],
      solution: `def sum_evens(nums):
    total = 0
    for n in nums:
        if n % 2 == 0:
            total += n
    return total` },
    { id: 'd145e2', title: 'Words that start with a vowel',
      prompt: `<p>Write <code>starts_with_vowel(words)</code>, which returns the words that start with a vowel (<code>a e i o u</code>), in order. All words are lowercase and none is empty. Fill in the three headings <b>in your own words</b> first.</p><p>["apple", "kiwi", "orange", "egg"] → ["apple", "orange", "egg"]</p>`,
      starter: `def starts_with_vowel(words):
    # START:
    # EACH ITEM:
    # END:
    pass
`,
      tests: [
        { name: '["apple", "kiwi", "orange", "egg"] → ["apple", "orange", "egg"]', code: `__check(starts_with_vowel(["apple", "kiwi", "orange", "egg"]), ["apple", "orange", "egg"])` },
        { name: 'None → []', code: `__check(starts_with_vowel(["sky", "kiwi"]), [])` },
        { name: 'Empty → []', code: `__check(starts_with_vowel([]), [])` },
        { name: 'Order kept: ["ice", "oak", "ant"]', code: `__check(starts_with_vowel(["ice", "oak", "ant"]), ["ice", "oak", "ant"])` },
      ],
      hints: ['The plan: START an empty list. EACH ITEM: if the first letter is a vowel, append the word. END: return the list.', '<code>w[0] in "aeiou"</code> asks "is the first letter one of these?". Use it as the <code>if</code> condition.'],
      solution: `def starts_with_vowel(words):
    result = []
    for w in words:
        if w[0] in "aeiou":
            result.append(w)
    return result` },
    { id: 'd145e3', title: 'Position of the last match',
      prompt: `<p>Write <code>last_index(nums, target)</code>, which returns the index of the <b>last</b> item equal to <code>target</code>, or <code>-1</code>. Write your own 3-line plan as comments first.</p><p>([1, 2, 1], 1) → 2</p><p>Think about it: can you <code>return</code> as soon as you find a match, like in "first"? Why not?</p>`,
      starter: `def last_index(nums, target):
    # write your plan here (START / EACH ITEM / END)
    pass
`,
      tests: [
        { name: '([1, 2, 1], 1) → 2', code: `__check(last_index([1, 2, 1], 1), 2)` },
        { name: 'Single match: ([5, 6], 6) → 1', code: `__check(last_index([5, 6], 6), 1)` },
        { name: 'Missing → -1', code: `__check(last_index([5, 6], 7), -1)` },
        { name: 'Empty → -1', code: `__check(last_index([], 4), -1)` },
        { name: '([4], 4) → 0', code: `__check(last_index([4], 4), 0)` },
      ],
      hints: ['An early <code>return</code> would give the <b>first</b> match. For the last one you must keep going to the end of the list.', 'START: <code>last = -1</code> ("nothing found yet"). EACH ITEM: if it matches, <code>last = i</code> (replace the old answer). END: <code>return last</code>. This is a bit of "best so far" mixed with "find".', 'Alternative: loop backwards with <code>for i in range(len(nums) - 1, -1, -1):</code> and return the first match you meet.'],
      solution: `def last_index(nums, target):
    last = -1
    for i, n in enumerate(nums):
        if n == target:
            last = i
    return last` },
    { id: 'd145e4', title: 'Vowels in each word',
      prompt: `<p>Write <code>vowel_counts(words)</code>, which returns a list with the number of vowels (<code>a e i o u</code>) in each word, in order. No plan is given. Write it yourself, and decide <b>where each starting value goes</b>: the list, and the count for each word.</p><p>["apple", "sky", "queue"] → [2, 0, 4]</p>`,
      starter: `def vowel_counts(words):
    pass
`,
      tests: [
        { name: '["apple", "sky", "queue"] → [2, 0, 4]', code: `__check(vowel_counts(["apple", "sky", "queue"]), [2, 0, 4])` },
        { name: 'All vowels: ["aeiou"] → [5]', code: `__check(vowel_counts(["aeiou"]), [5])` },
        { name: 'Empty word: ["", "b"] → [0, 0]', code: `__check(vowel_counts(["", "b"]), [0, 0])` },
        { name: 'Empty list → []', code: `__check(vowel_counts([]), [])` },
      ],
      hints: ['Two levels. The <b>list</b> of answers starts once, above everything. The <b>count</b> for one word must restart for every word.', '<code>result = []</code> above the outer loop. Inside <code>for w in words:</code>, first <code>count = 0</code>, then an inner <code>for ch in w:</code> with <code>if ch in "aeiou": count += 1</code>.', 'After the inner loop (still inside the outer one): <code>result.append(count)</code>. After the outer loop: <code>return result</code>.'],
      solution: `def vowel_counts(words):
    result = []
    for w in words:
        count = 0
        for ch in w:
            if ch in "aeiou":
                count += 1
        result.append(count)
    return result` },
  ],
  challenge: {
    id: 'd145c', title: 'Majority Element',
    leetcode: { num: 169, difficulty: 'Easy', url: 'https://leetcode.com/problems/majority-element/' },
    prompt: `<p>Given a list <code>nums</code> of size <code>n</code>, return the <b>majority element</b>: the one that appears <b>more than n / 2 times</b>. You may assume it always exists.</p><p><b>Examples:</b> [3, 2, 3] → 3. [2, 2, 1, 1, 1, 2, 2] → 2.</p><p>Write the plan in comments first: <i>which pattern(s), and in what order?</i> Test it on three inputs by hand before you run it.</p>`,
    starter: `class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        pass
`,
    tests: [
      { name: '[3, 2, 3] → 3', code: `__check(Solution().majorityElement([3, 2, 3]), 3)` },
      { name: '[2, 2, 1, 1, 1, 2, 2] → 2', code: `__check(Solution().majorityElement([2, 2, 1, 1, 1, 2, 2]), 2)` },
      { name: 'Single item: [1] → 1', code: `__check(Solution().majorityElement([1]), 1)` },
      { name: '[6, 6, 6, 7, 7] → 6', code: `__check(Solution().majorityElement([6, 6, 6, 7, 7]), 6)` },
    ],
    hints: ['Trigger: "appears more than…" means <b>how many times</b>. That is a count. Then you need the winner, which is best so far (the same two phases as "most common number").', 'Phase 1: <code>counts = {}</code> and the usual counting line. Phase 2: loop over <code>counts</code> and keep the key with the highest count.', 'Shortcut once it works: you can <code>return</code> a number as soon as its count is bigger than <code>len(nums) // 2</code>, so a second loop is not even needed.'],
    solution: `class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        counts = {}
        best_key = None
        best_count = 0
        for n in nums:
            counts[n] = counts.get(n, 0) + 1
        for key in counts:
            if counts[key] > best_count:
                best_key = key
                best_count = counts[key]
        return best_key`,
    approach: 'Plan: <b>START</b> counts and best. <b>EACH ITEM</b> in pass 1: count. <b>EACH KEY</b> in pass 2: best so far. <b>END</b>: return the winner. It is the exact same shape as "most common number" from Lab E, with a LeetCode wrapper around it. If you could write that plan before the code, that is the skill this lab trains. Then submit it on LeetCode.',
  },
  cards: [
    { q: 'What are the 5 problem-solving steps?', a: '1) <b>Understand</b> (input and output) 2) <b>Example by hand</b> 3) <b>Plan</b> in plain words (comments) 4) <b>Code</b> 5) <b>Test</b> with normal, smallest and tricky inputs.' },
    { q: 'What are the three plan questions for a loop problem?', a: '<b>START</b>: what do I create before the loop? <b>EACH ITEM</b>: what do I do with one item? <b>END</b>: what do I return, and when?' },
    { q: 'Which three kinds of test input do you try every time?', a: '<b>Normal</b> (the example), <b>smallest</b> (empty or one item), <b>tricky</b> (duplicates, ties, negatives, nothing found).' },
    { q: 'You want the <b>last</b> match, not the first. Why can you not <code>return</code> early?', a: 'An early return stops at the first match. Keep looping, overwrite <code>last = i</code> on every match, and <code>return last</code> after the loop.' },
    { q: 'A total per item (like vowels per word) inside a loop: where does it start, and where does the list of answers start?', a: 'The per-item total restarts <b>inside</b> the outer loop (<code>count = 0</code> for each word). The list of answers starts <b>once</b>, above the outer loop.' },
  ],
  reflect: 'Which exercise felt different with the plan given, with only headings, and with nothing? Did writing the plan first make the code easier, or did it feel like extra work? Be honest: it decides how Week 3 is built.',
}
);

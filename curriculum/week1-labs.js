// Week 1 practice labs: written 2026-11-01 from the Days 1–7 reflections.
// Targets: storing True/False and ==, method chains, range(n + 1), for vs while,
// tracing loops, the "best so far" pattern, swapping, and row-by-row shapes.
window.LANGKAH.days.push(
{
  id: 7.1, week: 1, minutes: 35, label: 'Lab A', short: 'A',
  title: 'Lab A: True, False and ==',
  goal: 'Fix the shaky spots from Days 4–5: storing True/False in a variable, reading ==, and chaining methods.',
  ee: 'A comparator\'s output is just a wire carrying HIGH or LOW. You don\'t need extra logic to "use" it: you can connect that wire straight into a register. In Python, <code>is_fever = temperature &gt;= 37.5</code> stores the comparator\'s output directly.',
  learn: [
    { h: 'Quick myth check (from your Day 1 reflection)',
      html: `<p>You wrote that you need double quotes for spacing. Close! Here's the exact rule:</p>
             <ul class="clean"><li><b>Quotes make text.</b> Single <code>'hi'</code> and double <code>"hi"</code> both work the same.</li>
             <li><b>Inside quotes, every space is kept exactly.</b> Outside quotes, spaces don't matter at all.</li>
             <li>Use double quotes when your text contains an apostrophe: <code>"Let's go"</code>.</li>
             <li><code>print</code> always uses round brackets <code>( )</code>. Square brackets <code>[ ]</code> are for lists (Day 9).</li></ul>`,
      code: `print("a   b")
print('a   b')
print(   "a b"   )
print("a", "b")      # a comma adds exactly one space` },
    { h: 'A comparison IS a value',
      html: `<p><code>2 + 3</code> is an expression that becomes the value <code>5</code>. In the same way, <code>38 &gt;= 37.5</code> is an expression that becomes the value <code>True</code>. Values can be printed, and they can be <b>stored</b>.</p>`,
      code: `temperature = 38
print(temperature >= 37.5)       # the question's answer

is_fever = temperature >= 37.5   # store the answer
print(is_fever)
print(type(is_fever))`,
      after: `<p>Read line 4 from <b>right to left</b>: first Python answers the question <code>temperature &gt;= 37.5</code>, which gives True, and then it stores that answer in <code>is_fever</code>.</p>` },
    { h: 'The long way vs the short way',
      html: `<p>Both of these give exactly the same result. The long way is fine, but the short way is what you'll see everywhere.</p>`,
      code: `temperature = 38

# Long way
if temperature >= 37.5:
    is_fever = True
else:
    is_fever = False
print(is_fever)

# Short way (same result)
is_fever = temperature >= 37.5
print(is_fever)`,
      after: `<div class="callout tip"><b>Rule of thumb:</b> whenever you write <code>if X: v = True / else: v = False</code>, you can replace all four lines with <code>v = X</code>.</div>` },
    { h: '== asks a question',
      html: `<p>Read <code>a == b</code> as the question <b>"is a equal to b?"</b>. So <code>same = a == b</code> means: "ask if a equals b, and store the answer in same". The first <code>=</code> stores, the <code>==</code> asks.</p>`,
      code: `word = "level"
backwards = word[::-1]
print(word, backwards)
print(word == backwards)          # the question

is_palindrome = word == backwards  # store the answer
print(is_palindrome)` },
    { h: 'Chaining methods is a pipeline',
      html: `<p><code>raw.strip().lower()</code> works like a chain of signal-processing stages. The output of <code>strip()</code> becomes the input of <code>lower()</code>. Python runs it <b>left to right</b>. Here it is step by step, then as one line:</p>`,
      code: `raw = "  HeLLo  "
step1 = raw.strip()
step2 = step1.lower()
print(repr(step1))
print(repr(step2))

print(repr(raw.strip().lower()))   # same pipeline in one line`,
      after: `<p><code>repr()</code> shows the quotes, so you can see where the spaces went.</p>` },
  ],
  practice: [
    { id: 'la1', title: 'Is the battery OK?',
      prompt: `<p>A Li-ion cell is OK when its voltage is between 3.3 and 4.2 (both included). Given <code>voltage = 3.7</code>, create <code>is_ok</code> as True or False. <b>No if this time</b>: store the comparison directly.</p>`,
      starter: `voltage = 3.7
`,
      tests: [
        { name: '3.7 → True', code: `__check(is_ok, True)` },
        { name: '3.3 and 4.2 → True (edges included)', code: `__check((__rerun(voltage=3.3)["is_ok"], __rerun(voltage=4.2)["is_ok"]), (True, True))` },
        { name: '3.0 and 4.5 → False', code: `__check((__rerun(voltage=3.0)["is_ok"], __rerun(voltage=4.5)["is_ok"]), (False, False))` },
        { name: 'No if', code: `import re\nassert not re.search(r"^\\s*if\\b", __code__, re.M), "store the comparison directly, without if"` },
      ],
      hints: ['You need two comparisons: "at least 3.3" and "at most 4.2".', 'Join them with <code>and</code>: <code>voltage &gt;= 3.3 and voltage &lt;= 4.2</code>', 'Store it: <code>is_ok = voltage &gt;= 3.3 and voltage &lt;= 4.2</code>. Python also allows <code>3.3 &lt;= voltage &lt;= 4.2</code>.'],
      solution: `voltage = 3.7
is_ok = voltage >= 3.3 and voltage <= 4.2` },
    { id: 'la2', title: 'Normal temperature (short way)',
      prompt: `<p>Create <code>is_normal</code>: True when <code>temperature</code> is <b>below</b> 37.5. Use the short way, with no if.</p>`,
      starter: `temperature = 36.6
`,
      tests: [
        { name: '36.6 → True', code: `__check(is_normal, True)` },
        { name: '37.5 → False (edge!)', code: `__check(__rerun(temperature=37.5)["is_normal"], False)` },
        { name: '39 → False', code: `__check(__rerun(temperature=39)["is_normal"], False)` },
        { name: 'No if', code: `import re\nassert not re.search(r"^\\s*if\\b", __code__, re.M), "store the comparison directly, without if"` },
      ],
      hints: ['"Below" means strictly less than: <code>&lt;</code>', '<code>is_normal = temperature &lt; 37.5</code>'],
      solution: `temperature = 36.6
is_normal = temperature < 37.5` },
    { id: 'la3', title: 'Palindrome, any case',
      prompt: `<p>Create <code>is_palindrome</code> for <code>word = "Kayak"</code>. It should be True, because uppercase and lowercase shouldn't matter. Build it in steps: lowercase it first, then compare it with its reverse.</p>`,
      starter: `word = "Kayak"
`,
      tests: [
        { name: '"Kayak" → True', code: `__check(is_palindrome, True)` },
        { name: '"Level" → True', code: `__check(__rerun(word="Level")["is_palindrome"], True)` },
        { name: '"Python" → False', code: `__check(__rerun(word="Python")["is_palindrome"], False)` },
      ],
      hints: ['Step 1: <code>low = word.lower()</code>', 'Step 2: the reverse is <code>low[::-1]</code>.', 'Step 3: ask the question and store it: <code>is_palindrome = low == low[::-1]</code>'],
      solution: `word = "Kayak"
low = word.lower()
is_palindrome = low == low[::-1]` },
    { id: 'la4', title: 'Clean a price label',
      prompt: `<p>A price label is messy: <code>raw = "  rp 15000  "</code>. Create <code>clean = "RP 15000"</code> (no outer spaces, all uppercase). First do it in two steps with two variables, then try rewriting it as one chain.</p>`,
      starter: `raw = "  rp 15000  "
`,
      tests: [
        { name: 'clean is "RP 15000"', code: `__check(clean, "RP 15000")` },
        { name: 'Works on other labels', code: `__check(__rerun(raw=" idr 2500 ")["clean"], "IDR 2500")` },
      ],
      hints: ['Which method removes outer spaces? Which one makes uppercase?', 'Two steps: <code>step1 = raw.strip()</code>, then <code>clean = step1.upper()</code>.', 'One chain: <code>clean = raw.strip().upper()</code>'],
      solution: `raw = "  rp 15000  "
clean = raw.strip().upper()` },
  ],
  challenge: {
    id: 'lac', title: 'Two new gates: NOR and XNOR',
    prompt: `<p>Given <code>a</code> and <code>b</code>, create <code>nor_out</code> (NOT of OR) and <code>xnor_out</code> (True when both inputs are the <b>same</b>). Store each one directly, with no if.</p>
             <div class="table-wrap"><table class="plain"><tr><th>a</th><th>b</th><th>NOR</th><th>XNOR</th></tr>
             <tr><td>F</td><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>T</td><td>F</td><td>F</td></tr>
             <tr><td>T</td><td>F</td><td>F</td><td>F</td></tr><tr><td>T</td><td>T</td><td>F</td><td>T</td></tr></table></div>`,
    starter: `a = True
b = False
`,
    tests: [
      { name: 'a=True, b=False', code: `__check((nor_out, xnor_out), (False, False))` },
      { name: 'Full truth table', code: `for x in (True, False):\n    for y in (True, False):\n        g = __rerun(a=x, b=y)\n        __check((g["nor_out"], g["xnor_out"]), (not (x or y), x == y))` },
    ],
    hints: ['NOR = NOT of OR. Put brackets around the OR, then put <code>not</code> in front.', 'XNOR is True when a and b are the same. Which operator asks "are these the same?"', '<code>nor_out = not (a or b)</code> and <code>xnor_out = a == b</code>'],
    solution: `a = True
b = False
nor_out = not (a or b)
xnor_out = a == b`,
    approach: 'A 1-bit XNOR gate is exactly an <b>equality detector</b>, and in Python that is <code>==</code>. So whenever you write <code>a == b</code>, picture an XNOR gate whose output you can store in a register.',
  },
  cards: [
    { q: 'Store whether <code>x</code> is bigger than 5, without using if.', a: '<code>is_big = x &gt; 5</code>' },
    { q: 'Say <code>same = a == b</code> in plain words.', a: 'Ask "is a equal to b?" and store the True/False answer in <code>same</code>.' },
    { q: 'What does <code>s.strip().lower()</code> do, and in what order?', a: 'Left to right: remove the outer spaces, then make the result lowercase.' },
    { q: 'Single quotes or double quotes?', a: 'Both make strings. Use double quotes when the text contains an apostrophe.' },
  ],
  reflect: 'Does "a comparison is a value you can store" make sense now? Try to explain is_fever = temperature >= 37.5 in your own words.',
},
{
  id: 7.2, week: 1, minutes: 40, label: 'Lab B', short: 'B',
  title: 'Lab B: Loops, slowly',
  goal: 'Understand why range needs n + 1, choose between for and while, and trace a loop by hand.',
  ee: '<code>range(1, n + 1)</code> is like a counter preset to 1 that <b>halts the moment it reaches</b> n + 1. It never outputs the halt value. That is why the +1 is needed to include n.',
  learn: [
    { h: 'Why n + 1? The fence rule',
      html: `<p><code>range(start, stop)</code> includes <b>start</b> but stops <b>before</b> stop. That is the same rule as slicing. So:</p>
             <ul class="clean"><li>How many values? <code>stop − start</code>. So <code>range(1, 5)</code> gives 4 values: 1, 2, 3, 4.</li>
             <li>To <b>include</b> n, the stop has to be one past it: <code>range(1, n + 1)</code>.</li></ul>
             <p><code>list()</code> lets you see every value at once:</p>`,
      code: `n = 5
print(list(range(1, n)))       # misses 5!
print(list(range(1, n + 1)))   # includes 5
print(list(range(n)))          # 0 to 4: also 5 values
print(list(range(10, 0, -2)))  # counting down` },
    { h: 'for or while? One simple question',
      html: `<div class="table-wrap"><table class="plain"><tr><th>Ask yourself</th><th>Use</th><th>Examples</th></tr>
             <tr><td>"Do I already know <b>which items</b> or <b>how many times</b>?"</td><td><code>for</code></td><td>each letter of a word · numbers 1 to n · each item in a list</td></tr>
             <tr><td>"Do I repeat <b>until something happens</b>, without knowing when?"</td><td><code>while</code></td><td>keep saving until I reach a goal · keep doubling until over 1000</td></tr></table></div>
             <p>When both would work, choose <code>for</code>. It can't get stuck forever.</p>`,
      code: `# for: I know the items
for ch in "abc":
    print(ch)

# while: I don't know how many years it will take
money = 1000
years = 0
while money < 2000:
    money = money * 1.1    # grows 10% a year
    years += 1
print("Doubled after", years, "years")` },
    { h: 'Every while loop has 3 parts',
      html: `<p>If one of the three is missing, the loop breaks.</p>`,
      code: `n = 3            # 1. START value
while n > 0:     # 2. CONDITION to keep going
    print(n)
    n -= 1       # 3. UPDATE that moves toward the end
print("Go!")`,
      after: `<p>Forget part 3 and <code>n</code> stays 3 forever: an infinite loop. Day 6's Countdown is exactly these 3 parts.</p>` },
    { h: 'Tracing: be the computer',
      html: `<p>When a loop confuses you, trace it in a table: one row per tick, one column per variable. Here's "count vowels" for the word <code>"idea"</code>:</p>
             <div class="table-wrap"><table class="plain"><tr><th>tick</th><th>ch</th><th>ch in "aeiou"?</th><th>count after</th></tr>
             <tr><td>start</td><td>–</td><td>–</td><td>0</td></tr><tr><td>1</td><td>i</td><td>True</td><td>1</td></tr>
             <tr><td>2</td><td>d</td><td>False</td><td>1</td></tr><tr><td>3</td><td>e</td><td>True</td><td>2</td></tr><tr><td>4</td><td>a</td><td>True</td><td>3</td></tr></table></div>
             <p>Adding a <code>print</code> inside the loop prints this same table for you. It's an oscilloscope probe for code:</p>`,
      code: `word = "idea"
count = 0
for ch in word:
    if ch in "aeiou":
        count += 1
    print(ch, "-> count =", count)
print("Total:", count)` },
  ],
  practice: [
    { id: 'lb1', title: 'Predict the range',
      prompt: `<p>Without running any range, write each result as a list. Use the fence rule! Then press Check.</p>`,
      starter: `p1 = []   # list(range(3))
p2 = []   # list(range(2, 6))
p3 = []   # list(range(1, 4 + 1))
p4 = []   # list(range(10, 0, -3))
`,
      tests: [
        { name: 'range(3)', code: `__check(p1, [0, 1, 2])` },
        { name: 'range(2, 6)', code: `__check(p2, [2, 3, 4, 5])` },
        { name: 'range(1, 4 + 1)', code: `__check(p3, [1, 2, 3, 4])` },
        { name: 'range(10, 0, -3)', code: `__check(p4, [10, 7, 4, 1])` },
      ],
      hints: ['Start is included, stop is not. <code>range(3)</code> starts at 0.', 'For the last one: 10, then subtract 3 each time, and stop before reaching 0 or going past it.'],
      solution: `p1 = [0, 1, 2]
p2 = [2, 3, 4, 5]
p3 = [1, 2, 3, 4]
p4 = [10, 7, 4, 1]` },
    { id: 'lb2', title: 'Sum of the even numbers',
      prompt: `<p>Add up all even numbers from 1 to <code>n</code> (including n). For n = 10: 2 + 4 + 6 + 8 + 10 = 30. Store it in <code>total</code>.</p>`,
      starter: `n = 10
total = 0
`,
      tests: [
        { name: 'n=10 → 30', code: `__check(total, 30)` },
        { name: 'n=7 → 12 (2+4+6)', code: `__check(__rerun(n=7)["total"], 12)` },
        { name: 'n=1 → 0', code: `__check(__rerun(n=1)["total"], 0)` },
      ],
      hints: ['Loop through 1 to n. Remember the +1!', 'Inside the loop, only add when the number is even: <code>if i % 2 == 0:</code>', 'Bonus idea: <code>range(2, n + 1, 2)</code> gives only even numbers, so no if is needed.'],
      solution: `n = 10
total = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        total += i` },
    { id: 'lb3', title: 'Count the consonants',
      prompt: `<p>Count the letters in <code>word</code> that are <b>not</b> vowels (a, e, i, o, u). "python" has 5 (p, y, t, h, n). Store it in <code>count</code>. This is Day 6's vowel counter, flipped.</p>`,
      starter: `word = "python"
count = 0
`,
      tests: [
        { name: '"python" → 5', code: `__check(count, 5)` },
        { name: '"audio" → 1', code: `__check(__rerun(word="audio")["count"], 1)` },
        { name: '"rhythm" → 6', code: `__check(__rerun(word="rhythm")["count"], 6)` },
      ],
      hints: ['Is it a loop over items you already know? Then use <code>for ch in word:</code>.', 'The opposite of <code>ch in "aeiou"</code> is <code>ch not in "aeiou"</code>.'],
      solution: `word = "python"
count = 0
for ch in word:
    if ch not in "aeiou":
        count += 1` },
    { id: 'lb4', title: 'How many doublings?',
      prompt: `<p>Start with <code>value = 1</code>. Keep doubling it until it is <b>at least</b> <code>limit</code>. Count the doublings in <code>steps</code>. For limit 100: 1→2→4→8→16→32→64→128 is 7 doublings. You don't know the count in advance, so use <b>while</b>.</p>`,
      starter: `limit = 100
value = 1
steps = 0
`,
      tests: [
        { name: 'limit=100 → 7', code: `__check(steps, 7)` },
        { name: 'limit=10 → 4', code: `__check(__rerun(limit=10)["steps"], 4)` },
        { name: 'limit=1 → 0 (already there)', code: `__check(__rerun(limit=1)["steps"], 0)` },
        { name: 'Uses while', code: `assert "while" in __code__, "use a while loop"` },
      ],
      hints: ['The 3 parts: the START values are given. CONDITION: keep going while <code>value &lt; limit</code>.', 'UPDATE: inside the loop, <code>value = value * 2</code> and <code>steps += 1</code>.'],
      solution: `limit = 100
value = 1
steps = 0
while value < limit:
    value = value * 2
    steps += 1` },
  ],
  challenge: {
    id: 'lbc', title: 'FizzBuzz with new rules',
    prompt: `<p>Same idea as Day 6, but with new numbers so it can't be done from memory. For each number from 1 to <code>n</code>, print:</p>
             <ul class="clean"><li><code>BeepBoop</code> if divisible by both 2 and 5</li><li><code>Beep</code> if divisible by 2</li><li><code>Boop</code> if divisible by 5</li><li>otherwise the number</li></ul>
             <p>For n = 10: 1, Beep, 3, Beep, Boop, Beep, 7, Beep, 9, BeepBoop.</p>`,
    starter: `n = 10
`,
    tests: [
      { name: 'n=10', code: `__check(__lines(), ["1", "Beep", "3", "Beep", "Boop", "Beep", "7", "Beep", "9", "BeepBoop"])` },
      { name: 'n=5', code: `__check(__lines(__rerun(n=5)["__out__"]), ["1", "Beep", "3", "Beep", "Boop"])` },
    ],
    hints: ['Before coding, write the plan as comments: loop 1..n (+1!), then check the most specific case first.', 'The "both" check comes first: <code>if i % 2 == 0 and i % 5 == 0:</code>'],
    solution: `n = 10
for i in range(1, n + 1):
    if i % 2 == 0 and i % 5 == 0:
        print("BeepBoop")
    elif i % 2 == 0:
        print("Beep")
    elif i % 5 == 0:
        print("Boop")
    else:
        print(i)`,
    approach: 'Solving the same pattern again with <b>different details</b> is how you check you understand it rather than remember it. Interviews always change the details.',
  },
  cards: [
    { q: 'What does <code>range(2, 6)</code> give?', a: '2, 3, 4, 5. The start is included and the stop is not.' },
    { q: 'Why do we write <code>range(1, n + 1)</code>?', a: 'The stop is never included, so stopping at n + 1 is what makes n the last value.' },
    { q: 'for or while? What question decides it?', a: '"Do I know the items or the count already?" Yes → for. "Repeat until something happens?" → while.' },
    { q: 'What are the 3 parts of every while loop?', a: 'A start value, a condition, and an update inside the loop that moves toward the end.' },
  ],
  reflect: 'Can you now explain the +1 in range(1, n + 1) to someone else? And when would you pick while over for?',
},
{
  id: 7.3, week: 1, minutes: 40, label: 'Lab C', short: 'C',
  title: 'Lab C: Best-so-far, swaps and shapes',
  goal: 'Master the "best so far" pattern (it comes back on Day 9), swapping, and drawing shapes row by row.',
  ee: 'Think of a <b>peak detector</b>: it holds the highest voltage seen so far, and only updates when a new input is higher. "Best so far" code is a software peak detector.',
  learn: [
    { h: 'The peak-detector pattern',
      html: `<p>To find the biggest of several values: (1) <b>hold</b> the first one, (2) compare each next value with what you're holding, (3) <b>replace</b> it only when the new one is bigger.</p>`,
      code: `a = 4
b = 9
c = 2
biggest = a                 # 1. hold the first value
print("start:  ", biggest)
if b > biggest:             # 2. compare
    biggest = b             # 3. replace if bigger
print("after b:", biggest)
if c > biggest:
    biggest = c
print("after c:", biggest)`,
      after: `<p>Change the numbers and watch the "held" value. That's the same idea as tracing from Lab B.</p>` },
    { h: 'Why two ifs, and not elif?',
      html: `<p>With <code>elif</code>, Python skips the second check as soon as the first one was True. But <b>every</b> value needs its turn to be compared. Watch it fail:</p>`,
      code: `a = 4
b = 9
c = 12
biggest = a
if b > biggest:
    biggest = b
elif c > biggest:      # skipped, because the first if was True!
    biggest = c
print(biggest)         # 9, which is wrong. It should be 12`,
      after: `<p>Use <code>elif</code> when only <b>one</b> branch should run (like grades). Use separate <code>if</code>s when <b>each</b> check must happen.</p>` },
    { h: 'Swapping: three cups',
      html: `<p>Imagine coffee in cup A and tea in cup B, and you want to swap them. You need a <b>spare cup</b>: pour A into the spare, then B into A, then the spare into B.</p>`,
      code: `a = "coffee"
b = "tea"
spare = a      # 1. save a copy of a
a = b          # 2. a gets b (a's old value is safe in spare)
b = spare      # 3. b gets the saved copy
print(a, b)

# Python shortcut (does the same thing):
a, b = b, a
print(a, b)` },
    { h: 'Shapes: one row at a time',
      html: `<p>From your Day 7 reflection: <code>"*" * 3</code> makes <b>one row</b>, <code>***</code>. The triangle comes from the <b>loop</b> printing several rows, each a bit longer. Method: draw the shape, write how many stars each row has, then find the link with the row number <code>i</code>.</p>
             <div class="table-wrap"><table class="plain"><tr><th>row i</th><th>triangle</th><th>stars</th><th>upside-down</th><th>stars</th></tr>
             <tr><td>1</td><td><code>*</code></td><td>1 = i</td><td><code>***</code></td><td>3 = n − i + 1</td></tr>
             <tr><td>2</td><td><code>**</code></td><td>2 = i</td><td><code>**</code></td><td>2 = n − i + 1</td></tr>
             <tr><td>3</td><td><code>***</code></td><td>3 = i</td><td><code>*</code></td><td>1 = n − i + 1</td></tr></table></div>`,
      code: `print("*" * 3)          # just one row
print("---")
n = 3
for i in range(1, n + 1):
    print("*" * i)      # row i has i stars` },
  ],
  practice: [
    { id: 'lc1', title: 'Smallest of three',
      prompt: `<p>Find the <b>smallest</b> of <code>a</code>, <code>b</code>, <code>c</code> and store it in <code>smallest</code>, without using <code>min()</code>. It's the peak detector flipped.</p>`,
      starter: `a = 7
b = 3
c = 5
`,
      tests: [
        { name: '7, 3, 5 → 3', code: `__check(smallest, 3)` },
        { name: 'Smallest in any position', code: `for x, y, z in [(1, 5, 9), (9, 5, 1), (5, 1, 9), (4, 4, 8), (-2, -7, -3)]:\n    __check(__rerun(a=x, b=y, c=z)["smallest"], min(x, y, z))` },
        { name: 'No min()', code: `assert not __calls("min"), "build it yourself without min()"` },
      ],
      hints: ['Hold the first value: <code>smallest = a</code>.', 'Then two separate ifs, using <code>&lt;</code> instead of <code>&gt;</code>.'],
      solution: `a = 7
b = 3
c = 5
smallest = a
if b < smallest:
    smallest = b
if c < smallest:
    smallest = c` },
    { id: 'lc2', title: 'Peak detector with a loop',
      prompt: `<p>Now there are many values in a list: <code>readings = [3, 7, 2, 9, 4]</code>. Find the highest one and store it in <code>peak</code>, without <code>max()</code>. Tip: <code>readings[0]</code> is the first value, and <code>for r in readings:</code> visits each one.</p>`,
      starter: `readings = [3, 7, 2, 9, 4]
`,
      tests: [
        { name: '[3, 7, 2, 9, 4] → 9', code: `__check(peak, 9)` },
        { name: 'All negative: [-5, -2, -9] → -2', code: `__check(__rerun(readings=[-5, -2, -9])["peak"], -2)` },
        { name: 'Peak first: [8, 1, 1] → 8', code: `__check(__rerun(readings=[8, 1, 1])["peak"], 8)` },
        { name: 'No max()', code: `assert not __calls("max"), "build it yourself without max()"` },
      ],
      hints: ['Hold the first reading: <code>peak = readings[0]</code>.', 'The loop replaces the three separate ifs: <code>for r in readings:</code> then <code>if r &gt; peak: peak = r</code>.'],
      solution: `readings = [3, 7, 2, 9, 4]
peak = readings[0]
for r in readings:
    if r > peak:
        peak = r` },
    { id: 'lc3', title: 'Rotate three values',
      prompt: `<p>Shift the values left: <code>a, b, c = 1, 2, 3</code> should become a = 2, b = 3, c = 1. Don't type the numbers again. Use a spare variable.</p>`,
      starter: `a = 1
b = 2
c = 3
# rotate here

print(a, b, c)`,
      tests: [
        { name: 'a=2, b=3, c=1', code: `__check((a, b, c), (2, 3, 1))` },
        { name: 'Works for any values', code: `g = __rerun(a="x", b="y", c="z")\n__check((g["a"], g["b"], g["c"]), ("y", "z", "x"))` },
      ],
      hints: ['Whose value would be lost first? a is overwritten first, so save it: <code>spare = a</code>.', 'Then <code>a = b</code>, <code>b = c</code>, and finally <code>c = spare</code>.'],
      solution: `a = 1
b = 2
c = 3
spare = a
a = b
b = c
c = spare
print(a, b, c)` },
    { id: 'lc4', title: 'Upside-down triangle',
      prompt: `<p>For <code>n = 4</code>, print:</p><pre><code>****
***
**
*</code></pre><p>Use the table from the lesson: row i has <code>n - i + 1</code> stars.</p>`,
      starter: `n = 4
`,
      tests: [
        { name: 'n=4', code: `__check(__lines(), ["****", "***", "**", "*"])` },
        { name: 'n=2', code: `__check(__lines(__rerun(n=2)["__out__"]), ["**", "*"])` },
      ],
      hints: ['Loop rows 1 to n: <code>for i in range(1, n + 1):</code>', 'Print <code>"*" * (n - i + 1)</code>. Or count down instead: <code>for i in range(n, 0, -1): print("*" * i)</code>.'],
      solution: `n = 4
for i in range(1, n + 1):
    print("*" * (n - i + 1))` },
  ],
  challenge: {
    id: 'lcc', title: 'Number staircase',
    prompt: `<p>For <code>n = 4</code>, print:</p><pre><code>1
12
123
1234</code></pre><p>Hint: each row is the previous row plus one more digit.</p>`,
    starter: `n = 4
`,
    tests: [
      { name: 'n=4', code: `__check(__lines(), ["1", "12", "123", "1234"])` },
      { name: 'n=3', code: `__check(__lines(__rerun(n=3)["__out__"]), ["1", "12", "123"])` },
      { name: 'n=6', code: `__check(__lines(__rerun(n=6)["__out__"])[-1], "123456")` },
    ],
    hints: ['Use the accumulator pattern, but with a <b>string</b>: start with <code>row = ""</code>.', 'Each tick: add the next digit (<code>row += str(i)</code>), then print the row.'],
    solution: `n = 4
row = ""
for i in range(1, n + 1):
    row += str(i)
    print(row)`,
    approach: 'This combines the <b>accumulator</b> (Day 6) with <b>printing inside the loop</b>, so you see the accumulator grow step by step, like the trace table in Lab B. Two patterns you already know, wired together.',
  },
  cards: [
    { q: 'Describe the "best so far" (peak detector) pattern.', a: 'Hold the first value. Compare each next value. Replace only when the new one is better.' },
    { q: 'Biggest of three: why two ifs and not elif?', a: 'elif skips its check when an earlier one was True, but every value must be compared.' },
    { q: 'What does <code>"*" * 4</code> give?', a: '<code>"****"</code>: one row. A triangle needs a loop that prints several rows.' },
    { q: 'What are the 3 steps of a swap?', a: '<code>spare = a</code>, <code>a = b</code>, <code>b = spare</code>. Or the shortcut: <code>a, b = b, a</code>.' },
  ],
  reflect: 'Labs done! Which of these feels solid now: True/False values, range +1, for vs while, best-so-far, swap, shapes? Which still feels shaky?',
}
);

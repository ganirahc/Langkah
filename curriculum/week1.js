// Week 1: Talking to the computer
window.LANGKAH.days.push(
{
  id: 1, week: 1, minutes: 35,
  title: 'Hello, Python',
  goal: 'Run your first programs and learn how Python reads your code.',
  ee: 'A program is like a schematic that the computer executes one stage at a time, <b>top to bottom</b>, like a signal flowing through a chain of blocks. Python is the language you draw that schematic in.',
  learn: [
    { h: 'What is programming?',
      html: `<p>Programming means giving a computer <b>exact instructions</b>. The computer does precisely what you write, not what you meant. That's annoying at first, but it's also reassuring: when something goes wrong, there is always a concrete reason you can find.</p>
             <p>Python is one of the most beginner-friendly languages, and it is also used for real work at Google, Instagram, banks and startups. It is also the most common language in coding interviews.</p>` },
    { h: 'Your first instruction: print()',
      html: `<p><code>print()</code> shows something on the screen. Whatever you put inside the brackets gets displayed. Press <b>▶ Run</b> below (the first run takes a few seconds while Python loads).</p>`,
      code: `print("Hello, Python!")
print(2 + 3)
print("2 + 3")`,
      after: `<p>Notice the difference: <code>2 + 3</code> without quotes is <b>math</b>, so Python prints 5. <code>"2 + 3"</code> with quotes is <b>text</b>, and Python prints it exactly as written. Text in quotes is called a <b>string</b>.</p>` },
    { h: 'Top to bottom, one line at a time',
      html: `<p>Python runs line 1, then line 2, then line 3, and so on. Lines starting with <code>#</code> are <b>comments</b>. Python ignores them. They are notes for humans, like annotations on a schematic.</p>`,
      code: `# This is a comment. Python skips it.
print("Step 1: power on")
print("Step 2: self-test")
# print("This line will NOT run")
print("Step 3: ready")` },
    { h: 'Errors are normal (really)',
      html: `<p>Every programmer sees errors all day, so the goal is to get comfortable reading them. Run this broken code and read the red message. It tells you <b>which line</b> and roughly <b>what's wrong</b>.</p>`,
      code: `print("Hello)`,
      after: `<p>The closing quote is missing. Try fixing it (add <code>"</code> before the bracket) and run again. You just debugged your first program.</p>
              <div class="callout tip"><b>How errors work:</b> read the <b>last line</b> first. It names the kind of error. The line number tells you where to look.</div>` },
  ],
  practice: [
    { id: 'd1e1', title: 'Say hello',
      prompt: `<p>Print exactly this text: <code>Hello, world!</code></p>`,
      starter: `# Write your code below
`,
      tests: [
        { name: 'Prints "Hello, world!"', code: `__check(__lines(), ["Hello, world!"])` },
      ],
      hints: ['Use <code>print()</code> with the text inside quotes.', 'Capitalization and punctuation must match exactly: capital H, comma, exclamation mark.'],
      solution: `print("Hello, world!")` },
    { id: 'd1e2', title: 'Three lines',
      prompt: `<p>Print these three lines, in this order:</p><pre><code>I am learning Python
Day 1
Let's go!</code></pre>`,
      starter: `# One print() per line
`,
      tests: [
        { name: 'Line 1 is "I am learning Python"', code: `__check(__lines()[0:1], ["I am learning Python"])` },
        { name: 'Line 2 is "Day 1"', code: `__check(__lines()[1:2], ["Day 1"])` },
        { name: `Line 3 is "Let's go!"`, code: `__check(__lines()[2:3], ["Let's go!"])` },
        { name: 'Exactly 3 lines', code: `__check(len(__lines()), 3)` },
      ],
      hints: ['Write three separate <code>print()</code> lines.', `The last line contains an apostrophe ('). Wrap that text in <b>double</b> quotes: <code>"Let's go!"</code>. Then the apostrophe doesn't end the string early.`],
      solution: `print("I am learning Python")
print("Day 1")
print("Let's go!")` },
    { id: 'd1e3', title: 'Let Python do the math',
      prompt: `<p>Print the result of <b>7 times 6</b>. Use <code>*</code> for multiplication. Let Python calculate it; don't type the answer yourself.</p>`,
      starter: ``,
      tests: [
        { name: 'Prints 42', code: `__check(__lines(), ["42"])` },
        { name: 'Uses * to calculate', code: `assert "*" in __code__, "use * so Python does the multiplication"` },
      ],
      hints: ['Math goes inside print() <b>without</b> quotes.', '<code>print(7 * 6)</code>'],
      solution: `print(7 * 6)` },
  ],
  challenge: {
    id: 'd1c', title: 'Draw a box',
    prompt: `<p>Use print() to draw this exact box (5 dashes, 2 spaces before PY, 1 after):</p><pre><code>+-----+
|  PY |
+-----+</code></pre>`,
    starter: ``,
    tests: [
      { name: 'Top line', code: `__check(__lines()[0:1], ["+-----+"])` },
      { name: 'Middle line', code: `__check(__lines()[1:2], ["|  PY |"])` },
      { name: 'Bottom line', code: `__check(__lines()[2:3], ["+-----+"])` },
    ],
    hints: ['Each line of the box is one <code>print()</code>.', 'Count characters carefully. The middle line is: pipe, space, space, P, Y, space, pipe.'],
    solution: `print("+-----+")
print("|  PY |")
print("+-----+")`,
    approach: 'Even a simple drawing needs you to be <b>exact</b>. That precision is the core skill of programming. Big problems are just many small precise steps.',
  },
  cards: [
    { q: 'What does <code>print()</code> do?', a: 'Shows a value on the screen (the "output").' },
    { q: 'In what order does Python run your lines?', a: 'Top to bottom, one line at a time.' },
    { q: 'What is the difference between <code>print(2 + 3)</code> and <code>print("2 + 3")</code>?', a: 'Without quotes it is math (prints 5). With quotes it is text, a string (prints 2 + 3).' },
    { q: 'When you get an error, which part do you read first?', a: 'The <b>last line</b> (the error type and message), then the line number.' },
  ],
  reflect: 'How did your first code feel? Was anything confusing, even something small?',
},
{
  id: 2, week: 1, minutes: 40,
  title: 'Variables & types',
  goal: 'Store values in named variables, and learn the 4 basic types of data.',
  ee: 'A variable is like a <b>labeled register</b>: a named storage cell that holds one value. <code>voltage = 5</code> means "store 5 into the register called voltage". You can overwrite it later, just like writing a new value into a register.',
  learn: [
    { h: 'Creating variables',
      html: `<p>A variable is a <b>name</b> that holds a <b>value</b>. The <code>=</code> sign means <b>"store into"</b>. It does <i>not</i> mean "equals" like in math.</p>`,
      code: `voltage = 5
current = 0.02
print(voltage)
print(current)

voltage = 12      # overwrite with a new value
print(voltage)`,
      after: `<p>Read <code>voltage = 12</code> from right to left: "take 12 and store it in voltage".</p>` },
    { h: 'Naming rules',
      html: `<ul class="clean"><li>Use lowercase words joined with underscores: <code>battery_level</code>, <code>total_cost</code>. This is called <b>snake_case</b>, and it's the Python style.</li>
             <li>Names can't start with a number and can't contain spaces.</li>
             <li>Choose meaningful names. <code>resistance</code> is much better than <code>r2x</code>. Your future self will thank you.</li></ul>` },
    { h: 'The 4 basic types',
      html: `<p>Every value has a <b>type</b>, which tells Python what kind of data it is:</p>
             <div class="table-wrap"><table class="plain"><tr><th>Type</th><th>What</th><th>Examples</th></tr>
             <tr><td><code>int</code></td><td>whole numbers</td><td><code>5</code>, <code>-3</code>, <code>2026</code></td></tr>
             <tr><td><code>float</code></td><td>decimal numbers</td><td><code>3.3</code>, <code>0.02</code></td></tr>
             <tr><td><code>str</code></td><td>text (string)</td><td><code>"hello"</code>, <code>"220 ohm"</code></td></tr>
             <tr><td><code>bool</code></td><td>True or False (like logic HIGH/LOW)</td><td><code>True</code>, <code>False</code></td></tr></table></div>
             <p>You can ask Python for a value's type with <code>type()</code>:</p>`,
      code: `print(type(5))
print(type(3.3))
print(type("hello"))
print(type(True))` },
    { h: 'Types don\'t mix automatically',
      html: `<p>Python won't add text and a number together. This is a very common beginner error. Convert between types with <code>int()</code>, <code>float()</code> and <code>str()</code>:</p>`,
      code: `age_text = "25"           # this is text, not a number!
age = int(age_text)       # convert text -> int
print(age + 1)

score = 90
print("Score: " + str(score))   # convert int -> text to join with text`,
      after: `<p>Try changing <code>int(age_text)</code> to just <code>age_text</code> and run it. You'll see a <code>TypeError</code>. Now you know what it means.</p>` },
  ],
  practice: [
    { id: 'd2e1', title: "Ohm's law",
      prompt: `<p>Create <code>current = 0.02</code> and <code>resistance = 220</code>. Then create a variable <code>voltage</code> equal to current × resistance, and print it.</p>`,
      starter: `current = 0.02
resistance = 220
# create voltage below, then print it
`,
      tests: [
        { name: 'voltage is 4.4', code: `__close(voltage, 4.4)` },
        { name: 'Calculated from the other variables (not typed in)', code: `__close(__rerun(current=0.5, resistance=10)["voltage"], 5.0)` },
        { name: 'Prints the voltage', code: `assert len(__lines()) >= 1 and __lines()[-1].startswith("4.4"), "print(voltage) at the end"` },
      ],
      hints: ['Use the variable names, not the numbers: <code>voltage = current * resistance</code>.', 'Then add <code>print(voltage)</code> on the next line.'],
      solution: `current = 0.02
resistance = 220
voltage = current * resistance
print(voltage)` },
    { id: 'd2e2', title: 'Fix the bug',
      prompt: `<p>This code crashes. Run it to see the error, then fix it so <code>next_year</code> becomes the number <b>26</b>.</p>`,
      starter: `age = "25"
next_year = age + 1
print(next_year)`,
      tests: [
        { name: 'next_year is the number 26', code: `__check(next_year, 26)` },
      ],
      hints: ['Read the error: it is a TypeError. You are adding text ("25") and a number (1).', 'Convert age to a number first: <code>int(age)</code>.'],
      solution: `age = "25"
next_year = int(age) + 1
print(next_year)` },
    { id: 'd2e3', title: 'One of each type',
      prompt: `<p>Create these 3 variables:</p><ul class="clean"><li><code>name</code>: your name, as a string</li><li><code>year</code>: the number 2026, as an int</li><li><code>is_learning</code>: True, as a bool</li></ul>`,
      starter: ``,
      tests: [
        { name: 'name is a non-empty string', code: `assert isinstance(name, str) and len(name) > 0, "name should be text in quotes"` },
        { name: 'year is the int 2026', code: `assert type(year) is int, "year should be a whole number, no quotes"\n__check(year, 2026)` },
        { name: 'is_learning is True', code: `__check(is_learning, True)` },
      ],
      hints: ['Strings need quotes; ints and bools do not.', '<code>True</code> needs a capital T and no quotes.'],
      solution: `name = "Rina"
year = 2026
is_learning = True` },
  ],
  challenge: {
    id: 'd2c', title: 'Swap two variables',
    prompt: `<p>You have <code>a = 3</code> and <code>b = 8</code>. Swap them so that <code>a</code> becomes 8 and <code>b</code> becomes 3. <b>Rule:</b> don't type the numbers 3 or 8 again. Move the values around using the variables.</p>`,
    starter: `a = 3
b = 8
# swap them here

print(a, b)`,
    tests: [
      { name: 'a is now 8 and b is now 3', code: `__check((a, b), (8, 3))` },
      { name: 'Works for any values (no typed numbers)', code: `g = __rerun(a=100, b=-7)\n__check((g["a"], g["b"]), (-7, 100))` },
    ],
    hints: [
      'If you write <code>a = b</code> first, the original value of a is lost. Overwritten, like a register.',
      'Save a copy first in a temporary variable: <code>temp = a</code>.',
      'Then: <code>a = b</code>, and <code>b = temp</code>.',
    ],
    solution: `a = 3
b = 8
temp = a
a = b
b = temp
print(a, b)`,
    approach: 'This is the "temporary register" trick, and it is used in real algorithms such as sorting. Python also has a shortcut: <code>a, b = b, a</code>. You will see it a lot on LeetCode.',
  },
  cards: [
    { q: 'What does <code>=</code> mean in Python?', a: 'Store the value on the right into the name on the left (assignment). It is <b>not</b> "equals".' },
    { q: 'Name the 4 basic types.', a: '<code>int</code> (whole numbers), <code>float</code> (decimals), <code>str</code> (text), <code>bool</code> (True/False).' },
    { q: 'How do you turn the text <code>"42"</code> into a number?', a: '<code>int("42")</code>' },
    { q: 'Why does <code>"5" + 5</code> give an error?', a: 'You cannot add text and a number. Convert one of them first (int() or str()).' },
  ],
  reflect: 'Did the idea of "= means store into" make sense? Write it in your own words.',
},
{
  id: 3, week: 1, minutes: 40,
  title: 'Operators & math',
  goal: 'Use Python as a calculator, including the two operators interviews love: // and %.',
  ee: '<code>%</code> (modulo) behaves exactly like a <b>mod-N counter</b> rolling over. A 4-bit counter counts 0..15 and wraps to 0. In Python, that is <code>value % 16</code>.',
  learn: [
    { h: 'The basic operators',
      html: `<div class="table-wrap"><table class="plain"><tr><th>Operator</th><th>Meaning</th><th>Example</th><th>Result</th></tr>
             <tr><td><code>+ - *</code></td><td>add, subtract, multiply</td><td><code>7 * 3</code></td><td>21</td></tr>
             <tr><td><code>/</code></td><td>divide (always gives a float)</td><td><code>7 / 2</code></td><td>3.5</td></tr>
             <tr><td><code>//</code></td><td>floor division: divide and drop the decimals</td><td><code>7 // 2</code></td><td>3</td></tr>
             <tr><td><code>%</code></td><td>remainder (modulo)</td><td><code>7 % 2</code></td><td>1</td></tr>
             <tr><td><code>**</code></td><td>power</td><td><code>2 ** 10</code></td><td>1024</td></tr></table></div>`,
      code: `print(7 / 2)
print(7 // 2)
print(7 % 2)
print(2 ** 10)` },
    { h: '// and % are a team',
      html: `<p><code>//</code> answers "how many full groups?" and <code>%</code> answers "how many are left over?". Example: 17 eggs in boxes of 6.</p>`,
      code: `eggs = 17
full_boxes = eggs // 6
left_over = eggs % 6
print("Full boxes:", full_boxes)
print("Left over:", left_over)`,
      after: `<p>Notice: <code>print()</code> can take several values separated by commas, and it puts a space between them.</p>
              <div class="callout tip"><b>Interview trick:</b> <code>n % 2 == 0</code> means n is even. <code>n % 10</code> gives the last digit. <code>n // 10</code> removes the last digit. You will use these constantly.</div>` },
    { h: 'Order of operations',
      html: `<p>Same as math: <code>**</code> first, then <code>* / // %</code>, then <code>+ -</code>. Use brackets when in doubt. They make your intent clear.</p>`,
      code: `print(2 + 3 * 4)
print((2 + 3) * 4)` },
    { h: 'Update shortcuts',
      html: `<p>Updating a variable based on itself is so common that there's a shortcut: <code>x += 1</code> means <code>x = x + 1</code>. Same for <code>-=</code>, <code>*=</code> and so on.</p>`,
      code: `count = 0
count += 1
count += 1
count *= 10
print(count)` },
  ],
  practice: [
    { id: 'd3e1', title: 'Seconds to h:m:s',
      prompt: `<p><code>total = 3725</code> seconds. Calculate <code>hours</code>, <code>minutes</code> and <code>seconds</code> (should be 1, 2, 5). Use <code>//</code> and <code>%</code>.</p>`,
      starter: `total = 3725
# 1 hour = 3600 seconds, 1 minute = 60 seconds
hours =
minutes =
seconds =
print(hours, minutes, seconds)`,
      tests: [
        { name: '3725 s → 1 h 2 m 5 s', code: `__check((hours, minutes, seconds), (1, 2, 5))` },
        { name: 'Works for 7384 s → 2 h 3 m 4 s', code: `g = __rerun(total=7384)\n__check((g["hours"], g["minutes"], g["seconds"]), (2, 3, 4))` },
      ],
      hints: ['hours = total // 3600', 'What is left after taking out the hours? <code>total % 3600</code>. Minutes are that leftover // 60.', 'seconds = total % 60'],
      solution: `total = 3725
hours = total // 3600
minutes = (total % 3600) // 60
seconds = total % 60
print(hours, minutes, seconds)` },
    { id: 'd3e2', title: 'Digit surgery',
      prompt: `<p>For <code>number = 98765</code>, create <code>last_digit</code> (should be 5) and <code>without_last</code> (should be 9876).</p>`,
      starter: `number = 98765
`,
      tests: [
        { name: 'last_digit is 5', code: `__check(last_digit, 5)` },
        { name: 'without_last is 9876', code: `__check(without_last, 9876)` },
        { name: 'Works for 4021', code: `g = __rerun(number=4021)\n__check((g["last_digit"], g["without_last"]), (1, 402))` },
      ],
      hints: ['Think: dividing by 10. What is the remainder? What is the whole part?', '<code>number % 10</code> and <code>number // 10</code>'],
      solution: `number = 98765
last_digit = number % 10
without_last = number // 10` },
    { id: 'd3e3', title: 'Power dissipation',
      prompt: `<p>P = V² / R. With <code>v = 12</code> and <code>r = 48</code>, create <code>power</code> (should be 3.0). Use <code>**</code> for the square.</p>`,
      starter: `v = 12
r = 48
`,
      tests: [
        { name: 'power is 3.0', code: `__close(power, 3.0)` },
        { name: 'Uses **', code: `assert "**" in __code__, "use ** 2 for squaring"` },
        { name: 'Works for v=10, r=4', code: `__close(__rerun(v=10, r=4)["power"], 25.0)` },
      ],
      hints: ['V squared is <code>v ** 2</code>.', '<code>power = v ** 2 / r</code>'],
      solution: `v = 12
r = 48
power = v ** 2 / r` },
  ],
  challenge: {
    id: 'd3c', title: 'Counters that wrap around',
    prompt: `<p>Two wrap-around problems:</p><ol><li>A 4-bit counter (counts 0–15, then wraps to 0) starts at <code>start = 13</code> and receives <code>pulses = 7</code>. Store the final value in <code>counter</code> (should be 4).</li><li>A 24-hour clock shows <code>hour = 22</code>. What hour is it <code>later = 5</code> hours later? Store it in <code>new_hour</code> (should be 3).</li></ol>`,
    starter: `start = 13
pulses = 7
hour = 22
later = 5
`,
    tests: [
      { name: 'counter is 4', code: `__check(counter, 4)` },
      { name: 'new_hour is 3', code: `__check(new_hour, 3)` },
      { name: 'Works for other values', code: `g = __rerun(start=15, pulses=1, hour=23, later=25)\n__check((g["counter"], g["new_hour"]), (0, 0))` },
    ],
    hints: ['Add first, then wrap: (start + pulses), then keep it within 0–15.', 'Wrapping at N is <code>% N</code>. A 4-bit counter wraps at 16; a clock wraps at 24.'],
    solution: `start = 13
pulses = 7
hour = 22
later = 5
counter = (start + pulses) % 16
new_hour = (hour + later) % 24`,
    approach: 'Whenever something "wraps around" (clocks, circular buffers, days of the week), think <code>% N</code>. LeetCode uses this for circular arrays.',
  },
  cards: [
    { q: 'What is the difference between <code>/</code> and <code>//</code>?', a: '<code>/</code> gives the exact decimal answer (7/2 = 3.5). <code>//</code> drops the decimals (7//2 = 3).' },
    { q: 'What does <code>%</code> give you?', a: 'The remainder after dividing. 17 % 6 = 5.' },
    { q: 'How do you check if <code>n</code> is even?', a: '<code>n % 2 == 0</code>' },
    { q: 'How do you get the last digit of a number?', a: '<code>n % 10</code> (and <code>n // 10</code> removes it).' },
  ],
  reflect: 'Did // and % click for you? Try explaining them in one sentence each.',
},
{
  id: 4, week: 1, minutes: 45,
  title: 'Working with text (strings)',
  goal: 'Index, slice, clean and format strings. Strings appear in a huge share of interview problems.',
  ee: 'Characters in a string are numbered from <b>0</b>, just like bit positions start at bit 0. The first character is at index 0, the second at index 1, and so on.',
  learn: [
    { h: 'A string is a sequence of characters',
      html: `<p>Every character has a position number called an <b>index</b>. Indexes start at <b>0</b>. Negative indexes count from the end: <code>-1</code> is the last character.</p>
             <pre><code> P  y  t  h  o  n
 0  1  2  3  4  5
-6 -5 -4 -3 -2 -1</code></pre>`,
      code: `word = "Python"
print(word[0])
print(word[5])
print(word[-1])
print(len(word))   # length = number of characters`,
      after: `<p>The last index is always <code>len(word) - 1</code>. Asking for <code>word[6]</code> would give an IndexError. Try it!</p>` },
    { h: 'Slicing: taking a piece',
      html: `<p><code>word[start:stop]</code> gives the characters from <code>start</code> up to <b>but not including</b> <code>stop</code>. Leave a side empty to mean "from the beginning" or "to the end".</p>`,
      code: `word = "Python"
print(word[0:2])    # Py
print(word[2:])     # thon
print(word[:4])     # Pyth
print(word[::-1])   # reversed! step of -1`,
      after: `<div class="callout tip"><b>Why "not including stop"?</b> So that <code>word[0:2]</code> has exactly 2 characters (stop − start). Most beginners find this odd. Within a week it will feel natural.</div>` },
    { h: 'Useful string methods',
      html: `<p>A <b>method</b> is a function that belongs to a value. You call it with a dot. These return a <b>new</b> string; the original stays unchanged.</p>`,
      code: `msg = "  Hello World  "
print(msg.upper())
print(msg.lower())
print(msg.strip())          # remove spaces at both ends
print(msg.replace("World", "Python"))
print("World" in msg)       # is it inside? True/False` },
    { h: 'f-strings: putting values into text',
      html: `<p>Put an <code>f</code> before the quotes, and anything inside <code>{ }</code> is replaced with its value. This is the cleanest way to build messages.</p>`,
      code: `name = "Rina"
hours = 2
print(f"{name} studied for {hours} hours")
print(f"Next week: {hours * 7} hours")` },
  ],
  practice: [
    { id: 'd4e1', title: 'Pick the pieces',
      prompt: `<p>For <code>word = "Python"</code>, create:</p><ul class="clean"><li><code>first</code>: the first character ("P")</li><li><code>last</code>: the last character ("n"), using a negative index</li><li><code>middle</code>: "ytho", using a slice</li></ul>`,
      starter: `word = "Python"
`,
      tests: [
        { name: 'first is "P"', code: `__check(first, "P")` },
        { name: 'last is "n"', code: `__check(last, "n")` },
        { name: 'middle is "ytho"', code: `__check(middle, "ytho")` },
        { name: 'Works for "Engineer"', code: `g = __rerun(word="Engineer")\n__check((g["first"], g["last"], g["middle"]), ("E", "r", "ngin"))` },
      ],
      hints: ['first = word[0], last = word[-1].', '"ytho" starts at index 1 (y) and stops <b>before</b> index 5 (n).','<code>middle = word[1:5]</code>'],
      solution: `word = "Python"
first = word[0]
last = word[-1]
middle = word[1:5]` },
    { id: 'd4e2', title: 'Build a message',
      prompt: `<p>Using an <b>f-string</b>, create <code>message</code> = <code>"Rina studied for 45 minutes today"</code> from the variables given.</p>`,
      starter: `name = "Rina"
minutes = 45
message =
print(message)`,
      tests: [
        { name: 'Correct message', code: `__check(message, "Rina studied for 45 minutes today")` },
        { name: 'Built from the variables', code: `__check(__rerun(name="Budi", minutes=30)["message"], "Budi studied for 30 minutes today")` },
      ],
      hints: ['Start with <code>f"</code> and put variable names in curly braces.', '<code>f"{name} studied for {minutes} minutes today"</code>'],
      solution: `name = "Rina"
minutes = 45
message = f"{name} studied for {minutes} minutes today"
print(message)` },
    { id: 'd4e3', title: 'Clean messy input',
      prompt: `<p>Users type messy text. Turn <code>raw = "   HeLLo World  "</code> into <code>clean = "hello world"</code> (no outer spaces, all lowercase).</p>`,
      starter: `raw = "   HeLLo World  "
`,
      tests: [
        { name: 'clean is "hello world"', code: `__check(clean, "hello world")` },
        { name: 'Works on other input', code: `__check(__rerun(raw=" PyThOn ")["clean"], "python")` },
      ],
      hints: ['You need two methods: one removes spaces, one changes case.', 'You can chain methods: <code>raw.strip().lower()</code>'],
      solution: `raw = "   HeLLo World  "
clean = raw.strip().lower()` },
  ],
  challenge: {
    id: 'd4c', title: 'Reverse and check',
    prompt: `<p>For <code>text = "level"</code>:</p><ol><li>Create <code>reversed_text</code>: the text backwards.</li><li>Create <code>is_palindrome</code>: True if the text reads the same both ways. (A palindrome reads the same forwards and backwards, like "level".)</li></ol>`,
    starter: `text = "level"
`,
    tests: [
      { name: '"level" reversed is "level", palindrome', code: `__check((reversed_text, is_palindrome), ("level", True))` },
      { name: '"engineer" → "reenigne", not a palindrome', code: `g = __rerun(text="engineer")\n__check((g["reversed_text"], g["is_palindrome"]), ("reenigne", False))` },
    ],
    hints: ['A slice with step -1 walks backwards: <code>text[::-1]</code>.', 'Comparing two values with <code>==</code> gives True or False. (More on this tomorrow!)', '<code>is_palindrome = text == reversed_text</code>'],
    solution: `text = "level"
reversed_text = text[::-1]
is_palindrome = text == reversed_text`,
    approach: '"Valid Palindrome" is a classic LeetCode problem (#125). You just solved its core idea. Later you will learn a version that uses less memory, with two pointers.',
  },
  cards: [
    { q: 'What is the index of the first character of a string?', a: '0' },
    { q: 'What does <code>s[1:4]</code> contain?', a: 'The characters at index 1, 2 and 3. The stop index (4) is <b>not</b> included.' },
    { q: 'How do you reverse a string <code>s</code>?', a: '<code>s[::-1]</code>' },
    { q: 'Write an f-string that says "Hi, " followed by the variable name.', a: '<code>f"Hi, {name}"</code>' },
  ],
  reflect: 'Indexes starting at 0 and slices excluding the stop: did either feel strange?',
},
{
  id: 5, week: 1, minutes: 45,
  title: 'Decisions: if / elif / else',
  goal: 'Compare values, combine conditions with and/or/not, and make your code choose a path.',
  ee: 'Comparisons produce <code>True</code>/<code>False</code>, which are logic HIGH/LOW. <code>and</code>, <code>or</code>, <code>not</code> are literally AND, OR and NOT gates. An <code>if</code> statement works like a comparator driving a multiplexer: the condition picks which path runs.',
  learn: [
    { h: 'Comparisons give True or False',
      html: `<div class="table-wrap"><table class="plain"><tr><th>Operator</th><th>Meaning</th></tr>
             <tr><td><code>==</code></td><td>equal to (two equals signs!)</td></tr><tr><td><code>!=</code></td><td>not equal to</td></tr>
             <tr><td><code>&lt;  &gt;</code></td><td>less than, greater than</td></tr><tr><td><code>&lt;=  &gt;=</code></td><td>less/greater than or equal</td></tr></table></div>
             <div class="callout warn"><b>Classic mistake:</b> <code>=</code> stores a value; <code>==</code> compares two values. <code>x = 5</code> vs <code>x == 5</code>.</div>`,
      code: `temp = 38
print(temp > 37.5)
print(temp == 40)
print(temp != 40)` },
    { h: 'Logic gates: and, or, not',
      html: `<p>Same truth tables you know from digital electronics:</p>`,
      code: `a = True
b = False
print("AND:", a and b)
print("OR: ", a or b)
print("NOT:", not a)
print("XOR:", a != b)   # no xor keyword; != on bools works as XOR` },
    { h: 'if, elif, else',
      html: `<p>The code <b>indented</b> under an <code>if</code> only runs when the condition is True. Note the <b>colon</b> <code>:</code> at the end of the line, and the <b>4 spaces</b> of indentation. Python uses indentation to know what is "inside" the if.</p>`,
      code: `battery = 15

if battery > 50:
    print("Battery fine")
elif battery > 20:
    print("Battery getting low")
else:
    print("Charge now!")

print("This line always runs (not indented)")`,
      after: `<p>Python checks from top to bottom and runs <b>only the first</b> branch whose condition is True. Change <code>battery</code> to 80, then 30, and run each time.</p>` },
    { h: 'Order matters',
      html: `<p>Because only the first true branch runs, put the <b>most specific</b> condition first. This bug is very common:</p>`,
      code: `score = 95
if score >= 70:
    print("C")       # 95 >= 70 is True, so it stops here!
elif score >= 90:
    print("A")       # never reached for 95`,
      after: `<p>Fix it by checking <code>>= 90</code> first. Good engineers always ask: "in what order should I check?"</p>` },
  ],
  practice: [
    { id: 'd5e1', title: 'Fever check',
      prompt: `<p>Given <code>temperature = 38</code>, create <code>is_fever</code>: True when the temperature is 37.5 or higher. Use a comparison, not an if.</p>`,
      starter: `temperature = 38
`,
      tests: [
        { name: '38 → True', code: `__check(is_fever, True)` },
        { name: '37.5 → True (edge case!)', code: `__check(__rerun(temperature=37.5)["is_fever"], True)` },
        { name: '36.8 → False', code: `__check(__rerun(temperature=36.8)["is_fever"], False)` },
      ],
      hints: ['A comparison already produces True or False, so you can store it directly.', '"37.5 or higher" means <code>&gt;=</code>, not <code>&gt;</code>.'],
      solution: `temperature = 38
is_fever = temperature >= 37.5` },
    { id: 'd5e2', title: 'Build the gates',
      prompt: `<p>Given inputs <code>a</code> and <code>b</code>, create <code>and_out</code>, <code>or_out</code>, <code>nand_out</code> and <code>xor_out</code>.</p>`,
      starter: `a = True
b = False
`,
      tests: [
        { name: 'a=True, b=False', code: `__check((and_out, or_out, nand_out, xor_out), (False, True, True, True))` },
        { name: 'Full truth table', code: `for x in (True, False):\n    for y in (True, False):\n        g = __rerun(a=x, b=y)\n        __check((g["and_out"], g["or_out"], g["nand_out"], g["xor_out"]), (x and y, x or y, not (x and y), x != y))` },
      ],
      hints: ['NAND is NOT of AND: <code>not (a and b)</code>.', 'XOR is True when exactly one input is True. That is the same as "a is different from b": <code>a != b</code>.'],
      solution: `a = True
b = False
and_out = a and b
or_out = a or b
nand_out = not (a and b)
xor_out = a != b` },
    { id: 'd5e3', title: 'Grade it',
      prompt: `<p>Set <code>grade</code> based on <code>score</code>: 90+ → "A", 80+ → "B", 70+ → "C", anything else → "D". Use if / elif / else.</p>`,
      starter: `score = 82
`,
      tests: [
        { name: '82 → B', code: `__check(grade, "B")` },
        { name: '90 → A, 70 → C, 69 → D, 100 → A', code: `for s, g in [(90, "A"), (70, "C"), (69, "D"), (100, "A"), (89, "B")]:\n    __check(__rerun(score=s)["grade"], g)` },
      ],
      hints: ['Check the highest grade first.', 'Each branch sets the variable: <code>grade = "A"</code>, indented under its condition.'],
      solution: `score = 82
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"` },
  ],
  challenge: {
    id: 'd5c', title: 'FizzBuzz (one number)',
    prompt: `<p>The most famous beginner interview question. For a number <code>n</code>, set <code>result</code> to:</p><ul class="clean"><li><code>"FizzBuzz"</code> if n is divisible by both 3 and 5</li><li><code>"Fizz"</code> if divisible by 3</li><li><code>"Buzz"</code> if divisible by 5</li><li>otherwise the number itself as a string, e.g. <code>"7"</code></li></ul>`,
    starter: `n = 15
`,
    tests: [
      { name: '15 → "FizzBuzz"', code: `__check(result, "FizzBuzz")` },
      { name: '9 → "Fizz"', code: `__check(__rerun(n=9)["result"], "Fizz")` },
      { name: '10 → "Buzz"', code: `__check(__rerun(n=10)["result"], "Buzz")` },
      { name: '7 → "7"', code: `__check(__rerun(n=7)["result"], "7")` },
      { name: '30 → "FizzBuzz"', code: `__check(__rerun(n=30)["result"], "FizzBuzz")` },
    ],
    hints: ['"Divisible by 3" means the remainder is 0: <code>n % 3 == 0</code>.', 'Order matters! Which check must come first?', 'Check "both" first: <code>if n % 3 == 0 and n % 5 == 0:</code>. For the last case, use <code>str(n)</code>.'],
    solution: `n = 15
if n % 3 == 0 and n % 5 == 0:
    result = "FizzBuzz"
elif n % 3 == 0:
    result = "Fizz"
elif n % 5 == 0:
    result = "Buzz"
else:
    result = str(n)`,
    approach: 'FizzBuzz tests two things: using <code>%</code> for divisibility, and <b>ordering conditions from most to least specific</b>. Tomorrow you will run it for 1 to 15 with a loop.',
  },
  cards: [
    { q: 'What is the difference between <code>=</code> and <code>==</code>?', a: '<code>=</code> stores a value. <code>==</code> compares two values and gives True/False.' },
    { q: 'When is <code>a and b</code> True?', a: 'Only when both are True (an AND gate).' },
    { q: 'How does Python know which lines belong inside an <code>if</code>?', a: 'Indentation: 4 spaces after a line ending with a colon <code>:</code>.' },
    { q: 'In an if/elif chain, how many branches run?', a: 'Only the <b>first</b> one whose condition is True. So put the most specific check first.' },
  ],
  reflect: 'Did the logic-gate connection help? Was indentation confusing?',
},
{
  id: 6, week: 1, minutes: 50,
  title: 'Loops: repeating things',
  goal: 'Use for and while loops, and learn the accumulator pattern behind countless problems.',
  ee: 'A loop is like a <b>clock</b>: each tick (iteration) runs the same block again with a new value. <code>range(n)</code> acts like a counter that counts 0, 1, 2 … n−1, then stops.',
  learn: [
    { h: 'for loops',
      html: `<p>A <code>for</code> loop runs its indented block once for each value. <code>range(5)</code> produces 0, 1, 2, 3, 4. That is 5 values, starting at 0 and stopping <b>before</b> 5, just like slicing.</p>`,
      code: `for i in range(5):
    print("tick", i)
print("done")` },
    { h: 'range(start, stop, step)',
      html: `<p><code>range</code> can take a start, a stop and a step:</p>`,
      code: `for i in range(1, 6):      # 1 to 5
    print(i)

for i in range(10, 0, -2): # count down by 2
    print(i)` },
    { h: 'Looping over text',
      html: `<p>A <code>for</code> loop can walk through a string one character at a time:</p>`,
      code: `for ch in "PCB":
    print(ch)` },
    { h: 'The accumulator pattern ⭐',
      html: `<p>This is <b>the most important pattern of the week</b>. To compute a total or a count: (1) start a variable at 0 before the loop, (2) update it inside the loop, (3) use it after the loop.</p>`,
      code: `total = 0                    # 1. start
for n in range(1, 5):
    total += n               # 2. update each tick
    print("added", n, "-> total is", total)
print("Final:", total)       # 3. use it`,
      after: `<p>Watching the value change line by line like this is called <b>tracing</b>. It is the software version of probing a circuit with an oscilloscope.</p>` },
    { h: 'while loops',
      html: `<p>A <code>while</code> loop repeats <b>as long as</b> a condition is True. Use it when you don't know in advance how many steps you need.</p>`,
      code: `charge = 20
while charge < 100:
    charge += 30
    print("charging...", charge)
print("Full!")`,
      after: `<div class="callout warn"><b>Infinite loops:</b> if the condition never becomes False, the loop runs forever. Here, this site stops your code after 5 seconds. Always make sure something inside the loop moves it toward the end.</div>` },
  ],
  practice: [
    { id: 'd6e1', title: 'Sum 1 to n',
      prompt: `<p>With <code>n = 100</code>, use a loop to add up all numbers from 1 to n. Store it in <code>total</code> (should be 5050).</p>`,
      starter: `n = 100
total = 0
`,
      tests: [
        { name: 'n=100 → 5050', code: `__check(total, 5050)` },
        { name: 'n=10 → 55', code: `__check(__rerun(n=10)["total"], 55)` },
        { name: 'Uses a loop', code: `assert "for" in __code__ or "while" in __code__, "use a loop"` },
      ],
      hints: ['Loop over <code>range(1, n + 1)</code>. Why +1? Because range stops <i>before</i> the stop value.', 'Inside the loop: <code>total += i</code>'],
      solution: `n = 100
total = 0
for i in range(1, n + 1):
    total += i` },
    { id: 'd6e2', title: 'Count the vowels',
      prompt: `<p>Count how many vowels (a, e, i, o, u) are in <code>word</code>. Store it in <code>count</code>. "electronics" has 4.</p>`,
      starter: `word = "electronics"
count = 0
`,
      tests: [
        { name: '"electronics" → 4', code: `__check(count, 4)` },
        { name: '"banana" → 3', code: `__check(__rerun(word="banana")["count"], 3)` },
        { name: '"rhythm" → 0', code: `__check(__rerun(word="rhythm")["count"], 0)` },
      ],
      hints: ['Loop through each character: <code>for ch in word:</code>', 'Check membership: <code>if ch in "aeiou":</code>', 'Then add one: <code>count += 1</code>'],
      solution: `word = "electronics"
count = 0
for ch in word:
    if ch in "aeiou":
        count += 1` },
    { id: 'd6e3', title: 'Countdown',
      prompt: `<p>Using a <b>while</b> loop, print 5, 4, 3, 2, 1 (one per line), then print <code>Liftoff!</code></p>`,
      starter: `n = 5
`,
      tests: [
        { name: 'Prints 5 4 3 2 1 then Liftoff!', code: `__check(__lines(), ["5", "4", "3", "2", "1", "Liftoff!"])` },
        { name: 'Uses while', code: `assert "while" in __code__, "use a while loop"` },
      ],
      hints: ['Loop while n is above 0: <code>while n &gt; 0:</code>', 'Inside: print n, then decrease it with <code>n -= 1</code>. (Forgetting this gives an infinite loop!)', 'Print "Liftoff!" after the loop, not indented.'],
      solution: `n = 5
while n > 0:
    print(n)
    n -= 1
print("Liftoff!")` },
  ],
  challenge: {
    id: 'd6c', title: 'FizzBuzz 1 to n',
    prompt: `<p>Print FizzBuzz for every number from 1 to <code>n</code> (one per line). Rules from yesterday: multiples of both 3 and 5 → FizzBuzz, of 3 → Fizz, of 5 → Buzz, otherwise the number.</p>`,
    starter: `n = 15
`,
    tests: [
      { name: '15 lines printed', code: `__check(len(__lines()), 15)` },
      { name: 'Correct for 1 to 15', code: `__check(__lines(), ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"])` },
      { name: 'Works for n=5', code: `__check(__lines(__rerun(n=5)["__out__"]), ["1","2","Fizz","4","Buzz"])` },
    ],
    hints: ['Put yesterday\'s if/elif/else inside a loop: <code>for i in range(1, n + 1):</code>', 'Inside the loop, use <code>i</code> instead of <code>n</code> in the checks, and print instead of storing.'],
    solution: `n = 15
for i in range(1, n + 1):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    approach: 'You combined two building blocks (a loop and a decision) into one program. That is how all software is built: small blocks composed together, like a circuit made of stages.',
  },
  cards: [
    { q: 'What numbers does <code>range(5)</code> give?', a: '0, 1, 2, 3, 4 (starts at 0, stops <b>before</b> 5).' },
    { q: 'Describe the accumulator pattern.', a: '1) Start a variable (e.g. <code>total = 0</code>) before the loop. 2) Update it inside the loop. 3) Use it after.' },
    { q: 'When do you use <code>while</code> instead of <code>for</code>?', a: '<code>for</code>: you know the items or the count. <code>while</code>: repeat until a condition changes and you don\'t know how many steps that takes.' },
    { q: 'What causes an infinite loop?', a: 'A while condition that never becomes False, often because you forgot to update the variable inside the loop.' },
  ],
  reflect: 'Did the accumulator pattern make sense? Could you explain it to a friend?',
},
{
  id: 7, week: 1, minutes: 55, mastery: true,
  title: 'Week 1 mastery check',
  goal: 'Mix everything from this week, and learn the 5-step method for solving any problem.',
  ee: 'When you design a circuit, you don\'t start soldering immediately. You understand the spec, sketch it, then build and test it. Coding works the same way. The method below is that habit, written down.',
  learn: [
    { h: 'What you learned this week',
      html: `<ul class="clean"><li><b>print()</b> shows output; code runs top to bottom</li><li><b>Variables</b> store values; 4 types: int, float, str, bool</li><li><b>Operators</b>, especially <code>//</code> and <code>%</code></li><li><b>Strings</b>: indexes from 0, slices, methods, f-strings</li><li><b>Decisions</b>: comparisons, and/or/not, if/elif/else</li><li><b>Loops</b>: for, while, and the accumulator pattern</li></ul>
             <p>That's a lot for one week. It's genuinely the foundation of everything ahead.</p>` },
    { h: 'The 5-step problem-solving method ⭐',
      html: `<p>Use this on <b>every</b> problem from now on. Professionals do it automatically, and interviewers look for it.</p>
             <ol><li><b>Understand.</b> Read the problem twice. What goes in? What should come out?</li>
             <li><b>Example by hand.</b> Solve one small example on paper, without code.</li>
             <li><b>Plan in plain words.</b> Write the steps as comments, e.g. <code># loop over each digit</code>.</li>
             <li><b>Code.</b> Turn each comment into code.</li>
             <li><b>Test.</b> Run it. Try an edge case (0, empty, a negative number).</li></ol>`,
      code: `# Problem: count how many numbers from 1 to 20 are divisible by 3
# Step 2 by hand: 3, 6, 9, 12, 15, 18 -> 6 numbers
# Step 3 plan:
#   start count at 0
#   for each number from 1 to 20
#       if divisible by 3, add 1
count = 0
for i in range(1, 21):
    if i % 3 == 0:
        count += 1
print(count)   # Step 5: matches my hand answer (6)`,
      after: `<div class="callout tip">For today's exercises, <b>write the plan as comments first</b>, before any code. It feels slower but makes you faster, and it is exactly what you will do out loud in interviews.</div>` },
  ],
  practice: [
    { id: 'd7e1', title: 'Battery life',
      prompt: `<p>A battery has <code>capacity_mah = 3000</code> and a device draws <code>draw_ma = 250</code>. Create <code>hours</code> = capacity / draw, then print exactly: <code>Battery lasts 12.0 hours</code> (use an f-string).</p>`,
      starter: `capacity_mah = 3000
draw_ma = 250
`,
      tests: [
        { name: 'hours is 12.0', code: `__close(hours, 12.0)` },
        { name: 'Prints the message', code: `__check(__lines(), ["Battery lasts 12.0 hours"])` },
        { name: 'Works for 2000 / 400', code: `__check(__lines(__rerun(capacity_mah=2000, draw_ma=400)["__out__"]), ["Battery lasts 5.0 hours"])` },
      ],
      hints: ['<code>hours = capacity_mah / draw_ma</code>. <code>/</code> always gives a float, so you get 12.0.', '<code>print(f"Battery lasts {hours} hours")</code>'],
      solution: `capacity_mah = 3000
draw_ma = 250
hours = capacity_mah / draw_ma
print(f"Battery lasts {hours} hours")` },
    { id: 'd7e2', title: 'Count even digits',
      prompt: `<p><code>digits = "4072915"</code> is a string of digits. Count how many of the digits are <b>even</b> (0 counts as even). Store it in <code>even_count</code>. Here: 4, 0, 2 → 3.</p>`,
      starter: `digits = "4072915"
`,
      tests: [
        { name: '"4072915" → 3', code: `__check(even_count, 3)` },
        { name: '"13579" → 0', code: `__check(__rerun(digits="13579")["even_count"], 0)` },
        { name: '"2468000" → 7', code: `__check(__rerun(digits="2468000")["even_count"], 7)` },
      ],
      hints: ['Each character is text, like "4". Convert with <code>int(ch)</code> before using <code>%</code>.', 'Accumulator pattern: start at 0, loop over the characters, add 1 when <code>int(ch) % 2 == 0</code>.'],
      solution: `digits = "4072915"
even_count = 0
for ch in digits:
    if int(ch) % 2 == 0:
        even_count += 1` },
    { id: 'd7e3', title: 'Biggest of three',
      prompt: `<p>Find the largest of <code>a</code>, <code>b</code>, <code>c</code> and store it in <code>biggest</code>. Don't use <code>max()</code>. Build it yourself with if statements.</p>`,
      starter: `a = 4
b = 9
c = 2
`,
      tests: [
        { name: '4, 9, 2 → 9', code: `__check(biggest, 9)` },
        { name: 'Biggest in any position', code: `for x, y, z in [(10, 1, 2), (1, 2, 30), (5, 5, 1), (-3, -1, -2)]:\n    __check(__rerun(a=x, b=y, c=z)["biggest"], max(x, y, z))` },
        { name: 'No max()', code: `assert not __calls("max"), "build it yourself without max()"` },
      ],
      hints: ['Idea: assume a is the biggest, then challenge it with b, then with c.', '<code>biggest = a</code>, then <code>if b &gt; biggest: biggest = b</code>, then the same for c.'],
      solution: `a = 4
b = 9
c = 2
biggest = a
if b > biggest:
    biggest = b
if c > biggest:
    biggest = c`,
    },
  ],
  challenge: {
    id: 'd7c', title: 'Star triangle',
    prompt: `<p>For <code>n = 4</code>, print this triangle:</p><pre><code>*
**
***
****</code></pre><p>It must work for any n. Tip: <code>"*" * 3</code> gives <code>"***"</code>.</p>`,
    starter: `n = 4
`,
    tests: [
      { name: 'n=4 triangle', code: `__check(__lines(), ["*", "**", "***", "****"])` },
      { name: 'n=2 triangle', code: `__check(__lines(__rerun(n=2)["__out__"]), ["*", "**"])` },
      { name: 'n=6 has 6 lines', code: `__check(len(__lines(__rerun(n=6)["__out__"])), 6)` },
    ],
    hints: ['Line number i has i stars. Loop i from 1 to n.', '<code>for i in range(1, n + 1):</code> then <code>print("*" * i)</code>'],
    solution: `n = 4
for i in range(1, n + 1):
    print("*" * i)`,
    approach: 'Spot the relationship between the loop counter and the output (line i has i stars), then let the loop do the work. Finding that relationship is the core skill of pattern problems.',
  },
  cards: [
    { q: 'What are the 5 problem-solving steps?', a: '1) Understand 2) Example by hand 3) Plan in plain words 4) Code 5) Test, including edge cases.' },
    { q: 'What does <code>"ab" * 3</code> give?', a: '<code>"ababab"</code>: multiplying a string repeats it.' },
    { q: 'How do you find the biggest value without max()?', a: 'Assume the first value is the biggest, then compare each other value and replace it when you find a bigger one.' },
  ],
  reflect: 'Week 1 done! Which topic feels strongest? Which one feels shakiest? Be specific; it helps plan week 3.',
}
);

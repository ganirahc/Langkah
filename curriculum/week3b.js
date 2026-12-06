// Week 3, part 2: written 2026-12-06 from the Lab I, Lab J and Day 15 reflections.
// Lab K  (id 15.1): applied drills for the ten review cards that keep coming back (lists, grids,
//                    enumerate, returning two values, isalnum, Two Sum). Do it after Day 15's challenge.
// Lab L  (id 15.2): from maths to code (sums, products, "the two above", the previous term).
//                    Written after the Day 15 reflection: "I knew the mathematical way, but not how to say it in code".
// Day 16 (id 16):   while loops, digits and halving.
// Day 17 (id 17):   comprehensions and string building: build/filter in one line.
// Add <script src="curriculum/week3b.js"></script> after week3.js in index.html.
window.LANGKAH.days.push(
{
  id: 15.1, week: 3, minutes: 40, label: 'Lab K', short: 'K',
  title: 'Lab K: The cards you keep forgetting, round 2',
  goal: 'Turn the next ten forgotten review cards into small drills: lists, enumerate, grids, returning two values, isalnum, and the Two Sum look-up.',
  ee: 'A datasheet has a pin table, and you only remember it after you wire the pins. These drills are the wiring. After today, each card should feel like something your hands have done.',
  learn: [
    { h: 'Lists: append, enumerate, and grids',
      html: `<p><b>append</b> adds an item to the <b>end</b> of a list. <b>enumerate(items)</b> hands you <b>two things per lap</b>: the position and the item, so you don't need <code>range(len(...))</code>.</p>
             <p>A <b>grid</b> is a list of lists. <b>Hook: floor, then room.</b> <code>grid[2][0]</code> means "row 2, then column 0": the first brackets pick the row, the second pick the item inside it.</p>`,
      code: `fruits = ["pen", "book"]
fruits.append("gum")
print(fruits)

for i, item in enumerate(fruits):
    print(i, item)

grid = [[1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]]
print(grid[2][0])       # row 2, column 0 -> 7
print(grid[0])          # a whole row   -> [1, 2, 3]
for r in range(len(grid)):
    print(grid[r][1])   # column 1 -> 2, 5, 8` },
    { h: 'Returning two values, and isalnum',
      html: `<p><code>return lo, hi</code> sends back a <b>pair</b> (a tuple). The caller unpacks it: <code>low, high = f(...)</code>. Hook: one return statement, two output pins.</p>
             <p>The string method that asks "is every character a <b>letter or digit</b>?" is <code>isalnum()</code> (alpha + numeric). Use it on one character at a time to <b>clean</b> text.</p>`,
      code: `def lo_hi(nums):
    lo = nums[0]
    hi = nums[0]
    for n in nums:
        if n < lo:
            lo = n
        if n > hi:
            hi = n
    return lo, hi

low, high = lo_hi([4, 9, 2, 7])
print(low, high)

print("a".isalnum(), "7".isalnum(), "-".isalnum(), " ".isalnum())
print("a1".isalpha(), "a1".isdigit())

cleaned = ""
for ch in "a-b c3!":
    if ch.isalnum():
        cleaned += ch
print(cleaned)` },
    { h: 'Why dictionaries matter, and the Two Sum look-up ⭐',
      html: `<p><b>A dict finds a key in one step.</b> Looking for a value in a list means scanning from the start. That is why interviewers love dicts: they turn "search the whole list" into "look it up".</p>
             <p><b>Two Sum:</b> for each number <code>n</code>, the partner you need is <code>target - n</code>. <b>That is what you look up.</b> Ask the dict "have I already seen the partner?" before you write <code>n</code> down.</p>
             <div class="table-wrap"><table class="plain"><tr><th>n</th><th>look up <code>9 - n</code></th><th>seen so far</th><th>result</th></tr>
             <tr><td>2</td><td>7</td><td><code>{}</code></td><td>not there → write 2 down</td></tr>
             <tr><td>7</td><td>2</td><td><code>{2: 0}</code></td><td>found! index 0 and 1</td></tr></table></div>`,
      code: `def two_sum(nums, target):
    seen = {}                       # value -> index
    for i, n in enumerate(nums):
        partner = target - n        # the thing we look up
        if partner in seen:
            return [seen[partner], i]
        seen[n] = i                 # write down AFTER asking
    return []

print(two_sum([2, 7, 11, 15], 9))`,
      after: `<p>Same shape as every "seen" loop: <b>ask first, then write down</b>. The only new thing is that the dict stores the index, and what you ask about is <code>target - n</code>.</p>` },
    { h: 'print vs return, parameter vs argument',
      html: `<p><b>print</b> is the LED (it shows a value to a person). <b>return</b> is the output pin (it hands the value to other code). Another function can only <b>use</b> what you return.</p>
             <p><b>Parameter</b> = the input name in <code>def</code>. <b>Argument</b> = the actual value you pass when calling.</p>`,
      code: `def double(x):          # x is a PARAMETER
    return x * 2

def double_all(nums):
    result = []
    for n in nums:
        result.append(double(n))   # n is the ARGUMENT passed in
    return result

print(double_all([1, 2, 3]))` },
  ],
  practice: [
    { id: 'd151e1', title: 'Numbered list',
      prompt: `<p>Write <code>numbered(items)</code>, which returns a list of strings numbered from 1, like <code>"1. pen"</code>. Use <code>enumerate</code> and <code>append</code>.</p><p>["pen", "book"] → ["1. pen", "2. book"]</p>`,
      starter: `def numbered(items):
    pass
`,
      tests: [
        { name: '["pen", "book"] → ["1. pen", "2. book"]', code: `__check(numbered(["pen", "book"]), ["1. pen", "2. book"])` },
        { name: 'One item', code: `__check(numbered(["a"]), ["1. a"])` },
        { name: 'Empty → []', code: `__check(numbered([]), [])` },
        { name: 'Uses enumerate', code: `assert __calls("enumerate"), "use enumerate to get the position"` },
      ],
      hints: ['It is a <b>build</b>. <code>for i, item in enumerate(items):</code> gives the position <code>i</code> (starting at 0) and the item.', 'The number shown is <code>i + 1</code>. Build the text with <code>str(i + 1) + ". " + item</code>, then append it.'],
      solution: `def numbered(items):
    result = []
    for i, item in enumerate(items):
        result.append(str(i + 1) + ". " + item)
    return result` },
    { id: 'd151e2', title: 'One column of a grid',
      prompt: `<p>Write <code>column(grid, c)</code>, which returns a list of the items in column <code>c</code> of a grid (a list of rows).</p><p>([[1, 2], [3, 4], [5, 6]], 1) → [2, 4, 6]</p>`,
      starter: `def column(grid, c):
    pass
`,
      tests: [
        { name: 'Column 1', code: `__check(column([[1, 2], [3, 4], [5, 6]], 1), [2, 4, 6])` },
        { name: 'Column 0', code: `__check(column([[1, 2], [3, 4], [5, 6]], 0), [1, 3, 5])` },
        { name: 'One row', code: `__check(column([[7, 8, 9]], 2), [9])` },
        { name: 'Empty grid → []', code: `__check(column([], 0), [])` },
      ],
      hints: ['Build a list: one item per <b>row</b>. Loop over the rows: <code>for row in grid:</code>.', 'The item in column <code>c</code> of a row is <code>row[c]</code>. <code>result.append(row[c])</code>.'],
      solution: `def column(grid, c):
    result = []
    for row in grid:
        result.append(row[c])
    return result` },
    { id: 'd151e3', title: 'Lowest and highest together',
      prompt: `<p>Write <code>range_of(nums)</code>, which returns the lowest and the highest number as a pair <code>(lo, hi)</code>. The list is never empty. Don't use <code>min()</code> or <code>max()</code>.</p><p>[4, 9, 2, 7] → (2, 9)</p>`,
      starter: `def range_of(nums):
    pass
`,
      tests: [
        { name: '[4, 9, 2, 7] → (2, 9)', code: `__check(range_of([4, 9, 2, 7]), (2, 9))` },
        { name: 'One item: [5] → (5, 5)', code: `__check(range_of([5]), (5, 5))` },
        { name: 'All negative: [-8, -3, -5] → (-8, -3)', code: `__check(range_of([-8, -3, -5]), (-8, -3))` },
        { name: 'No min()/max()', code: `assert not __calls("min") and not __calls("max"), "build it yourself without min() and max()"` },
      ],
      hints: ['Two "best so far" variables, both started with the <b>first item</b>: <code>lo = nums[0]</code> and <code>hi = nums[0]</code>.', 'Inside the loop, <b>two separate ifs</b> (not <code>elif</code>): <code>if n &lt; lo: lo = n</code> and <code>if n &gt; hi: hi = n</code>. <code>return lo, hi</code> after the loop.'],
      solution: `def range_of(nums):
    lo = nums[0]
    hi = nums[0]
    for n in nums:
        if n < lo:
            lo = n
        if n > hi:
            hi = n
    return lo, hi` },
    { id: 'd151e4', title: 'Keep letters and digits',
      prompt: `<p>Write <code>keep_alnum(s)</code>, which returns only the letters and digits of <code>s</code>, in order. This is the "clean" step of the palindrome problem.</p><p>"a-b c3!" → "abc3"</p>`,
      starter: `def keep_alnum(s):
    pass
`,
      tests: [
        { name: '"a-b c3!" → "abc3"', code: `__check(keep_alnum("a-b c3!"), "abc3")` },
        { name: 'Nothing to keep → ""', code: `__check(keep_alnum(" ,.-"), "")` },
        { name: 'Case is kept: "Hi, Bo" → "HiBo"', code: `__check(keep_alnum("Hi, Bo"), "HiBo")` },
        { name: 'Empty → ""', code: `__check(keep_alnum(""), "")` },
      ],
      hints: ['A text accumulator: <code>cleaned = ""</code> above the loop.', '<code>for ch in s:</code> then <code>if ch.isalnum(): cleaned += ch</code>. <code>return cleaned</code> after the loop.'],
      solution: `def keep_alnum(s):
    cleaned = ""
    for ch in s:
        if ch.isalnum():
            cleaned += ch
    return cleaned` },
    { id: 'd151e5', title: 'Price with tax',
      prompt: `<p>Two functions that work together. <code>with_tax(price, percent)</code> <b>returns</b> the price plus tax, using whole-number maths: <code>price * (100 + percent) // 100</code>. <code>total_with_tax(prices, percent)</code> returns the sum of <code>with_tax</code> for every price. The second one must <b>call</b> the first and use what it returns.</p><p>with_tax(200, 10) → 220. total_with_tax([100, 200], 10) → 330.</p>`,
      starter: `def with_tax(price, percent):
    pass

def total_with_tax(prices, percent):
    pass
`,
      tests: [
        { name: 'with_tax(200, 10) → 220', code: `__check(with_tax(200, 10), 220)` },
        { name: 'with_tax returns a value (not None)', code: `assert with_tax(100, 0) is not None, "with_tax must return its answer, not print it"` },
        { name: 'total_with_tax([100, 200], 10) → 330', code: `__check(total_with_tax([100, 200], 10), 330)` },
        { name: 'Empty → 0', code: `__check(total_with_tax([], 10), 0)` },
        { name: 'Calls with_tax', code: `assert __calls("with_tax"), "total_with_tax should call with_tax"` },
      ],
      hints: ['<code>with_tax</code> is one line: <code>return price * (100 + percent) // 100</code>. <b>return</b>, not print.', '<code>total_with_tax</code> is an accumulator: <code>total = 0</code>, then <code>total += with_tax(p, percent)</code> for each price <code>p</code>. The price <code>p</code> is the <b>argument</b>, <code>price</code> is the <b>parameter</b>.'],
      solution: `def with_tax(price, percent):
    return price * (100 + percent) // 100

def total_with_tax(prices, percent):
    total = 0
    for p in prices:
        total += with_tax(p, percent)
    return total` },
  ],
  challenge: {
    id: 'd151c', title: 'Two Sum',
    leetcode: { num: 1, difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
    prompt: `<p>Redo Two Sum from scratch. Return the <b>indexes</b> of the two numbers that add up to <code>target</code>. Exactly one answer exists, and you may not use the same item twice.</p><p><b>Example:</b> nums = [2, 7, 11, 15], target = 9 → [0, 1].</p><p>Before you code, say aloud: <i>"For each number n, I look up ___ in the dict. I write n down ___ asking."</i></p>`,
    starter: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        pass
`,
    tests: [
      { name: '[2, 7, 11, 15], 9 → [0, 1]', code: `__check(sorted(Solution().twoSum([2, 7, 11, 15], 9)), [0, 1])` },
      { name: '[3, 2, 4], 6 → [1, 2]', code: `__check(sorted(Solution().twoSum([3, 2, 4], 6)), [1, 2])` },
      { name: 'Same value twice: [3, 3], 6 → [0, 1]', code: `__check(sorted(Solution().twoSum([3, 3], 6)), [0, 1])` },
      { name: 'Negatives: [-1, -2, -3, -4, -5], -8 → [2, 4]', code: `__check(sorted(Solution().twoSum([-1, -2, -3, -4, -5], -8)), [2, 4])` },
    ],
    hints: ['"Have I already seen the partner?" is the <b>seen</b> pattern, but with a dict that remembers each value\'s <b>index</b>: <code>seen = {}</code> above the loop.', 'Each lap: <code>partner = target - n</code>. If <code>partner in seen</code>, return <code>[seen[partner], i]</code>.', 'Only <b>after</b> that check, write the number down: <code>seen[n] = i</code>. (Asking first is what stops an item pairing with itself.)'],
    solution: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, n in enumerate(nums):
            partner = target - n
            if partner in seen:
                return [seen[partner], i]
            seen[n] = i
        return []`,
    approach: 'Pattern: <b>seen</b>, with a dict that stores the index. What you look up is <code>target - n</code>. Early <code>return</code> inside the loop. Submit it on LeetCode, and if you got here without opening the lesson, note it in your reflection.',
  },
  cards: [
    { q: 'How do you add an item to the end of a list?', a: '<code>my_list.append(item)</code>. It changes the list itself and returns nothing.' },
    { q: 'What does <code>enumerate(items)</code> give you in a loop?', a: 'Two things per lap: the <b>position</b> (starting at 0) and the <b>item</b>. <code>for i, item in enumerate(items):</code>' },
    { q: 'How do you get row 2, column 0 of a grid?', a: '<code>grid[2][0]</code>. First brackets pick the row, second pick the item inside it. (Floor, then room.)' },
    { q: 'How does a function return two values?', a: '<code>return lo, hi</code> sends back a pair (tuple). The caller unpacks it: <code>low, high = f(nums)</code>.' },
    { q: 'Which string method checks "is a letter or a digit"?', a: '<code>isalnum()</code>. Use it on one character at a time: <code>if ch.isalnum():</code>.' },
    { q: 'Why are dictionaries so useful in interviews?', a: 'They find a key in <b>one step</b> instead of scanning a list. They also count things and remember what has been seen (with extra info, like an index).' },
    { q: 'In Two Sum, what do you look up in the dictionary for each number <code>n</code>?', a: 'The partner: <code>target - n</code>. Ask <b>first</b> whether it is in <code>seen</code>, then write <code>n</code> down.' },
  ],
  reflect: 'Which of the seven cards could you say out loud before the drills, and which only made sense after typing the code? Did you open the lesson for Two Sum, or write it from the question alone?',
},
{
  id: 15.2, week: 3, minutes: 40, label: 'Lab L', short: 'L',
  title: 'Lab L: From maths to code',
  goal: 'Translate a rule you can do in your head or on paper (sums, products, "the two above", "the previous term") into a loop with the right starting value and the right indexes.',
  ee: 'You already read formulas fluently: Σ for a sum, a product symbol, V<sub>n</sub> = V<sub>n-1</sub> + step. A schematic is not code, but it is a <b>spec</b>. Today you learn the dictionary between the maths symbol and the Python line, the way a netlist maps a schematic to wires.',
  learn: [
    { h: 'The dictionary: maths symbol → Python line ⭐',
      html: `<p>From your Day 15 reflection: <i>"I knew the mathematical way, but I didn't know how to interpret it in language."</i> That is a translation problem, and translation has a dictionary:</p>
             <div class="table-wrap"><table class="plain"><tr><th>In maths</th><th>In words</th><th>In Python</th></tr>
             <tr><td>Σ (sum)</td><td>add up, one term per item</td><td><code>total = 0</code> then <code>total += term</code></td></tr>
             <tr><td>Π (product), n!</td><td>multiply together</td><td><code>product = 1</code> then <code>product *= term</code></td></tr>
             <tr><td>x<sub>i</sub></td><td>the i-th item</td><td><code>nums[i]</code></td></tr>
             <tr><td>for i = 1 … n</td><td>every i from 1 to n</td><td><code>for i in range(1, n + 1)</code></td></tr>
             <tr><td>a<sub>n</sub> = a<sub>n-1</sub> + a<sub>n-2</sub></td><td>"the previous two"</td><td><code>result[-1]</code> and <code>result[-2]</code>, or two variables</td></tr>
             <tr><td>row i, column j</td><td>a cell of a grid</td><td><code>grid[i][j]</code></td></tr></table></div>
             <div class="callout tip"><b>New fact:</b> a <b>product</b> starts at <code>1</code>, not <code>0</code>. Starting at 0 would make every product 0. A sum starts at 0 (adding nothing), a product starts at 1 (multiplying by nothing).</div>`,
      code: `# Sigma: sum of 1 + 2 + ... + 5
total = 0
for i in range(1, 6):
    total += i
print(total)

# Pi: 1 * 2 * ... * 5  (that is 5!)
product = 1
for i in range(1, 6):
    product *= i
print(product)

# x_i: the i-th item, with the index
nums = [10, 20, 30]
for i in range(len(nums)):
    print("x", i, "=", nums[i])` },
    { h: 'Translate in three passes',
      html: `<p>When a problem is "obvious" on paper but blank in code, do these three passes <b>before</b> typing a loop:</p>
             <ol><li><b>Table by hand.</b> Fill in 3 or 4 rows of the example yourself, exactly like a trace table.</li>
             <li><b>Name each cell with indexes.</b> Ask "which earlier cells did I use?" and write them as <code>[row][col]</code> or <code>[i - 1]</code>.</li>
             <li><b>Then code</b> the loop that fills in the table, one row (or term) per lap.</li></ol>
             <p>Pascal's triangle, pass 2: the cell at row <code>i</code>, position <code>j</code> was made from the two cells <b>above</b> it: row <code>i-1</code>, positions <code>j-1</code> and <code>j</code>.</p>
             <div class="table-wrap"><table class="plain"><tr><th>row</th><th>cells</th><th>how the new cell was made</th></tr>
             <tr><td>2</td><td><code>[1, 2, 1]</code></td><td>2 = row1[0] + row1[1] = 1 + 1</td></tr>
             <tr><td>3</td><td><code>[1, 3, 3, 1]</code></td><td>3 = row2[0] + row2[1] = 1 + 2;  3 = row2[1] + row2[2] = 2 + 1</td></tr></table></div>` },
    { h: 'A rule about the previous item',
      html: `<p>When each new item depends on the one(s) before it, you need to <b>remember them</b>. Two ways: look back into the list you are building (<code>result[-1]</code> is the last item), or keep the last values in variables and update them each lap.</p>
             <p>Fibonacci (each number is the sum of the previous two) with two variables: <code>a, b = b, a + b</code> is a <b>swap</b> done in one line. The right side is worked out first, then both names change together. (That is the Day 2 swap, with no spare cup needed.)</p>`,
      code: `# first 6 Fibonacci numbers: 1, 1, 2, 3, 5, 8
a = 1
b = 1
result = []
for _ in range(6):
    result.append(a)
    a, b = b, a + b
print(result)

# same thing, looking back into the list
fib = [1, 1]
while len(fib) < 6:
    fib.append(fib[-1] + fib[-2])
print(fib)` },
    { h: 'Check against the example by hand',
      html: `<p>Before you trust your loop, run it on paper for the smallest interesting input and compare it with the table from pass 1. If row 2 comes out wrong, you know it is the <b>index arithmetic</b> (<code>j - 1</code> or <code>j</code>) and not the loop.</p>
             <p>The same habit finds off-by-one bugs: write the first and last lap on paper, and check that the first uses valid indexes (no <code>[-1]</code> by accident) and that the last one does not run off the end.</p>` },
  ],
  practice: [
    { id: 'd152e1', title: 'Factorial',
      prompt: `<p>Write <code>factorial(n)</code>: <code>n! = 1 × 2 × … × n</code>, and <code>0! = 1</code>. Translate it from the dictionary: it is a product.</p><p>5 → 120. 0 → 1.</p>`,
      starter: `def factorial(n):
    pass
`,
      tests: [
        { name: '5 → 120', code: `__check(factorial(5), 120)` },
        { name: '1 → 1', code: `__check(factorial(1), 1)` },
        { name: '0 → 1', code: `__check(factorial(0), 1)` },
        { name: '10 → 3628800', code: `__check(factorial(10), 3628800)` },
      ],
      hints: ['A product starts at <code>1</code>, not 0: <code>product = 1</code> above the loop.', '<code>for i in range(1, n + 1): product *= i</code>. For n = 0 the loop does not run, so you get 1, which is right. <code>return product</code> after the loop.'],
      solution: `def factorial(n):
    product = 1
    for i in range(1, n + 1):
        product *= i
    return product` },
    { id: 'd152e2', title: 'Dot product',
      prompt: `<p>Write <code>dot_product(a, b)</code>, the sum of the products of matching items: <code>a<sub>0</sub>·b<sub>0</sub> + a<sub>1</sub>·b<sub>1</sub> + …</code> The two lists have the same length.</p><p>([1, 2, 3], [4, 5, 6]) → 32 (4 + 10 + 18)</p><p>Hint to yourself: the maths has an <b>index i</b> in it, so the loop needs the index.</p>`,
      starter: `def dot_product(a, b):
    pass
`,
      tests: [
        { name: '([1, 2, 3], [4, 5, 6]) → 32', code: `__check(dot_product([1, 2, 3], [4, 5, 6]), 32)` },
        { name: 'Orthogonal: ([1, 0], [0, 1]) → 0', code: `__check(dot_product([1, 0], [0, 1]), 0)` },
        { name: 'Negatives: ([-1, 2], [3, -4]) → -11', code: `__check(dot_product([-1, 2], [3, -4]), -11)` },
        { name: 'Empty → 0', code: `__check(dot_product([], []), 0)` },
      ],
      hints: ['Σ means an accumulator that starts at 0: <code>total = 0</code>. Each term uses the <b>same position</b> in both lists.', '<code>for i in range(len(a)): total += a[i] * b[i]</code>. Return <code>total</code> after the loop.'],
      solution: `def dot_product(a, b):
    total = 0
    for i in range(len(a)):
        total += a[i] * b[i]
    return total` },
    { id: 'd152e3', title: 'First n Fibonacci numbers',
      prompt: `<p>Write <code>fibonacci(n)</code>, which returns a list of the first <code>n</code> Fibonacci numbers: 1, 1, 2, 3, 5, 8, … where each number is the sum of the previous two. For n = 0, return an empty list.</p><p>5 → [1, 1, 2, 3, 5]</p>`,
      starter: `def fibonacci(n):
    pass
`,
      tests: [
        { name: '5 → [1, 1, 2, 3, 5]', code: `__check(fibonacci(5), [1, 1, 2, 3, 5])` },
        { name: '1 → [1]', code: `__check(fibonacci(1), [1])` },
        { name: '2 → [1, 1]', code: `__check(fibonacci(2), [1, 1])` },
        { name: '0 → []', code: `__check(fibonacci(0), [])` },
        { name: '8 → [1, 1, 2, 3, 5, 8, 13, 21]', code: `__check(fibonacci(8), [1, 1, 2, 3, 5, 8, 13, 21])` },
      ],
      hints: ['It is a <b>build</b> that remembers the previous two. Two variables: <code>a = 1</code> and <code>b = 1</code>, and <code>result = []</code>.', 'Loop <code>n</code> times: <code>result.append(a)</code>, then move both forward with <code>a, b = b, a + b</code>. Return <code>result</code>.', 'Prefer the "look back" way? Start with <code>[1, 1]</code> and <code>append(result[-1] + result[-2])</code> while it is shorter than n. Then handle n = 0 and 1 on their own.'],
      solution: `def fibonacci(n):
    a = 1
    b = 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result` },
    { id: 'd152e4', title: 'The next row of Pascal\'s triangle',
      prompt: `<p>Write <code>pascal_next(row)</code>: given one row of Pascal's triangle, return the <b>next</b> row. Each row starts and ends with 1, and every inner number is the sum of the two numbers above it (to its left and right).</p><p>[1, 3, 3, 1] → [1, 4, 6, 4, 1]</p><p>Do the three passes first: write the example on paper, name each new cell using indexes of <code>row</code>, then code it.</p>`,
      starter: `def pascal_next(row):
    pass
`,
      tests: [
        { name: '[1] → [1, 1]', code: `__check(pascal_next([1]), [1, 1])` },
        { name: '[1, 1] → [1, 2, 1]', code: `__check(pascal_next([1, 1]), [1, 2, 1])` },
        { name: '[1, 3, 3, 1] → [1, 4, 6, 4, 1]', code: `__check(pascal_next([1, 3, 3, 1]), [1, 4, 6, 4, 1])` },
        { name: 'Does not change the input row', code: `r = [1, 2, 1]\npascal_next(r)\n__check(r, [1, 2, 1])` },
      ],
      hints: ['Pass 2: the new row has <b>one more</b> cell than <code>row</code>. The inner new cell <code>j</code> is <code>row[j - 1] + row[j]</code>.', 'Start the new row with its first 1: <code>new = [1]</code>. Then <code>for j in range(1, len(row)):</code> append <code>row[j - 1] + row[j]</code>.', 'Finish with the last 1: <code>new.append(1)</code>, then <code>return new</code>. Check by hand with [1, 1]: the loop runs once and appends 1 + 1 = 2.'],
      solution: `def pascal_next(row):
    new = [1]
    for j in range(1, len(row)):
        new.append(row[j - 1] + row[j])
    new.append(1)
    return new` },
  ],
  challenge: {
    id: 'd152c', title: "Pascal's Triangle II",
    leetcode: { num: 119, difficulty: 'Easy', url: 'https://leetcode.com/problems/pascals-triangle-ii/' },
    prompt: `<p>Return the row at index <code>rowIndex</code> (counting from 0) of Pascal's triangle.</p><p><b>Examples:</b> 3 → [1, 3, 3, 1]. 0 → [1]. 1 → [1, 1].</p><p>You solved Pascal's Triangle yesterday with hints, and you just wrote <code>pascal_next</code>. Plan: <i>start with the first row, and repeat "make the next row" the right number of times.</i></p>`,
    starter: `class Solution:
    def getRow(self, rowIndex: int) -> List[int]:
        pass
`,
    tests: [
      { name: '3 → [1, 3, 3, 1]', code: `__check(Solution().getRow(3), [1, 3, 3, 1])` },
      { name: '0 → [1]', code: `__check(Solution().getRow(0), [1])` },
      { name: '1 → [1, 1]', code: `__check(Solution().getRow(1), [1, 1])` },
      { name: '4 → [1, 4, 6, 4, 1]', code: `__check(Solution().getRow(4), [1, 4, 6, 4, 1])` },
      { name: '6 → [1, 6, 15, 20, 15, 6, 1]', code: `__check(Solution().getRow(6), [1, 6, 15, 20, 15, 6, 1])` },
    ],
    hints: ['START with the first row: <code>row = [1]</code>. You need to make the next row <code>rowIndex</code> times, so loop with <code>for _ in range(rowIndex):</code>.', 'Inside the loop, build <code>new</code> exactly like <code>pascal_next</code>: <code>new = [1]</code>, the inner sums, then <code>new.append(1)</code>.', 'At the end of each lap: <code>row = new</code>. After the loop: <code>return row</code>.'],
    solution: `class Solution:
    def getRow(self, rowIndex: int) -> List[int]:
        row = [1]
        for _ in range(rowIndex):
            new = [1]
            for j in range(1, len(row)):
                new.append(row[j - 1] + row[j])
            new.append(1)
            row = new
        return row`,
    approach: 'Plan in one sentence: <b>start with [1], then replace the row by "the next row" rowIndex times</b>. The rule "each cell is the two above it" became <code>row[j - 1] + row[j]</code> once you named the cells with indexes. That naming step is the translation you were missing. Submit it on LeetCode.',
  },
  cards: [
    { q: 'In maths, Σ means "add up". What is the Python shape, and what does it start with?', a: 'An accumulator: <code>total = 0</code> above the loop, then <code>total += term</code> each lap.' },
    { q: 'What does a product (n!) start with, and why?', a: '<code>product = 1</code>. Starting at 0 would make everything 0. A sum starts at 0, a product starts at 1.' },
    { q: 'You know a problem "in maths" but cannot code it. What do you do first?', a: 'Three passes: 1) a table by hand for 3 or 4 rows, 2) name each cell with indexes ("made from row i-1, positions j-1 and j"), 3) then write the loop.' },
    { q: 'How do you use the previous item while building a list?', a: 'Look back: <code>result[-1]</code> is the last item, <code>result[-2]</code> the one before. Or keep the previous values in variables and update them each lap (<code>a, b = b, a + b</code>).' },
  ],
  reflect: 'Pick one exercise: which pass of the three (table, indexes, code) took the longest? Could you say the rule in words before looking at any code? Where did the maths symbol finally turn into a Python line?',
},
{
  id: 16, week: 3, minutes: 50,
  title: 'While loops: when you do not know how many laps',
  goal: 'Use a while loop for digits, halving and "keep going until" problems, and learn the three checks that stop a while loop from running forever.',
  ee: 'Charging a capacitor: you do not know how many ticks it takes. You keep stepping <b>while the voltage is below the threshold</b>. A <code>for</code> loop is a timer set for a known number of ticks. A <code>while</code> loop is a comparator watching a condition.',
  learn: [
    { h: 'Recap: for or while? One question decides',
      html: `<p>From your Lab B reflection, and it is right: <b>do I know the number of laps (or the list) in advance?</b></p>
             <ul class="clean"><li><b>Yes</b> → <code>for</code>. "For each item…", "10 times…"</li>
             <li><b>No, it depends on the values changing</b> → <code>while</code>. "Keep going until…", "while it is still bigger than…"</li></ul>
             <p>Every while loop has the same <b>three parts</b>: a <b>start</b> value before the loop, a <b>condition</b> that decides whether to run another lap, and an <b>update</b> inside that moves toward stopping.</p>`,
      code: `v = 0.0                    # 1. start
ticks = 0
while v < 4.5:             # 2. condition: keep going while below 4.5 V
    v = v + (5 - v) * 0.2  # 3. update: charge a little
    ticks += 1
print(ticks, round(v, 2))` },
    { h: 'Digits with % and //',
      html: `<p>From your Day 3 reflection on <code>//</code> and <code>%</code>. For a whole number:</p>
             <ul class="clean"><li><code>n % 10</code> is the <b>last digit</b>. (123 % 10 = 3)</li>
             <li><code>n // 10</code> <b>drops</b> the last digit. (123 // 10 = 12)</li></ul>
             <p>"Keep peeling digits <b>while there is something left</b>" is a perfect while loop, because the number of digits is not known in advance.</p>
             <div class="table-wrap"><table class="plain"><tr><th>lap</th><th>n (before)</th><th>digit = n % 10</th><th>total</th><th>n after n // 10</th></tr>
             <tr><td>1</td><td>123</td><td>3</td><td>3</td><td>12</td></tr>
             <tr><td>2</td><td>12</td><td>2</td><td>5</td><td>1</td></tr>
             <tr><td>3</td><td>1</td><td>1</td><td>6</td><td>0 → stop</td></tr></table></div>`,
      code: `n = 123
total = 0
while n > 0:
    digit = n % 10
    total += digit
    n = n // 10
    print("digit", digit, " total", total, " n left", n)` },
    { h: 'Build a number backwards',
      html: `<p>To <b>reverse</b> a number, peel digits off the right end and push each onto the right end of a new number. Pushing a digit onto a number is <code>rev = rev * 10 + digit</code>.</p>`,
      code: `n = 1230
rev = 0
while n > 0:
    digit = n % 10
    rev = rev * 10 + digit
    n //= 10
    print("rev is now", rev)
print(rev)       # 321: the leading zero of 0321 vanishes` },
    { h: 'Stop it from running forever',
      html: `<p>An infinite loop is a while loop whose condition never becomes False. If Langkah freezes, wait for the time-out and check these three things:</p>
             <ol><li><b>Does the update line exist</b> inside the loop? (Is it indented?)</li>
             <li><b>Does the update move toward stopping?</b> (<code>n // 10</code> shrinks n, but <code>n * 10</code> would grow it forever.)</li>
             <li><b>Does the condition ask the right question?</b> <code>while n &gt; 0</code>, not <code>while n &lt; 0</code>.</li></ol>
             <div class="callout tip">Debug trick: put a <code>print(n)</code> as the first line of the loop. If the number is not changing, you have found the bug.</div>` },
    { h: 'while True, and break from the middle',
      html: `<p>Sometimes the stopping test only makes sense <b>after</b> the update. Then write <code>while True:</code> (run forever) and use <code>break</code> to leave when the condition is met. It is safe as long as the break is reachable.</p>`,
      code: `# smallest power of 3 above 100
p = 1
while True:
    p *= 3
    if p > 100:
        break
print(p)

# the same thing, with the condition up front
q = 1
while q <= 100:
    q *= 3
print(q)`,
      after: `<p>Both give 243. The second version is usually cleaner. Reach for <code>while True</code> only when the test does not fit up front.</p>` },
  ],
  practice: [
    { id: 'd16e1', title: 'Sum of the digits',
      prompt: `<p>Write <code>digit_sum(n)</code>, which returns the sum of the digits of a non-negative whole number. Use a while loop with <code>%</code> and <code>//</code> (not <code>str</code>).</p><p>123 → 6. 1005 → 6.</p>`,
      starter: `def digit_sum(n):
    pass
`,
      tests: [
        { name: '123 → 6', code: `__check(digit_sum(123), 6)` },
        { name: '1005 → 6 (zeros inside)', code: `__check(digit_sum(1005), 6)` },
        { name: '9 → 9', code: `__check(digit_sum(9), 9)` },
        { name: '0 → 0', code: `__check(digit_sum(0), 0)` },
        { name: 'Uses while, not str()', code: `assert "while" in __code__ and not __calls("str"), "use a while loop with % and //, not str()"` },
      ],
      hints: ['START: <code>total = 0</code>. CONDITION: <code>while n &gt; 0</code>. Look at the trace table in the lesson.', 'Each lap: <code>total += n % 10</code> (take the last digit), then <code>n = n // 10</code> (drop it). Return <code>total</code> after the loop.'],
      solution: `def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n = n // 10
    return total` },
    { id: 'd16e2', title: 'How many halvings?',
      prompt: `<p>Write <code>count_halvings(n)</code>: how many times can you divide <code>n</code> by 2 (whole-number division, <code>//</code>) before it reaches 1? <code>n</code> is at least 1.</p><p>8 → 3 (8→4→2→1). 10 → 3 (10→5→2→1). 1 → 0.</p>`,
      starter: `def count_halvings(n):
    pass
`,
      tests: [
        { name: '8 → 3', code: `__check(count_halvings(8), 3)` },
        { name: '10 → 3', code: `__check(count_halvings(10), 3)` },
        { name: '1 → 0', code: `__check(count_halvings(1), 0)` },
        { name: '100 → 6', code: `__check(count_halvings(100), 6)` },
      ],
      hints: ['START: <code>count = 0</code>. You do not know how many laps, so use <code>while n &gt; 1</code>.', 'Update both things each lap: <code>n = n // 2</code> and <code>count += 1</code>. Return <code>count</code> after the loop.'],
      solution: `def count_halvings(n):
    count = 0
    while n > 1:
        n = n // 2
        count += 1
    return count` },
    { id: 'd16e3', title: 'Reverse the digits',
      prompt: `<p>Write <code>reverse_number(n)</code>, which returns the digits of a non-negative whole number in reverse order, as a number. Use a while loop, not <code>str</code>.</p><p>123 → 321. 1200 → 21.</p>`,
      starter: `def reverse_number(n):
    pass
`,
      tests: [
        { name: '123 → 321', code: `__check(reverse_number(123), 321)` },
        { name: '1200 → 21', code: `__check(reverse_number(1200), 21)` },
        { name: '5 → 5', code: `__check(reverse_number(5), 5)` },
        { name: '0 → 0', code: `__check(reverse_number(0), 0)` },
        { name: 'Uses while, not str()', code: `assert "while" in __code__ and not __calls("str"), "use a while loop with % and //, not str()"` },
      ],
      hints: ['START: <code>rev = 0</code> above the loop. Same loop as <code>digit_sum</code>, but with a different update.', 'Each lap: <code>digit = n % 10</code>, <code>rev = rev * 10 + digit</code>, <code>n = n // 10</code>. Return <code>rev</code>.'],
      solution: `def reverse_number(n):
    rev = 0
    while n > 0:
        digit = n % 10
        rev = rev * 10 + digit
        n = n // 10
    return rev` },
    { id: 'd16e4', title: 'Next power of two',
      prompt: `<p>Write <code>next_power_of_two(n)</code>, which returns the smallest power of 2 that is <b>strictly greater</b> than <code>n</code>. Powers of two: 1, 2, 4, 8, 16, …</p><p>5 → 8. 8 → 16. 0 → 1.</p>`,
      starter: `def next_power_of_two(n):
    pass
`,
      tests: [
        { name: '5 → 8', code: `__check(next_power_of_two(5), 8)` },
        { name: '8 → 16 (strictly greater)', code: `__check(next_power_of_two(8), 16)` },
        { name: '0 → 1', code: `__check(next_power_of_two(0), 1)` },
        { name: '1 → 2', code: `__check(next_power_of_two(1), 2)` },
        { name: '1000 → 1024', code: `__check(next_power_of_two(1000), 1024)` },
      ],
      hints: ['START: <code>p = 1</code>. Keep doubling <b>while</b> <code>p</code> is not yet bigger than <code>n</code>.', '<code>while p &lt;= n: p = p * 2</code>. Return <code>p</code> after the loop. (Using <code>&lt;=</code> is what makes 8 give 16.)'],
      solution: `def next_power_of_two(n):
    p = 1
    while p <= n:
        p = p * 2
    return p` },
  ],
  challenge: {
    id: 'd16c', title: 'Palindrome Number',
    leetcode: { num: 9, difficulty: 'Easy', url: 'https://leetcode.com/problems/palindrome-number/' },
    prompt: `<p>Return <code>True</code> if the integer <code>x</code> reads the same forwards and backwards, otherwise <code>False</code>. Negative numbers are never palindromes (the minus sign gets in the way).</p><p><b>Examples:</b> 121 → True. -121 → False. 10 → False. 0 → True.</p><p>Try it <b>without</b> turning it into a string: you already have the two pieces from this lesson. Plan: <i>what must you keep a copy of, and what do you compare at the end?</i></p>`,
    starter: `class Solution:
    def isPalindrome(self, x: int) -> bool:
        pass
`,
    tests: [
      { name: '121 → True', code: `__check(Solution().isPalindrome(121), True)` },
      { name: '-121 → False', code: `__check(Solution().isPalindrome(-121), False)` },
      { name: '10 → False', code: `__check(Solution().isPalindrome(10), False)` },
      { name: '0 → True', code: `__check(Solution().isPalindrome(0), True)` },
      { name: '12321 → True', code: `__check(Solution().isPalindrome(12321), True)` },
      { name: '1234567899 → False', code: `__check(Solution().isPalindrome(1234567899), False)` },
    ],
    hints: ['Two separate jobs: (1) rule out negatives straight away, (2) reverse the digits like <code>reverse_number</code>, then compare.', 'The while loop destroys <code>x</code> (you keep dividing it), so save a copy first: <code>original = x</code>. Then reverse into <code>rev</code>.', 'After the loop: <code>return rev == original</code>. Start with <code>if x &lt; 0: return False</code>. (A string version also works: <code>str(x) == str(x)[::-1]</code>.)'],
    solution: `class Solution:
    def isPalindrome(self, x: int) -> bool:
        if x < 0:
            return False
        original = x
        rev = 0
        while x > 0:
            rev = rev * 10 + x % 10
            x = x // 10
        return rev == original`,
    approach: 'Plan: <b>START</b> reject negatives, copy the original, <code>rev = 0</code>. <b>EACH LAP</b> peel a digit and push it onto <code>rev</code>. <b>END</b> compare. The key idea is <b>save a copy before you destroy the value</b>, the same "clean first, compare last" order from Lab F. Submit it on LeetCode.',
  },
  cards: [
    { q: 'For or while? What question decides it?', a: 'Do I know the number of laps (or the list) in advance? <b>Yes → for. No, it depends on changing values → while.</b>' },
    { q: 'What are the 3 parts of every while loop?', a: 'A <b>start</b> value before the loop, a <b>condition</b> that decides another lap, and an <b>update</b> inside that moves toward stopping.' },
    { q: 'How do you get the last digit of a number, and how do you drop it?', a: 'Last digit: <code>n % 10</code>. Drop it: <code>n // 10</code>.' },
    { q: 'Your while loop never stops. What are the three checks?', a: '1) Is the update line inside the loop? 2) Does it move toward stopping? 3) Is the condition asking the right question? (Print the variable on the first line of the loop.)' },
    { q: 'How do you push a digit onto the end of a number?', a: '<code>rev = rev * 10 + digit</code>.' },
  ],
  reflect: 'Was it clear before typing that these four are while loops and not for loops? What was the "update" line in each one? Which of the three stop-checks would have helped if a loop had frozen?',
},
{
  id: 17, week: 3, minutes: 45,
  title: 'Comprehensions and building text',
  goal: 'Write build and filter loops as one-liners (list comprehensions), and build text with join and f-strings.',
  ee: 'A comprehension is a <b>macro</b>: a standard block you have wired many times (build, filter), now drawn as one symbol on the schematic. You can still draw it long-hand. The long-hand version is the truth, and the macro is only shorthand.',
  learn: [
    { h: 'Build, as one line ⭐',
      html: `<p>You wrote the build skeleton again and again: empty list, loop, <code>append</code>, return. A <b>list comprehension</b> writes the same thing in one line. The shape is <code>[ WHAT for item in items ]</code>.</p>`,
      code: `nums = [1, 2, 3]

# long-hand (the build skeleton)
doubled = []
for n in nums:
    doubled.append(n * 2)

# one-liner
doubled2 = [n * 2 for n in nums]

print(doubled, doubled2, doubled == doubled2)`,
      after: `<p>Read the one-liner <b>left to right as the same story</b>: "<code>n * 2</code> <b>for</b> every <code>n</code> <b>in</b> <code>nums</code>". The part before <code>for</code> is what goes into <code>append(...)</code>.</p>` },
    { h: 'Filter, as one line',
      html: `<p>For a <b>filter</b>, the <code>if</code> goes at the <b>end</b>: <code>[ WHAT for item in items if CONDITION ]</code>. Same story as the long-hand: only append when the <code>if</code> is True.</p>
             <div class="table-wrap"><table class="plain"><tr><th>Skeleton line</th><th>Comprehension piece</th></tr>
             <tr><td><code>result = []</code> / <code>return result</code></td><td>the outer <code>[ ]</code></td></tr>
             <tr><td><code>for n in nums:</code></td><td><code>for n in nums</code></td></tr>
             <tr><td><code>if n &gt; 6:</code></td><td><code>if n &gt; 6</code> (at the end)</td></tr>
             <tr><td><code>result.append(n * 2)</code></td><td><code>n * 2</code> (at the start)</td></tr></table></div>`,
      code: `nums = [3, 8, 5, 12, 7]

big = []
for n in nums:
    if n > 6:
        big.append(n)

big2 = [n for n in nums if n > 6]
print(big, big2)

# build + filter together: double only the big ones
print([n * 2 for n in nums if n > 6])` },
    { h: 'When NOT to use one',
      html: `<p>A comprehension can only do <b>build</b> and <b>filter</b>. Keep the long skeleton for everything else:</p>
             <ul class="clean"><li><b>count</b> (dict), <b>seen</b> (set), <b>best so far</b>: they update something outside the list.</li>
             <li><b>find</b> with an early <code>return</code>.</li>
             <li>Anything where you cannot say the plan in one short sentence.</li></ul>
             <div class="callout tip">Rule for now: <b>write the long version first</b>, get it passing, and then shrink it if it is plainly build or filter. Clear beats clever. Interviewers like both, but they like a correct long version more than a broken short one.</div>` },
    { h: 'Building text: join, f-strings, and *',
      html: `<p>Three tools for building text, all of which you have partly met:</p>
             <ul class="clean"><li><code>"sep".join(list_of_strings)</code> glues pieces with a separator. The pieces must be strings.</li>
             <li>An <b>f-string</b> puts values straight into text: <code>f"{name} is {age}"</code>.</li>
             <li><code>"-" * 5</code> repeats text.</li></ul>`,
      code: `words = ["grace", "brewster", "hopper"]
print(" ".join(words))
print("".join([w[0].upper() for w in words]))    # initials

name = "Ada"
n = 3
print(f"{name} solved {n} problems")
print("=" * 10)

items = ["pen", "book"]
print([f"{i}. {x}" for i, x in enumerate(items, 1)])   # enumerate can start at 1

lengths = {w: len(w) for w in words}    # a dict comprehension
print(lengths)`,
      after: `<p><code>enumerate(items, 1)</code> starts counting at 1, which is handy for numbered lists. A dict comprehension is the same idea with <code>key: value</code> in the braces.</p>` },
  ],
  practice: [
    { id: 'd17e1', title: 'Squares in one line',
      prompt: `<p>Write <code>squares(nums)</code>, which returns a list with the square of every number, as a <b>list comprehension</b> (no <code>append</code>).</p><p>[1, 2, 3] → [1, 4, 9]</p>`,
      starter: `def squares(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 3] → [1, 4, 9]', code: `__check(squares([1, 2, 3]), [1, 4, 9])` },
        { name: 'Negatives: [-3, 0] → [9, 0]', code: `__check(squares([-3, 0]), [9, 0])` },
        { name: 'Empty → []', code: `__check(squares([]), [])` },
        { name: 'A comprehension, no append', code: `assert "append" not in __code__ and " for " in __code__, "write it as one list comprehension: [... for ... in ...]"` },
      ],
      hints: ['Say the build story: "<code>n * n</code> <b>for</b> every <code>n</code> in <code>nums</code>".', '<code>return [n * n for n in nums]</code>'],
      solution: `def squares(nums):
    return [n * n for n in nums]` },
    { id: 'd17e2', title: 'Long words, in one line',
      prompt: `<p>Write <code>long_words(words)</code>, which returns the words with <b>more than 4 letters</b>, in order, as a list comprehension.</p><p>["hi", "python", "cat", "snake"] → ["python", "snake"]</p>`,
      starter: `def long_words(words):
    pass
`,
      tests: [
        { name: '["hi", "python", "cat", "snake"] → ["python", "snake"]', code: `__check(long_words(["hi", "python", "cat", "snake"]), ["python", "snake"])` },
        { name: 'Exactly 4 letters is not enough: ["four"] → []', code: `__check(long_words(["four"]), [])` },
        { name: 'Empty → []', code: `__check(long_words([]), [])` },
        { name: 'A comprehension, no append', code: `assert "append" not in __code__ and " for " in __code__, "write it as one list comprehension"` },
      ],
      hints: ['It is a <b>filter</b>, so the <code>if</code> goes at the end: <code>[ w for w in words if ... ]</code>.', '<code>return [w for w in words if len(w) &gt; 4]</code>'],
      solution: `def long_words(words):
    return [w for w in words if len(w) > 4]` },
    { id: 'd17e3', title: 'Shout the short words',
      prompt: `<p>Write <code>shout_short(words)</code>, which returns the words with <b>3 letters or fewer</b>, in UPPER CASE. That is a filter and a build in one comprehension.</p><p>["hi", "python", "cat"] → ["HI", "CAT"]</p>`,
      starter: `def shout_short(words):
    pass
`,
      tests: [
        { name: '["hi", "python", "cat"] → ["HI", "CAT"]', code: `__check(shout_short(["hi", "python", "cat"]), ["HI", "CAT"])` },
        { name: 'None short → []', code: `__check(shout_short(["python", "snake"]), [])` },
        { name: 'Empty → []', code: `__check(shout_short([]), [])` },
        { name: 'A comprehension, no append', code: `assert "append" not in __code__ and " for " in __code__, "write it as one list comprehension"` },
      ],
      hints: ['Two parts: <b>what</b> goes in the list (<code>w.upper()</code>) and <b>which</b> words get in (<code>if len(w) &lt;= 3</code>).', '<code>[ w.upper() for w in words if len(w) &lt;= 3 ]</code>'],
      solution: `def shout_short(words):
    return [w.upper() for w in words if len(w) <= 3]` },
    { id: 'd17e4', title: 'Initials',
      prompt: `<p>Write <code>initials(name)</code>, which returns the capital first letters of each word in <code>name</code>, glued together.</p><p>"grace brewster hopper" → "GBH". "ada" → "A".</p><p>Plan: <i>split → build a list of letters → join</i>.</p>`,
      starter: `def initials(name):
    pass
`,
      tests: [
        { name: '"grace brewster hopper" → "GBH"', code: `__check(initials("grace brewster hopper"), "GBH")` },
        { name: '"ada" → "A"', code: `__check(initials("ada"), "A")` },
        { name: 'Extra spaces: "  ada   lovelace " → "AL"', code: `__check(initials("  ada   lovelace "), "AL")` },
        { name: 'Empty → ""', code: `__check(initials(""), "")` },
      ],
      hints: ['<code>name.split()</code> gives the words (and ignores extra spaces). Build one letter per word: <code>w[0].upper()</code>.', '<code>return "".join([w[0].upper() for w in name.split()])</code>. The empty string glues the letters with nothing between them.'],
      solution: `def initials(name):
    return "".join([w[0].upper() for w in name.split()])` },
    { id: 'd17e5', title: 'Describe the items',
      prompt: `<p>Write <code>describe(items)</code>, which returns a list of strings like <code>"1: pen"</code>, numbered from 1. Use an f-string and <code>enumerate</code>.</p><p>["pen", "book"] → ["1: pen", "2: book"]</p>`,
      starter: `def describe(items):
    pass
`,
      tests: [
        { name: '["pen", "book"] → ["1: pen", "2: book"]', code: `__check(describe(["pen", "book"]), ["1: pen", "2: book"])` },
        { name: 'One item', code: `__check(describe(["a"]), ["1: a"])` },
        { name: 'Empty → []', code: `__check(describe([]), [])` },
        { name: 'Uses an f-string', code: `assert 'f"' in __code__ or "f'" in __code__, "use an f-string, like f\\"{i}: {x}\\""` },
      ],
      hints: ['Build one string per item with <code>enumerate(items, 1)</code>: it starts counting at 1.', '<code>return [f"{i}: {x}" for i, x in enumerate(items, 1)]</code>. Or write the long-hand loop first.'],
      solution: `def describe(items):
    return [f"{i}: {x}" for i, x in enumerate(items, 1)]` },
  ],
  challenge: {
    id: 'd17c', title: 'Shuffle the Array',
    leetcode: { num: 1470, difficulty: 'Easy', url: 'https://leetcode.com/problems/shuffle-the-array/' },
    prompt: `<p>You get a list <code>nums</code> of length <code>2n</code> in the form <code>[x1, x2, …, xn, y1, y2, …, yn]</code>. Return it in the form <code>[x1, y1, x2, y2, …, xn, yn]</code>.</p><p><b>Example:</b> nums = [2, 5, 1, 3, 4, 7], n = 3 → [2, 3, 5, 4, 1, 7].</p><p>Write the long-hand loop first (a <b>build</b> with two appends per lap), get it passing, then see if you can shrink it. The pair for position <code>i</code> is <code>nums[i]</code> and <code>nums[i + n]</code>.</p>`,
    starter: `class Solution:
    def shuffle(self, nums: List[int], n: int) -> List[int]:
        pass
`,
    tests: [
      { name: '[2, 5, 1, 3, 4, 7], 3 → [2, 3, 5, 4, 1, 7]', code: `__check(Solution().shuffle([2, 5, 1, 3, 4, 7], 3), [2, 3, 5, 4, 1, 7])` },
      { name: '[1, 2, 3, 4, 4, 3, 2, 1], 4 → [1, 4, 2, 3, 3, 2, 4, 1]', code: `__check(Solution().shuffle([1, 2, 3, 4, 4, 3, 2, 1], 4), [1, 4, 2, 3, 3, 2, 4, 1])` },
      { name: '[1, 1, 2, 2], 2 → [1, 2, 1, 2]', code: `__check(Solution().shuffle([1, 1, 2, 2], 2), [1, 2, 1, 2])` },
      { name: 'n = 1: [5, 9], 1 → [5, 9]', code: `__check(Solution().shuffle([5, 9], 1), [5, 9])` },
    ],
    hints: ['It is a <b>build</b>: <code>result = []</code> above the loop, and the loop runs <b>n</b> times: <code>for i in range(n):</code>.', 'Each lap appends two things: <code>result.append(nums[i])</code> and then <code>result.append(nums[i + n])</code>. <code>return result</code> after the loop.', 'Shorter version, once the long one passes: build the pairs with a nested comprehension or two appends per lap are fine. The long-hand is a perfectly good answer.'],
    solution: `class Solution:
    def shuffle(self, nums: List[int], n: int) -> List[int]:
        result = []
        for i in range(n):
            result.append(nums[i])
            result.append(nums[i + n])
        return result`,
    approach: 'Pattern: <b>build</b>, with two appends per lap and a loop over <b>n</b>, not over all of <code>nums</code>. A comprehension does not fit neatly here (two items per lap), which is a good example of when the long-hand version is the better choice. Submit it on LeetCode.',
  },
  cards: [
    { q: 'How do you write a <b>build</b> loop as a list comprehension?', a: '<code>[ WHAT for item in items ]</code>, for example <code>[n * 2 for n in nums]</code>.' },
    { q: 'Where does the <code>if</code> go in a comprehension that filters?', a: 'At the <b>end</b>: <code>[ n for n in nums if n &gt; 6 ]</code>.' },
    { q: 'When should you NOT use a comprehension?', a: 'For count, seen, best-so-far or an early return, and whenever you cannot say the plan in one short sentence. Write the long version first.' },
    { q: 'How do you glue a list of strings into one string?', a: '<code>"sep".join(list)</code>, for example <code>" ".join(words)</code>. The pieces must already be strings.' },
    { q: 'How do you put a value inside text?', a: 'An f-string: <code>f"{name} solved {n} problems"</code>.' },
  ],
  reflect: 'Could you see the long-hand loop hiding inside each one-liner? Which one did you write long-hand first? Is there a problem from earlier weeks that you could now shorten, and one that you should not?',
}
);

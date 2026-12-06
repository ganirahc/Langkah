// Week 2: Building blocks
window.LANGKAH.days.push(
{
  id: 8, week: 2, minutes: 50,
  title: 'Functions',
  goal: 'Package code into reusable functions, understand return vs print, and read your first LeetCode problem.',
  ee: 'A function is like an <b>IC chip</b>. It has input pins (parameters), does its job inside (the body), and drives an output pin (<code>return</code>). Once it works, you reuse it everywhere without thinking about its insides, just like you use a 555 timer without redesigning it.',
  learn: [
    { h: 'Defining and calling a function',
      html: `<p><code>def</code> creates a function. The indented block is its body. Defining it does nothing by itself; it only runs when you <b>call</b> it, by writing its name with brackets.</p>`,
      code: `def greet(name):
    print(f"Hello, {name}!")

greet("Rina")
greet("Budi")`,
      after: `<p><code>name</code> is a <b>parameter</b>, the input pin. <code>"Rina"</code> is the <b>argument</b>, the actual signal you connect to that pin.</p>` },
    { h: 'return: the output pin ⭐',
      html: `<p><code>return</code> sends a value <b>back</b> to whoever called the function, so they can store it or use it. This is the most important idea today.</p>`,
      code: `def double(x):
    return x * 2

result = double(21)
print(result)
print(double(5) + double(10))   # use outputs as inputs!` },
    { h: 'return vs print (the #1 beginner confusion)',
      html: `<p><code>print</code> is like an LED: it <b>shows</b> something to a human, but nothing else can use it. <code>return</code> is like an output pin: it <b>hands the value over</b> to the rest of the circuit.</p>`,
      code: `def add_print(a, b):
    print(a + b)      # shows it, returns nothing

def add_return(a, b):
    return a + b      # hands it back

x = add_print(2, 3)
y = add_return(2, 3)
print("x is", x)      # None! Nothing was returned
print("y is", y)`,
      after: `<p><code>None</code> is Python's "nothing" value. If a function has no <code>return</code>, it gives back <code>None</code>. <b>LeetCode always checks what you return, never what you print.</b></p>` },
    { h: 'Multiple inputs, and return ends the function',
      html: `<p>Functions can take several parameters. As soon as <code>return</code> runs, the function stops. Anything after it in the function is skipped.</p>`,
      code: `def classify(temp):
    if temp >= 37.5:
        return "fever"
    return "normal"    # only reached if the if was False

print(classify(39))
print(classify(36.6))` },
    { h: 'Reading the LeetCode format',
      html: `<p>LeetCode wraps every answer in a <b>class</b> called <code>Solution</code>. For now, treat it as packaging:</p>`,
      code: `class Solution:
    def sum(self, num1: int, num2: int) -> int:
        return num1 + num2

# This is how LeetCode tests your answer behind the scenes:
print(Solution().sum(12, 5))`,
      after: `<ul class="clean"><li><code>class Solution:</code> is a container that LeetCode requires. You will learn classes properly in week 4.</li><li><code>self</code>: ignore it for now. It's always the first parameter, and you never use it in simple problems.</li><li><code>num1: int</code> and <code>-&gt; int</code> are <b>type hints</b>, labels saying "num1 is an int" and "this returns an int". They are documentation only.</li></ul>` },
  ],
  practice: [
    { id: 'd8e1', title: 'Your first function',
      prompt: `<p>Write a function <code>double(x)</code> that <b>returns</b> x times 2.</p>`,
      starter: `def double(x):
    # your code here
    pass
`,
      tests: [
        { name: 'double(4) → 8', code: `__check(double(4), 8)` },
        { name: 'double(-3) → -6', code: `__check(double(-3), -6)` },
        { name: 'double(0.5) → 1.0', code: `__check(double(0.5), 1.0)` },
      ],
      hints: ['<code>pass</code> is a placeholder meaning "do nothing". Replace it.', '<code>return x * 2</code>'],
      solution: `def double(x):
    return x * 2` },
    { id: 'd8e2', title: "Ohm's law as a chip",
      prompt: `<p>Write <code>voltage(current, resistance)</code> that returns current × resistance. Then write <code>is_safe(v)</code> that returns True when v is at most 5.</p>`,
      starter: `def voltage(current, resistance):
    pass

def is_safe(v):
    pass
`,
      tests: [
        { name: 'voltage(0.02, 220) → 4.4', code: `__close(voltage(0.02, 220), 4.4)` },
        { name: 'voltage(2, 3) → 6', code: `__check(voltage(2, 3), 6)` },
        { name: 'is_safe(5) → True, is_safe(5.1) → False', code: `__check((is_safe(5), is_safe(5.1)), (True, False))` },
        { name: 'Combined: is_safe(voltage(0.02, 220)) → True', code: `__check(is_safe(voltage(0.02, 220)), True)` },
      ],
      hints: ['Each function needs its own <code>return</code>.', 'A comparison is already True/False: <code>return v &lt;= 5</code>'],
      solution: `def voltage(current, resistance):
    return current * resistance

def is_safe(v):
    return v <= 5` },
    { id: 'd8e3', title: 'Fix: print vs return',
      prompt: `<p>This function <i>looks</i> right when you run it, but the checks fail. Why? Fix it.</p>`,
      starter: `def area(width, height):
    print(width * height)

area(3, 4)`,
      tests: [
        { name: 'area(3, 4) returns 12', code: `__check(area(3, 4), 12)` },
        { name: 'area(10, 0.5) returns 5.0', code: `__check(area(10, 0.5), 5.0)` },
      ],
      hints: ['It prints 12, but what does it <b>give back</b>? Try <code>print(area(3, 4))</code>.', 'Replace <code>print(...)</code> inside the function with <code>return ...</code>'],
      solution: `def area(width, height):
    return width * height

print(area(3, 4))` },
  ],
  challenge: {
    id: 'd8c', title: 'Add Two Integers',
    leetcode: { num: 2235, difficulty: 'Easy', url: 'https://leetcode.com/problems/add-two-integers/' },
    prompt: `<p>Given two integers <code>num1</code> and <code>num2</code>, return their sum. Yes, it's that simple. Today's goal is to get comfortable with the LeetCode format.</p><p><b>Example:</b> num1 = 12, num2 = 5 → return 17.</p>`,
    starter: `class Solution:
    def sum(self, num1: int, num2: int) -> int:
        pass
`,
    tests: [
      { name: 'sum(12, 5) → 17', code: `__check(Solution().sum(12, 5), 17)` },
      { name: 'sum(-10, 4) → -6', code: `__check(Solution().sum(-10, 4), -6)` },
      { name: 'sum(0, 0) → 0', code: `__check(Solution().sum(0, 0), 0)` },
    ],
    hints: ['Replace <code>pass</code> with a return statement.', '<code>return num1 + num2</code>. Keep the indentation (8 spaces, because it\'s inside a function inside a class).'],
    solution: `class Solution:
    def sum(self, num1: int, num2: int) -> int:
        return num1 + num2`,
    approach: 'Now open it on LeetCode: paste your code, press <b>Submit</b>, and look for "Accepted". You need a free account (sign up yourself). From now on, every challenge works this way.',
  },
  cards: [
    { q: 'What is the difference between <code>print</code> and <code>return</code> in a function?', a: '<code>print</code> shows a value on screen. <code>return</code> hands the value back to the caller so it can be used. LeetCode checks the <b>returned</b> value.' },
    { q: 'What does a function return if it has no return statement?', a: '<code>None</code>' },
    { q: 'Parameter vs argument?', a: 'Parameter = the input name in the definition (<code>def f(x)</code>). Argument = the actual value you pass in (<code>f(5)</code>).' },
    { q: 'In LeetCode code, what should you do with <code>self</code>?', a: 'Leave it as the first parameter and ignore it (for now).' },
  ],
  reflect: 'Do return and print feel clearly different now? Did the LeetCode format feel scary or OK?',
},
{
  id: 9, week: 2, minutes: 50,
  title: 'Lists',
  goal: 'Store many values in one list, loop over them, and solve your first array problem.',
  ee: 'A list is like a <b>memory array</b>: a row of cells, each with an address (index) starting at 0. In LeetCode, lists are called <b>arrays</b>. Same thing.',
  learn: [
    { h: 'Creating and indexing lists',
      html: `<p>A list holds many values in order, inside square brackets. Indexing and slicing work exactly like strings (you already know this!).</p>`,
      code: `readings = [3.3, 5.0, 4.8, 12.1]
print(readings[0])
print(readings[-1])
print(readings[1:3])
print(len(readings))` },
    { h: 'Lists can change',
      html: `<p>Unlike strings, lists are <b>mutable</b>: you can change items, add and remove.</p>`,
      code: `nums = [10, 20, 30]
nums[0] = 99          # change an item
nums.append(40)       # add to the end
print(nums)
nums.pop()            # remove the last item
print(nums)
print(20 in nums)     # is it inside?` },
    { h: 'Looping over a list',
      html: `<p>Combine lists with the accumulator pattern from week 1:</p>`,
      code: `prices = [12000, 8500, 23000]
total = 0
for p in prices:
    total += p
print("Total: Rp", total)
print("Built-in helpers:", sum(prices), max(prices), min(prices))` },
    { h: 'Building a new list',
      html: `<p>Start with an empty list <code>[]</code> and <code>append</code> inside a loop. This is the accumulator pattern, but for lists.</p>`,
      code: `volts = [1.2, 3.3, 5.0]
millivolts = []
for v in volts:
    millivolts.append(v * 1000)
print(millivolts)` },
  ],
  practice: [
    { id: 'd9e1', title: 'Average',
      prompt: `<p>Write <code>average(nums)</code> that returns the average of a list of numbers.</p>`,
      starter: `def average(nums):
    pass
`,
      tests: [
        { name: 'average([2, 4, 6]) → 4.0', code: `__close(average([2, 4, 6]), 4.0)` },
        { name: 'average([5]) → 5.0', code: `__close(average([5]), 5.0)` },
        { name: 'average([1, 2]) → 1.5', code: `__close(average([1, 2]), 1.5)` },
      ],
      hints: ['Average = total ÷ how many.', '<code>return sum(nums) / len(nums)</code>'],
      solution: `def average(nums):
    return sum(nums) / len(nums)` },
    { id: 'd9e2', title: 'Find the max yourself',
      prompt: `<p>Write <code>find_max(nums)</code> that returns the largest number, <b>without</b> using <code>max()</code>. Use the same idea as "biggest of three", but in a loop.</p>`,
      starter: `def find_max(nums):
    pass
`,
      tests: [
        { name: 'find_max([3, 9, 2]) → 9', code: `__check(find_max([3, 9, 2]), 9)` },
        { name: 'All negative: [-5, -2, -9] → -2', code: `__check(find_max([-5, -2, -9]), -2)` },
        { name: 'One item: [7] → 7', code: `__check(find_max([7]), 7)` },
        { name: 'No max()', code: `assert not __calls("max"), "build it without max()"` },
      ],
      hints: ['Start with the first item as the best so far: <code>best = nums[0]</code>.', 'Loop over every number. If it beats best, replace best.', 'Why not start with <code>best = 0</code>? Try the all-negative test to see!'],
      solution: `def find_max(nums):
    best = nums[0]
    for n in nums:
        if n > best:
            best = n
    return best` },
    { id: 'd9e3', title: 'Count above a limit',
      prompt: `<p>Write <code>count_above(nums, limit)</code> that returns how many numbers are <b>strictly greater</b> than limit.</p>`,
      starter: `def count_above(nums, limit):
    pass
`,
      tests: [
        { name: 'count_above([1, 5, 8, 10], 5) → 2', code: `__check(count_above([1, 5, 8, 10], 5), 2)` },
        { name: 'Empty list → 0', code: `__check(count_above([], 3), 0)` },
        { name: 'None above → 0', code: `__check(count_above([1, 2], 10), 0)` },
      ],
      hints: ['Accumulator: <code>count = 0</code>, loop, <code>if n &gt; limit: count += 1</code>, then return count.'],
      solution: `def count_above(nums, limit):
    count = 0
    for n in nums:
        if n > limit:
            count += 1
    return count` },
  ],
  challenge: {
    id: 'd9c', title: 'Running Sum of 1d Array',
    leetcode: { num: 1480, difficulty: 'Easy', url: 'https://leetcode.com/problems/running-sum-of-1d-array/' },
    prompt: `<p>Given a list <code>nums</code>, return a new list where each position holds the sum of all numbers <b>up to and including</b> that position.</p><p><b>Example:</b> [1, 2, 3, 4] → [1, 3, 6, 10] (1, 1+2, 1+2+3, 1+2+3+4).</p>`,
    starter: `class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        pass
`,
    tests: [
      { name: '[1,2,3,4] → [1,3,6,10]', code: `__check(Solution().runningSum([1, 2, 3, 4]), [1, 3, 6, 10])` },
      { name: '[1,1,1,1,1] → [1,2,3,4,5]', code: `__check(Solution().runningSum([1, 1, 1, 1, 1]), [1, 2, 3, 4, 5])` },
      { name: '[3,1,2,10,1] → [3,4,6,16,17]', code: `__check(Solution().runningSum([3, 1, 2, 10, 1]), [3, 4, 6, 16, 17])` },
    ],
    hints: ['Do it by hand first: keep a running total and write it down after each number.', 'You need two accumulators: a number (<code>total = 0</code>) and a list (<code>result = []</code>).', 'In the loop: <code>total += n</code>, then <code>result.append(total)</code>. Return result.'],
    solution: `class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        total = 0
        result = []
        for n in nums:
            total += n
            result.append(total)
        return result`,
    approach: 'This is called a <b>prefix sum</b>. Electrically it is an <b>integrator</b>: the output at each moment is the sum of everything so far. Prefix sums come back in week 7 to solve much harder problems.',
  },
  cards: [
    { q: 'How do you add an item to the end of a list?', a: '<code>my_list.append(item)</code>' },
    { q: 'Why start <code>find_max</code> with <code>best = nums[0]</code> instead of <code>best = 0</code>?', a: 'If all numbers are negative, 0 would wrongly win. Starting with a real item always works.' },
    { q: 'What is a prefix (running) sum?', a: 'A list where each position holds the total of all items up to that position. [1,2,3] → [1,3,6].' },
    { q: 'Strings vs lists: which one can you change in place?', a: 'Lists are mutable (changeable). Strings are not.' },
  ],
  reflect: 'How did your first real LeetCode problem feel? Did you submit it on LeetCode too?',
},
{
  id: 10, week: 2, minutes: 50,
  title: 'List patterns',
  goal: 'Filter and transform lists, loop with indexes, and handle lists inside lists.',
  ee: 'A list of lists is a <b>2D grid</b>, like a pixel display or a keypad matrix: <code>grid[row][col]</code>. Interviews love grid problems.',
  learn: [
    { h: 'Filter: keep only some items',
      html: `<p>Loop, check a condition, and append only the items that pass, like a filter circuit letting some signals through.</p>`,
      code: `temps = [36.5, 38.2, 37.0, 39.1]
fevers = []
for t in temps:
    if t >= 37.5:
        fevers.append(t)
print(fevers)` },
    { h: 'List comprehensions: the short way',
      html: `<p>Python has a one-line way to transform or filter a list. Read it as: "give me <b>this</b> for each item in the list, if it passes the condition".</p>`,
      code: `nums = [1, 2, 3, 4, 5, 6]
squares = [n * n for n in nums]
evens = [n for n in nums if n % 2 == 0]
print(squares)
print(evens)`,
      after: `<p>It's the exact same logic as the loop above, written shorter. Use whichever you find clearer. Interviewers are happy with both.</p>` },
    { h: 'enumerate: index and value together',
      html: `<p>Sometimes you need the position as well as the value. <code>enumerate</code> gives you both:</p>`,
      code: `names = ["R1", "R2", "R3"]
for i, name in enumerate(names):
    print(i, name)

# The older way you will also see:
for i in range(len(names)):
    print(i, names[i])` },
    { h: 'Lists inside lists (2D)',
      html: `<p>Each item can itself be a list. Use two indexes: first the row, then the column. Loop with a loop <b>inside</b> a loop.</p>`,
      code: `grid = [
    [1, 2, 3],
    [4, 5, 6],
]
print(grid[1][2])      # row 1, column 2 -> 6
for row in grid:
    print(row, "row total:", sum(row))` },
  ],
  practice: [
    { id: 'd10e1', title: 'Keep the evens',
      prompt: `<p>Write <code>evens(nums)</code> that returns a new list with only the even numbers, in their original order.</p>`,
      starter: `def evens(nums):
    pass
`,
      tests: [
        { name: '[1,2,3,4,5,6] → [2,4,6]', code: `__check(evens([1, 2, 3, 4, 5, 6]), [2, 4, 6])` },
        { name: 'No evens → []', code: `__check(evens([1, 3, 5]), [])` },
        { name: 'Includes 0 and negatives', code: `__check(evens([0, -2, -3]), [0, -2])` },
      ],
      hints: ['Loop + if + append. Or use a list comprehension with <code>if</code>.', '<code>return [n for n in nums if n % 2 == 0]</code>'],
      solution: `def evens(nums):
    return [n for n in nums if n % 2 == 0]` },
    { id: 'd10e2', title: 'Square them all',
      prompt: `<p>Write <code>squares(nums)</code> that returns a list of each number squared. Use a <b>list comprehension</b> this time.</p>`,
      starter: `def squares(nums):
    pass
`,
      tests: [
        { name: '[1,2,3] → [1,4,9]', code: `__check(squares([1, 2, 3]), [1, 4, 9])` },
        { name: '[-2, 0] → [4, 0]', code: `__check(squares([-2, 0]), [4, 0])` },
        { name: 'Uses a list comprehension', code: `import re\nassert re.search(r"\\[.*for .* in .*\\]", __code__), "write it as [... for ... in ...]"` },
      ],
      hints: ['Pattern: <code>[expression for item in list]</code>', '<code>return [n * n for n in nums]</code>'],
      solution: `def squares(nums):
    return [n * n for n in nums]` },
    { id: 'd10e3', title: 'Find the position',
      prompt: `<p>Write <code>index_of(nums, target)</code> that returns the index of the <b>first</b> time target appears, or <code>-1</code> if it's not there. Don't use <code>.index()</code>.</p>`,
      starter: `def index_of(nums, target):
    pass
`,
      tests: [
        { name: 'index_of([5, 8, 2], 8) → 1', code: `__check(index_of([5, 8, 2], 8), 1)` },
        { name: 'First match: index_of([4, 4, 4], 4) → 0', code: `__check(index_of([4, 4, 4], 4), 0)` },
        { name: 'Missing → -1', code: `__check(index_of([1, 2], 9), -1)` },
        { name: 'No .index()', code: `assert ".index(" not in __code__, "build it yourself with a loop"` },
      ],
      hints: ['Use <code>enumerate</code> to get both i and the value.', 'When the value matches, <code>return i</code> immediately. That stops the function at the first match.', 'If the loop finishes without returning, the target was not found: <code>return -1</code> after the loop.'],
      solution: `def index_of(nums, target):
    for i, n in enumerate(nums):
        if n == target:
            return i
    return -1` },
  ],
  challenge: {
    id: 'd10c', title: 'Richest Customer Wealth',
    leetcode: { num: 1672, difficulty: 'Easy', url: 'https://leetcode.com/problems/richest-customer-wealth/' },
    prompt: `<p>You get a 2D list <code>accounts</code>, where <code>accounts[i]</code> holds the money customer i has in each of their bank accounts. A customer's wealth is the total across all their accounts. Return the wealth of the richest customer.</p><p><b>Example:</b> [[1,2,3],[3,2,1]] → both customers have 6, so return 6.<br>[[1,5],[7,3],[3,5]] → wealths are 6, 10, 8, so return 10.</p>`,
    starter: `class Solution:
    def maximumWealth(self, accounts: List[List[int]]) -> int:
        pass
`,
    tests: [
      { name: '[[1,2,3],[3,2,1]] → 6', code: `__check(Solution().maximumWealth([[1, 2, 3], [3, 2, 1]]), 6)` },
      { name: '[[1,5],[7,3],[3,5]] → 10', code: `__check(Solution().maximumWealth([[1, 5], [7, 3], [3, 5]]), 10)` },
      { name: '[[2,8,7],[7,1,3],[1,9,5]] → 17', code: `__check(Solution().maximumWealth([[2, 8, 7], [7, 1, 3], [1, 9, 5]]), 17)` },
    ],
    hints: ['Break it into two smaller problems: (1) wealth of one customer, (2) the biggest of those.', 'Loop over each customer (each row). <code>sum(row)</code> gives their wealth.', 'Track the best so far, like find_max: <code>best = 0</code> works here because money can\'t be negative.'],
    solution: `class Solution:
    def maximumWealth(self, accounts: List[List[int]]) -> int:
        best = 0
        for customer in accounts:
            wealth = sum(customer)
            if wealth > best:
                best = wealth
        return best`,
    approach: '<b>Decomposition</b>: you split one problem into two problems you had already solved (sum a row; find a max). Ask yourself "what smaller problems is this made of?" every time. Short version: <code>return max(sum(c) for c in accounts)</code>.',
  },
  cards: [
    { q: 'Write a list comprehension that keeps only positive numbers from <code>nums</code>.', a: '<code>[n for n in nums if n &gt; 0]</code>' },
    { q: 'What does <code>enumerate(items)</code> give you in a loop?', a: 'Pairs of (index, value): <code>for i, x in enumerate(items):</code>' },
    { q: 'How do you get row 2, column 0 of a grid?', a: '<code>grid[2][0]</code>: row first, then column.' },
    { q: 'How do you return "not found" from a search function?', a: 'Return as soon as you find it inside the loop; after the loop, <code>return -1</code>.' },
  ],
  reflect: 'Did breaking the challenge into smaller problems help? Was the list comprehension readable to you?',
},
{
  id: 11, week: 2, minutes: 50,
  title: 'Dictionaries',
  goal: 'Use key → value lookups, and the counting pattern that solves a huge share of interview problems.',
  ee: 'A dictionary is a <b>lookup table</b>, like a ROM or an address decoder: give it a key and it instantly returns the stored value. It doesn\'t search through every entry. That speed is why dictionaries are the #1 interview tool.',
  learn: [
    { h: 'Key → value pairs',
      html: `<p>A dictionary (<code>dict</code>) maps <b>keys</b> to <b>values</b>, written with curly braces. You look things up by key, not by position.</p>`,
      code: `colors = {"red": 2, "violet": 7, "brown": 1}
print(colors["violet"])      # look up by key
colors["green"] = 5           # add a new pair
colors["red"] = 2             # update (same here)
print(colors)
print(len(colors))` },
    { h: 'Checking and safe lookup',
      html: `<p>Looking up a missing key causes a <code>KeyError</code>. Check with <code>in</code>, or use <code>.get(key, default)</code> to get a fallback value instead.</p>`,
      code: `stock = {"resistor": 120, "led": 40}
print("led" in stock)
print("diode" in stock)
print(stock.get("diode", 0))   # 0 if missing, no error` },
    { h: 'Looping over a dict',
      html: `<p><code>.items()</code> gives you each key and value together:</p>`,
      code: `budget = {"food": 1500000, "transport": 400000, "fun": 300000}
for category, amount in budget.items():
    print(f"{category}: Rp {amount}")` },
    { h: 'The counting pattern ⭐',
      html: `<p>Counting how often each thing appears is <b>everywhere</b> in interviews. Memorize this shape:</p>`,
      code: `word = "banana"
counts = {}
for ch in word:
    counts[ch] = counts.get(ch, 0) + 1
print(counts)`,
      after: `<p>Read it as: "the count for this character = its old count (or 0 if new) + 1". Trace it by hand for "banana" once. It's worth it.</p>` },
  ],
  practice: [
    { id: 'd11e1', title: 'Shopping total',
      prompt: `<p>Write <code>total_price(cart, prices)</code>. <code>cart</code> is a list of item names, <code>prices</code> is a dict of name → price. Return the total. Every item in cart exists in prices.</p>`,
      starter: `def total_price(cart, prices):
    pass
`,
      tests: [
        { name: 'Basic cart', code: `__check(total_price(["tea", "bread"], {"tea": 5000, "bread": 12000, "egg": 2500}), 17000)` },
        { name: 'Repeated items', code: `__check(total_price(["egg", "egg", "egg"], {"egg": 2500}), 7500)` },
        { name: 'Empty cart → 0', code: `__check(total_price([], {"egg": 2500}), 0)` },
      ],
      hints: ['Accumulator: start at 0, loop over the cart, add <code>prices[item]</code>.'],
      solution: `def total_price(cart, prices):
    total = 0
    for item in cart:
        total += prices[item]
    return total` },
    { id: 'd11e2', title: 'Count the letters',
      prompt: `<p>Write <code>count_letters(word)</code> that returns a dict mapping each character to how many times it appears.</p>`,
      starter: `def count_letters(word):
    pass
`,
      tests: [
        { name: '"hello"', code: `__check(count_letters("hello"), {"h": 1, "e": 1, "l": 2, "o": 1})` },
        { name: '"aaa"', code: `__check(count_letters("aaa"), {"a": 3})` },
        { name: 'Empty string → {}', code: `__check(count_letters(""), {})` },
      ],
      hints: ['This is exactly the counting pattern from the lesson, inside a function.', 'Don\'t forget to <code>return counts</code> at the end.'],
      solution: `def count_letters(word):
    counts = {}
    for ch in word:
        counts[ch] = counts.get(ch, 0) + 1
    return counts` },
    { id: 'd11e3', title: 'Most common number',
      prompt: `<p>Write <code>most_common(nums)</code> that returns the number appearing most often. (There is always exactly one winner.)</p>`,
      starter: `def most_common(nums):
    pass
`,
      tests: [
        { name: '[1, 3, 3, 2] → 3', code: `__check(most_common([1, 3, 3, 2]), 3)` },
        { name: '[7] → 7', code: `__check(most_common([7]), 7)` },
        { name: '[5, 1, 5, 1, 5] → 5', code: `__check(most_common([5, 1, 5, 1, 5]), 5)` },
      ],
      hints: ['Two steps: (1) count everything into a dict, (2) find the key with the biggest count.', 'For step 2, loop over <code>counts.items()</code> and track <code>best_num</code> and <code>best_count</code>, like find_max.'],
      solution: `def most_common(nums):
    counts = {}
    for n in nums:
        counts[n] = counts.get(n, 0) + 1
    best_num = None
    best_count = 0
    for n, c in counts.items():
        if c > best_count:
            best_num = n
            best_count = c
    return best_num` },
  ],
  challenge: {
    id: 'd11c', title: 'Number of Good Pairs',
    leetcode: { num: 1512, difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-good-pairs/' },
    prompt: `<p>Given a list <code>nums</code>, a pair of positions (i, j) is "good" when <code>nums[i] == nums[j]</code> and <code>i &lt; j</code>. Return how many good pairs there are.</p><p><b>Example:</b> [1,2,3,1,1,3] → 4. The pairs are positions (0,3), (0,4), (3,4) for the 1s, and (2,5) for the 3s.</p>`,
    starter: `class Solution:
    def numIdenticalPairs(self, nums: List[int]) -> int:
        pass
`,
    tests: [
      { name: '[1,2,3,1,1,3] → 4', code: `__check(Solution().numIdenticalPairs([1, 2, 3, 1, 1, 3]), 4)` },
      { name: '[1,1,1,1] → 6', code: `__check(Solution().numIdenticalPairs([1, 1, 1, 1]), 6)` },
      { name: '[1,2,3] → 0', code: `__check(Solution().numIdenticalPairs([1, 2, 3]), 0)` },
    ],
    hints: [
      '<b>Approach 1 (simple):</b> check every pair with a loop inside a loop: <code>for i in range(len(nums)):</code> and inside it <code>for j in range(i + 1, len(nums)):</code>',
      '<b>Approach 2 (clever):</b> walk through the list once with a counts dict. When you see a number that already appeared k times, it forms k new pairs.',
      'Approach 2 in code: <code>pairs += counts.get(n, 0)</code>, then <code>counts[n] = counts.get(n, 0) + 1</code>.',
    ],
    solution: `class Solution:
    def numIdenticalPairs(self, nums: List[int]) -> int:
        counts = {}
        pairs = 0
        for n in nums:
            pairs += counts.get(n, 0)   # pairs with every earlier copy
            counts[n] = counts.get(n, 0) + 1
        return pairs`,
    approach: 'Both approaches are correct. The nested loop checks every pair, so it does about n² steps. The dictionary version does one pass (n steps). For 10,000 numbers, that\'s 100 million steps versus 10 thousand. That difference is what <b>Big-O</b> measures, and week 6 is all about it.',
  },
  cards: [
    { q: 'How do you look up a key without crashing if it\'s missing?', a: '<code>d.get(key, default)</code>, e.g. <code>d.get("x", 0)</code>' },
    { q: 'Write the counting pattern for items in <code>xs</code>.', a: '<code>counts = {}</code><br><code>for x in xs: counts[x] = counts.get(x, 0) + 1</code>' },
    { q: 'How do you loop over keys and values of a dict together?', a: '<code>for key, value in d.items():</code>' },
    { q: 'Why are dictionaries so useful in interviews?', a: 'Looking up a key is instant, with no searching through items. So they often turn slow nested loops into one fast pass.' },
  ],
  reflect: 'Did the counting pattern make sense after tracing it? Which approach to Good Pairs did you use?',
},
{
  id: 12, week: 2, minutes: 45,
  title: 'Sets & tuples',
  goal: 'Use sets for uniqueness and fast "have I seen this?" checks, and tuples for fixed groups of values.',
  ee: 'A set is like a <b>bank of flags</b>: either a value is in it or not, with no duplicates and no order. A tuple is like a <b>hard-wired bus</b>: a fixed group of values that can\'t be changed after it\'s made.',
  learn: [
    { h: 'Sets: unique items only',
      html: `<p>A set holds each value <b>at most once</b>. Duplicates disappear automatically. Like dicts, checking <code>in</code> is instant.</p>`,
      code: `parts = {"R1", "C1", "R1", "U1"}
print(parts)          # R1 only once (order may vary)
parts.add("D1")
print("C1" in parts)
print(len(parts))

nums = [3, 1, 3, 2, 1]
print(set(nums))      # remove duplicates from a list` },
    { h: 'The "seen" pattern ⭐',
      html: `<p>Very common in interviews: walk through items and remember which ones you have already seen.</p>`,
      code: `readings = [5, 3, 8, 3, 9]
seen = set()
for r in readings:
    if r in seen:
        print("Repeat found:", r)
    seen.add(r)` },
    { h: 'Set math',
      html: `<p>Sets support the same operations as Venn diagrams:</p>`,
      code: `a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a & b)   # in both (intersection)
print(a | b)   # in either (union)
print(a - b)   # in a but not b` },
    { h: 'Tuples: fixed groups',
      html: `<p>A tuple uses round brackets and <b>can't be changed</b>. Use it for values that belong together, like coordinates. You can <b>unpack</b> a tuple into separate variables, and functions often return tuples to give back several values.</p>`,
      code: `point = (3, 7)
x, y = point          # unpacking
print(x, y)

def min_and_max(nums):
    return min(nums), max(nums)    # returns a tuple

low, high = min_and_max([4, 1, 9])
print(low, high)` },
  ],
  practice: [
    { id: 'd12e1', title: 'Count unique',
      prompt: `<p>Write <code>unique_count(nums)</code> that returns how many <b>different</b> values are in the list.</p>`,
      starter: `def unique_count(nums):
    pass
`,
      tests: [
        { name: '[1, 2, 2, 3, 3, 3] → 3', code: `__check(unique_count([1, 2, 2, 3, 3, 3]), 3)` },
        { name: '[] → 0', code: `__check(unique_count([]), 0)` },
        { name: '[5, 5, 5] → 1', code: `__check(unique_count([5, 5, 5]), 1)` },
      ],
      hints: ['Turning a list into a set removes duplicates.', '<code>return len(set(nums))</code>'],
      solution: `def unique_count(nums):
    return len(set(nums))` },
    { id: 'd12e2', title: 'Common parts',
      prompt: `<p>Write <code>common(a, b)</code> that returns a <b>sorted list</b> of values that appear in both lists (each value once).</p>`,
      starter: `def common(a, b):
    pass
`,
      tests: [
        { name: '[1,2,3,4] & [3,4,5] → [3, 4]', code: `__check(common([1, 2, 3, 4], [3, 4, 5]), [3, 4])` },
        { name: 'Duplicates appear once', code: `__check(common([2, 2, 1], [2, 2]), [2])` },
        { name: 'Nothing in common → []', code: `__check(common([1], [2]), [])` },
      ],
      hints: ['Convert both to sets and use <code>&</code>.', '<code>sorted()</code> turns any collection into a sorted list: <code>return sorted(set(a) &amp; set(b))</code>'],
      solution: `def common(a, b):
    return sorted(set(a) & set(b))` },
    { id: 'd12e3', title: 'Min and max together',
      prompt: `<p>Write <code>min_max(nums)</code> that returns a tuple <code>(smallest, largest)</code>. Challenge: do it in <b>one loop</b> without using min() or max().</p>`,
      starter: `def min_max(nums):
    pass
`,
      tests: [
        { name: '[4, 1, 9, 3] → (1, 9)', code: `__check(min_max([4, 1, 9, 3]), (1, 9))` },
        { name: '[5] → (5, 5)', code: `__check(min_max([5]), (5, 5))` },
        { name: 'Negatives', code: `__check(min_max([-1, -8, -3]), (-8, -1))` },
        { name: 'No min() / max()', code: `assert not __calls("min") and not __calls("max"), "track both in one loop yourself"` },
      ],
      hints: ['Start both at the first item: <code>low = high = nums[0]</code>.', 'In the loop, two separate ifs: one updates low, one updates high.', '<code>return low, high</code> returns a tuple.'],
      solution: `def min_max(nums):
    low = high = nums[0]
    for n in nums:
        if n < low:
            low = n
        if n > high:
            high = n
    return low, high` },
  ],
  challenge: {
    id: 'd12c', title: 'Contains Duplicate',
    leetcode: { num: 217, difficulty: 'Easy', url: 'https://leetcode.com/problems/contains-duplicate/' },
    prompt: `<p>Given a list <code>nums</code>, return <code>True</code> if any value appears <b>at least twice</b>, and <code>False</code> if every value is different.</p><p><b>Examples:</b> [1,2,3,1] → True. [1,2,3,4] → False.</p>`,
    starter: `class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        pass
`,
    tests: [
      { name: '[1,2,3,1] → True', code: `__check(Solution().containsDuplicate([1, 2, 3, 1]), True)` },
      { name: '[1,2,3,4] → False', code: `__check(Solution().containsDuplicate([1, 2, 3, 4]), False)` },
      { name: '[1,1,1,3,3,4,3,2,4,2] → True', code: `__check(Solution().containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]), True)` },
      { name: 'Empty → False', code: `__check(Solution().containsDuplicate([]), False)` },
    ],
    hints: ['Use the "seen" pattern from today\'s lesson.', 'If a number is already in <code>seen</code>, you found a duplicate. Return True right away.', 'If the loop ends without finding one, return False. (One-line alternative: compare <code>len(set(nums))</code> with <code>len(nums)</code>.)'],
    solution: `class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for n in nums:
            if n in seen:
                return True
            seen.add(n)
        return False`,
    approach: 'This is one of the most asked "warm-up" interview questions. The seen-set version can stop early, as soon as it finds a duplicate. The one-liner <code>len(set(nums)) != len(nums)</code> is also great. Knowing both, and when each is better, is what interviewers like to hear.',
  },
  cards: [
    { q: 'How do you remove duplicates from a list?', a: '<code>set(my_list)</code> (or <code>list(set(my_list))</code> to get a list back; order may change).' },
    { q: 'Describe the "seen" pattern.', a: 'Start with <code>seen = set()</code>. For each item: if it\'s in seen, it\'s a repeat; otherwise add it.' },
    { q: 'What is the difference between a list and a tuple?', a: 'Lists <code>[ ]</code> can be changed. Tuples <code>( )</code> are fixed once created.' },
    { q: 'How does a function return two values?', a: 'Return a tuple: <code>return a, b</code>, then unpack: <code>x, y = f()</code>.' },
  ],
  reflect: 'Lists, dicts, sets, tuples: can you say in one line when you\'d use each?',
},
{
  id: 13, week: 2, minutes: 50,
  title: 'Strings + dicts together',
  goal: 'Combine strings, loops and dictionaries to solve real text problems.',
  ee: 'This is <b>system integration</b>: you have tested each block (strings, loops, dicts) separately, and today you wire them together. Most bugs live at the connections between blocks, so read carefully.',
  learn: [
    { h: 'Splitting and joining',
      html: `<p><code>.split()</code> breaks a string into a list of words. <code>" ".join(list)</code> glues a list of strings back together, with the given separator between each.</p>`,
      code: `sentence = "the quick brown fox"
words = sentence.split()
print(words)
print(len(words))
print("-".join(words))
print("".join(["a", "b", "c"]))` },
    { h: 'Character checks',
      html: `<p>Useful methods for checking what kind of character you have:</p>`,
      code: `for ch in "A1 b!":
    print(repr(ch), ch.isalpha(), ch.isdigit(), ch.isalnum())`,
      after: `<p><code>isalnum()</code> means "is a letter or a number". It's very handy for ignoring spaces and punctuation. <code>repr()</code> shows a value with its quotes, so you can see the space character.</p>` },
    { h: 'Building a string in a loop',
      html: `<p>Start with an empty string and add to it, or collect the pieces in a list and <code>join</code> at the end (the more efficient way).</p>`,
      code: `text = "Hello, World 2026!"
letters_only = ""
for ch in text:
    if ch.isalpha():
        letters_only += ch.lower()
print(letters_only)

pieces = [ch for ch in text if ch.isdigit()]
print("".join(pieces))` },
    { h: 'Comparing letter counts',
      html: `<p>Two dicts are equal when they have exactly the same keys with the same values. So two words use the same letters exactly when their letter-count dicts are equal.</p>`,
      code: `def count_letters(word):
    counts = {}
    for ch in word:
        counts[ch] = counts.get(ch, 0) + 1
    return counts

print(count_letters("listen") == count_letters("silent"))
print(sorted("listen"), sorted("silent"))`,
      after: `<p><code>sorted("listen")</code> gives a sorted list of its letters. If two words sort to the same list, they use the same letters. That's another way to compare them.</p>` },
  ],
  practice: [
    { id: 'd13e1', title: 'Word count',
      prompt: `<p>Write <code>word_count(sentence)</code> that returns how many words are in it. Extra spaces between words shouldn't matter.</p>`,
      starter: `def word_count(sentence):
    pass
`,
      tests: [
        { name: '"I love Python" → 3', code: `__check(word_count("I love Python"), 3)` },
        { name: 'Extra spaces: "  a   b  " → 2', code: `__check(word_count("  a   b  "), 2)` },
        { name: 'Empty → 0', code: `__check(word_count(""), 0)` },
      ],
      hints: ['<code>.split()</code> with no arguments splits on any amount of whitespace and ignores the edges.', '<code>return len(sentence.split())</code>'],
      solution: `def word_count(sentence):
    return len(sentence.split())` },
    { id: 'd13e2', title: 'Capitalize every word',
      prompt: `<p>Write <code>capitalize_words(sentence)</code>: "hello big world" → "Hello Big World". Don't use <code>.title()</code> or <code>.capitalize()</code>. Build it with split, indexing and join.</p>`,
      starter: `def capitalize_words(sentence):
    pass
`,
      tests: [
        { name: '"hello big world" → "Hello Big World"', code: `__check(capitalize_words("hello big world"), "Hello Big World")` },
        { name: 'Single word', code: `__check(capitalize_words("python"), "Python")` },
        { name: 'Keeps the rest of each word: "iPhone app" → "IPhone App"', code: `__check(capitalize_words("iPhone app"), "IPhone App")` },
        { name: 'No .title() / .capitalize()', code: `assert ".title(" not in __code__ and ".capitalize(" not in __code__, "build it yourself"` },
      ],
      hints: ['Split into words, fix each word, join with spaces.', 'For one word: <code>w[0].upper() + w[1:]</code>', '<code>return " ".join([w[0].upper() + w[1:] for w in sentence.split()])</code>'],
      solution: `def capitalize_words(sentence):
    words = []
    for w in sentence.split():
        words.append(w[0].upper() + w[1:])
    return " ".join(words)` },
    { id: 'd13e3', title: 'Is it a palindrome?',
      prompt: `<p>Write <code>is_palindrome(text)</code> that ignores spaces, punctuation and case. "A man, a plan, a canal: Panama" → True.</p>`,
      starter: `def is_palindrome(text):
    pass
`,
      tests: [
        { name: '"racecar" → True', code: `__check(is_palindrome("racecar"), True)` },
        { name: '"A man, a plan, a canal: Panama" → True', code: `__check(is_palindrome("A man, a plan, a canal: Panama"), True)` },
        { name: '"race a car" → False', code: `__check(is_palindrome("race a car"), False)` },
        { name: 'Empty → True', code: `__check(is_palindrome(""), True)` },
      ],
      hints: ['Step 1: clean it. Keep only <code>isalnum()</code> characters, lowercased.', 'Step 2: compare the cleaned string with its reverse <code>[::-1]</code>.'],
      solution: `def is_palindrome(text):
    clean = "".join([ch.lower() for ch in text if ch.isalnum()])
    return clean == clean[::-1]` },
  ],
  challenge: {
    id: 'd13c', title: 'Valid Anagram',
    leetcode: { num: 242, difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/' },
    prompt: `<p>Given two strings <code>s</code> and <code>t</code>, return <code>True</code> if t is an <b>anagram</b> of s, meaning it uses exactly the same letters the same number of times, just rearranged.</p><p><b>Examples:</b> "anagram", "nagaram" → True. "rat", "car" → False.</p>`,
    starter: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        pass
`,
    tests: [
      { name: '"anagram", "nagaram" → True', code: `__check(Solution().isAnagram("anagram", "nagaram"), True)` },
      { name: '"rat", "car" → False', code: `__check(Solution().isAnagram("rat", "car"), False)` },
      { name: 'Different lengths → False', code: `__check(Solution().isAnagram("a", "ab"), False)` },
      { name: 'Same letters, different counts → False', code: `__check(Solution().isAnagram("aab", "abb"), False)` },
    ],
    hints: ['You did this in the lesson! Two ways: compare letter-count dicts, or compare sorted letters.', 'Quick check first: if the lengths differ, return False.', 'Count both strings into dicts, then <code>return counts_s == counts_t</code>.'],
    solution: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        counts = {}
        for ch in s:
            counts[ch] = counts.get(ch, 0) + 1
        for ch in t:
            counts[ch] = counts.get(ch, 0) - 1
        for c in counts.values():
            if c != 0:
                return False
        return True`,
    approach: 'The sorting version (<code>sorted(s) == sorted(t)</code>) is short and fine. The counting version is faster for long strings, and it\'s the one interviewers usually want. The solution above uses a neat trick: count <b>up</b> for s and <b>down</b> for t. If everything ends at zero, they match. Like charge balancing!',
  },
  cards: [
    { q: 'How do you split a sentence into words, and join them back with spaces?', a: '<code>words = s.split()</code> and <code>" ".join(words)</code>' },
    { q: 'Which method checks "is a letter or a digit"?', a: '<code>ch.isalnum()</code>' },
    { q: 'Two ways to check if two strings are anagrams?', a: '1) <code>sorted(s) == sorted(t)</code>. 2) Compare their letter-count dicts (faster).' },
  ],
  reflect: 'Wiring blocks together: where did you get stuck, if anywhere? Which part felt natural?',
},
{
  id: 14, week: 2, minutes: 60, mastery: true,
  title: 'Week 2 mastery + Two Sum',
  goal: 'Mix everything so far, learn to read LeetCode problems properly, and solve the most famous one: Two Sum.',
  ee: 'You now have a full parts kit: variables (registers), conditions (comparators), loops (clocks), functions (ICs), and four containers (list, dict, set, tuple). From here on, problems are mostly about <b>choosing the right parts</b>.',
  learn: [
    { h: 'How far you have come',
      html: `<p>Two weeks ago you hadn't written <code>print()</code>. Now you can write functions, use all four core data structures, and you've solved <b>5 real LeetCode problems</b>. That's a real foundation.</p>` },
    { h: 'Reading a LeetCode problem: a checklist',
      html: `<ol><li><b>Input:</b> what type? (list of ints, string…) Can it be empty? Negative?</li>
             <li><b>Output:</b> what exactly do I return? (a number, a list, True/False, indexes or values?)</li>
             <li><b>Examples:</b> work through each given example by hand. Do you get the same answer?</li>
             <li><b>Brute force first:</b> what is the simplest correct way, even if slow? Say it out loud.</li>
             <li><b>Then improve:</b> could a dict or set remove a loop?</li></ol>
             <div class="callout tip">Interviewers are much happier with "here's the simple way, now let me improve it" than with silence while you hunt for a perfect answer.</div>` },
    { h: 'Brute force → better: a preview',
      html: `<p>You saw this on Day 11: a loop inside a loop (checking every pair) can often be replaced by <b>one loop plus a dictionary</b>. Two Sum below is the classic example. Try the brute-force version first, then read hint 2 for the faster idea.</p>`,
      code: `# Brute force: check every pair
nums = [2, 7, 11, 15]
target = 9
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            print("Found:", i, j)` },
    { h: 'Bonus: Python on your own Mac',
      html: `<p>Python 3 is already installed on your Mac. Try it (2 minutes):</p>
             <ol><li>Open <b>Terminal</b> (press ⌘ + Space, type "Terminal", press Enter).</li>
             <li>Type <code>python3</code> and press Enter. You'll see <code>&gt;&gt;&gt;</code>.</li>
             <li>Type <code>print("Hello from my Mac")</code> and press Enter.</li>
             <li>Type <code>exit()</code> to leave.</li></ol>
             <p class="muted small">In week 5 you'll set up VS Code, the editor most engineers use, and write real .py files.</p>` },
  ],
  practice: [
    { id: 'd14e1', title: 'Convert all temperatures',
      prompt: `<p>Write <code>to_fahrenheit(temps)</code> that converts a list of Celsius temperatures to Fahrenheit (F = C × 9/5 + 32). Use a helper function <code>c_to_f(c)</code> for one value, and call it from the main function.</p>`,
      starter: `def c_to_f(c):
    pass

def to_fahrenheit(temps):
    pass
`,
      tests: [
        { name: 'c_to_f(100) → 212', code: `__close(c_to_f(100), 212)` },
        { name: '[0, 100, -40] → [32, 212, -40]', code: `r = to_fahrenheit([0, 100, -40])\nassert isinstance(r, list), f"should return a list, got {r!r}"\nfor a, b in zip(r, [32, 212, -40]):\n    __close(a, b)\n__check(len(r), 3)` },
        { name: 'Empty → []', code: `__check(to_fahrenheit([]), [])` },
      ],
      hints: ['<code>return c * 9 / 5 + 32</code> in c_to_f.', 'In to_fahrenheit: <code>return [c_to_f(t) for t in temps]</code>. A function calling a function!'],
      solution: `def c_to_f(c):
    return c * 9 / 5 + 32

def to_fahrenheit(temps):
    return [c_to_f(t) for t in temps]` },
    { id: 'd14e2', title: 'First unique character',
      prompt: `<p>Write <code>first_unique(s)</code> that returns the <b>index</b> of the first character that appears only once, or <code>-1</code> if there is none. (This is LeetCode #387!)</p><p>"leetcode" → 0 (l). "loveleetcode" → 2 (v). "aabb" → -1.</p>`,
      starter: `def first_unique(s):
    pass
`,
      tests: [
        { name: '"leetcode" → 0', code: `__check(first_unique("leetcode"), 0)` },
        { name: '"loveleetcode" → 2', code: `__check(first_unique("loveleetcode"), 2)` },
        { name: '"aabb" → -1', code: `__check(first_unique("aabb"), -1)` },
        { name: '"z" → 0', code: `__check(first_unique("z"), 0)` },
      ],
      hints: ['Two passes: first count every character, then find the first one whose count is 1.', 'Pass 1: the counting pattern. Pass 2: <code>for i, ch in enumerate(s):</code> and <code>if counts[ch] == 1: return i</code>.'],
      solution: `def first_unique(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1` },
    { id: 'd14e3', title: 'Group words by length',
      prompt: `<p>Write <code>group_by_length(words)</code> that returns a dict mapping each length to the list of words with that length, in their original order.</p><p>["hi", "cat", "yo", "dog", "a"] → {2: ["hi", "yo"], 3: ["cat", "dog"], 1: ["a"]}</p>`,
      starter: `def group_by_length(words):
    pass
`,
      tests: [
        { name: 'Basic grouping', code: `__check(group_by_length(["hi", "cat", "yo", "dog", "a"]), {2: ["hi", "yo"], 3: ["cat", "dog"], 1: ["a"]})` },
        { name: 'Empty → {}', code: `__check(group_by_length([]), {})` },
      ],
      hints: ['The dict\'s values are lists. If a length is new, start it with an empty list.', '<code>if n not in groups: groups[n] = []</code>, then <code>groups[n].append(w)</code>.'],
      solution: `def group_by_length(words):
    groups = {}
    for w in words:
        n = len(w)
        if n not in groups:
            groups[n] = []
        groups[n].append(w)
    return groups` },
  ],
  challenge: {
    id: 'd14c', title: 'Two Sum',
    leetcode: { num: 1, difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
    prompt: `<p>The most famous interview problem. Given a list <code>nums</code> and a number <code>target</code>, return the <b>indexes</b> of the two numbers that add up to target. There is always exactly one answer, and you can't use the same position twice.</p><p><b>Examples:</b> nums = [2,7,11,15], target = 9 → [0, 1] (because 2 + 7 = 9).<br>nums = [3,2,4], target = 6 → [1, 2].</p>`,
    starter: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        pass
`,
    tests: [
      { name: '[2,7,11,15], 9 → [0,1]', code: `__check(sorted(Solution().twoSum([2, 7, 11, 15], 9)), [0, 1])` },
      { name: '[3,2,4], 6 → [1,2]', code: `__check(sorted(Solution().twoSum([3, 2, 4], 6)), [1, 2])` },
      { name: '[3,3], 6 → [0,1] (same value, different positions)', code: `__check(sorted(Solution().twoSum([3, 3], 6)), [0, 1])` },
      { name: 'Negatives: [-1,-2,-3,-4,-5], -8 → [2,4]', code: `__check(sorted(Solution().twoSum([-1, -2, -3, -4, -5], -8)), [2, 4])` },
    ],
    hints: [
      'Brute force first (from the lesson): check every pair i &lt; j, and <code>return [i, j]</code> when they add to target. That fully counts as a solution. Get it passing!',
      'Faster idea: for each number n, the partner you need is <code>target - n</code>. Have you seen that partner before?',
      'Keep a dict <code>seen</code> of value → index. For each <code>i, n</code>: if <code>target - n</code> is in seen, return <code>[seen[target - n], i]</code>. Otherwise store <code>seen[n] = i</code>.',
    ],
    solution: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}                      # value -> index
        for i, n in enumerate(nums):
            partner = target - n
            if partner in seen:
                return [seen[partner], i]
            seen[n] = i
        return []`,
    approach: 'The one-pass dictionary solution is "the" answer interviewers expect. Its idea, <b>store what you have seen so you can look up what you need</b>, is the hash map pattern you will master in week 8. If you solved it with brute force, try writing the dict version too, then submit both on LeetCode and compare their speed.',
  },
  cards: [
    { q: 'In Two Sum, what do you look up in the dictionary for each number <code>n</code>?', a: 'Its partner: <code>target - n</code>. If the partner was seen before, you have your answer.' },
    { q: 'What are the 5 steps for reading a LeetCode problem?', a: 'Input, output, work the examples by hand, brute force first, then improve (often with a dict/set).' },
    { q: 'How do you start Python in the Mac Terminal?', a: 'Type <code>python3</code> and press Enter. <code>exit()</code> to leave.' },
  ],
  reflect: 'Two weeks done! What was the hardest moment so far? Did Two Sum click? This reflection shapes your next batch, so be honest.',
}
);

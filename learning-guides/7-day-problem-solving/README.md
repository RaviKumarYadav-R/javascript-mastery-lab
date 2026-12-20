# 7-Day Vanilla JavaScript Problem-Solving Programme

A structured seven-day training plan for learning how to understand, analyse, plan, implement, test, debug, and review JavaScript problems independently.

**Target learner:** Beginner to intermediate JavaScript learner who wants a repeatable method for solving unfamiliar problems.

**Study commitment:** 6 focused hours per day. Take short breaks between sessions.

**Scope:** Vanilla JavaScript (ECMAScript) and browser-native APIs only. No frameworks, TypeScript, Node.js-specific APIs, or third-party packages in this programme.

## What you should be able to do after seven days

Given an unfamiliar programming question, you should be able to:
1. Restate the problem in your own words.
2. Identify the objective, inputs, outputs, rules, and constraints.
3. Identify ambiguities and edge cases instead of silently guessing.
4. Design an algorithm and write pseudocode before coding.
5. Implement the solution in readable Vanilla JavaScript.
6. Test normal, boundary, invalid, and unusual inputs.
7. Debug failures and explain why the corrected solution works.
8. Review correctness, complexity, readability, and trade-offs.

Seven days builds a process, not mastery. Continue applying this method to progressively harder problems after the programme.

## The universal 7-step workflow

Use this workflow for every challenge in this repository.

| Step | Action | Question to ask yourself |
|---|---|---|
| 1. Read | Read the complete prompt twice. | What situation is described? |
| 2. Restate | Explain the problem in your own words. | What am I actually being asked to do? |
| 3. Specify | Record inputs, outputs, rules, and constraints. | What must be true before and after the solution? |
| 4. Explore | Create examples and edge cases. | What could make a simple solution fail? |
| 5. Plan | Write an algorithm or pseudocode. | Can I explain the steps without JavaScript? |
| 6. Implement | Write the smallest clear working solution. | Does my code match the plan? |
| 7. Verify | Test, debug, and review. | What evidence proves the solution works? |

**Hinglish summary:** Pehle question samjho, phir input-output aur conditions identify karo. Edge cases socho, logic likho, uske baad JavaScript code banao. Last mein test aur review karo.

## Daily study structure: 6 hours

| Session | Duration | Work |
|---|---:|---|
| Concept learning | 60 min | Read the day's lesson and understand terminology. |
| Worked examples | 60 min | Trace examples manually; predict outputs before running code. |
| Problem analysis | 60 min | Analyse prompts and write requirements/pseudocode. |
| Independent practice | 120 min | Solve the day's challenges without copying solutions. |
| Testing and debugging | 30 min | Test edge cases, inspect failures, fix defects. |
| Review and recall | 30 min | Explain the day's learning from memory and record gaps. |

Do not treat six hours as a target for passive screen time. If concentration drops, take a break and resume. A correct explanation of fewer problems is better than rushing through many.

---

# Day 1 — Understand the question before coding

**Goal:** Recognise what a problem asks you to build and separate the requirement from the implementation.

## 1.1 Anatomy of a programming question

A prompt can contain these parts:

- **Scenario:** Context in which the problem occurs.
- **Task:** The action you must perform.
- **Objective:** The result the program must achieve.
- **Input:** Data supplied to the function or application.
- **Output:** The value or behaviour expected.
- **Rules:** Conditions the solution must obey.
- **Constraints:** Limits on inputs, operations, or environment.
- **Examples:** Sample inputs and expected outputs.

Not every prompt states every detail. Missing information is something to notice, not an invitation to invent requirements.

## 1.2 Identify action words

| Prompt word | Likely requirement |
|---|---|
| Return | Produce a value from a function |
| Find | Locate a matching value or item |
| Filter | Keep items that satisfy a condition |
| Count | Calculate how many items satisfy a condition |
| Transform | Convert each value or structure |
| Validate | Check whether data follows rules |
| Compare | Determine equality, order, or difference |
| Sort | Arrange values by a defined rule |
| Group | Collect items by a shared key |
| Remove | Exclude or delete specified items |

The action word is a clue, not the full specification. For example, "find users" could mean return the first match or every match. Read the rest of the prompt.

## 1.3 Worked example: sum positive numbers

**Prompt:** Write a function that receives an array of numbers and returns the sum of positive numbers.

**Restate it:** I receive a list of numbers. I must add only values greater than zero and return one numeric total.

**Specification:**
- Input: Array of numbers.
- Output: Number.
- Include: Values greater than zero.
- Exclude: Zero and negative values.
- Unspecified: What should happen for an empty array or invalid input? State an assumption or ask for clarification.

**Example:**
- Input: [4, -2, 0, 7]
- Expected output: 11

**Pseudocode:**
1. Set total to zero.
2. Visit each number.
3. If the number is greater than zero, add it to total.
4. Return total.

**Implementation:**
~~~js
function sumPositive(numbers) {
  let total = 0;

  for (const number of numbers) {
    if (number > 0) {
      total += number;
    }
  }

  return total;
}

console.log(sumPositive([4, -2, 0, 7])); // 11
~~~

**Why this works:** The loop visits each array element once. The condition admits only positive values. The accumulator stores the running sum.

## 1.4 Understand input and output types

Do not confuse a value with its type:
- "A number" is a type requirement.
- "An array of numbers" is a data structure and element-type requirement.
- "A boolean" means true or false.
- "An array of objects" means each element has properties.

Example: "Return whether a number is even" expects a boolean, not the string "even".

## Day 1 practice

For each prompt, do not code yet. Write the objective, input, output, and one example.

1. Reverse a string.
2. Find the smallest number in an array.
3. Count vowels in a sentence.
4. Return all products whose price is below a given budget.
5. Find the first user whose ID matches a supplied ID.
6. Convert an array of names to uppercase.
7. Count how many values are greater than 10.
8. Check whether a word is a palindrome.
9. Calculate the total price of items in a cart.
10. Remove duplicate primitive values from an array.

**Assignment:** Analyse 20 challenges from the challenge bank. Do not write solutions. For every prompt, record its objective, input, output, and one example.

**Day 1 completion test:** You can explain what a question asks without repeating its wording, and you can distinguish its requirements from your preferred implementation.

---

# Day 2 — Requirements, assumptions, constraints, and edge cases

**Goal:** Discover conditions that can change the correct solution.

## 2.1 Requirement versus implementation

A requirement describes what must happen. An implementation describes how you make it happen.

Example:
- Requirement: Return all active users.
- Implementation option A: Use filter().
- Implementation option B: Use a loop and a result array.

Do not confuse "must return active users" with "must use filter". Unless the prompt mandates a particular method, the implementation is your design choice.

## 2.2 Find ambiguity

Prompt: "Calculate the average of an array."

Questions to ask:
- Is the input guaranteed to contain numbers?
- What should an empty array produce?
- Are numeric strings accepted?
- Should invalid elements be rejected or ignored?
- Should the original array remain unchanged?

If a specification is missing, document your assumption. In a real product, ask the stakeholder when the decision affects expected behaviour.

## 2.3 Edge-case categories

| Category | Examples | Why it matters |
|---|---|---|
| Empty input | [], "" | No elements to process |
| Missing input | undefined | Argument may not be supplied |
| Null input | null | Explicit absence of a value |
| Wrong type | "hello" instead of an array | Operations may be invalid |
| Boundary values | 0, 1, -1 | Conditions often fail at boundaries |
| Duplicates | [3, 3, 3] | Repeated values may affect counting |
| Negative values | [-8, -2] | Initialisation with zero can be wrong |
| Decimal values | [1.25, 2.5] | Precision and rounding matter |
| Special numbers | NaN, Infinity | Comparisons behave differently |
| Large input | Very large arrays | Performance may matter |

## 2.4 Worked example: largest number

Before implementation, decide:
- Must the array be non-empty?
- Are all elements finite numbers?
- What should happen for invalid input?
- Is returning null for an empty array acceptable?

One explicit contract could be:
- Non-array input throws TypeError.
- Empty array returns null.
- Non-empty arrays must contain finite numbers.
- The input is not modified.

~~~js
function findLargest(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError("Expected an array");
  }

  if (numbers.length === 0) {
    return null;
  }

  let largest = -Infinity;

  for (const number of numbers) {
    if (typeof number !== "number" || !Number.isFinite(number)) {
      throw new TypeError("Every item must be a finite number");
    }

    if (number > largest) {
      largest = number;
    }
  }

  return largest;
}
~~~

This contract is a design decision for this example, not a universal rule for every largest-number problem.

## 2.5 Use a requirement checklist

~~~text
PROBLEM:
OBJECTIVE:
INPUT TYPE:
OUTPUT TYPE:
RULES:
CONSTRAINTS:
ASSUMPTIONS:
INVALID INPUT:
EDGE CASES:
MUST THE INPUT REMAIN UNCHANGED?
~~~

## Day 2 practice

1. List five edge cases for a palindrome checker.
2. Identify missing requirements in a registration form validation task.
3. Decide and justify the empty-array behaviour for an average function.
4. Explain how null differs from undefined in a function argument.
5. Identify edge cases for finding the oldest person in an array of objects.
6. Consider duplicate product IDs in a shopping cart.
7. Decide what invalid numeric values mean for a calculator.
8. Identify constraints for a function that truncates long text.
9. Consider whitespace-only strings in a name validator.
10. Explain the difference between rejecting invalid data and silently ignoring it.

**Assignment:** Analyse 30 challenges. Record at least three relevant edge cases per challenge and state any assumptions.

**Day 2 completion test:** You can identify what the prompt specifies, what it leaves unspecified, and which decisions need clarification.

---

# Day 3 — Logic building, algorithms, pseudocode, and dry runs

**Goal:** Design a correct sequence of steps before writing JavaScript.

## 3.1 What is an algorithm?

An algorithm is a finite, ordered sequence of steps that solves a defined problem. A good algorithm has clear inputs, a defined result, and a termination condition.

## 3.2 The three basic control structures

**Sequence:** Instructions execute in order.

~~~js
const price = 100;
const tax = 10;
const total = price + tax;
~~~

**Selection:** A condition chooses which path runs.

~~~js
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
~~~

**Iteration:** A loop repeats work.

~~~js
for (let i = 0; i < 3; i++) {
  console.log(i);
}
~~~

Most beginner problems combine these structures.

## 3.3 Pseudocode

Pseudocode is a language-independent description of the algorithm. It lets you check the logic without getting distracted by syntax.

Problem: Find the largest value.

~~~text
FUNCTION findLargest(numbers)
    IF numbers is empty
        RETURN null

    largest = first item

    FOR each remaining item
        IF item is greater than largest
            largest = item

    RETURN largest
END FUNCTION
~~~

## 3.4 Dry-run with a trace table

A dry run means manually following the algorithm with a sample input.

For [4, 9, 2, 15, 7]:

| Step | Current value | Largest so far |
|---:|---:|---:|
| Start | — | 4 |
| 1 | 9 | 9 |
| 2 | 2 | 9 |
| 3 | 15 | 15 |
| 4 | 7 | 15 |

Final result: 15.

A trace table exposes incorrect updates, loop boundaries, and assumptions before or during coding.

## 3.5 Recognise common algorithm patterns

| Pattern | Typical use |
|---|---|
| Accumulator | Sum or product of values |
| Counter | Count matching items |
| Search | Find a target |
| Filter | Collect matching items |
| Transformation | Convert every item |
| Frequency map | Count occurrences |
| Two pointers | Compare or process from both ends |
| Nested iteration | Compare pairs or combinations |
| Grouping | Organise records by a key |

Do not force a pattern onto a problem. First understand the required behaviour.

## Day 3 practice

Write pseudocode and a sample trace for:
1. Reverse a string.
2. Count even numbers.
3. Find the second-largest distinct number.
4. Count the frequency of each character.
5. Check whether an array contains duplicates.
6. Calculate factorial.
7. Find the first matching object by ID.
8. Merge two arrays without duplicate primitive values.
9. Group people by age category.
10. Calculate the total cost of cart items.

**Assignment:** Write pseudocode for 20 challenges. Dry-run at least five with trace tables.

**Day 3 completion test:** You can explain the algorithm step by step without relying on JavaScript syntax.

---

# Day 4 — Translate logic into Vanilla JavaScript

**Goal:** Implement a planned algorithm with appropriate language features.

## 4.1 Choose language features based on the requirement

| Need | Suitable JavaScript feature |
|---|---|
| Reusable behaviour | Function |
| Decision | if / else or switch |
| Repetition | for, while, for...of |
| Transform each item | map() |
| Keep matching items | filter() |
| Find a matching item | find() |
| Aggregate values | reduce() |
| Check membership | includes() or Set |
| Key-value lookup | Map or object |
| Handle failure | throw and try...catch |
| Asynchronous operation | Promise and async/await |

These are tools, not a checklist to use all at once. Prefer the simplest construct that clearly expresses the requirement.

## 4.2 Worked example: filter even numbers

**Prompt:** Receive an array of numbers and return only the even numbers.

**Contract for this example:** Input is an array of numbers. Return a new array. Do not mutate the original array.

**Example:** [1, 2, 3, 4, 5, 6] produces [2, 4, 6].

**Pseudocode:**
1. Create an empty result array.
2. Visit every number.
3. If remainder after division by two is zero, add it to result.
4. Return result.

**Loop implementation:**
~~~js
function getEvenNumbers(numbers) {
  const result = [];

  for (const number of numbers) {
    if (number % 2 === 0) {
      result.push(number);
    }
  }

  return result;
}
~~~

**Array method implementation:**
~~~js
function getEvenNumbers(numbers) {
  return numbers.filter(number => number % 2 === 0);
}
~~~

Both implement the same rule for valid numeric arrays. The filter version is concise; the loop version makes the iteration mechanics explicit.

## 4.3 Understand functions and contracts

A function should have:
- A meaningful name.
- Clearly understood parameters.
- A defined return value or side effect.
- A focused responsibility.
- Documented assumptions where necessary.

Do not print a value when the requirement says return it. console.log displays a value; return sends a value back to the caller.

## 4.4 Avoid premature cleverness

Readable code is usually easier to debug than compressed code. First make the correct solution. Refactor only when you can explain what the change improves.

## Day 4 practice

Implement each problem. For at least five, write both a loop-based and an array-method solution.

1. Return positive numbers.
2. Calculate an array sum.
3. Count vowels in a string.
4. Find a user by ID in an array of objects.
5. Convert names to uppercase.
6. Remove duplicate numbers.
7. Count occurrences of each word.
8. Calculate the total price of cart items.
9. Group users by role.
10. Return the first product under a specified price.

**Assignment:** Implement 15 challenges. Before each implementation, write the contract and pseudocode.

**Day 4 completion test:** Your code matches your written algorithm, and you can explain why you selected each JavaScript feature.

---

# Day 5 — Testing, debugging, and correctness

**Goal:** Prove that your implementation works beyond one happy-path example.

## 5.1 Common error categories

| Error | Meaning |
|---|---|
| Syntax error | JavaScript cannot parse the code |
| ReferenceError | A variable or reference is unavailable |
| TypeError | An operation is invalid for the value |
| Logic error | Code runs but produces an incorrect result |
| Runtime failure | Execution fails while the program is running |

## 5.2 Debug systematically

When a test fails:
1. Read the exact error or unexpected output.
2. Identify the smallest input that reproduces the failure.
3. Trace the relevant variables.
4. Check assumptions and loop boundaries.
5. Change one thing at a time.
6. Rerun the failing test and the full test set.

Do not randomly edit code until the error disappears. Find the cause.

## 5.3 Worked debugging example

Buggy implementation:
~~~js
function sum(numbers) {
  let total = 0;

  for (let i = 0; i <= numbers.length; i++) {
    total += numbers[i];
  }

  return total;
}
~~~

The loop uses <=. When i equals numbers.length, numbers[i] is undefined. Adding undefined makes total become NaN.

Corrected implementation:
~~~js
function sum(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  return total;
}
~~~

## 5.4 Test categories

- Happy path: ordinary valid input.
- Boundary: smallest or largest allowed input.
- Empty: no items or empty text.
- Invalid: wrong type or malformed value.
- Duplicate: repeated values.
- Negative and decimal: numeric edge cases.
- Mutation: verify whether original input changed.
- Regression: verify an old bug stays fixed.

## 5.5 Assertions

~~~js
function sum(numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}

console.assert(sum([1, 2, 3]) === 6, "normal input");
console.assert(sum([]) === 0, "empty input");
console.assert(sum([-2, 2]) === 0, "negative values");
console.assert(sum([1.5, 2.5]) === 4, "decimal values");
~~~

These assertions are useful checks, but a complete test suite should also validate input contracts and expected error behaviour.

## Day 5 practice

1. Debug a string reversal function.
2. Fix an off-by-one array loop.
3. Test empty and invalid input.
4. Write at least five assertions for an even-number checker.
5. Find a logic error in a duplicate-removal function.
6. Test a function with negative and decimal values.
7. Verify that a sorting function does not mutate the input if immutability is required.
8. Reproduce and fix a TypeError.
9. Test a function that receives an array of objects.
10. Explain why one passing example does not prove correctness.

**Assignment:** Select 10 solutions from Day 4. Add normal, boundary, invalid, and unusual-input tests where relevant. Fix every discovered defect.

**Day 5 completion test:** You can reproduce a failure, explain its cause, correct it, and demonstrate that the fix passes relevant tests.

---

# Day 6 — Readability, complexity, and code review

**Goal:** Improve solutions without sacrificing correctness.

## 6.1 Improve readability

Less clear:
~~~js
function f(a) {
  let x = 0;
  for (let i = 0; i < a.length; i++) x += a[i];
  return x;
}
~~~

Clearer:
~~~js
function calculateTotal(numbers) {
  let total = 0;

  for (const number of numbers) {
    total += number;
  }

  return total;
}
~~~

Meaningful names communicate intent. Consistent formatting and focused functions reduce the effort required to understand code.

## 6.2 Understand time complexity

Time complexity describes how an algorithm's work grows as input size grows.

| Complexity | Name | Typical example |
|---|---|---|
| O(1) | Constant | Array index access |
| O(log n) | Logarithmic | Binary search on sorted data |
| O(n) | Linear | One pass through an array |
| O(n log n) | Linearithmic | Efficient comparison sorting |
| O(n²) | Quadratic | Comparing every pair with nested loops |

Complexity is about growth, not a stopwatch measurement. Actual runtime also depends on input, engine, memory, and implementation details.

## 6.3 Compare solutions honestly

Searching an ordinary array with includes() and searching it with a simple loop both have O(n) worst-case time.

~~~js
const exists = numbers.includes(target);
~~~

~~~js
function contains(numbers, target) {
  for (const number of numbers) {
    if (number === target) return true;
  }

  return false;
}
~~~

The built-in method is concise. The loop is useful when custom logic is needed or when learning iteration. Do not claim one is faster without measurement and a defined workload.

## 6.4 Code review checklist

- Does the implementation satisfy the exact requirement?
- Are names meaningful?
- Is each function focused?
- Are input assumptions explicit?
- Are relevant edge cases tested?
- Is the original input mutated?
- Is the complexity reasonable for expected input sizes?
- Is there unnecessary work or duplicated logic?
- Is a simpler native JavaScript feature available?
- Can another developer understand the solution?

## Day 6 practice

1. Refactor five unclear functions.
2. Compare a loop and filter() solution.
3. Identify the complexity of a single loop.
4. Identify the complexity of nested loops over the same array.
5. Explain why binary search requires sorted data.
6. Improve a function with unclear variable names.
7. Find unnecessary repeated calculations.
8. Review a function for accidental mutation.
9. Explain the trade-off between readability and micro-optimisation.
10. Write a short code review for one previous solution.

**Assignment:** Refactor 10 previous solutions. For each, write what changed and why. Do not optimise code without a measurable or reasoned benefit.

**Day 6 completion test:** You can review your own code critically and justify a change in terms of readability, correctness, or complexity.

---

# Day 7 — Independent assessment and mini-project

**Goal:** Demonstrate the complete problem-solving process without copying a solution.

## Part A: Analyse before coding

For every assessment problem, submit:
1. Problem restatement.
2. Objective.
3. Input and output.
4. Rules and constraints.
5. Assumptions.
6. Edge cases.
7. Pseudocode.
8. Implementation.
9. Tests.
10. Complexity explanation where relevant.

## Part B: Five independent challenges

| No. | Challenge | Target difficulty |
|---:|---|---|
| 1 | Reverse a string | Easy |
| 2 | Find duplicate values in an array | Easy–Intermediate |
| 3 | Group users by their role | Intermediate |
| 4 | Calculate a shopping cart total | Intermediate |
| 5 | Build a browser task manager with localStorage | Advanced practice |

Do not read a solution first. If stuck, write down the exact point of confusion: understanding the requirement, choosing an algorithm, JavaScript syntax, or debugging.

## Part C: Mini-project — Vanilla JavaScript Task Manager

Build a browser-based task manager using HTML, CSS, and browser-native JavaScript.

**Required features:**
- Add a task.
- Edit a task.
- Delete a task.
- Mark a task complete or pending.
- Filter all, completed, and pending tasks.
- Persist tasks using localStorage.
- Validate empty or whitespace-only task names.
- Display useful feedback.
- Handle malformed stored JSON safely.
- Keep the interface usable on mobile and desktop.

**Restrictions:** No React, Vue, Angular, external packages, or third-party libraries.

**Suggested build sequence:**
1. Write the requirements and task data shape.
2. Build the static HTML structure.
3. Add task creation.
4. Render the task list from application state.
5. Add completion and deletion.
6. Add editing and filters.
7. Add localStorage persistence.
8. Handle malformed storage and invalid input.
9. Test every operation and refresh persistence.
10. Review accessibility, responsiveness, and code organisation.

Suggested task object:
~~~js
{
  id: "unique-id",
  title: "Practise array methods",
  completed: false,
  createdAt: "ISO date string"
}
~~~

Choose a reliable ID strategy and avoid using array position as a permanent task identifier.

## Final assessment rubric

| Skill | Marks |
|---|---:|
| Understanding the problem | 15 |
| Requirement and edge-case analysis | 15 |
| Algorithm and pseudocode | 15 |
| JavaScript implementation | 20 |
| Testing and debugging | 15 |
| Readability and maintainability | 10 |
| Independent explanation | 10 |
| **Total** | **100** |

Suggested interpretation:
- 90–100: Strong independent process; continue with harder challenges.
- 75–89: Good foundation; revisit the weakest skill.
- 60–74: Developing; repeat the relevant lessons and exercises.
- Below 60: Rebuild the fundamentals before increasing difficulty.

The score is a learning indicator, not a professional certification.

---

# Reusable templates

## Template 1 — Understand a question

~~~text
CHALLENGE TITLE:

1. Problem in my own words:
2. Objective:
3. Input:
4. Output:
5. Rules:
6. Constraints:
7. Unclear requirements:
8. Assumptions I will make:
~~~

## Template 2 — Plan the algorithm

~~~text
ALGORITHM PLAN:

1. What is the first step?
2. What must be repeated?
3. What condition controls decisions?
4. What data must be stored?
5. When does the algorithm stop?
6. What should be returned?
~~~

## Template 3 — Test a solution

~~~text
TEST PLAN:

Normal input:
Expected result:
Actual result:

Boundary input:
Expected result:
Actual result:

Empty input:
Expected result:
Actual result:

Invalid input:
Expected result:
Actual result:

Other edge cases:
~~~

## Template 4 — Review after solving

~~~text
SOLUTION REVIEW:

1. Does it meet the requirement?
2. Which edge cases did I test?
3. What bug did I discover?
4. Why did the bug happen?
5. How did I fix it?
6. Did I mutate the input?
7. What is the time complexity?
8. What would I improve next?
9. Can I explain the code without reading it?
~~~

# Progress tracker

Copy this checklist into your own progress notes:

- [ ] Day 1 — Understand questions; analyse 20 prompts.
- [ ] Day 2 — Requirements and edge cases; analyse 30 prompts.
- [ ] Day 3 — Algorithms and pseudocode; plan 20 prompts.
- [ ] Day 4 — Implement 15 solutions.
- [ ] Day 5 — Test and debug 10 solutions.
- [ ] Day 6 — Refactor and review 10 solutions.
- [ ] Day 7 — Complete five independent challenges and the mini-project.

## How to use this with the 2,100-question bank

Do not attempt to finish all 2,100 questions in seven days. The seven-day programme teaches the method; the challenge bank supplies long-term practice.

For every challenge:
1. Read the English prompt and Hinglish explanation.
2. Complete the question-analysis template.
3. Write examples and edge cases.
4. Plan the algorithm.
5. Implement without copying.
6. Test and review.
7. Record what you learned before moving on.

**Core rule:** Understand → Specify → Explore → Plan → Implement → Verify → Review.

**Hinglish:** Samjho → Requirements likho → Examples aur edge cases socho → Logic banao → Code likho → Test karo → Review karo.

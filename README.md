# Assignment 4: Destructuring Field Guide (MIS 233)

Individual assignment. JavaScript and TypeScript (strict). The guide itself is Markdown.

**Name:** Mehmet Mert Kaya  
**Student Number:** 20204502147

## The twelve forms

### Form 1: values by position, `const [x, y] = f()`

**Syntax:** `const [x, y] = f()`

**Example (my own data):**
```js
function getCoords() { return [34.0522, -118.2437]; }
const [lat, long] = getCoords();
console.log(lat);
```

**Output:** `34.0522`

**Use it when:** extracting values from a tuple-returning function, or any array where order matters.

**Watch out:** if the array has fewer elements than the number of variables, missing variables get `undefined`.

***

### Form 2: skip an item and collect the rest, `const [, second, ...others] = list`

**Syntax:** `const [, second, ...others] = list`

**Example (my own data):**
```js
const prices = [10, 20, 30, 40, 50];
const [, discount, ...rest] = prices;
console.log(discount, rest);
```

**Output:** `20 [ 30, 40, 50 ]`

**Use it when:** you need the second element and the rest of the items, skipping the first.

**Watch out:** the rest array includes everything after the skipped element, not before.

***

### Form 3: swap two variables, `[a, b] = [b, a]`

**Syntax:** `[a, b] = [b, a]`

**Example (my own data):**
```js
let width = 100;
let height = 200;
[height, width] = [width, height];
console.log(width, height);
```

**Output:** `200 100`

**Use it when:** you need to swap two variables without a temporary variable.

**Watch out:** the right-hand side is evaluated first, so both original values are used before assignment.

***

### Form 4: default values, `const [a = 1, b = 2] = []`

**Syntax:** `const [a = 1, b = 2] = []`

**Example (my own data):**
```js
const result1 = [];
const [a1, b1] = result1;
console.log(a1, b1);

const result2 = [5];
const [a2, b2] = result2;
console.log(a2, b2);
```

**Output:** `1 2` then `5 2`

**Use it when:** you want to ensure variables always have a value, even if the source is empty or short.

**Watch out:** default values only apply when the array is empty or the position is `undefined`, not when it's `null`.

***

## GitHub Push

This project is ready for GitHub and Moodle submission.

**GitHub:** `mert516/assignment4`
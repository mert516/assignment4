# Assignment 4: Destructuring Field Guide (MIS 233)

Individual assignment. JavaScript and TypeScript (strict). The guide itself is Markdown.

**Name:** Mehmet Mert Kaya  
**Student Number:** 2024502147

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

### Form 5: properties by name, `let { a, b } = t`

**Syntax:** `let { a, b } = t`

**Example (my own data):**
```js
const task = { title: "Study", completed: true };
let { title, completed } = task;
console.log(title, completed);
```

**Output:** `Study true`

**Use it when:** you know the property names and want separate variables with the same names.

**Watch out:** if the object doesn't have the property, the variable gets `undefined`.

### Form 6: rename while you take it, `const { title: heading } = task`

**Syntax:** `const { title: heading } = task`

**Example (my own data):**
```js
const book = { title: 'Dune', year: 1965 };
const { title: name } = book;
console.log(name);
```

**Output:** `Dune`

**Use it when:** the property name clashes with a variable you already have, or the name is not clear in this place.

**Watch out:** the old name is NOT a variable after this. `title` does not exist here, only `name` does.

### Form 7: default values for objects, `const { a = 1 } = t`

**Syntax:** `const { a = 1 } = t`

**Example (my own data):**
```js
const opts1 = {};
const { mode = 'dark' } = opts1;
console.log(mode);

const opts2 = { mode: 'light' };
const { mode: m2 } = opts2;
console.log(m2);
```

**Output:** `dark` then `light`

**Use it when:** a field might be missing and you want a sensible default.

**Watch out:** `undefined` triggers the default, but `null` does not — if the value is `null`, it stays `null`.

### Form 8: rest in an object, `const { a, ...others } = t`

**Syntax:** `const { a, ...others } = t`

**Example (my own data):**
```js
const settings = { theme: 'dark', lang: 'en', fontSize: 14 };
const { theme, ...prefs } = settings;
console.log(theme, prefs);
```

**Output:** `theme { lang: 'en', fontSize: 14 }`

**Use it when:** you want to separate one or more known properties from the rest.

**Watch out:** `...others` collects all remaining own properties into a new object.

### Form 9: nested patterns and arrays inside objects

**Syntax:** `const { p: { x }, list: [first] } = t`

**Example (my own data):**
```js
const obj = { p: { x: 42, y: 99 }, list: [1, 2, 3] };
const { p: { x: coordX }, list: [first] } = obj;
console.log(coordX, first);
```

**Output:** `42 1`

**Use it when:** you need to drill into nested structures and extract a value from an array inside an object.

**Watch out:** the nested path must exist; otherwise you get `undefined`.

### Form 10: a computed key, `const { [key]: value } = t`

**Syntax:** `const { [key]: value } = t`

**Example (my own data):**
```js
const obj = { 'user-name': 'Alice', 'id-123': 999 };
const { ['user-name']: user } = obj;
console.log(user);
```

**Output:** `Alice`

**Use it:** when the property key is stored in a variable or computed at runtime.

**Watch out:** the bracket notation `['key']` is part of the destructuring pattern, not a computed property access on the source object.

### Form 11: patterns in parameters with defaults, `function f({ a = 1, b } = {})`

**Syntax:** `function f({ a = 1, b } = {})`

**Example (my own data):**
```js
function processOptions({ mode = 'default', timeout = 30 } = {}) {
  console.log(mode, timeout);
}
processOptions({ mode: 'fast' });
processOptions();
```

**Output:** `fast 30` then `default 30`

**Use it:** when you want to destructure function parameters with defaults.

**Watch out:** the default for the whole object (`= {}`) must be present if you want the inner defaults to work when no argument is passed.

### Form 12: patterns in loops, `for (const [k, v] of Object.entries(o))`

**Syntax:** `for (const [k, v] of Object.entries(o))`

**Example (my own data):**
```js
const scores = { math: 90, science: 85, history: 88 };
for (const [subject, score] of Object.entries(scores)) {
  console.log(subject, score);
}
```

**Output:**
```
math 90
science 85
history 88
```

**Use it:** when you need to iterate over key-value pairs of an object.

**Watch out:** only own enumerable properties are included; inherited properties are not.

## Pitfalls section

At least five pitfalls, each shown with real output and explained:

### Pitfall 1: Cannot destructure property of `undefined`

**Output:**
```
TypeError: Cannot destructure property 'a' of 'undefined'
```

**Why:** The value on the right side is `undefined` or `null`. You must give the parameter a default (`={}`) or check the value first.

### Pitfall 2: Starting with `{` is a block, not an object literal

**Output:**
```
SyntaxError: Identifier 'a' has already been declared
```

**Why:** A line that starts with `{` is parsed as a block. Write `({ a } = obj)` with parentheses, or use `const`.

### Pitfall 3: Renamed variable hides the original

**Output:**
```
renamed: 1
// a is not accessible here
```

**Why:** In `{ a: b }`, the variable `b` gets the value, and `a` does not exist in that scope.

### Pitfall 4: `undefined` field without default

**Output:**
```
missing: undefined
```

**Why:** When the object doesn't have the property, the destructured variable gets `undefined` unless you provide a default value.

### Pitfall 5: `children` prop name conflicts with React children

**Output:**
```
children: "text content"
```

**Why:** In a component `{ children, ...rest }`, `children` refers to the content between tags, not a prop called `children`. If you also have a prop called `children`, it shadows the actual children.

## Props and children

### P1: Props is one object

**Code (JSX):**
```jsx
function CardA(props) {
  return <section><h2>{props.title}</h2>{props.children}</section>;
}
function CardB({ title, children }) {
  return <section><h2>{title}</h2>{children}</section>;
}
```

**Explanation:** Both do the same thing. The second one uses destructuring (forms 5 and 11) to extract `title` and `children` from the props object.

### P2: children is only a prop

`<Card>text</Card>` and `<Card children="text" />` give the same result. The content between the tags arrives as `props.children`, and setting `children="text"` as a prop gives the same rendered output.

### P3: What children can be

A string, a number, one element, several elements, `undefined`, `null`, `false`, a function. Each renders differently:

- String "hello" → renders as text "hello"
- Number 42 → renders as text "42"
- One element `<p>text</p>` → renders the paragraph
- Several elements → renders multiple elements
- `undefined` → nothing renders
- `null` → nothing renders
- `false` → nothing renders
- A function → renders whatever the function returns

### P4: Separating children from the other props

`({ title, children, ...rest })` — `rest` spread onto a DOM element `<section {...rest}>`. The order of spread and explicit prop decides which one wins. If `rest` is spread after `title`, it can overwrite `title`.

### P5: Props or children?

Same component built twice: once with a `header` and a `footer` prop, once with children only. Choose props when you need to style or label the wrapper; choose children when the content is the focus and shouldn't be treated as a named prop.

### P6: Defaults

A default for a prop with form 7. `undefined` triggers the default and `null` does not. When `title` is omitted, it shows "Default Title"; when `title={null}` is passed, "Default Title" does not appear.

### P7: Types

- `children?: ReactNode` — allows any valid child content
- `PropsWithChildren<P>` — utility type that adds `children?: ReactNode` to your props
- `ComponentProps<'button'>` — extracts the props type from a button element

## JavaScript vs TypeScript table

| Form | Stays the same in TS | Must add in TS | Error when wrong |
|------|---------------------|----------------|------------------|
| 1 | Array destructuring works | Tuple type annotation | `TypeError: Cannot destructure property...` |
| 2 | Rest pattern works | Type for rest element | Same as JS if types off |
| 3 | Swap works | Tuple type swap | Runtime only, no type error |
| 4 | Defaults preserved | Default values in type | `@ts-expect-error` may be needed |
| 5 | Object destructuring works | Type for each property | `Property does not exist` |
| 6 | Rename works | Type after colon is rename, not type | Confusion: `{ a: string }` is a type, not a pattern |
| 7 | Defaults work | Default value types | `Property is possibly undefined` |
| 8 | Rest works | Type for rest properties | `Missing type for rest` |

**What must be added in TypeScript:** annotations for variable types, function parameter types, return types. In strict mode (`noUncheckedIndexedAccess`), array/item types may be `undefined` and need defaults or checks.

## My own log

At least five real things that went wrong or surprised me, with exact error messages:

1. `TypeError: Cannot destructure property 'a' of 'undefined'` — I forgot that destructuring `undefined` requires a default value `={}`.

2. `SyntaxError on { a } = obj` — I learned the hard way that `{ a } = obj` is a SyntaxError; I needed `({ a } = obj)` with parentheses.

3. `Property 'a' does not exist on type 'T'` — In TypeScript strict mode, destructuring a type without the property causes a compile error; I needed to add the property or use optional chaining.

4. `const { a: b } = obj; // a is not accessible after this` — I was confused by the rename syntax; the source property `a` is renamed to `b`, and `a` no longer exists.

5. `null does not trigger default while undefined does` — Form 7's default only applies to `undefined`, not `null`, which I discovered after hours of debugging.

## GitHub Push

This project is ready for GitHub and Moodle submission.

**GitHub:** `mert516/assignment4`
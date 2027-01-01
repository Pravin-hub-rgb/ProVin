# Doc Interview 01 — JavaScript Interview Questions

Answer key for the self-test checklist. Every answer is interview-sized, with a pointer to the phase note that teaches it in depth. Say it out loud first, then read.

### What is JavaScript?

JavaScript is the programming language of the web. It runs in the browser through a JavaScript engine (Chrome's V8, Firefox's SpiderMonkey), and outside the browser through runtimes like Node.js. It is high-level, dynamically typed, single-threaded, and multi-paradigm (you can write procedural, object-oriented, or functional code in it). Browsers use it to make pages interactive - react to clicks, update the DOM, fetch data, and animate.

**Where it's taught:** 1.1 Intro, 1.2 History, 1.3 ECMAScript, 1.4 Engines and Runtimes.

---

### What are the different data types in JavaScript?

There are seven primitive types plus objects:

- **Primitives** (copied by value): `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`.
- **Reference types** (copied by reference): `object` - which includes plain objects, arrays, functions, dates, etc.

One famous quirk: `typeof null` returns `"object"` (a 1995 bug kept for compatibility), so use `value === null` to test for null.

```javascript
typeof "hi";        // "string"
typeof 42;          // "number"
typeof true;        // "boolean"
typeof undefined;   // "undefined"
typeof null;        // "object"  (the bug)
typeof [1, 2];      // "object"
typeof (() => {});  // "function"
```

**Where it's taught:** 3.1 The 51 vs 4 moment, 3.2 Numbers booleans and text, 3.11 Phase 3 wrap, 8.9 Symbol.

---

### What is the difference between var, let, and const?

- `var` is **function-scoped**, hoisted and initialized to `undefined`, and can be **redeclared** in the same scope. Avoid it.
- `let` is **block-scoped** (`{ }`), sits in the temporal dead zone until its declaration line, cannot be redeclared, but can be **reassigned**.
- `const` is block-scoped too, but its **binding cannot be reassigned**. The object or array it points to can still be mutated.

```javascript
var a = 1; var a = 2;        // allowed
let b = 1; // let b = 2;     // SyntaxError: redeclaration
const c = { x: 1 };
c.x = 2;                     // allowed - mutation, not reassignment
// c = {};                   // TypeError - reassignment not allowed
```

**Where it's taught:** 2.2 var let const, 2.3.1 Three problems with var, 2.5 Reassignment vs redeclaration, 2.6 TDZ and hoisting.

---

### What is the difference between the == and === operators?

`==` (loose equality) **coerces** types before comparing, which produces surprising results: `"5" == 5` is true, `null == undefined` is true, `0 == false` is true. `===` (strict equality) compares both value **and type** with no coercion, so `"5" === 5` is false. The rule in real code: always use `===` (and `!==`) unless you have a deliberate reason.

```javascript
5 == "5";    // true  - string coerced to number
5 === "5";   // false - different types
0 == false;  // true
0 === false; // false
```

**Where it's taught:** 3.5 Loose vs strict equality.

---

### What is the difference between null and undefined?

`undefined` means a value was **never assigned** - JavaScript's default for a declared-but-empty variable, a missing function argument, or a missing object property. `null` is an **intentional "empty" value** the programmer assigns to say "there is deliberately nothing here". Both are falsy, `null == undefined` is true (loose), but `null === undefined` is false, and `typeof` differs (`"object"` vs `"undefined"`).

```javascript
let a;
console.log(a);          // undefined
const user = null;       // intentionally no user yet
```

**Where it's taught:** 4.13 Empty values and converting.

---

### How do you check the type of a variable in JavaScript?

Use the `typeof` operator, placed before the value. It returns a lowercase string: `"string"`, `"number"`, `"boolean"`, `"undefined"`, `"object"`, `"function"`, `"symbol"`, `"bigint"`. Two caveats: `typeof null` is `"object"` (the old bug), and arrays also report `"object"` - use `Array.isArray(value)` for arrays, and `value === null` for null.

```javascript
typeof 42;              // "number"
typeof "x";             // "string"
typeof undefined;       // "undefined"
Array.isArray([1, 2]);  // true
```

**Where it's taught:** 3.1 The 51 vs 4 moment.

---

### What is the difference between global variables and local variables?

A **global** variable is declared outside any function or block and is accessible everywhere (in browsers it becomes a property of `window` when declared with `var`). A **local** variable is declared inside a function (or block with `let`/`const`) and only exists there. JavaScript resolves names by walking **up the scope chain**: local first, then outer scopes, then global - but code in an outer scope cannot see a function's locals.

```javascript
const app = "shop";          // global
function cart() {
  let total = 0;             // local to cart
  return total + app;        // can read the outer global
}
// total is not reachable here
```

**Where it's taught:** 2.4 Scope.

---

### What are functions in JavaScript?

Functions are reusable blocks of code that take inputs (parameters), do work, and optionally return a value. In JavaScript functions are **first-class values**: they can be stored in variables, passed as arguments, and returned from other functions. The three common forms are function declarations, function expressions, and arrow functions.

```javascript
function add(a, b) { return a + b; }   // declaration
const sub = function (a, b) { return a - b; }; // expression
const mul = (a, b) => a * b;           // arrow
```

**Where it's taught:** 4.1 Functions write it once, 4.6 Three ways to write a function.

---

### What are arrow functions, and how are they different from regular functions?

Arrow functions (`() => {}`) are shorter syntax, but the important difference is **`this`**: an arrow function does not get its own `this` - it borrows `this` from the surrounding (lexical) scope. They also have no `arguments` object of their own and cannot be used as constructors with `new`. If the body is one expression, it is returned implicitly.

```javascript
const double = (n) => n * 2;

const timer = {
  seconds: 0,
  start() {
    setInterval(() => { this.seconds++; }, 1000); // arrow keeps timer's this
  }
};
```

**Where it's taught:** 4.6 Three ways to write a function, 7.6 The this keyword.

---

### What is the difference between function scope, block scope, and lexical scope?

- **Function scope:** variables declared with `var` inside a function are visible throughout that function, even before their declaration line.
- **Block scope:** `let` and `const` are visible only inside the nearest `{ }` block (if, for, while, plain blocks).
- **Lexical scope:** a function can access variables from the scope where it was **written**, not where it is called. Inner functions see outer variables; outer functions cannot see inner ones.

**Where it's taught:** 2.4 Scope, 7.1 The box the engine builds.

---

### What is hoisting in JavaScript?

Hoisting is the engine's behavior of moving declarations to the top of their scope before execution. Function declarations are hoisted **fully** (you can call them before their line). `var` declarations are hoisted and initialized to `undefined` (so the name exists but the value does not). `let` and `const` are hoisted too, but stay in the **temporal dead zone** until the declaration line - accessing them early throws a `ReferenceError`.

```javascript
sayHi();            // works - function declaration hoisted
console.log(x);     // undefined - var hoisted without value
var x = 5;
// console.log(y);  // ReferenceError - TDZ
let y = 10;
```

**Where it's taught:** 2.6 TDZ and hoisting.

---

### What are default parameters in JavaScript functions?

Default parameters let a parameter take a preset value when the argument is `undefined` (not passed). Only `undefined` triggers the default - `null`, `0`, `false`, and `""` are real values and are kept.

```javascript
function greet(name = "guest") { return "Hi " + name; }
greet();        // "Hi guest"
greet("Asha");  // "Hi Asha"
greet(null);    // "Hi null" - null is a value, default not used
```

**Where it's taught:** 4.15 Math and default parameters.

---

### What are rest parameters and the spread operator?

They are the same three dots `...` doing opposite jobs. **Rest** gathers several arguments/items into one array (in function parameters or destructuring). **Spread** expands an array or object into individual items (in calls, arrays, or object copies).

```javascript
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); } // rest
sum(1, 2, 3);                                   // 6

const a = [1, 2];
const b = [...a, 3];                            // spread -> [1, 2, 3]
const copy = { ...{ x: 1 }, y: 2 };            // { x: 1, y: 2 }
```

**Where it's taught:** 4.11 Destructuring spread and rest.

---

### What is a closure in JavaScript? Explain with an example.

A closure is a function that remembers the variables from the scope where it was created, even after that outer function has finished. It gives you private state and configured functions.

```javascript
function counter() {
  let count = 0;                       // private - not reachable from outside
  return function () { return ++count; };
}
const next = counter();
next(); // 1
next(); // 2 - count survives between calls
```

**Where it's taught:** 7.2 Closures, 7.3 Closure projects.

---

### What is the difference between synchronous and asynchronous code?

Synchronous code runs line by line, and a slow line blocks everything after it. Asynchronous code lets slow work (timers, network requests, file reads) run in the background while the rest of the script continues; the result is handled later through a callback, promise, or `await`. JavaScript is single-threaded, so async is about scheduling, not parallel threads.

```javascript
console.log("start");
setTimeout(() => console.log("later"), 1000);
console.log("end");   // start, end, later
```

**Where it's taught:** 7.12 Async.

---

### What are some commonly used array methods in JavaScript?

- Add/remove ends: `push`, `pop`, `shift`, `unshift`.
- Add/remove anywhere: `splice`; copy a range: `slice`.
- Transform/query: `map`, `filter`, `reduce`, `forEach`, `find`, `some`, `every`, `includes`, `indexOf`.
- Order/combine: `sort`, `reverse`, `join`, `concat`.

```javascript
[1, 2, 3].map(n => n * 2);        // [2, 4, 6]
[1, 2, 3, 4].filter(n => n > 2);  // [3, 4]
[1, 2, 3].reduce((a, b) => a + b, 0); // 6
```

**Where it's taught:** 4.5 The array toolkit, 4.10 Filter map and reduce.

---

### What is the difference between map(), forEach(), and filter()?

- `map()` returns a **new array of the same length**, transforming each item.
- `filter()` returns a **new array with only the items that pass** a test (subset).
- `forEach()` runs a function on each item for **side effects** and returns `undefined` - it does not build a new array.

```javascript
const nums = [1, 2, 3];
nums.map(n => n * 2);      // [2, 4, 6]
nums.filter(n => n > 1);   // [2, 3]
nums.forEach(n => console.log(n)); // logs 1 2 3, returns undefined
```

**Where it's taught:** 4.10 Filter map and reduce, 4.19 Loops and grid arrays.

---

### What is the difference between reduce() and map()?

`map` transforms each item one-to-one and gives back an array of the same length. `reduce` collapses the whole array into **one value** (a number, object, or even another array) using an accumulator. If the result is still an array of the same length, `map` is the clearer tool.

```javascript
[1, 2, 3].map(n => n * 10);                 // [10, 20, 30]
[1, 2, 3].reduce((sum, n) => sum + n, 0);   // 6
```

**Where it's taught:** 4.10 Filter map and reduce.

---

### What is the difference between slice() and splice()?

`slice(start, end)` is **non-mutating**: it copies a range (end index excluded) and returns the new array. `splice(start, deleteCount, ...items)` **mutates** the original array - it removes, replaces, or inserts items in place and returns the removed items. The same names exist for strings (`slice`), which never mutate.

```javascript
const a = [1, 2, 3, 4];
a.slice(1, 3);   // [2, 3]; a unchanged
a.splice(1, 2);  // removes [2, 3]; a is now [1, 4]
```

**Where it's taught:** 4.5 The array toolkit (splice), 4.14 Strings (slice vs splice).

---

### What is the difference between push(), pop(), shift(), and unshift()?

They add/remove at the two ends:

- `push(x)` adds to the **end**, returns new length.
- `pop()` removes from the **end**, returns the removed item.
- `unshift(x)` adds to the **start**, returns new length.
- `shift()` removes from the **start**, returns the removed item.

`push`/`pop` are fast; `shift`/`unshift` re-index the whole array.

**Where it's taught:** 4.5 The array toolkit.

---

### How do you remove duplicates from an array in JavaScript?

The shortest way is a `Set` (which stores unique values) spread back into an array:

```javascript
const nums = [1, 2, 2, 3, 3, 3];
const unique = [...new Set(nums)];   // [1, 2, 3]
```

An older approach uses `filter` with `indexOf`:

```javascript
const unique2 = nums.filter((n, i) => nums.indexOf(n) === i);
```

For arrays of objects, dedupe by a key (e.g. `id`) with a `Map` or a seen-object.

**Where it's taught:** 4.17 Freeze delete Set and Map.

---

### How do you find the largest number in an array?

Spread the array into `Math.max`:

```javascript
const nums = [40, 90, 65];
Math.max(...nums);   // 90
```

Without spread (or for very large arrays), use `reduce`: `nums.reduce((a, b) => a > b ? a : b)`. Sorting descending and reading index `0` also works but mutates (copy first with `[...nums]`).

**Where it's taught:** 4.15 Math and default parameters.

---

### How do you find the second largest number in an array?

First decide the duplicate rule: "second largest **distinct** value" means `[90, 90, 65]` gives `65`, not `90`.

Quick way (small arrays):

```javascript
const second = [...new Set(nums)].sort((a, b) => b - a)[1] ?? null;
```

Interview-favorite one-pass way (track the top two, O(n)):

```javascript
function secondLargest(arr) {
  let first = -Infinity, second = -Infinity;
  for (const n of arr) {
    if (n > first) { second = first; first = n; }
    else if (n < first && n > second) { second = n; } // n === first skipped: duplicates
  }
  return second === -Infinity ? null : second;
}
secondLargest([40, 90, 65, 90]); // 65
secondLargest([5, 5]);            // null - no second distinct value
```

**Where it's taught:** built from the max/min pattern in 4.15 and the one-pass loop style of 4.19.

---

### How do you find the smallest number in an array?

Spread into `Math.min`:

```javascript
Math.min(...[40, 90, 65]);   // 40
```

Or `reduce((a, b) => a < b ? a : b)`.

**Where it's taught:** 4.15 Math and default parameters.

---

### How do you find the second smallest number in an array?

Mirror the largest algorithm with the comparisons flipped:

```javascript
function secondSmallest(arr) {
  let first = Infinity, second = Infinity;
  for (const n of arr) {
    if (n < first) { second = first; first = n; }
    else if (n > first && n < second) { second = n; }
  }
  return second === Infinity ? null : second;
}
secondSmallest([40, 90, 65]); // 65
```

Or: `[...new Set(arr)].sort((a, b) => a - b)[1] ?? null`.

**Where it's taught:** built from the min pattern in 4.15 and one-pass loops in 4.19.

---

### What are objects in JavaScript?

Objects are collections of **keyed** properties (`name: value`), the main way to group related data and behavior. Keys are strings (or Symbols); values can be anything, including functions (then called methods). Objects are reference types - copying a variable copies the address, not the object.

```javascript
const user = { name: "Asha", age: 22, greet() { return "Hi " + this.name; } };
user.name;      // "Asha"
user["age"];    // 22
```

**Where it's taught:** 4.2 Arrays and objects.

---

### How do you create objects in JavaScript?

Several ways, from simplest to blueprint:

```javascript
const a = { name: "Asha" };                       // 1. object literal
const b = new Object(); b.name = "Ravi";          // 2. new Object
function User(name) { this.name = name; }         // 3. constructor function
const c = new User("Meena");
class Admin extends User { constructor(n) { super(n); } } // 4. class
const d = Object.create(somePrototype);           // 5. Object.create (advanced)
```

**Where it's taught:** 4.2 Arrays and objects (literal), 7.9 OOP (constructor functions, classes).

---

### What is object destructuring?

Destructuring unpacks properties from objects (or items from arrays) into variables in one line. You can rename, set defaults, and nest.

```javascript
const user = { name: "Asha", age: 22 };
const { name, age, city = "Pune" } = user;   // name "Asha", age 22, city "Pune"

const [first, second] = [10, 20];            // array destructuring
```

**Where it's taught:** 4.11 Destructuring spread and rest.

---

### What are getters and setters in JavaScript objects?

Getters (`get`) and setters (`set`) let a function run when a property is **read** or **assigned**, while the call site looks like a normal property. Getters compute derived values; setters validate or transform input.

```javascript
class User {
  constructor(first, last) { this.first = first; this.last = last; }
  get fullName() { return this.first + " " + this.last; }
  set fullName(value) { [this.first, this.last] = value.split(" "); }
}
const u = new User("Asha", "Rao");
u.fullName;            // "Asha Rao" - no brackets
u.fullName = "Ravi K"; // setter splits and stores
```

**Where it's taught:** no dedicated phase note - the full syntax and example are above; class/constructor context in 7.9 OOP.

---

### What are constructor functions?

A constructor function is a normal function intended to be called with `new`. With `new`, the engine creates a fresh empty object, sets `this` to it, runs the function to fill it, and returns the object. Shared methods are put on the constructor's `prototype` so all instances share one copy. Classes are modern syntax over this same machinery.

```javascript
function User(name) { this.name = name; }
User.prototype.sayHi = function () { return "Hi " + this.name; };
const u = new User("Asha");
```

**Where it's taught:** 7.9 OOP.

---

### What is the difference between an object and an array?

An **array** is an ordered, indexed list optimized for sequence data - items are accessed by numeric index and it has `length` and array methods (`map`, `push`, `sort`). An **object** is an unordered (in use) collection of named key-value pairs, optimized for labeled data. In JavaScript arrays are themselves objects (`typeof [] === "object"`), but they inherit array methods and maintain length/index behavior. Use an array for a list of similar items; use an object for one entity with named fields.

**Where it's taught:** 4.2 Arrays and objects.

---

### What are callbacks in JavaScript?

A callback is a function passed as an argument to another function, to be called later - after an event, a timer, or data arrives. It is the basic tool for saying "do this when that finishes".

```javascript
function greet(name, done) {
  console.log("Hello " + name);
  done();
}
greet("Asha", () => console.log("finished"));
```

**Where it's taught:** 4.8 Callbacks and pure functions, 7.12 Async.

---

### What is the difference between callbacks and promises?

Callbacks hand control to another function (inversion of control) and nested callbacks create the "pyramid of doom" / callback hell, with error handling repeated at every level. Promises are objects representing a future result; they chain with `.then`/`.catch`, compose with `Promise.all`, and route errors to one catch. `async/await` lets you write promise code that looks synchronous.

**Where it's taught:** 7.12 Async.

---

### What is a promise, and what are its different states?

A promise is an object representing the eventual result of an asynchronous operation. It is always in one of three states:

- **pending** - still waiting;
- **fulfilled** - completed successfully with a value;
- **rejected** - failed with a reason.

Once fulfilled or rejected it is **settled** and cannot change state. You consume it with `.then()` (success), `.catch()` (failure), and `.finally()` (cleanup either way).

**Where it's taught:** 7.12 Async.

---

### What is the difference between `.then()` and `.catch()` in promises?

`.then(onFulfilled)` handles the success value and returns a new promise, which is what makes chaining possible. `.catch(onRejected)` handles a rejection or any error thrown earlier in the chain - one catch at the end can cover many steps. `.then` can also take a second argument for errors, but `.catch` is the readable standard.

```javascript
fetch("/user")
  .then(res => res.json())
  .then(user => console.log(user.name))
  .catch(err => console.error("something failed:", err));
```

**Where it's taught:** 7.12 Async.

---

### What are async and await in JavaScript?

`async` marks a function that always returns a promise and allows `await` inside it. `await` pauses that function until the promise settles, then gives back its resolved value (or throws if rejected). Errors are handled with ordinary `try/catch`. It is syntax over promises, not a new async model.

```javascript
async function load() {
  try {
    const res = await fetch("/user");
    const user = await res.json();
    console.log(user.name);
  } catch (err) {
    console.error("load failed", err);
  }
}
```

**Where it's taught:** 7.12 Async.

---

### What is the difference between Promise.all() and Promise.race()?

Both take an array of promises. `Promise.all` waits for **all** to fulfill and returns an array of results in order; if **any** rejects, the whole thing rejects immediately (fail-fast). `Promise.race` settles as soon as the **first** promise settles - fulfilled or rejected - useful for timeouts. Related: `Promise.allSettled` waits for all and reports each status (never rejects), and `Promise.any` resolves on the first success.

```javascript
await Promise.all([loadUser(), loadCart()]);      // both needed
await Promise.race([fetchData(), timeout(3000)]);  // first to settle wins
```

**Where it's taught:** 7.13 Promise combinators.

---

### What is the difference between setTimeout() and setInterval()?

`setTimeout(fn, ms)` runs the function **once** after the delay. `setInterval(fn, ms)` runs it **repeatedly** every `ms` until cleared with `clearInterval`. Both return an id used to cancel (`clearTimeout` / `clearInterval`). For repeating work that itself takes time, a recursive `setTimeout` is often preferred because it schedules the next run after the previous finishes.

**Where it's taught:** 5.14 Timers.

---

### What is callback hell?

Callback hell is the deeply nested "pyramid" shape created when each asynchronous step is written as a callback inside the previous one. It is hard to read, error handling repeats, and changes are risky.

```javascript
getUser(id, user =>
  getOrders(user, orders =>
    getOrderDetails(orders[0], details => { /* ... */ })
  )
);
```

Fixes: flatten with promise `.then` chains, use `async/await` with `try/catch`, and split steps into named functions.

**Where it's taught:** 7.12 Async.

---

### What is the DOM (Document Object Model) in JavaScript?

The DOM is the browser's live, tree-shaped representation of an HTML document: every element, attribute, and text node is an object JavaScript can read and change. The root is `document`. Changing a DOM node updates what is rendered. The DOM is an API the browser gives JavaScript - it is not part of the JavaScript language itself.

**Where it's taught:** 5.1 The live DOM tree.

---

### What is the difference between innerHTML, innerText, and textContent?

- `innerHTML` reads/sets the **HTML markup** inside an element - strings are parsed as elements. Convenient but dangerous with user input (XSS).
- `textContent` reads/sets **all text nodes** inside, including hidden ones, as plain text - setting it never creates elements (safe).
- `innerText` is similar to `textContent` but respects rendered styling (it skips `display:none` content) and triggers layout, so it is slower.

```javascript
el.innerHTML = "<b>Hi</b>";   // creates a <b>
el.textContent = "<b>Hi</b>"; // shows the literal characters <b>Hi</b>
```

**Where it's taught:** 5.3 The text trio.

---

### What is the difference between document.querySelector() and document.getElementById()?

`getElementById("title")` selects one element by its **id** (no `#`), and is very fast. `querySelector("#title")` accepts any **CSS selector** (id, class, tag, combinations) and returns the **first** match; `querySelectorAll` returns all matches as a NodeList. Modern code usually standardizes on `querySelector` / `querySelectorAll` for flexibility.

**Where it's taught:** 5.2 Selecting elements.

---

### What are JavaScript events? Explain the following events with a brief description:

Events are signals the browser fires when something happens (a click, a key, a submit, data arriving). You listen with `addEventListener(eventName, handler)` rather than the old `onclick="..."` attributes, because you can attach multiple handlers and keep HTML/JS separate.

- **click** - a pointer press-and-release on an element.
- **change** - a form control's value is committed (a select chosen, a checkbox toggled, a file picked; for text inputs usually on blur).
- **input** - fires on **every keystroke/value change** (live search, character counters).
- **mouseover / mouseout** - pointer enters/leaves an element **or its children** (they bubble). The modern preferred pair is `mouseenter` / `mouseleave`, which do not re-fire when moving across child elements.
- **submit** - a form is submitted (button or Enter); call `event.preventDefault()` to stop the page reload and handle it in JS.

**Where it's taught:** 5.7 Events fundamentals, 5.8 Common events, 5.11 Forms and the submit event.

---

### What is the difference between localStorage, sessionStorage, and cookies?

- **localStorage:** ~5 MB, stays until explicitly cleared, never sent to the server automatically.
- **sessionStorage:** same API and size, but scoped to **one tab session** - gone when the tab closes; a duplicate tab starts its own copy.
- **Cookies:** ~4 KB, have an expiry (`max-age`), and are **sent to the server automatically on every request** to that site.

All three are string storage (JSON for objects). Pick by lifetime, size, and whether the server needs the data.

**Where it's taught:** 6.1–6.6 Storage and Projects, especially 6.4 Session storage, 6.5 Cookies, 6.6 Choosing the shelf.

---

### What is the difference between sessions and cookies?

A **cookie** is small data stored in the browser and sent with every request. A **server session** is the server's memory of a logged-in user: after login the server creates a session record (who the user is, expiry) and sends the browser a **session ID** inside a cookie; the browser returns that ID cookie on later requests, and the server looks up the session. So the cookie often holds only the ID, while the real session data lives on the server.

Do not confuse this with `sessionStorage` - that is a browser-only per-tab shelf and has nothing to do with server login sessions.

**Where it's taught:** 6.5 Cookies (the stateless-server problem and session ID flow).

---

### What is the difference between fetch() and Axios?

`fetch` is the **built-in** browser API (also in modern Node) for HTTP requests; Axios is a **third-party library** built on `XMLHttpRequest` (and adapters), installed via npm.

- **JSON:** fetch returns a response whose body you parse with `res.json()`; Axios parses JSON automatically into `res.data`.
- **Error handling:** fetch only rejects on network failure - HTTP 404/500 still resolve, so check `res.ok`; Axios rejects on non-2xx status codes.
- **Extras:** Axios has request/response interceptors, built-in timeouts, and automatic transforms; with fetch you add those yourself (e.g. `AbortController` for timeouts).
- **Cost:** fetch needs no dependency and is the web standard; Axios adds a package.

**Where it's taught:** 7.14 Fetch and the random-user card.

---

### Explain the following ES6 features with examples:

**Rest operator** - gathers remaining items into an array:

```javascript
const [first, ...rest] = [10, 20, 30]; // first 10, rest [20, 30]
function f(...args) { return args.length; }
```

**Spread operator** - expands an iterable into individual items:

```javascript
const a = [1, 2];
const b = [...a, 3];                 // [1, 2, 3]
const merged = { ...{ x: 1 }, y: 2 }; // { x: 1, y: 2 }
```

**Arrow functions** - shorter function syntax with lexical `this` and optional implicit return:

```javascript
const square = n => n * n;
[1, 2, 3].map(n => n * 2); // [2, 4, 6]
```

**Where it's taught:** rest/spread in 4.11 Destructuring spread and rest; arrow functions in 4.6 Three ways to write a function.

---

## Predict the Output — JavaScript Code Tracing

Read each snippet and write the output/order **before** opening the trace. These drill the mechanics interviews love: the event loop, closures, coercion, hoisting, and references.

### J1 — Sync, microtask (promise), macrotask (timeout) order

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
```

<details>
<summary>Trace & answer</summary>

1. Synchronous code runs first: `1`, then `4`.
2. The promise `.then` is a **microtask** — it runs after the current script, before timers: `3`.
3. The `setTimeout` callback is a **macrotask** — last: `2`.

**Output:** `1 4 3 2`.

📖 Lesson: 7.12 Async, 8.7 Call stack Web APIs event loop.

</details>

### J2 — `var` in a loop with delayed callbacks

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

<details>
<summary>Trace & answer</summary>

`var` is function-scoped, so there is **one** `i` shared by all three callbacks. The loop finishes first, leaving `i = 3`; then every callback prints that same `3`.

**Output:** `3 3 3`.

With `let`, each iteration gets a fresh binding, so the output is `0 1 2`. The classic fix in old code is an IIFE per iteration.

📖 Lesson: 2.3.1 Three problems with var, 7.2 Closures.

</details>

### J3 — Method call vs detached method

```javascript
const obj = {
  x: 10,
  getX() { return this.x; },
  getXArrow: () => this.x
};
console.log(obj.getX());
console.log(obj.getXArrow());
```

<details>
<summary>Trace & answer</summary>

1. `obj.getX()` is called as `obj.getX()` — the call site sets `this` to `obj`, so `this.x` is `10`.
2. The arrow function has **no own `this`**; it borrows the surrounding scope's `this`. At the top level of a script/module that is not `obj` (it is `window` in a classic script, `undefined` in a module), where `x` is not defined.

**Output:** `10` then `undefined`.

📖 Lesson: 7.6 The this keyword.

</details>

### J4 — Coercion with `+`

```javascript
console.log([] + []);
console.log([] + {});
console.log(true + false);
console.log(5 + null);
```

<details>
<summary>Trace & answer</summary>

- `[] + []` → both arrays convert to `""` → **`""`** (empty string).
- `[] + {}` → `"" + "[object Object]"` → **`"[object Object]"`**.
- `true + false` → `1 + 0` → **`1`**.
- `5 + null` → `null` coerces to `0` → **`5`**.

The `+` operator prefers string concatenation when either side is a string/object; otherwise numeric addition.

📖 Lesson: 3.3 Arithmetic and unary operators, 3.5 Loose vs strict equality.

</details>

### J5 — Hoisting: `var` vs the temporal dead zone

```javascript
console.log(a);
var a = 1;
console.log(a);
```

<details>
<summary>Trace & answer</summary>

`var a` is hoisted and initialized to `undefined`, so the first log works and prints `undefined`; after the assignment the second prints `1`.

**Output:** `undefined`, `1`.

The same code with `let a` would throw `ReferenceError: Cannot access 'a' before initialization` — `let` is hoisted but stays in the TDZ until its declaration line.

📖 Lesson: 2.6 TDZ and hoisting.

</details>

### J6 — Chained promises vs an already-queued microtask

```javascript
Promise.resolve()
  .then(() => console.log("p1"))
  .then(() => console.log("p2"));
Promise.resolve().then(() => console.log("p3"));
console.log("sync");
```

<details>
<summary>Trace & answer</summary>

1. Sync first: `sync`.
2. Microtask queue starts with the first `.then` of chain A and the `.then` of chain B: run `p1`, which queues `p2`'s callback.
3. The queue already contains B's `p3`, so it runs next; only then does the newly queued `p2` run.

**Output:** `sync p1 p3 p2`.

📖 Lesson: 7.12 Async (microtask vs macrotask).

</details>

### J7 — Reference sharing through assignment

```javascript
const a = { n: 1 };
const b = a;
b.n = 2;

const arr1 = [1, 2];
const arr2 = arr1;
arr2.push(3);

console.log(a.n, arr1);
```

<details>
<summary>Trace & answer</summary>

Objects and arrays are reference types: `b` and `a` point to the same object, `arr2` and `arr1` to the same array. Mutating through one name is visible through the other.

**Output:** `2 [1, 2, 3]`.

Reassignment (`b = {}`) would not affect `a`; only shared mutation does.

📖 Lesson: 4.3 References one object many names, 4.4 Copying the tools.

</details>

### J8 — Loose vs strict equality on the tricky pairs

```javascript
console.log(null == undefined);
console.log(null === undefined);
console.log(0 == "");
console.log(0 === "");
console.log(NaN == NaN);
```

<details>
<summary>Trace & answer</summary>

- `null == undefined` → **true** (special loose-equality rule); strict → **false** (different types).
- `0 == ""` → **true** (`""` coerces to `0`); strict → **false**.
- `NaN == NaN` → **false** by definition (use `Number.isNaN`).

**Output:** `true false true false false`.

📖 Lesson: 3.5 Loose vs strict equality.

</details>

### J9 — Non-mutating array chain

```javascript
const nums = [1, 2, 3, 4];
const result = nums.filter((n) => n % 2 === 0).map((n) => n * 10);
console.log(result);
console.log(nums);
```

<details>
<summary>Trace & answer</summary>

`filter` keeps evens `[2, 4]`; `map` multiplies → `[20, 40]`. Both return **new** arrays and leave the original untouched.

**Output:** `[20, 40]` then `[1, 2, 3, 4]`.

📖 Lesson: 4.10 Filter map and reduce.

</details>

### J10 — `await` yields before the rest of the function

```javascript
async function run() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}
run();
console.log("C");
```

<details>
<summary>Trace & answer</summary>

1. `run()` starts synchronously: `A`.
2. `await` pauses the function and schedules the rest (`B`) as a microtask; `run()` returns a pending promise.
3. The caller continues: `C`.
4. After the current script, the microtask resumes `run`: `B`.

**Output:** `A C B`.

📖 Lesson: 7.12 Async (async/await).

</details>

# Module 3: JavaScript Core

**Level:** Beginner to lower-intermediate
**Goal:** Master the "what does this print?" and "what is wrong with this code?" questions.

---

## Lesson 3.1: `parseInt` vs `Number` (the OYO scenario)

### Concept
`Number(x)` converts the **whole** string or gives `NaN`. `parseInt(x)` reads digits from the left and **stops at the first character that is not a digit**. It is for extracting, not converting.

### Interview scenario (asked at OYO, per the reel)
> "We use `parseInt("1,234")` to convert a string to a number. Is that correct?"

### Common wrong answer
"Yes, parseInt converts strings to numbers."

### Strong answer
It is wrong. `parseInt("1,234")` returns `1` because it stops at the comma. To convert correctly, first remove the commas with `replaceAll`, then use `Number`.

### Code example
<!-- file: 03-javascript/parseint-vs-number.js -->
```js
// Run with: node parseint-vs-number.js
console.log(parseInt("1,234"));        // 1      (stops at the comma)
console.log(Number("1,234"));          // NaN    (whole string is not a valid number)

const cleaned = "1,234".replaceAll(",", "");
console.log(Number(cleaned));          // 1234   (correct)

console.log(parseInt("12px"));         // 12     (useful for extracting)
console.log(Number("12px"));           // NaN    (strict)
console.log(Number(""));               // 0      (surprise: empty string becomes 0)
console.log(parseInt("08", 10));       // 8      (always pass the radix, 10)
console.log(parseInt(0.0000005));      // 5      (classic gotcha: it first converts to "5e-7")
```

### Key takeaways
- Converting a clean string: `Number()`. Extracting a leading number like `"12px"`: `parseInt()` with radix 10.
- For money and locale formats, clean the string first or use `Intl.NumberFormat` for display.

### Try it yourself
Write `toNumber(str)` that handles `"1,234.50"` and returns `NaN` for junk like `"12abc"`.

---

## Lesson 3.2: `var`, `let`, `const`, and closures in loops

### Concept
`var` is function-scoped, `let` and `const` are block-scoped. A **closure** is a function that remembers the variables around it.

### Interview scenario
> "What does this print?" (setTimeout inside a `var` loop.)

### Strong answer
With `var` there is only one `i` shared by all callbacks. By the time the timers fire, the loop is finished and `i` is `3`, so it prints `3 3 3`. With `let`, every iteration gets its own `i`, so it prints `0 1 2`.

### Code example
<!-- file: 03-javascript/closures-in-loops.js -->
```js
// Run with: node closures-in-loops.js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0);   // 3, 3, 3
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0);   // 0, 1, 2
}

// Old fix (before let): wrap in a function so each call has its own copy
for (var k = 0; k < 3; k++) {
  ((copy) => setTimeout(() => console.log("iife:", copy), 0))(k);   // 0, 1, 2
}
```

### Key takeaways
- Default to `const`, use `let` when you must reassign, avoid `var`.
- Closures are why React hooks can have "stale" values (Module 5).

### Try it yourself
Explain out loud why the callbacks run after the loop ends. (Hint: next lesson.)

---

## Lesson 3.3: `this`

### Concept
`this` depends on **how a function is called**, not where it is written. Arrow functions do not have their own `this`, they use the one from the surrounding code.

### Interview scenario
> "Why is `this.prefix` undefined inside this `forEach` callback?"

### Strong answer
A regular function passed as a callback is called without an object, so `this` is not your object (it is `undefined` in strict mode and modules, or the global object otherwise). Use an arrow function, which keeps the outer `this`.

### Code example
<!-- file: 03-javascript/this-keyword.js -->
```js
"use strict";
// Run with: node this-keyword.js
const list = {
  prefix: "Item",
  items: [1, 2],

  brokenPrint() {
    this.items.forEach(function (n) {
      try {
        console.log(this.prefix + n);
      } catch (e) {
        console.log("Broken:", e.message);   // this is undefined in strict mode
      }
    });
  },

  fixedPrint() {
    this.items.forEach((n) => console.log(this.prefix + n)); // Item1, Item2
  },
};

list.brokenPrint();
list.fixedPrint();

const detached = list.fixedPrint;
// detached();  // would fail: calling without the object loses `this`
const bound = list.fixedPrint.bind(list);
bound();         // works: bind fixes `this` forever
```

### Key takeaways
- Ask: "How was this function *called*?"
- Arrow function in callbacks, `bind` when passing methods around.

### Try it yourself
Attach `list.fixedPrint` to a button click handler and see what `this` becomes.

---

## Lesson 3.4: The event loop: "what is the output?"

### Concept
JavaScript runs one thing at a time. Slow things (timers, network) are handed to the browser and their callbacks wait in queues:
1. Run the current synchronous code to the end.
2. Run **all microtasks** (promise `.then`, `await` continuations, `queueMicrotask`).
3. Run **one macrotask** (`setTimeout`, events), then go back to step 2.

### Interview scenario
> "What is the output order?" (A mix of `console.log`, `setTimeout`, and promises. This kind of question fails many candidates.)

### Strong answer
Walk through it step by step: sync first, then microtasks, then timers, even a `setTimeout` of 0.

### Code example
<!-- file: 03-javascript/event-loop.js -->
```js
// Run with: node event-loop.js
console.log("1 start");

setTimeout(() => console.log("5 timeout (macrotask)"), 0);

Promise.resolve().then(() => console.log("3 promise (microtask)"));

(async () => {
  console.log("2 async function starts (still synchronous)");
  await null;
  console.log("4 after await (microtask)");
})();

console.log("2b end of script");

// Expected order:
// 1 start
// 2 async function starts (still synchronous)
// 2b end of script
// 3 promise (microtask)
// 4 after await (microtask)
// 5 timeout (macrotask)
```

### Key takeaways
- Order: sync, then microtasks, then macrotasks.
- Code before the first `await` in an async function runs synchronously.
- Heavy synchronous work blocks everything (clicks, rendering). That is why the 10,000-row render freezes the page.

### Try it yourself
Add a second `setTimeout` and a second `.then`. Predict the order before running.

---

## Lesson 3.5: Debounce and throttle

### Concept
- **Debounce:** wait until the user *stops* doing something for N ms, then run once. (Search box.)
- **Throttle:** run at most once every N ms while something keeps happening. (Scroll, resize.)

### Interview scenario
> "A search box calls the API on every keystroke. Fix it."

### Strong answer
Debounce the input by about 300 ms so only the final text triggers a request. Also cancel any older in-flight request (Module 4, Lesson 4.2) so an old response cannot overwrite a newer one.

### Code example
<!-- file: 03-javascript/debounce-throttle.js -->
```js
// Run with: node debounce-throttle.js
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);                        // reset the timer on every call
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, interval) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= interval) {             // only run if enough time has passed
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

const search = debounce((text) => console.log("Searching for:", text), 300);
search("r"); search("re"); search("rea"); search("reac"); search("react");
// Only "Searching for: react" is printed, once, after 300 ms.

const onScroll = throttle(() => console.log("scroll handled"), 200);
for (let i = 0; i < 5; i++) onScroll();           // only the first call runs immediately
```

### Key takeaways
- Debounce = last call wins. Throttle = steady rate.
- Debounce uses a closure to remember `timerId`. This is closure knowledge in action.

### Try it yourself
Add a `cancel()` method to `debounce` and a "leading edge" option that fires on the first call.

---

## Lesson 3.6: Type coercion and silent gotchas

### Concept
JavaScript converts types automatically, sometimes surprisingly.

### Interview scenario
> "What do these print?"

### Code example
<!-- file: 03-javascript/coercion-gotchas.js -->
```js
// Run with: node coercion-gotchas.js
console.log(2 + "3");            // "23"  (+ with a string joins text)
console.log("3" - 1);            // 2     (- always converts to numbers)
console.log([] + []);            // ""    (both become empty strings)
console.log(0.1 + 0.2 === 0.3);  // false (floating point)
console.log(0.1 + 0.2);          // 0.30000000000000004
console.log(typeof null);        // "object" (a historic bug)
console.log(NaN === NaN);        // false (use Number.isNaN)
console.log([10, 9, 1].sort());  // [1, 10, 9] (default sort compares as strings)
console.log([10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10]

// Automatic semicolon insertion gotcha: returns undefined!
function broken() {
  return
  { ok: true };
}
console.log(broken());           // undefined
```

### Key takeaways
- Use `===` not `==`.
- Always pass a compare function to `sort` for numbers.
- Put the value on the same line as `return`.

### Try it yourself
Write five of your own "what does this print?" snippets and quiz a friend.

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

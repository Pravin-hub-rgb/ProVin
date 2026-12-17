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

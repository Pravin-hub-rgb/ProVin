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

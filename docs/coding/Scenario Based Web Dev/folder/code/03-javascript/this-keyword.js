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

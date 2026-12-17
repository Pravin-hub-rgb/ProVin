// Browser only
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));          // "dark"

// Only strings! Objects need JSON
const cart = [{ id: 1, qty: 2 }];
localStorage.setItem("cart", JSON.stringify(cart));
const saved = JSON.parse(localStorage.getItem("cart") ?? "[]");
console.log(saved);

// Always guard: storage can throw (private mode, quota full)
function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn("Could not save:", error.name);
  }
}
safeSet("draft", "hello");

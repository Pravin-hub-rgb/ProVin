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

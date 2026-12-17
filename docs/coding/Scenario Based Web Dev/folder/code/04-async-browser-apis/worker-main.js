// main.js (runs on the page)
const worker = new Worker("worker.js");

worker.onmessage = (event) => {
  console.log("Sum from worker:", event.data);
};

worker.postMessage({ count: 500_000_000 });   // UI stays responsive meanwhile

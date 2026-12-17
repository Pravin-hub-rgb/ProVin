// worker.js (runs on a separate thread)
self.onmessage = (event) => {
  let sum = 0;
  for (let i = 0; i < event.data.count; i++) sum += i;
  self.postMessage(sum);
};

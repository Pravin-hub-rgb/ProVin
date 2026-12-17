// Run with: node retry-backoff.js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(doRequest, { retries = 3, baseDelay = 500 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await doRequest();
    } catch (error) {
      if (attempt >= retries) throw error;                       // give up
      const delay = baseDelay * 2 ** attempt + Math.random() * 200; // 500, 1000, 2000 + jitter
      console.log(`Attempt ${attempt + 1} failed. Retrying in ${Math.round(delay)} ms`);
      await sleep(delay);
    }
  }
}

// Demo: a request that fails twice, then works
let calls = 0;
fetchWithRetry(async () => {
  calls++;
  if (calls < 3) throw new Error("Network error");
  return "Success on call " + calls;
}).then(console.log);

// In the browser, also listen for connection changes:
// window.addEventListener("offline", () => showBanner("You are offline"));
// window.addEventListener("online", () => hideBanner());

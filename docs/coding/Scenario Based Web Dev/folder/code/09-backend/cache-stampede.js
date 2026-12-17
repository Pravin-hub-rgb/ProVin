// Run with: node cache-stampede.js
const cache = new Map();      // key -> { value, expiresAt }
const inFlight = new Map();   // key -> Promise (the single shared rebuild)
let dbCalls = 0;

async function slowDatabaseQuery(key) {
  dbCalls++;
  await new Promise((r) => setTimeout(r, 200));   // pretend it is slow
  return `value-for-${key}`;
}

async function getWithCache(key, ttlMs = 1000) {
  const hit = cache.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value;     // cache hit

  if (inFlight.has(key)) return inFlight.get(key);             // someone is already loading it: wait

  const promise = (async () => {
    try {
      const value = await slowDatabaseQuery(key);
      cache.set(key, { value, expiresAt: Date.now() + ttlMs });
      return value;
    } finally {
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, promise);
  return promise;
}

async function main() {
  // 100 simultaneous requests for the same missing key
  await Promise.all(Array.from({ length: 100 }, () => getWithCache("viral-reel")));
  console.log("Database calls with single-flight:", dbCalls);   // 1, not 100
}

main();

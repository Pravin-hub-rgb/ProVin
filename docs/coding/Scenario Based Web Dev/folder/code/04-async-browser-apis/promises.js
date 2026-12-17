// Run with: node promises.js
const wait = (ms, value, fail = false) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error(value)) : resolve(value)), ms)
  );

async function main() {
  // Slow: sequential, takes about 600 ms
  console.time("sequential");
  await wait(200, "a"); await wait(200, "b"); await wait(200, "c");
  console.timeEnd("sequential");

  // Fast: parallel, takes about 200 ms
  console.time("parallel");
  const results = await Promise.all([wait(200, "a"), wait(200, "b"), wait(200, "c")]);
  console.timeEnd("parallel");
  console.log(results);

  // Partial success
  const settled = await Promise.allSettled([wait(100, "ok"), wait(100, "bad", true)]);
  console.log(settled.map((r) => r.status));   // ["fulfilled", "rejected"]

  // Always handle errors
  try {
    await wait(50, "boom", true);
  } catch (error) {
    console.log("Caught:", error.message);
  }
}

main();

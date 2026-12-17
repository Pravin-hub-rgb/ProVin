// Process a huge array without freezing the UI
const yieldToMain = () => new Promise((resolve) => setTimeout(resolve, 0));

async function processInChunks(items, handleItem, chunkSize = 500) {
  for (let i = 0; i < items.length; i += chunkSize) {
    items.slice(i, i + chunkSize).forEach(handleItem);
    await yieldToMain();      // let the browser handle clicks and paint
  }
}

// Usage
const data = Array.from({ length: 100_000 }, (_, i) => i);
let total = 0;
processInChunks(data, (n) => { total += n; }).then(() => console.log("done", total));

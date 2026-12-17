// Browser or Node 18+
let currentController = null;

async function search(text) {
  currentController?.abort();                    // cancel the previous request
  currentController = new AbortController();

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?q=${encodeURIComponent(text)}`,
      { signal: currentController.signal }
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);   // fetch does not do this for you
    const data = await response.json();
    console.log(`Results for "${text}":`, data.length);
  } catch (error) {
    if (error.name === "AbortError") return;     // expected, ignore
    console.error("Search failed:", error);
  }
}

search("a");
search("ab");
search("abc");    // only this one finishes; the first two are aborted

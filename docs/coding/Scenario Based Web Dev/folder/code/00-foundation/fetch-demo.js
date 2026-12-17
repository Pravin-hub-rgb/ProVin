// Run with: node fetch-demo.js   (Node 18+ has fetch built in)
async function main() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

  console.log("Status:", response.status);              // 200
  console.log("Content-Type:", response.headers.get("content-type"));

  const data = await response.json();                   // parse the body as JSON
  console.log("Body:", data);
}

main();

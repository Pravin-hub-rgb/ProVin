// Client side: send the token with every state-changing request
async function postWithCsrf(url, body) {
  const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

  const response = await fetch(url, {
    method: "POST",
    credentials: "include",                       // send cookies
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken,                  // an attacker's page cannot read this value
    },
    body: JSON.stringify(body),
  });
  return response.json();
}

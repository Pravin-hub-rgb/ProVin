// auth-sync.mjs: import this in every page of your app
const authChannel = new BroadcastChannel("auth");

function clearSession() {
  localStorage.removeItem("user");          // or clear your app state / memory token
}

function redirectToLogin() {
  window.location.href = "/login";
}

export function logout() {
  clearSession();
  authChannel.postMessage({ type: "LOGOUT" });   // tell the other tabs
  redirectToLogin();
}

// Listen in every tab
authChannel.onmessage = (event) => {
  if (event.data?.type === "LOGOUT") {
    clearSession();
    redirectToLogin();
  }
};

// Fallback for very old browsers: the storage event
window.addEventListener("storage", (event) => {
  if (event.key === "user" && event.newValue === null) {
    redirectToLogin();
  }
});

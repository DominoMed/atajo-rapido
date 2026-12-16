document.getElementById("details").onclick = () => {
  chrome.tabs.create({ url: "chrome://extensions/?id=" + chrome.runtime.id });
};

const status = document.getElementById("incognito");
chrome.extension.isAllowedIncognitoAccess((allowed) => {
  status.className = "status " + (allowed ? "ok" : "no");
  status.textContent = allowed
    ? "\u2714 El modo inc\u00f3gnito ya est\u00e1 permitido."
    : "\u2716 El modo inc\u00f3gnito todav\u00eda no est\u00e1 permitido.";
});

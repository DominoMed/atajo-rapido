document.getElementById("details").onclick = () => {
  chrome.tabs.create({ url: "chrome://extensions/?id=" + chrome.runtime.id });
};

const status = document.getElementById("incognito");
chrome.extension.isAllowedIncognitoAccess((allowed) => {
  status.className = "status " + (allowed ? "ok" : "no");
  status.textContent = allowed
    ? "Modo inc\u00f3gnito: permitido"
    : "Modo inc\u00f3gnito: no permitido";
});

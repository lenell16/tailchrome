if (import.meta.env.BROWSER === "chrome" &&
    chrome.runtime.getManifest().incognito === "split" &&
    !chrome.extension.inIncognitoContext) {
  const root = document.getElementById("root")!;
  root.style.padding = "20px";
  root.textContent = "Tailchrome is off in regular windows. Enable Allow in Incognito in the extension details, then open Tailchrome in an Incognito window.";
} else {
  void import("@tailchrome/shared/popup/popup");
}

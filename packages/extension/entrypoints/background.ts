import { startChromeBackground } from "../src/background/chrome";
import { startFirefoxBackground } from "../src/background/firefox";

export default defineBackground({
  type: "module",
  main() {
    if (import.meta.env.BROWSER === "firefox") {
      startFirefoxBackground();
      return;
    }

    // Split mode launches a separate worker for each profile. Keep the
    // regular worker idle, including when Incognito access is disabled.
    if (chrome.runtime.getManifest().incognito === "split" &&
        !chrome.extension.inIncognitoContext) return;
    startChromeBackground();
  },
});

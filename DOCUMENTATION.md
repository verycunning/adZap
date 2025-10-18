# AdZap Documentation

This document provides an overview of the AdZap extension's architecture, functionality, and code structure.

## Architecture

AdZap is a Manifest V3 extension that uses a service worker for its background script. The extension is divided into the following components:

*   **`background.js`:** The service worker that handles the core ad-blocking logic. It fetches filter lists, parses them into rules, and uses the `declarativeNetRequest` API to block ads. It also manages the extension's state, such as the enabled status, filter list settings, custom rules, and whitelist.
*   **`content.js`:** A content script that is injected into web pages to perform cosmetic filtering. It fetches a list of CSS selectors and uses them to hide ad placeholders and other visual clutter.
*   **`popup.html` and `popup.js`:** The UI for the browser action popup. It allows the user to enable or disable ad blocking and whitelist the current website.
*   **`options.html` and `options.js`:** The settings page for the extension. It allows the user to manage filter lists, custom rules, and the whitelist.
*   **`manifest.json`:** The extension's manifest file. It defines the extension's permissions, scripts, and other metadata.

## Functionality

### Ad Blocking

Ad blocking is implemented using the `declarativeNetRequest` API. The `background.js` script fetches filter lists from various sources, parses them into rules, and adds them to the `declarativeNetRequest` ruleset. The rules are updated automatically on a regular basis.

### Custom Rules

Users can add their own custom blocking rules in the settings page. These rules are stored in `chrome.storage.local` and are added to the `declarativeNetRequest` ruleset along with the rules from the filter lists.

### Whitelisting

Users can whitelist websites to disable ad blocking on them. The whitelist is stored in `chrome.storage.local`. The `background.js` script filters out any rules that match a whitelisted domain before adding them to the `declarativeNetRequest` ruleset.

### Cosmetic Filtering

Cosmetic filtering is implemented using a content script (`content.js`). The content script fetches a list of CSS selectors from `selectors.json` and uses them to hide ad placeholders and other visual clutter on web pages.

## Code Structure

*   **`background.js`:** Contains all the logic for fetching filter lists, updating rules, and managing the extension's state.
*   **`content.js`:** Contains the logic for cosmetic filtering.
*   **`popup.js`:** Contains the logic for the popup UI.
*   **`options.js`:** Contains the logic for the settings page.
*   **`manifest.json`:** The extension's manifest file.
*   **`icons/`:** Contains the extension's icons.
*   **`*.html`:** The HTML files for the popup and settings pages.
*   **`*.css`:** The CSS files for the popup and settings pages.
*   **`*.json`:** The JSON files for the filter list selectors and rules.

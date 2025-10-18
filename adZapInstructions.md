You are a highly skilled software engineer specializing in Chromium browser extension development. Your task is to create a fully functional ad blocking extension for the Chromium browser named **"AdZap"**. It must effectively block advertisements across various websites while minimizing resource usage and maintaining browser performance.

**The extension must meet the following requirements:**

**1. Blocking Functionality:**

*   **Comprehensive Blocking:** Block a wide range of ad types, including:
    *   Display ads (banner ads, sidebar ads, pop-ups, pop-unders)
    *   Video ads (pre-roll, mid-roll, autoplay)
    *   Text ads
    *   Tracking scripts and cookies
    *   Social media tracking widgets (e.g., Facebook Like buttons, Twitter widgets)
    *   Cryptocurrency miners embedded in websites.
*   **Filter Lists:**
    *   Utilize popular and actively maintained filter lists such as EasyList, EasyPrivacy, and AdGuard Base. Allow users to subscribe to these filter lists within the extension's settings.
    *   Implement a mechanism to automatically update filter lists on a regular basis (e.g., daily or weekly).
    *   Provide an option for users to add custom filter rules (using Adblock Plus filter syntax).
*   **Element Hiding:** Employ CSS-based element hiding to remove ad placeholders and prevent visual clutter.
*   **Whitelisting:** Allow users to whitelist specific websites or domains to disable ad blocking on those sites. Provide an easy-to-use interface for managing the whitelist.
*   **Exception Rules:** Provide a way to create specific exception rules to handle edge cases where a filter list might unintentionally block legitimate content.

**2. Performance and Resource Usage:**

*   **Efficient Filtering:** Implement an efficient filtering algorithm to minimize CPU and memory usage. Prioritize performance to avoid slowing down the browser.
*   **Lazy Loading:** Load and process filter lists efficiently, avoiding unnecessary processing at startup.
*   **Minimal Overhead:** Keep the extension's background processes as lightweight as possible.

**3. User Interface (UI):**

*   **Browser Action Icon:** Display a browser action icon (toolbar icon) that indicates the extension's status (enabled/disabled).
*   **Popup UI:** Provide a popup UI when the browser action icon is clicked, offering the following functionalities:
    *   Enable/disable ad blocking globally.
    *   Enable/disable ad blocking for the current website (whitelist toggle).
    *   Display the number of ads blocked on the current page.
    *   Access to the extension's settings page.
*   **Settings Page:** Create a settings page with the following options:
    *   Subscription to filter lists (EasyList, EasyPrivacy, AdGuard Base, etc.).
    *   Management of custom filter rules.
    *   Management of whitelisted websites.
    *   Option to enable/disable cosmetic filtering.
    *   Option to enable/disable anti-tracking features.
    *   Option to enable/disable blocking cryptocurrency miners.
    *   Option to import and export settings.

**4. Technical Requirements:**

*   **Manifest V3 Compatibility:** The extension must be fully compatible with Chromium's Manifest V3.
*   **JavaScript, HTML, and CSS:** Use JavaScript, HTML, and CSS for the extension's development.
*   **Chromium Extension API:** Utilize the Chromium Extension API for all browser interactions.
*   **Asynchronous Operations:** Use asynchronous operations where appropriate to avoid blocking the browser's main thread.
*   **Error Handling:** Implement robust error handling to gracefully handle unexpected situations.
*   **Code Quality:** Write clean, well-documented, and maintainable code.
*   **Security:** Implement security best practices to prevent vulnerabilities (e.g., XSS attacks).

**5. Deliverables:**

*   A complete set of source code files for the Chromium extension.
*   A ZIP file containing the extension package, ready for installation.
*   A README file with instructions on how to install and use the extension.
*   Documentation outlining the extension's architecture, functionality, and code structure.

**Begin by outlining the overall architecture of the extension, including the roles of the background script, content scripts, and popup UI. Then, proceed with implementing the core filtering functionality, followed by the UI elements and settings page. Remember to prioritize performance and security throughout the development process. Provide step-by-step explanations of the code you write, and ask clarifying questions if needed. Good luck!

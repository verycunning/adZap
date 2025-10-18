let blockedCount = 0;

const EMAIL_DOMAINS = [
  "mail.google.com",
  "outlook.live.com",
  "mail.yahoo.com",
  "protonmail.com",
  "mail.aol.com"
];

chrome.storage.local.get({ isEnabled: true, cosmeticFiltering: true }, (settings) => {
  if (settings.isEnabled && settings.cosmeticFiltering) {
    const currentHostname = window.location.hostname;
    const isEmailService = EMAIL_DOMAINS.some(domain => currentHostname.includes(domain));

    if (!isEmailService) {
      fetch(chrome.runtime.getURL('selectors.json'))
        .then(response => response.json())
        .then(selectors => {
          function hideAds() {
            for (const selector of selectors) {
              const elements = document.querySelectorAll(selector);
              for (const element of elements) {
                if (element.style.display !== 'none') {
                  element.style.display = 'none';
                  blockedCount++;
                }
              }
              // Optionally, if an element was hidden, check if it's now visible due to layout changes
              // and re-hide it if necessary. This might be too aggressive, so starting simple.
            }
          }

          hideAds();

          const observer = new MutationObserver(hideAds);
          observer.observe(document.body, { childList: true, subtree: true });
        });
    }
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getBlockedCount') {
    sendResponse({ count: blockedCount });
  }
});

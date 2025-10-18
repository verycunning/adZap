let blockedCount = 0;

chrome.storage.local.get({ isEnabled: true, cosmeticFiltering: true }, (settings) => {
  if (settings.isEnabled && settings.cosmeticFiltering) {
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
          }
        }

        hideAds();

        const observer = new MutationObserver(hideAds);
        observer.observe(document.body, { childList: true, subtree: true });
      });
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getBlockedCount') {
    sendResponse({ count: blockedCount });
  }
});

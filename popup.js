document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('toggleButton');
  const whitelistButton = document.getElementById('whitelistButton');
  const blockedCountSpan = document.querySelector('#blockedCount span');

  chrome.runtime.sendMessage({ action: 'getStatus' }, (response) => {
    updateButton(response.isEnabled);
  });

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'getBlockedCount' }, (response) => {
      if (response) {
        blockedCountSpan.textContent = response.count;
      }
    });
  });

  toggleButton.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'toggle' }, (response) => {
      updateButton(response.isEnabled);
    });
  });

  whitelistButton.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const url = new URL(tabs[0].url);
      const domain = url.hostname;
      chrome.runtime.sendMessage({ action: 'whitelistSite', domain: domain }, () => {
        alert(`${domain} has been whitelisted.`);
        window.close();
      });
    });
  });

  function updateButton(isEnabled) {
    toggleButton.textContent = isEnabled ? 'Disable' : 'Enable';
  }
});

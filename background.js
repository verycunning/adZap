const FILTER_LISTS = {
  easylist: 'https://easylist.to/easylist/easylist.txt',
  easyprivacy: 'https://easylist.to/easylist/easyprivacy.txt',
  adguard: 'https://filters.adguard.com/en/filters/2.txt',
  nocoin: 'https://raw.githubusercontent.com/hoshsadiq/adblock-nocoin-list/master/nocoin.txt'
};

async function fetchFilterList(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`Failed to fetch ${url}: ${response.statusText}`);
      return [];
    }
    const text = await response.text();
    return text.split('\n');
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    return [];
  }
}

async function updateRules() {
  try {
    const { isEnabled, filterLists, customRules, whitelist } = await chrome.storage.local.get({ isEnabled: true, filterLists: { easylist: true }, customRules: '', whitelist: '' });

    const oldRules = await chrome.declarativeNetRequest.getDynamicRules();
    const oldRuleIds = oldRules.map(rule => rule.id);

    if (!isEnabled) {
      await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: oldRuleIds });
      console.log('AdZap is disabled. Dynamic rules cleared.');
      return;
    }

    let allRules = [];
    let ruleId = 1; // Dynamic rules start from ID 1
    const whitelistedDomains = whitelist.split('\n').filter(d => d.trim() !== '');

    for (const list in filterLists) {
      if (filterLists[list]) {
        const lines = await fetchFilterList(FILTER_LISTS[list]);
        for (const line of lines) {
          if (line.startsWith('||')) {
            const domain = line.substring(2).split('^')[0];
            if (domain && !whitelistedDomains.includes(domain)) {
              allRules.push({
                id: ruleId++,
                priority: 1,
                action: { type: 'block' },
                condition: { urlFilter: `||${domain}`, resourceTypes: ["main_frame", "sub_frame", "script", "xmlhttprequest", "image", "stylesheet", "media"] }
              });
            }
          }
        }
      }
    }

    const customRuleLines = customRules.split('\n');
    for (const line of customRuleLines) {
      if (line.startsWith('||')) {
        const domain = line.substring(2).split('^')[0];
        if (domain && !whitelistedDomains.includes(domain)) {
          allRules.push({
            id: ruleId++,
            priority: 1,
            action: { type: 'block' },
            condition: { urlFilter: `||${domain}`, resourceTypes: ["main_frame", "sub_frame", "script", "xmlhttprequest", "image", "stylesheet", "media"] }
          });
        }
      }
    }

    // Limit the number of rules to avoid exceeding the API limit
    const maxRules = chrome.declarativeNetRequest.MAX_NUMBER_OF_DYNAMIC_RULES;
    if (allRules.length > maxRules) {
      console.warn(`AdZap: Rule count (${allRules.length}) exceeds the maximum of ${maxRules}. Truncating ruleset.`);
      allRules = allRules.slice(0, maxRules);
    }

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: oldRuleIds,
      addRules: allRules
    });

    console.log('Dynamic rules updated successfully.');
  } catch (error) {
    console.error("AdZap: An error occurred during updateRules:", error);
  }
}

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    await chrome.storage.local.set({ isEnabled: true, filterLists: { easylist: true }, customRules: '', whitelist: '' });
  }
  await updateRules();
  chrome.alarms.create('updateRules', { periodInMinutes: 60 });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'updateRules') {
    await updateRules();
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    if (message.action === 'toggle') {
      const { isEnabled } = await chrome.storage.local.get({ isEnabled: true });
      const newIsEnabled = !isEnabled;
      await chrome.storage.local.set({ isEnabled: newIsEnabled });
      await updateRules();
      sendResponse({ isEnabled: newIsEnabled });
    } else if (message.action === 'getStatus') {
      const { isEnabled } = await chrome.storage.local.get({ isEnabled: true });
      sendResponse({ isEnabled });
    } else if (message.action === 'updateRules') {
      await updateRules();
      sendResponse();
    } else if (message.action === 'whitelistSite') {
      const { whitelist } = await chrome.storage.local.get({ whitelist: '' });
      const newWhitelist = `${whitelist}\n${message.domain}`;
      await chrome.storage.local.set({ whitelist: newWhitelist });
      await updateRules();
      sendResponse();
    }
  })();
  return true;
});
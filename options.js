document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const cosmeticFilteringCheckbox = document.getElementById('cosmeticFiltering');
  const filterListCheckboxes = document.querySelectorAll('#filterLists input[type="checkbox"]');
  const customRulesTextarea = document.getElementById('customRules');
  const saveCustomRulesButton = document.getElementById('saveCustomRules');
  const whitelistTextarea = document.getElementById('whitelist');
  const saveWhitelistButton = document.getElementById('saveWhitelist');
  const exportButton = document.getElementById('exportSettings');
  const importButton = document.getElementById('importSettings');
  const importFileInput = document.getElementById('importFile');

  // --- Settings Keys ---
  const SETTINGS_KEYS = {
    cosmeticFiltering: true,
    filterLists: { easylist: true }, // Default
    customRules: '',
    whitelist: ''
  };

  // --- Functions ---

  /**
   * Loads settings from chrome.storage.local and updates the UI.
   */
  function loadSettings() {
    chrome.storage.local.get(SETTINGS_KEYS, (settings) => {
      // General
      cosmeticFilteringCheckbox.checked = settings.cosmeticFiltering;

      // Filter Lists
      for (const checkbox of filterListCheckboxes) {
        checkbox.checked = settings.filterLists[checkbox.id] || false;
      }

      // Custom Rules & Whitelist
      customRulesTextarea.value = settings.customRules;
      whitelistTextarea.value = settings.whitelist;
    });
  }

  /**
   * Saves a specific setting to chrome.storage.local and notifies the background script.
   * @param {string} key - The key of the setting to save.
   * @param {*} value - The value of the setting.
   */
  function saveSetting(key, value) {
    chrome.storage.local.set({ [key]: value }, () => {
      chrome.runtime.sendMessage({ action: 'updateRules' });
      console.log(`${key} saved.`);
    });
  }

  /**
   * Handles the settings export functionality.
   */
  function exportSettings() {
    chrome.storage.local.get(SETTINGS_KEYS, (settings) => {
      const settingsJSON = JSON.stringify(settings, null, 2);
      const blob = new Blob([settingsJSON], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'adZap-settings.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /**
   * Handles the settings import functionality.
   * @param {Event} event - The file input change event.
   */
  function importSettings(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedSettings = JSON.parse(e.target.result);
        // Basic validation
        const validSettings = {};
        for (const key in SETTINGS_KEYS) {
          if (importedSettings.hasOwnProperty(key)) {
            validSettings[key] = importedSettings[key];
          }
        }
        chrome.storage.local.set(validSettings, () => {
          loadSettings(); // Refresh UI with imported settings
          chrome.runtime.sendMessage({ action: 'updateRules' });
          alert('Settings imported successfully!');
        });
      } catch (error) {
        alert('Error importing settings: Invalid file format.');
        console.error(error);
      }
    };
    reader.readAsText(file);
  }

  // --- Event Listeners ---

  // General
  cosmeticFilteringCheckbox.addEventListener('change', () => {
    saveSetting('cosmeticFiltering', cosmeticFilteringCheckbox.checked);
  });

  // Filter Lists
  for (const checkbox of filterListCheckboxes) {
    checkbox.addEventListener('change', () => {
      const newFilterLists = {};
      for (const cb of filterListCheckboxes) {
        newFilterLists[cb.id] = cb.checked;
      }
      saveSetting('filterLists', newFilterLists);
    });
  }

  // Custom Rules & Whitelist
  saveCustomRulesButton.addEventListener('click', () => {
    saveSetting('customRules', customRulesTextarea.value);
    alert('Custom rules saved!');
  });

  saveWhitelistButton.addEventListener('click', () => {
    saveSetting('whitelist', whitelistTextarea.value);
    alert('Whitelist saved!');
  });

  // Import/Export
  exportButton.addEventListener('click', exportSettings);
  importButton.addEventListener('click', () => importFileInput.click());
  importFileInput.addEventListener('change', importSettings);

  // --- Initial Load ---
  loadSettings();
});
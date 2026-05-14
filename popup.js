const autoGroupCheckbox = document.getElementById('autoGroup');
const groupBySelect = document.getElementById('groupBy');
const ignoreNewTabCheckbox = document.getElementById('ignoreNewTab');
const groupAllBtn = document.getElementById('groupAll');
const ungroupAllBtn = document.getElementById('ungroupAll');
const statusEl = document.getElementById('status');

function showStatus(message, isSuccess = true) {
  statusEl.textContent = message;
  statusEl.className = `status ${isSuccess ? 'success' : 'error'}`;
  setTimeout(() => {
    statusEl.textContent = '';
    statusEl.className = 'status';
  }, 3000);
}

chrome.storage.sync.get('settings', (data) => {
  if (data.settings) {
    autoGroupCheckbox.checked = data.settings.autoGroup !== false;
    groupBySelect.value = data.settings.groupBy || 'domain';
    ignoreNewTabCheckbox.checked = data.settings.ignoreNewTab !== false;
  }
});

function saveSettings() {
  const settings = {
    autoGroup: autoGroupCheckbox.checked,
    groupBy: groupBySelect.value,
    ignoreNewTab: ignoreNewTabCheckbox.checked
  };
  
  chrome.storage.sync.set({ settings }, () => {
    showStatus('Settings saved!');
  });
}

autoGroupCheckbox.addEventListener('change', saveSettings);
groupBySelect.addEventListener('change', saveSettings);
ignoreNewTabCheckbox.addEventListener('change', saveSettings);

groupAllBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'GROUP_ALL_TABS' }, (response) => {
    if (response && response.success) {
      showStatus('All tabs grouped!');
    }
  });
});

ungroupAllBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'UNGROUP_ALL_TABS' }, (response) => {
    if (response && response.success) {
      showStatus('All tabs ungrouped!');
    }
  });
});

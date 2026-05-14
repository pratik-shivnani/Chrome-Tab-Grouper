const TAB_COLORS = ['grey', 'blue', 'red', 'yellow', 'green', 'pink', 'purple', 'cyan', 'orange'];
let colorIndex = 0;

const settings = {
  autoGroup: true,
  groupBy: 'domain',
  ignoreNewTab: true
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({ settings });
  console.log('Smart Tab Grouper installed');
});

chrome.storage.sync.get('settings', (data) => {
  if (data.settings) {
    Object.assign(settings, data.settings);
  }
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.settings) {
    Object.assign(settings, changes.settings.newValue);
  }
});

function getDomainFromUrl(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return 'other';
  }
}

function getNextColor() {
  const color = TAB_COLORS[colorIndex % TAB_COLORS.length];
  colorIndex++;
  return color;
}

async function findOrCreateGroup(title, color) {
  const groups = await chrome.tabGroups.query({});
  const existingGroup = groups.find(g => g.title === title);
  
  if (existingGroup) {
    return existingGroup.id;
  }
  
  return null;
}

async function groupTabByDomain(tab) {
  if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
    return;
  }

  if (settings.ignoreNewTab && (tab.url === 'chrome://newtab/' || tab.url === 'about:blank')) {
    return;
  }

  const domain = getDomainFromUrl(tab.url);
  const groupTitle = domain;
  
  let groupId = await findOrCreateGroup(groupTitle);
  
  if (groupId === null) {
    groupId = await chrome.tabs.group({ tabIds: tab.id });
    await chrome.tabGroups.update(groupId, {
      title: groupTitle,
      color: getNextColor()
    });
  } else {
    if (tab.groupId !== groupId) {
      await chrome.tabs.group({ groupId, tabIds: tab.id });
    }
  }
}

async function groupTabByHeading(tab, heading) {
  if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
    return;
  }

  if (settings.ignoreNewTab && (tab.url === 'chrome://newtab/' || tab.url === 'about:blank')) {
    return;
  }

  const groupTitle = heading || getDomainFromUrl(tab.url);
  
  let groupId = await findOrCreateGroup(groupTitle);
  
  if (groupId === null) {
    groupId = await chrome.tabs.group({ tabIds: tab.id });
    await chrome.tabGroups.update(groupId, {
      title: groupTitle,
      color: getNextColor()
    });
  } else {
    if (tab.groupId !== groupId) {
      await chrome.tabs.group({ groupId, tabIds: tab.id });
    }
  }
}

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (!settings.autoGroup) return;
  
  if (changeInfo.status === 'complete' && tab.url) {
    if (settings.groupBy === 'domain') {
      await groupTabByDomain(tab);
    }
  }
});

chrome.tabs.onCreated.addListener(async (tab) => {
  if (!settings.autoGroup) return;
  
  if (tab.url && settings.groupBy === 'domain') {
    await groupTabByDomain(tab);
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PAGE_HEADING' && settings.groupBy === 'heading') {
    if (sender.tab) {
      groupTabByHeading(sender.tab, message.heading);
    }
  } else if (message.type === 'GROUP_ALL_TABS') {
    groupAllTabs();
  } else if (message.type === 'UNGROUP_ALL_TABS') {
    ungroupAllTabs();
  }
  
  sendResponse({ success: true });
  return true;
});

async function groupAllTabs() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  
  for (const tab of tabs) {
    if (settings.groupBy === 'domain') {
      await groupTabByDomain(tab);
    } else if (settings.groupBy === 'heading') {
      chrome.tabs.sendMessage(tab.id, { type: 'GET_HEADING' }).catch(() => {});
    }
  }
}

async function ungroupAllTabs() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const tabIds = tabs.filter(tab => tab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE).map(tab => tab.id);
  
  if (tabIds.length > 0) {
    await chrome.tabs.ungroup(tabIds);
  }
}

function extractHeading() {
  const h1 = document.querySelector('h1');
  if (h1 && h1.textContent.trim()) {
    return h1.textContent.trim().substring(0, 50);
  }
  
  const title = document.title;
  if (title && title.trim()) {
    return title.trim().substring(0, 50);
  }
  
  return null;
}

function sendHeadingToBackground() {
  const heading = extractHeading();
  if (heading) {
    chrome.runtime.sendMessage({
      type: 'PAGE_HEADING',
      heading: heading
    }).catch(() => {});
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', sendHeadingToBackground);
} else {
  sendHeadingToBackground();
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_HEADING') {
    const heading = extractHeading();
    sendResponse({ heading });
    
    if (heading) {
      chrome.runtime.sendMessage({
        type: 'PAGE_HEADING',
        heading: heading
      }).catch(() => {});
    }
  }
  return true;
});

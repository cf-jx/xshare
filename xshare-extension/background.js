// XShare Extension - Background Service Worker

chrome.runtime.onInstalled.addListener(() => {
  console.log('XShare extension installed');
});

// Handle messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openXShare') {
    const encoded = encodeURIComponent(JSON.stringify(request.data));
    const url = `http://localhost:3000?tweet=${encoded}`;
    chrome.tabs.create({ url });
    sendResponse({ success: true });
  }
  return true;
});

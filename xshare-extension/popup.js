// XShare Extension - Popup Script

// Function to be injected into the page
function extractTweetFromPage() {
  const url = window.location.href;
  const tweetIdMatch = url.match(/status\/(\d+)/);
  if (!tweetIdMatch) return null;

  const tweetId = tweetIdMatch[1];
  const article = document.querySelector('article[data-testid="tweet"]');
  if (!article) return null;

  const data = {
    id: tweetId,
    text: '',
    user: { name: '', username: '', profileImageUrl: '', verified: false },
    createdAt: '',
    metrics: { likes: 0, retweets: 0, replies: 0, views: 0 },
    media: []
  };

  // Extract user info
  const nameEl = article.querySelector('[data-testid="User-Name"]');
  if (nameEl) {
    const spans = nameEl.querySelectorAll('span');
    spans.forEach(span => {
      const text = span.textContent || '';
      if (text.startsWith('@')) {
        data.user.username = text.slice(1);
      } else if (text && !text.includes('@') && text.length > 1) {
        if (!data.user.name) data.user.name = text;
      }
    });
    data.user.verified = !!nameEl.querySelector('svg[aria-label*="Verified"]');
  }

  // Profile image
  const avatar = article.querySelector('img[src*="profile_images"]');
  if (avatar) data.user.profileImageUrl = avatar.src;

  // Tweet text
  const tweetText = article.querySelector('[data-testid="tweetText"]');
  if (tweetText) data.text = tweetText.innerText || '';

  // Timestamp
  const timeEl = article.querySelector('time');
  if (timeEl) data.createdAt = timeEl.getAttribute('datetime') || '';

  // Metrics
  const group = article.querySelector('[role="group"]');
  if (group) {
    group.querySelectorAll('button').forEach(btn => {
      const label = btn.getAttribute('aria-label') || '';
      const match = label.match(/(\d[\d,]*)/);
      const num = match ? parseInt(match[1].replace(/,/g, '')) : 0;
      if (label.toLowerCase().includes('repl')) data.metrics.replies = num;
      else if (label.toLowerCase().includes('repost')) data.metrics.retweets = num;
      else if (label.toLowerCase().includes('like')) data.metrics.likes = num;
    });
  }

  // Media
  article.querySelectorAll('[data-testid="tweetPhoto"] img').forEach(img => {
    if (img.src && !img.src.includes('profile_images')) {
      data.media.push({ type: 'photo', url: img.src });
    }
  });

  return data;
}

document.addEventListener('DOMContentLoaded', () => {
  const extractBtn = document.getElementById('extractBtn');
  const status = document.getElementById('status');

  extractBtn.addEventListener('click', async () => {
    status.className = 'status';
    status.textContent = '';

    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
      });

      if (!tab.url.includes('x.com') && !tab.url.includes('twitter.com')) {
        showStatus('Please navigate to X/Twitter first', 'error');
        return;
      }

      if (!tab.url.includes('/status/')) {
        showStatus('Please open a tweet page', 'error');
        return;
      }

      // Execute extraction in content script
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: extractTweetFromPage
      });

      const data = results[0]?.result;

      if (data) {
        const encoded = encodeURIComponent(JSON.stringify(data));
        const url = `http://localhost:3000?tweet=${encoded}`;
        chrome.tabs.create({ url });
        window.close();
      } else {
        showStatus('Could not extract tweet data', 'error');
      }
    } catch (err) {
      showStatus('Error: ' + err.message, 'error');
    }
  });

  function showStatus(msg, type) {
    status.textContent = msg;
    status.className = 'status ' + type;
  }
});

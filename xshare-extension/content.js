// XShare Extension - Content Script
// Extracts tweet data from X pages

(function() {
  'use strict';

  const XSHARE_URL = 'http://localhost:3000';
  let buttonInjected = false;

  // Extract tweet data from the current page
  function extractTweetData() {
    const url = window.location.href;
    const tweetIdMatch = url.match(/status\/(\d+)/);

    if (!tweetIdMatch) {
      return null;
    }

    const tweetId = tweetIdMatch[1];
    const article = document.querySelector('article[data-testid="tweet"]');

    if (!article) {
      return null;
    }

    return extractFromArticle(article, tweetId);
  }

  // Extract data from tweet article element
  function extractFromArticle(article, tweetId) {
    const data = {
      id: tweetId,
      text: '',
      user: {
        name: '',
        username: '',
        profileImageUrl: '',
        verified: false
      },
      createdAt: '',
      metrics: {
        likes: 0,
        retweets: 0,
        replies: 0,
        views: 0
      },
      media: []
    };

    // Extract user info
    const userLink = article.querySelector('a[href*="/"]');
    if (userLink) {
      const href = userLink.getAttribute('href');
      const usernameMatch = href.match(/^\/([^\/]+)$/);
      if (usernameMatch) {
        data.user.username = usernameMatch[1];
      }
    }

    // Get display name
    const nameSpan = article.querySelector('[data-testid="User-Name"]');
    if (nameSpan) {
      const nameLink = nameSpan.querySelector('a span');
      if (nameLink) {
        data.user.name = nameLink.textContent || '';
      }

      // Check for verified badge
      const verifiedSvg = nameSpan.querySelector('svg[aria-label*="Verified"]');
      data.user.verified = !!verifiedSvg;

      // Get username from User-Name section
      const usernameSpan = nameSpan.querySelector('a[href*="/"] span');
      if (usernameSpan) {
        const text = usernameSpan.textContent;
        if (text && text.startsWith('@')) {
          data.user.username = text.slice(1);
        }
      }
    }

    // Get profile image
    const avatar = article.querySelector('img[src*="profile_images"]');
    if (avatar) {
      data.user.profileImageUrl = avatar.src;
    }

    // Extract tweet text
    const tweetText = article.querySelector('[data-testid="tweetText"]');
    if (tweetText) {
      data.text = tweetText.innerText || '';
    }

    // Extract timestamp
    const timeEl = article.querySelector('time');
    if (timeEl) {
      data.createdAt = timeEl.getAttribute('datetime') || '';
    }

    // Extract metrics
    extractMetrics(article, data);

    // Extract media
    extractMedia(article, data);

    return data;
  }

  // Extract engagement metrics
  function extractMetrics(article, data) {
    const metricsGroup = article.querySelector('[role="group"]');
    if (!metricsGroup) return;

    const buttons = metricsGroup.querySelectorAll('button');
    buttons.forEach(btn => {
      const label = btn.getAttribute('aria-label') || '';
      const numMatch = label.match(/(\d[\d,]*)/);
      const num = numMatch ? parseInt(numMatch[1].replace(/,/g, '')) : 0;

      if (label.includes('repl') || label.includes('Reply')) {
        data.metrics.replies = num;
      } else if (label.includes('repost') || label.includes('Retweet')) {
        data.metrics.retweets = num;
      } else if (label.includes('like') || label.includes('Like')) {
        data.metrics.likes = num;
      }
    });

    // Extract views
    const viewsLink = article.querySelector('a[href*="/analytics"]');
    if (viewsLink) {
      const viewsText = viewsLink.textContent || '';
      const viewsMatch = viewsText.match(/([\d,.]+[KMB]?)/i);
      if (viewsMatch) {
        data.metrics.views = parseMetricValue(viewsMatch[1]);
      }
    }
  }

  // Parse metric values like "1.2K", "3.5M"
  function parseMetricValue(str) {
    const num = parseFloat(str.replace(/,/g, ''));
    if (str.includes('K') || str.includes('k')) return Math.round(num * 1000);
    if (str.includes('M') || str.includes('m')) return Math.round(num * 1000000);
    if (str.includes('B') || str.includes('b')) return Math.round(num * 1000000000);
    return Math.round(num) || 0;
  }

  // Extract media (images/videos)
  function extractMedia(article, data) {
    const images = article.querySelectorAll('[data-testid="tweetPhoto"] img');
    images.forEach(img => {
      if (img.src && !img.src.includes('profile_images')) {
        data.media.push({
          type: 'photo',
          url: img.src
        });
      }
    });

    const videos = article.querySelectorAll('video');
    videos.forEach(video => {
      if (video.poster) {
        data.media.push({
          type: 'video',
          url: video.poster
        });
      }
    });
  }

  // Send data to XShare
  function sendToXShare(tweetData) {
    const encoded = encodeURIComponent(JSON.stringify(tweetData));
    const url = `${XSHARE_URL}?tweet=${encoded}`;
    window.open(url, '_blank');
  }

  // Create and inject the XShare button
  function injectButton() {
    if (buttonInjected) return;

    const article = document.querySelector('article[data-testid="tweet"]');
    if (!article) return;

    const metricsGroup = article.querySelector('[role="group"]');
    if (!metricsGroup) return;

    // Check if button already exists
    if (document.querySelector('.xshare-btn')) return;

    const btn = document.createElement('button');
    btn.className = 'xshare-btn';
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
      </svg>
      <span>XShare</span>
    `;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const data = extractTweetData();
      if (data) {
        sendToXShare(data);
      } else {
        alert('Could not extract tweet data. Please make sure you are on a tweet page.');
      }
    });

    metricsGroup.appendChild(btn);
    buttonInjected = true;
  }

  // Observe DOM changes to inject button when tweet loads
  function observeDOM() {
    const observer = new MutationObserver(() => {
      const url = window.location.href;
      if (url.includes('/status/')) {
        injectButton();
      } else {
        buttonInjected = false;
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Initialize
  function init() {
    if (window.location.href.includes('/status/')) {
      setTimeout(injectButton, 1000);
    }
    observeDOM();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

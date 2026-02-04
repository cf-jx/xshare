/**
 * Fetch tweet data via Twitter Syndication API (no auth required)
 */

export async function fetchTweet(tweetId) {
  const apiUrl = `https://cdn.syndication.twimg.com/tweet-result?id=${tweetId}&token=x`;

  const response = await fetch(apiUrl, {
    headers: {
      Accept: "application/json",
    },
    next: { revalidate: 60 }, // Cache for 60 seconds
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch tweet: ${response.status}`);
  }

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Tweet not found or unavailable");
  }

  const data = await response.json();

  if (!data || !data.text) {
    throw new Error("Invalid tweet data");
  }

  return transformTweetData(data);
}

function transformTweetData(data) {
  const user = data.user || {};

  // Extract media
  let media = null;
  if (data.mediaDetails && data.mediaDetails.length > 0) {
    media = data.mediaDetails.map((m) => ({
      url: m.media_url_https,
      type: m.type || "photo",
    }));
  } else if (data.photos && data.photos.length > 0) {
    media = data.photos.map((p) => ({
      url: p.url,
      type: "photo",
    }));
  }

  return {
    id: data.id_str,
    text: data.text || "",
    createdAt: data.created_at,
    source: "X",
    user: {
      name: user.name || "Unknown",
      username: user.screen_name || "unknown",
      profileImageUrl: user.profile_image_url_https || "",
      verified: user.is_blue_verified || user.verified || false,
    },
    metrics: {
      likes: data.favorite_count || 0,
      replies: data.conversation_count || 0,
      retweets: data.retweet_count || 0,
    },
    media: media,
    entities: data.entities || {},
  };
}

export function extractTweetId(url) {
  const match = url.match(/status\/(\d+)/);
  return match ? match[1] : null;
}

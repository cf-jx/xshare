"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import Tweet from "@/components/Tweet";
import Settings from "@/components/Settings";
import { gradients } from "@/lib/gradients";
import { useI18n } from "@/lib/i18n";

// Default tweet (Jack's first tweet)
const DEFAULT_TWEET = {
  id: "20",
  text: "just setting up my twttr",
  createdAt: "2006-03-21T20:50:14.000Z",
  source: "X",
  user: {
    name: "jack",
    username: "jack",
    profileImageUrl: "https://pbs.twimg.com/profile_images/1661201415899951105/azNjKOSH_normal.jpg",
    verified: true,
  },
  metrics: {
    likes: 262645,
    replies: 16132,
    retweets: 0,
  },
  media: null,
};

export default function Home() {
  const { t } = useI18n();

  // Tweet data
  const [tweet, setTweet] = useState(DEFAULT_TWEET);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Styling states
  const [background, setBackground] = useState(gradients[15]); // Default gradient
  const [cardColor, setCardColor] = useState("#FFFFFF");
  const [cardFontColor, setCardFontColor] = useState("#000000");
  const [cardContentSize, setCardContentSize] = useState("1.125rem");
  const [width, setWidth] = useState("625px");
  const [height, setHeight] = useState("410px");
  const [opacity, setOpacity] = useState(1);

  // Engagement visibility states
  const [showLikes, setShowLikes] = useState(true);
  const [showRetweets, setShowRetweets] = useState(true);
  const [showReplies, setShowReplies] = useState(true);
  const [showDateTime, setShowDateTime] = useState(true);
  const [showSource, setShowSource] = useState(true);

  // Download state
  const [downloading, setDownloading] = useState(false);

  // Ref for screenshot
  const tweetRef = useRef(null);

  // Load tweet from URL params (from browser extension)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tweetParam = params.get('tweet');

    if (tweetParam) {
      try {
        const data = JSON.parse(decodeURIComponent(tweetParam));
        if (data && data.text) {
          setTweet({
            id: data.id || '',
            text: data.text || '',
            createdAt: data.createdAt || new Date().toISOString(),
            source: 'X',
            user: {
              name: data.user?.name || 'Unknown',
              username: data.user?.username || 'unknown',
              profileImageUrl: data.user?.profileImageUrl || '',
              verified: data.user?.verified || false,
            },
            metrics: {
              likes: data.metrics?.likes || 0,
              replies: data.metrics?.replies || 0,
              retweets: data.metrics?.retweets || 0,
            },
            media: data.media || null,
          });
          // Clean URL
          window.history.replaceState({}, '', window.location.pathname);
        }
      } catch (e) {
        console.error('Failed to parse tweet from URL:', e);
      }
    }
  }, []);

  // Fetch tweet
  const handleSearch = useCallback(async (tweetId) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/tweet/${tweetId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch tweet");
      }

      setTweet(data);
    } catch (err) {
      setError(err.message);
      console.error("Fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Download image
  const handleDownload = useCallback(async (format) => {
    if (!tweetRef.current) return;

    setDownloading(true);

    try {
      // Dynamic import to avoid SSR issues
      const domtoimage = (await import("dom-to-image-more")).default;
      const { saveAs } = await import("file-saver");

      const node = tweetRef.current;
      const scale = 1.8;

      const options = {
        quality: 1,
        height: node.offsetHeight * scale,
        width: node.offsetWidth * scale,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        },
      };

      let dataUrl;
      const filename = `xshare-${new Date().toISOString().slice(0, 10)}.${format}`;

      switch (format) {
        case "png":
          dataUrl = await domtoimage.toPng(node, options);
          break;
        case "jpeg":
          dataUrl = await domtoimage.toJpeg(node, options);
          break;
        case "svg":
          dataUrl = await domtoimage.toSvg(node, options);
          break;
        default:
          dataUrl = await domtoimage.toPng(node, options);
      }

      saveAs(dataUrl, filename);
    } catch (err) {
      console.error("Download error:", err);
      alert(t("downloadFailed"));
    } finally {
      setDownloading(false);
    }
  }, []);

  return (
    <main className="min-h-screen bg-light dark:bg-dark transition-all duration-300">
      <Header />

      {/* Search Bar */}
      <div className="mt-8 mb-8">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="w-3/4 md:w-1/2 mx-auto mb-4 p-4 bg-red bg-opacity-10 border border-red rounded-xl text-red text-center">
          {error}
        </div>
      )}

      {/* Main Content */}
      <div className="w-full px-4 md:px-8 flex flex-col md:flex-row items-start justify-center gap-8">
        {/* Tweet Preview */}
        <div className="flex-1 flex justify-center">
          <Tweet
            tweet={tweet}
            tweetRef={tweetRef}
            isLoading={isLoading}
            background={background}
            cardColor={cardColor}
            cardFontColor={cardFontColor}
            cardContentSize={cardContentSize}
            width={width}
            height={height}
            opacity={opacity}
            showLikes={showLikes}
            showRetweets={showRetweets}
            showReplies={showReplies}
            showDateTime={showDateTime}
            showSource={showSource}
          />
        </div>

        {/* Settings Panel */}
        <Settings
          background={background}
          setBackground={setBackground}
          cardColor={cardColor}
          setCardColor={setCardColor}
          cardFontColor={cardFontColor}
          setCardFontColor={setCardFontColor}
          cardContentSize={cardContentSize}
          setCardContentSize={setCardContentSize}
          width={width}
          height={height}
          setWidth={setWidth}
          setHeight={setHeight}
          opacity={opacity}
          setOpacity={setOpacity}
          showLikes={showLikes}
          setShowLikes={setShowLikes}
          showRetweets={showRetweets}
          setShowRetweets={setShowRetweets}
          showReplies={showReplies}
          setShowReplies={setShowReplies}
          showDateTime={showDateTime}
          setShowDateTime={setShowDateTime}
          showSource={showSource}
          setShowSource={setShowSource}
          onDownload={handleDownload}
          downloading={downloading}
        />
      </div>

      {/* Footer */}
      <footer className="mt-16 pb-8 text-center">
        <p className="text-grey text-sm">
          {t("footer")}
        </p>
      </footer>
    </main>
  );
}

"use client";

import { MdVerified } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import { format } from "date-fns";

function Loading({ cardColor }) {
  const bgClass = cardColor === "#000000" ? "bg-textSDark" : "bg-textS";
  const containerBg = cardColor === "#000000" ? "bg-dark" : "bg-light";

  return (
    <div className={`w-5/6 h-fit rounded-3xl p-4 mt-auto mb-auto font-robotoCondensed ${containerBg}`}>
      <div className="animate-pulse">
        <div className="flex items-center">
          <div className={`rounded-full h-10 w-10 ${bgClass}`}></div>
          <div className="flex flex-col ml-2">
            <div className={`flex items-center font-bold leading-5 w-36 h-4 font-sans ${bgClass}`}></div>
            <div className={`font-normal w-28 h-3 mt-1 ${bgClass}`}></div>
          </div>
          <div className="ml-auto">
            <FaXTwitter className="-mt-2 text-grey text-xl" />
          </div>
        </div>
        <div className={`mt-4 mb-2 leading-normal whitespace-pre-wrap font-normal font-serif w-full h-44 ${bgClass}`}></div>
        <div className="text-grey mt-3 mb-1">
          <div className={`w-32 h-4 ${bgClass} inline-flex`}></div>
          <span className="ml-1 mr-1">•</span>
          <div className={`w-32 h-4 ${bgClass} inline-flex`}></div>
        </div>
        <div className="mt-1">
          <div className={`w-28 h-4 mr-2 ${bgClass} inline-flex`}></div>
          <div className={`w-28 h-4 mr-2 ${bgClass} inline-flex`}></div>
          <div className={`w-28 h-4 mr-2 ${bgClass} inline-flex`}></div>
        </div>
      </div>
    </div>
  );
}

export default function Tweet({
  tweet,
  tweetRef,
  isLoading,
  // Styling props
  background,
  cardColor,
  cardFontColor,
  cardContentSize,
  width,
  height,
  opacity,
  // Visibility props
  showLikes,
  showRetweets,
  showReplies,
  showDateTime,
  showSource,
}) {
  if (!tweet && !isLoading) {
    return null;
  }

  const renderText = (text) => {
    return text.split(" ").map((word, index) => {
      if (word.startsWith("#")) {
        return (
          <a
            key={index}
            href={`https://twitter.com/hashtag/${word.slice(1)}`}
            target="_blank"
            rel="noreferrer"
            className="text-primary"
          >
            {word}{" "}
          </a>
        );
      }
      if (word.startsWith("@")) {
        return (
          <a
            key={index}
            href={`https://twitter.com/${word.slice(1)}`}
            target="_blank"
            rel="noreferrer"
            className="text-primary"
          >
            {word}{" "}
          </a>
        );
      }
      if (word.startsWith("http://") || word.startsWith("https://")) {
        return (
          <a
            key={index}
            href={word}
            target="_blank"
            rel="noreferrer"
            className="text-primary"
          >
            {word}{" "}
          </a>
        );
      }
      return word + " ";
    });
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return format(date, "h:mm a - LLL d, yyyy");
    } catch {
      return "";
    }
  };

  return (
    <div className="mx-auto">
      <div ref={tweetRef} className="flex">
        <div
          className="rounded-3xl flex justify-center items-center md:scale-100 scale-95 overflow-hidden pt-8 pb-8"
          style={{ background, width, height }}
        >
          {isLoading ? (
            <Loading cardColor={cardColor} />
          ) : (
            <div
              className="md:w-5/6 w-11/12 h-fit rounded-3xl md:p-4 p-3 mt-auto mb-auto font-robotoCondensed"
              style={{
                background: cardColor,
                fontSize: cardContentSize,
                color: cardFontColor,
                opacity,
              }}
            >
              {/* Header: Avatar + Name + Verified + X Icon */}
              <div className="flex items-center">
                <a
                  className="flex mr-3"
                  href={`https://twitter.com/${tweet.user.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tweet.user.profileImageUrl ? (
                    <img
                      alt={tweet.user.name}
                      src={tweet.user.profileImageUrl}
                      className="rounded-full w-10 h-10"
                    />
                  ) : (
                    <div className="rounded-full w-10 h-10 bg-grey"></div>
                  )}
                </a>
                <a
                  href={`https://twitter.com/${tweet.user.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col"
                >
                  <span className="flex items-center font-bold leading-5 font-sans">
                    {tweet.user.name}
                    {tweet.user.verified && <MdVerified className="mt-0.5 ml-1 text-primary" />}
                  </span>
                  <span className="text-grey font-normal">@{tweet.user.username}</span>
                </a>
                <a
                  className="ml-auto"
                  href={`https://twitter.com/${tweet.user.username}/status/${tweet.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaXTwitter className="-mt-5 text-xl" />
                </a>
              </div>

              {/* Tweet Text */}
              <div className="mt-4 mb-2 leading-normal whitespace-pre-wrap font-normal font-serif">
                {renderText(tweet.text.replace("&amp;", "&"))}
              </div>

              {/* Media */}
              {tweet.media && tweet.media.length > 0 && (
                <div className="w-full">
                  <img
                    src={tweet.media[0].url}
                    alt="Tweet media"
                    className="mt-2 rounded-2xl max-w-full"
                  />
                </div>
              )}

              {/* DateTime and Source */}
              <div className="text-grey mt-3 mb-1">
                {showDateTime && (
                  <a
                    className="hover:underline font-sans"
                    href={`https://twitter.com/${tweet.user.username}/status/${tweet.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {formatDate(tweet.createdAt)}
                  </a>
                )}
                {showDateTime && showSource && <span className="ml-1 mr-1">•</span>}
                {showSource && (
                  <a
                    className="hover:underline"
                    href="https://help.twitter.com/using-twitter/how-to-tweet#source-labels"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {tweet.source}
                  </a>
                )}
              </div>

              {/* Metrics */}
              <div className="flex mt-1">
                {showReplies && (
                  <a
                    className="items-center mr-3 transition hover:underline"
                    href={`https://twitter.com/${tweet.user.username}/status/${tweet.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{tweet.metrics.replies}</span>
                    <span className="text-grey ml-1">Replies</span>
                  </a>
                )}
                {showRetweets && (
                  <a
                    className="items-center mr-3 transition hover:underline"
                    href={`https://twitter.com/${tweet.user.username}/status/${tweet.id}/retweets`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{tweet.metrics.retweets}</span>
                    <span className="text-grey ml-1">Retweets</span>
                  </a>
                )}
                {showLikes && (
                  <a
                    className="items-center hover:text-red transition hover:underline"
                    href={`https://twitter.com/${tweet.user.username}/status/${tweet.id}/likes`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{tweet.metrics.likes}</span>
                    <span className="text-grey ml-1">Likes</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

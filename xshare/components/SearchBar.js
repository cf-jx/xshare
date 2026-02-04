"use client";

import { useState } from "react";
import { MdOutlineCamera } from "react-icons/md";
import { extractTweetId } from "@/lib/syndication";
import { useI18n } from "@/lib/i18n";

export default function SearchBar({ onSearch, isLoading }) {
  const [url, setUrl] = useState("");
  const { t } = useI18n();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    const tweetId = extractTweetId(url);
    if (tweetId) {
      onSearch(tweetId);
    } else {
      alert(t("invalidUrl"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-3/4 md:w-1/2 mx-auto">
      <div className="relative">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="h-12 font-medium text-secondary pl-4 pr-16 outline-none bg-textLight dark:bg-textSDark border-2 border-textS dark:border-textSDark rounded-2xl w-full placeholder:text-grey focus:border-secondary dark:focus:border-secondary transition-all duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-0 top-0 p-2 font-medium w-14 h-12 flex items-center justify-center text-secondary hover:text-textLight bg-textLight dark:bg-textDark border-2 border-secondary hover:bg-secondary rounded-2xl transition-all duration-300 disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-secondary border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <MdOutlineCamera className="text-2xl" />
          )}
        </button>
      </div>
    </form>
  );
}

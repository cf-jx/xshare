"use client";

import { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    // Header
    appName: "XShare",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",

    // Search
    searchPlaceholder: "Paste X/Twitter link here...",
    invalidUrl: "Invalid tweet URL. Please paste a valid X/Twitter link.",

    // Settings
    background: "Background",
    cardTheme: "Card Theme",
    textSize: "Text Size",
    size: "Size",
    opacity: "Opacity",
    cardOpacity: "Card Opacity",
    engagements: "Engagements",
    showHide: "Show/Hide",

    // Background selector
    gradients: "Gradients",
    solidColors: "Solid Colors",

    // Card themes
    light: "Light",
    dark: "Dark",
    blue: "Blue",
    navy: "Navy",
    cream: "Cream",
    mint: "Mint",

    // Image sizes
    default: "Default",
    instagramPost: "Instagram Post",
    instagramStory: "Instagram Story",
    facebookPost: "Facebook Post",
    whatsappStatus: "WhatsApp Status",
    twitterPost: "Twitter Post",
    imageSize: "Image Size",

    // Engagements
    likes: "Likes",
    retweets: "Retweets",
    replies: "Replies",
    dateTime: "Date/Time",
    source: "Source",

    // Download
    download: "Download",
    downloading: "Downloading...",
    downloadAs: "Download as",
    downloadFailed: "Failed to download image. Please try again.",

    // Footer
    footer: "Built with Next.js 14 • No API keys required",

    // Language
    language: "Language",
    english: "English",
    chinese: "中文",
  },
  zh: {
    // Header
    appName: "XShare",
    switchToLight: "切换到浅色模式",
    switchToDark: "切换到深色模式",

    // Search
    searchPlaceholder: "粘贴 X/Twitter 链接...",
    invalidUrl: "无效的推文链接，请粘贴有效的 X/Twitter 链接。",

    // Settings
    background: "背景",
    cardTheme: "卡片主题",
    textSize: "文字大小",
    size: "尺寸",
    opacity: "透明度",
    cardOpacity: "卡片透明度",
    engagements: "互动数据",
    showHide: "显示/隐藏",

    // Background selector
    gradients: "渐变色",
    solidColors: "纯色",

    // Card themes
    light: "浅色",
    dark: "深色",
    blue: "蓝色",
    navy: "深蓝",
    cream: "奶油",
    mint: "薄荷",

    // Image sizes
    default: "默认",
    instagramPost: "Instagram 帖子",
    instagramStory: "Instagram 故事",
    facebookPost: "Facebook 帖子",
    whatsappStatus: "WhatsApp 状态",
    twitterPost: "Twitter 帖子",
    imageSize: "图片尺寸",

    // Engagements
    likes: "点赞",
    retweets: "转发",
    replies: "回复",
    dateTime: "日期/时间",
    source: "来源",

    // Download
    download: "下载",
    downloading: "下载中...",
    downloadAs: "下载为",
    downloadFailed: "下载失败，请重试。",

    // Footer
    footer: "基于 Next.js 14 构建 • 无需 API 密钥",

    // Language
    language: "语言",
    english: "English",
    chinese: "中文",
  },
};

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState("en");

  useEffect(() => {
    const saved = localStorage.getItem("xshare-locale");
    if (saved && (saved === "en" || saved === "zh")) {
      setLocale(saved);
    }
  }, []);

  const changeLocale = (newLocale) => {
    setLocale(newLocale);
    localStorage.setItem("xshare-locale", newLocale);
  };

  const t = (key) => {
    return translations[locale][key] || key;
  };

  return (
    <I18nContext.Provider value={{ locale, changeLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}

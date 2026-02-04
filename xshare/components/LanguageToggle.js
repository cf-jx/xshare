"use client";

import { useI18n } from "@/lib/i18n";
import { MdLanguage } from "react-icons/md";

export default function LanguageToggle() {
  const { locale, changeLocale } = useI18n();

  return (
    <button
      onClick={() => changeLocale(locale === "en" ? "zh" : "en")}
      className="p-2 rounded-xl bg-textS dark:bg-textSDark hover:bg-secondary dark:hover:bg-secondary transition-all duration-300 flex items-center gap-1"
      title={locale === "en" ? "切换到中文" : "Switch to English"}
    >
      <MdLanguage className="text-xl text-secondary hover:text-textLight" />
      <span className="text-sm font-medium text-secondary hover:text-textLight">
        {locale === "en" ? "中文" : "EN"}
      </span>
    </button>
  );
}

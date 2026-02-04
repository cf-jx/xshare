"use client";

import { FaXTwitter } from "react-icons/fa6";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useI18n } from "@/lib/i18n";

export default function Header() {
  const { t } = useI18n();

  return (
    <header className="flex items-center justify-between pt-8 pb-0 px-4 md:px-8">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
          <FaXTwitter className="text-2xl text-textDark" />
        </div>
        <span className="text-xl font-bold text-textDark dark:text-textLight">
          {t("appName")}
        </span>
      </div>
      <nav className="flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </nav>
    </header>
  );
}

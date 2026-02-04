"use client";

import { useState } from "react";
import { MdDarkMode, MdClose } from "react-icons/md";
import { useI18n } from "@/lib/i18n";

export default function CardThemeSelector({ cardColor, setCardColor, setCardFontColor }) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  const themes = [
    { name: t("light"), cardColor: "#FFFFFF", fontColor: "#000000" },
    { name: t("dark"), cardColor: "#000000", fontColor: "#FFFFFF" },
    { name: t("blue"), cardColor: "#1d9bf0", fontColor: "#FFFFFF" },
    { name: t("navy"), cardColor: "#003152", fontColor: "#FFFFFF" },
    { name: t("cream"), cardColor: "#FFF8E7", fontColor: "#000000" },
    { name: t("mint"), cardColor: "#E8FFF0", fontColor: "#000000" },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-textS dark:hover:bg-textSDark transition-all duration-300 cursor-pointer"
      >
        <MdDarkMode className="text-2xl text-secondary" />
        <p className="text-xs mt-1 text-textDark dark:text-textLight">{t("cardTheme")}</p>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-textLight dark:bg-dark rounded-xl shadow-lg z-50 w-56">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-textDark dark:text-textLight">{t("cardTheme")}</h3>
            <button onClick={() => setIsOpen(false)}>
              <MdClose className="text-xl text-grey hover:text-secondary" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {themes.map((theme, index) => (
              <button
                key={index}
                onClick={() => {
                  setCardColor(theme.cardColor);
                  setCardFontColor(theme.fontColor);
                  setIsOpen(false);
                }}
                className={`p-2 rounded-lg cursor-pointer border-2 transition-all ${
                  cardColor === theme.cardColor ? "border-secondary" : "border-grey"
                }`}
                style={{ background: theme.cardColor, color: theme.fontColor }}
              >
                <span className="text-xs font-medium">{theme.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { MdOpacity, MdClose } from "react-icons/md";
import { useI18n } from "@/lib/i18n";

export default function OpacitySelector({ opacity, setOpacity }) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-textS dark:hover:bg-textSDark transition-all duration-300 cursor-pointer"
      >
        <MdOpacity className="text-2xl text-secondary" />
        <p className="text-xs mt-1 text-textDark dark:text-textLight">{t("opacity")}</p>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-textLight dark:bg-dark rounded-xl shadow-lg z-50 w-56">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-textDark dark:text-textLight">{t("cardOpacity")}</h3>
            <button onClick={() => setIsOpen(false)}>
              <MdClose className="text-xl text-grey hover:text-secondary" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={opacity}
              onChange={(e) => setOpacity(parseFloat(e.target.value))}
              className="flex-1 accent-secondary"
            />
            <span className="text-sm font-medium text-textDark dark:text-textLight w-12">
              {Math.round(opacity * 100)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

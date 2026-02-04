"use client";

import { useState } from "react";
import { MdColorLens, MdClose } from "react-icons/md";
import { gradients, solidColors } from "@/lib/gradients";
import { useI18n } from "@/lib/i18n";

export default function BackgroundSelector({ background, setBackground }) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-textS dark:hover:bg-textSDark transition-all duration-300 cursor-pointer"
      >
        <MdColorLens className="text-2xl text-secondary" />
        <p className="text-xs mt-1 text-textDark dark:text-textLight">{t("background")}</p>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-textLight dark:bg-dark rounded-xl shadow-lg z-50 w-72">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-textDark dark:text-textLight">{t("background")}</h3>
            <button onClick={() => setIsOpen(false)}>
              <MdClose className="text-xl text-grey hover:text-secondary" />
            </button>
          </div>

          {/* Gradients */}
          <p className="text-sm text-grey mb-2">{t("gradients")}</p>
          <div className="grid grid-cols-5 gap-2 mb-4">
            {gradients.map((grad, index) => (
              <button
                key={index}
                onClick={() => {
                  setBackground(grad);
                  setIsOpen(false);
                }}
                className={`w-10 h-10 rounded-lg cursor-pointer border-2 transition-all ${
                  background === grad ? "border-secondary scale-110" : "border-transparent"
                }`}
                style={{ background: grad }}
              />
            ))}
          </div>

          {/* Solid Colors */}
          <p className="text-sm text-grey mb-2">{t("solidColors")}</p>
          <div className="grid grid-cols-5 gap-2">
            {solidColors.map((color, index) => (
              <button
                key={index}
                onClick={() => {
                  setBackground(color);
                  setIsOpen(false);
                }}
                className={`w-10 h-10 rounded-lg cursor-pointer border-2 transition-all ${
                  background === color ? "border-secondary scale-110" : "border-grey"
                }`}
                style={{ background: color }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

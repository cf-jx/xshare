"use client";

import { useState } from "react";
import { MdTune, MdClose } from "react-icons/md";
import { useI18n } from "@/lib/i18n";

export default function EngagementsSelector({
  showLikes,
  setShowLikes,
  showRetweets,
  setShowRetweets,
  showReplies,
  setShowReplies,
  showDateTime,
  setShowDateTime,
  showSource,
  setShowSource,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  const toggles = [
    { label: t("likes"), value: showLikes, setter: setShowLikes },
    { label: t("retweets"), value: showRetweets, setter: setShowRetweets },
    { label: t("replies"), value: showReplies, setter: setShowReplies },
    { label: t("dateTime"), value: showDateTime, setter: setShowDateTime },
    { label: t("source"), value: showSource, setter: setShowSource },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-textS dark:hover:bg-textSDark transition-all duration-300 cursor-pointer"
      >
        <MdTune className="text-2xl text-secondary" />
        <p className="text-xs mt-1 text-textDark dark:text-textLight">{t("engagements")}</p>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 p-4 bg-textLight dark:bg-dark rounded-xl shadow-lg z-50 w-56">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-textDark dark:text-textLight">{t("showHide")}</h3>
            <button onClick={() => setIsOpen(false)}>
              <MdClose className="text-xl text-grey hover:text-secondary" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {toggles.map((toggle, index) => (
              <label
                key={index}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-textS dark:hover:bg-textSDark cursor-pointer transition-all"
              >
                <span className="text-sm text-textDark dark:text-textLight">{toggle.label}</span>
                <input
                  type="checkbox"
                  checked={toggle.value}
                  onChange={(e) => toggle.setter(e.target.checked)}
                  className="w-5 h-5 accent-secondary cursor-pointer"
                />
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

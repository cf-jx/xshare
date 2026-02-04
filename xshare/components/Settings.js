"use client";

import { useState } from "react";
import { MdDownload, MdExpandMore } from "react-icons/md";
import BackgroundSelector from "./settings/BackgroundSelector";
import CardThemeSelector from "./settings/CardThemeSelector";
import TextSizeSelector from "./settings/TextSizeSelector";
import ImageSizeSelector from "./settings/ImageSizeSelector";
import OpacitySelector from "./settings/OpacitySelector";
import EngagementsSelector from "./settings/EngagementsSelector";
import { useI18n } from "@/lib/i18n";

export default function Settings({
  // Background
  background,
  setBackground,
  // Card
  cardColor,
  setCardColor,
  cardFontColor,
  setCardFontColor,
  // Size
  cardContentSize,
  setCardContentSize,
  width,
  height,
  setWidth,
  setHeight,
  // Opacity
  opacity,
  setOpacity,
  // Engagements visibility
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
  // Download
  onDownload,
  downloading,
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const { t } = useI18n();

  const downloadFormats = [
    { name: "PNG", format: "png" },
    { name: "JPEG", format: "jpeg" },
    { name: "SVG", format: "svg" },
  ];

  return (
    <div className="bg-light dark:bg-dark rounded-3xl p-4 md:w-settings w-11/12 mx-auto md:mx-0 md:mr-8 h-fit">
      {/* Settings Grid */}
      <div className="grid grid-cols-3 md:grid-cols-2 gap-2 mb-4">
        <BackgroundSelector background={background} setBackground={setBackground} />
        <CardThemeSelector
          cardColor={cardColor}
          setCardColor={setCardColor}
          setCardFontColor={setCardFontColor}
        />
        <TextSizeSelector
          cardContentSize={cardContentSize}
          setCardContentSize={setCardContentSize}
        />
        <ImageSizeSelector
          width={width}
          height={height}
          setWidth={setWidth}
          setHeight={setHeight}
        />
        <OpacitySelector opacity={opacity} setOpacity={setOpacity} />
        <EngagementsSelector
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
        />
      </div>

      {/* Download Button */}
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          disabled={downloading}
          className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-lighterSecondary text-textDark font-semibold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50"
        >
          {downloading ? (
            <>
              <div className="w-5 h-5 border-2 border-textDark border-t-transparent rounded-full animate-spin"></div>
              <span>{t("downloading")}</span>
            </>
          ) : (
            <>
              <span>{t("download")}</span>
              <MdDownload className="text-xl" />
              <MdExpandMore className={`text-xl transition-transform ${showDropdown ? "rotate-180" : ""}`} />
            </>
          )}
        </button>

        {showDropdown && !downloading && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-textLight dark:bg-dark rounded-xl shadow-lg overflow-hidden z-50">
            {downloadFormats.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  onDownload(item.format);
                  setShowDropdown(false);
                }}
                className="w-full p-3 text-left hover:bg-textS dark:hover:bg-textSDark transition-all text-textDark dark:text-textLight font-medium"
              >
                {t("downloadAs")} {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

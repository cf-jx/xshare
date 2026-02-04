"use client";

import { useState } from "react";
import { MdAspectRatio, MdClose } from "react-icons/md";
import { useI18n } from "@/lib/i18n";

export default function ImageSizeSelector({ width, height, setWidth, setHeight }) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  const imageSizes = [
    { name: t("default"), width: "625px", height: "410px" },
    { name: t("instagramPost"), width: "540px", height: "540px" },
    { name: t("instagramStory"), width: "432px", height: "768px" },
    { name: t("facebookPost"), width: "540px", height: "282px" },
    { name: t("whatsappStatus"), width: "432px", height: "768px" },
    { name: t("twitterPost"), width: "600px", height: "335px" },
  ];

  const currentSize = imageSizes.find((s) => s.width === width && s.height === height);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-textS dark:hover:bg-textSDark transition-all duration-300 cursor-pointer"
      >
        <MdAspectRatio className="text-2xl text-secondary" />
        <p className="text-xs mt-1 text-textDark dark:text-textLight">{t("size")}</p>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-textLight dark:bg-dark rounded-xl shadow-lg z-50 w-56">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-textDark dark:text-textLight">{t("imageSize")}</h3>
            <button onClick={() => setIsOpen(false)}>
              <MdClose className="text-xl text-grey hover:text-secondary" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {imageSizes.map((size, index) => (
              <button
                key={index}
                onClick={() => {
                  setWidth(size.width);
                  setHeight(size.height);
                  setIsOpen(false);
                }}
                className={`p-2 rounded-lg cursor-pointer border-2 transition-all text-left ${
                  currentSize?.name === size.name
                    ? "border-secondary bg-secondary bg-opacity-10"
                    : "border-grey"
                }`}
              >
                <span className="text-sm font-medium text-textDark dark:text-textLight">{size.name}</span>
                <span className="text-xs text-grey ml-2">
                  {size.width} × {size.height}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

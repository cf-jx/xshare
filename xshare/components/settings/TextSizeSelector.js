"use client";

import { useState } from "react";
import { MdTextFields, MdClose } from "react-icons/md";
import { useI18n } from "@/lib/i18n";

const sizes = [
  { name: "XS", value: "0.875rem" },
  { name: "S", value: "1rem" },
  { name: "M", value: "1.125rem" },
  { name: "L", value: "1.25rem" },
  { name: "XL", value: "1.5rem" },
];

export default function TextSizeSelector({ cardContentSize, setCardContentSize }) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-textS dark:hover:bg-textSDark transition-all duration-300 cursor-pointer"
      >
        <MdTextFields className="text-2xl text-secondary" />
        <p className="text-xs mt-1 text-textDark dark:text-textLight">{t("textSize")}</p>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-textLight dark:bg-dark rounded-xl shadow-lg z-50 w-48">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-textDark dark:text-textLight">{t("textSize")}</h3>
            <button onClick={() => setIsOpen(false)}>
              <MdClose className="text-xl text-grey hover:text-secondary" />
            </button>
          </div>

          <div className="flex gap-2">
            {sizes.map((size, index) => (
              <button
                key={index}
                onClick={() => {
                  setCardContentSize(size.value);
                  setIsOpen(false);
                }}
                className={`flex-1 p-2 rounded-lg cursor-pointer border-2 transition-all text-center ${
                  cardContentSize === size.value
                    ? "border-secondary bg-secondary text-textLight"
                    : "border-grey text-textDark dark:text-textLight"
                }`}
              >
                <span className="text-xs font-medium">{size.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { MdLightMode, MdDarkMode } from "react-icons/md";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="p-2 rounded-xl bg-textS dark:bg-textSDark">
        <div className="w-6 h-6"></div>
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-xl bg-textS dark:bg-textSDark hover:bg-secondary dark:hover:bg-secondary transition-all duration-300"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <MdLightMode className="text-2xl text-secondary hover:text-textLight" />
      ) : (
        <MdDarkMode className="text-2xl text-secondary hover:text-textLight" />
      )}
    </button>
  );
}

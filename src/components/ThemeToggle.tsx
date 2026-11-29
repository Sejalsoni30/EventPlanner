import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = "",
  showLabel = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      id="theme-toggle-btn"
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Champagne Atelier (24K Gold Luxe)" : "Switch to Midnight Obsidian (Dark Mode)"}
      className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
        isDark
          ? "bg-white/5 hover:bg-white/10 active:bg-white/15 border-white/15 text-amber-200 hover:text-amber-100 shadow-sm focus-visible:ring-amber-400/50"
          : "bg-gradient-to-r from-[#fffbf0] via-[#fff5da] to-[#ffeed0] hover:from-[#fff5da] hover:to-[#ffe7be] active:bg-[#ffe2ae] border-amber-400/50 hover:border-amber-500 text-[#68420e] hover:text-[#4a2e07] shadow-sm shadow-amber-900/10 focus-visible:ring-amber-500/50"
      } ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        <motion.div
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? (
            <Moon className="w-4 h-4 text-amber-400" aria-hidden="true" />
          ) : (
            <Sparkles className="w-4 h-4 text-amber-600 fill-amber-400/40" aria-hidden="true" />
          )}
        </motion.div>
      </div>

      {showLabel && (
        <span className="hidden sm:inline font-medium">
          {isDark ? "Champagne Luxe" : "Midnight Mode"}
        </span>
      )}
    </motion.button>
  );
};

export default ThemeToggle;

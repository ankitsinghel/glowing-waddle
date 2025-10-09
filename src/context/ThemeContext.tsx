"use client";

import React, { createContext, useContext, useState } from "react";

type ThemeContextType = {
  primaryColor: string;
  setPrimaryColor: (v: string) => void;
  secondaryColor: string;
  setSecondaryColor: (v: string) => void;
  accentColor: string;
  setAccentColor: (v: string) => void;
  textColor: string;
  setTextColor: (v: string) => void;
  backgroundColor: string;
  setBackgroundColor: (v: string) => void;
  setColors: (partial: Partial<Record<string, string>>) => void;
};

const defaultPrimary = "#4f46e5"; // indigo-600
const defaultSecondary = "#06b6d4"; // cyan-500
const defaultAccent = "#f59e0b"; // amber-500
const defaultText = "#0f172a"; // slate-900
const defaultBackground = "#ffffff"; // white

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [primaryColor, setPrimaryColor] = useState<string>(defaultPrimary);
  const [secondaryColor, setSecondaryColor] =
    useState<string>(defaultSecondary);
  const [accentColor, setAccentColor] = useState<string>(defaultAccent);
  const [textColor, setTextColor] = useState<string>(defaultText);
  const [backgroundColor, setBackgroundColor] =
    useState<string>(defaultBackground);

  const setColors = (partial: Partial<Record<string, string>>) => {
    if (partial.primaryColor) setPrimaryColor(partial.primaryColor);
    if (partial.secondaryColor) setSecondaryColor(partial.secondaryColor);
    if (partial.accentColor) setAccentColor(partial.accentColor);
    if (partial.textColor) setTextColor(partial.textColor);
    if (partial.backgroundColor) setBackgroundColor(partial.backgroundColor);
  };

  return (
    <ThemeContext.Provider
      value={{
        primaryColor,
        setPrimaryColor,
        secondaryColor,
        setSecondaryColor,
        accentColor,
        setAccentColor,
        textColor,
        setTextColor,
        backgroundColor,
        setBackgroundColor,
        setColors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export default ThemeProvider;
